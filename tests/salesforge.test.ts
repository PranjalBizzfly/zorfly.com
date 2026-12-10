import { test } from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { Webhook } from "standardwebhooks";
import { SALESFORGE_FORMS } from "../src/lib/salesforge/forms";
import { buildPayload, normalizePhone, sendLeadToSalesforge } from "../src/lib/salesforge/sender";
import { getSalesforgeSettings, type Settings } from "../src/lib/salesforge/settings";
import { handleAdminAction, makeTestSubmission } from "../src/lib/salesforge/admin";
import { openStore } from "../src/lib/salesforge/store";

type Call = { url: string; headers: Record<string, string>; body: string };
function mockFetch(...statuses: (number | "throw")[]) {
  const calls: Call[] = [];
  const f = (async (url: string, init: RequestInit) => {
    calls.push({ url, headers: init.headers as Record<string, string>, body: init.body as string });
    const s = statuses[Math.min(calls.length - 1, statuses.length - 1)] ?? 201;
    if (s === "throw") throw new Error("boom");
    return new Response(s === 202 ? '{"status":"test"}' : '{"ok":true}', { status: s });
  }) as unknown as typeof fetch;
  return { f, calls };
}
const logger = () => {
  const lines: string[] = [];
  const l = { info: (...a: unknown[]) => lines.push(a.join(" ")), warn: (...a: unknown[]) => lines.push(a.join(" ")), error: (...a: unknown[]) => lines.push(a.join(" ")) };
  return { l: l as unknown as Console, lines };
};
const secret = () => `whsec_${randomBytes(24).toString("base64")}`;
const base = (over: Partial<Settings["listeners"]> = {}, extra: Partial<Settings> = {}): Settings => ({
  listeners: { default: { url: "https://sf.example/default" }, ...over },
  forms: {},
  ...extra,
});
const fast = { retries: 3, delaysMs: [0, 0, 0], timeoutMs: 500, store: null, warned: new Set<string>() };
const submitted = { name: "Asha Rao", phone: "+919800000000", email: "a@b.co", message: "Hello there", question: "Hello there", company: "Acme", category: "Other", extra: "x" };

test("1+2. every form builds the standard body and calls its listener once", async () => {
  for (const [id, entry] of Object.entries(SALESFORGE_FORMS)) {
    const { f, calls } = mockFetch(201);
    const r = await sendLeadToSalesforge(id, { ...submitted, injected: "no" }, { page: { url: "https://z/x", title: "T" }, utm: { source: "g" } }, { ...fast, fetch: f, settings: base() });
    assert.equal(r.delivered, true);
    assert.equal(calls.length, 1);
    const b = JSON.parse(calls[0].body);
    assert.equal(b.name, "Asha Rao");
    if (entry.fields.phone) assert.equal(b.phone, "+919800000000");
    if (entry.fields.notes) assert.equal(b.notes, "Hello there");
    for (const x of entry.extras ?? []) assert.equal(b[x], submitted[x as keyof typeof submitted]);
    assert.deepEqual(b.form, { id, name: entry.name });
    assert.equal(b.injected, undefined);
    assert.equal(b.extra, undefined);
    assert.match(b.external_id, /^[0-9a-f-]{36}$/);
    assert.equal(b.utm.source, "g");
    assert.equal(calls[0].headers["webhook-id"], `lead_${b.external_id}`);
    if (entry.product && "fixed" in entry.product) assert.equal(b.product, entry.product.fixed);
  }
});

test("2. field product takes the visitor's choice", () => {
  const p = buildPayload("x", { name: "X", fields: { name: "n", phone: "p" }, product: { field: "course", options: ["A", "B"] } }, { n: "N", p: "1", course: "B" }, {});
  assert.equal(p.product, "B");
});

test("3. a form with a route uses that route's listener and secret", async () => {
  const routeSecret = secret();
  const defSecret = secret();
  const settings = base({ BOOKING: { url: "https://sf.example/booking", secret: routeSecret } }, {});
  settings.listeners.default.secret = defSecret;
  settings.forms = { contact: { route: "BOOKING" } };
  const { f, calls } = mockFetch(201);
  const r = await sendLeadToSalesforge("contact", submitted, {}, { ...fast, fetch: f, settings });
  assert.equal(r.listener, "BOOKING");
  assert.equal(calls[0].url, "https://sf.example/booking");
  new Webhook(routeSecret).verify(calls[0].body, calls[0].headers); // throws if invalid
  assert.throws(() => new Webhook(defSecret).verify(calls[0].body, calls[0].headers));
});

test("4. missing route falls back once with a warning; no URL at all is logged NOT delivered", async () => {
  const { l, lines } = logger();
  const settings = base();
  settings.forms = { contact: { route: "BOOKING" } };
  const warned = new Set<string>();
  const m = mockFetch(201);
  const r1 = await sendLeadToSalesforge("contact", submitted, {}, { ...fast, warned, fetch: m.f, settings, logger: l });
  await sendLeadToSalesforge("contact", submitted, {}, { ...fast, warned, fetch: m.f, settings, logger: l });
  assert.equal(r1.fallback, true);
  assert.equal(r1.listener, "default");
  assert.equal(lines.filter((x) => x.includes("route BOOKING")).length, 1);
  const m2 = mockFetch(201);
  const r2 = await sendLeadToSalesforge("contact", submitted, {}, { ...fast, fetch: m2.f, settings: { listeners: {}, forms: {} }, logger: l, warned: new Set() });
  assert.equal(r2.delivered, false);
  assert.equal(m2.calls.length, 0);
  assert.ok(lines.some((x) => x.startsWith("Salesforge lead NOT delivered ") && x.includes(r2.webhookId)));
});

test("5. an extra named like a lead key is sent as form_<name>", () => {
  const p = buildPayload("x", { name: "X", fields: { name: "n", phone: "p" }, extras: ["email", "password", "budget"] }, { n: "N", p: "1", email: "e@x.co", password: "s3cret", budget: "5k" }, {});
  assert.equal(p.form_email, "e@x.co");
  assert.equal(p.budget, "5k");
  assert.equal(p.password, undefined);
  assert.equal(p.email, undefined);
});

test("6. a skipped / unknown form sends nothing", async () => {
  const { f, calls } = mockFetch(201);
  const r = await sendLeadToSalesforge("ama-question", submitted, {}, { ...fast, fetch: f, settings: base(), logger: logger().l });
  assert.equal(calls.length, 0);
  assert.equal(r.delivered, false);
});

test("7. signature headers verify; bearer sends authorization and webhook-id", async () => {
  const s = secret();
  const a = mockFetch(201);
  await sendLeadToSalesforge("contact", submitted, {}, { ...fast, fetch: a.f, settings: { listeners: { default: { url: "https://sf.example/d", secret: s, token: "ignored" } }, forms: {} } });
  const h = a.calls[0].headers;
  assert.ok(h["webhook-timestamp"] && h["webhook-signature"] && !h.authorization);
  new Webhook(s).verify(a.calls[0].body, h);
  const b = mockFetch(201);
  await sendLeadToSalesforge("contact", submitted, {}, { ...fast, fetch: b.f, settings: { listeners: { default: { url: "https://sf.example/d", token: "tok123" } }, forms: {} } });
  assert.equal(b.calls[0].headers.authorization, "Bearer tok123");
  assert.match(b.calls[0].headers["webhook-id"], /^lead_/);
  assert.equal(b.calls[0].headers["webhook-signature"], undefined);
});

test("8. 5xx retries with the same webhook-id; 401 is not retried and is logged with the full body", async () => {
  const a = mockFetch(503, 503, 201);
  const r = await sendLeadToSalesforge("contact", submitted, {}, { ...fast, fetch: a.f, settings: base() });
  assert.equal(r.delivered, true);
  assert.equal(a.calls.length, 3);
  assert.equal(new Set(a.calls.map((c) => c.headers["webhook-id"])).size, 1);
  const { l, lines } = logger();
  const b = mockFetch(401);
  const r2 = await sendLeadToSalesforge("contact", submitted, {}, { ...fast, fetch: b.f, settings: base(), logger: l });
  assert.equal(b.calls.length, 1);
  assert.equal(r2.delivered, false);
  const line = lines.find((x) => x.startsWith("Salesforge lead NOT delivered "))!;
  const rec = JSON.parse(line.slice("Salesforge lead NOT delivered ".length));
  assert.equal(rec.formId, "contact");
  assert.equal(rec.body.name, "Asha Rao");
});

test("9. Salesforge failing never throws, and the send was attempted", async () => {
  const a = mockFetch("throw");
  const r = await sendLeadToSalesforge("demo", submitted, {}, { ...fast, retries: 1, fetch: a.f, settings: base(), logger: logger().l });
  assert.equal(r.delivered, false);
  assert.equal(a.calls.length, 2);
});

test("409 counts as delivered", async () => {
  const a = mockFetch(409);
  assert.equal((await sendLeadToSalesforge("contact", submitted, {}, { ...fast, fetch: a.f, settings: base() })).delivered, true);
});

test("10. phone rules with a default country code", () => {
  assert.equal(normalizePhone("098765 43210", "+91"), "+919876543210");
  assert.equal(normalizePhone("0091 98765 43210", "+91"), "+919876543210");
  assert.equal(normalizePhone("+44 7700 900123", "+91"), "+447700900123");
  assert.equal(normalizePhone("919876543210", "+91"), "+919876543210");
  assert.equal(normalizePhone("98765 43210"), "9876543210");
});

/* ---------------- settings page ---------------- */
const ENV = { SALESFORGE_ENCRYPTION_KEY: "test-key-123" } as unknown as NodeJS.ProcessEnv;
const mk = (env: NodeJS.ProcessEnv = ENV, admin: string | null = "admin") => {
  const store = openStore(":memory:", env);
  return { store, deps: (send = {}) => ({ admin, store, env, logger: logger().l, send }) };
};

test("11. saved value wins over env var; cleared falls back to env", async () => {
  const env = { ...ENV, SALESFORGE_INBOUND_URL: "https://env.example/x" };
  const { store, deps } = mk(env);
  assert.equal(getSalesforgeSettings({ env, store }).listeners.default.url, "https://env.example/x");
  await handleAdminAction("save", { listeners: { default: { url: "https://saved.example/x" } } }, deps());
  assert.equal(getSalesforgeSettings({ env, store }).listeners.default.url, "https://saved.example/x"); // 15: no restart
  await handleAdminAction("clear", { listener: "default", field: "url" }, deps());
  assert.equal(getSalesforgeSettings({ env, store }).listeners.default.url, "https://env.example/x");
});

test("12. secrets are encrypted at rest, shown masked, and kept when the field is empty", async () => {
  const { store, deps } = mk();
  await handleAdminAction("save", { listeners: { default: { url: "https://s.example/x", secret: "whsec_SUPERSECRET1234" } } }, deps());
  assert.ok(!store.raw("listener.default.secret")!.includes("SUPERSECRET"));
  const view = await handleAdminAction("get", {}, deps());
  const text = JSON.stringify(view.json);
  assert.ok(!text.includes("SUPERSECRET"));
  assert.ok(text.includes("••••1234"));
  await handleAdminAction("save", { listeners: { default: { url: "https://s.example/y", secret: "" } } }, deps());
  assert.equal(getSalesforgeSettings({ env: ENV, store }).listeners.default.secret, "whsec_SUPERSECRET1234");
});

test("12b. http URLs are refused in production", async () => {
  const { deps } = mk({ ...ENV, NODE_ENV: "production" });
  const r = await handleAdminAction("save", { listeners: { default: { url: "http://x.example" } } }, deps());
  assert.equal(r.status, 422);
});

test("13. signed-out visitors are refused on every action", async () => {
  const { store, deps } = mk(ENV, null);
  for (const a of ["get", "save", "clear", "test", "resend"]) {
    assert.equal((await handleAdminAction(a, { id: "x", formId: "contact" }, deps())).status, 401, a);
  }
  assert.equal(store.all()["listener.default.url"], undefined);
});

test("14. a form switched off sends nothing; a form moved to a route uses that listener", async () => {
  const { store, deps } = mk();
  await handleAdminAction("save", { listeners: { default: { url: "https://s.example/d" } }, forms: { demo: { enabled: false } } }, deps());
  const a = mockFetch(201);
  const off = await sendLeadToSalesforge("demo", submitted, {}, { ...fast, fetch: a.f, env: ENV, store });
  assert.equal(a.calls.length, 0);
  assert.equal(off.skipped, true);
  const routed = { listeners: { default: { url: "https://s.example/d" }, BOOKING: { url: "https://s.example/b" } }, forms: { contact: { route: "BOOKING" } } };
  const b = mockFetch(201);
  await sendLeadToSalesforge("contact", submitted, {}, { ...fast, fetch: b.f, settings: routed });
  assert.equal(b.calls[0].url, "https://s.example/b");
});

test("16. resend sends the stored body unchanged and removes it once delivered", async () => {
  const { store, deps } = mk();
  await handleAdminAction("save", { listeners: { default: { url: "https://s.example/d" } } }, deps());
  const body = buildPayload("contact", SALESFORGE_FORMS.contact, submitted, {});
  const id = store.addUndelivered({ formId: "contact", listener: "default", status: 503, webhookId: `lead_${body.external_id}`, body });
  const bad = mockFetch(500);
  const r1 = await handleAdminAction("resend", { id }, deps({ fetch: bad.f }));
  assert.equal(r1.json.delivered, false);
  assert.ok(store.getUndelivered(id));
  const ok = mockFetch(201);
  const r2 = await handleAdminAction("resend", { id }, deps({ fetch: ok.f }));
  assert.equal(r2.json.delivered, true);
  assert.equal(ok.calls[0].body, JSON.stringify(body));
  assert.equal(ok.calls[0].headers["webhook-id"], `lead_${body.external_id}`);
  assert.equal(store.getUndelivered(id), null);
});

test("test lead: only the form's own fields, new phone each run", async () => {
  const a = makeTestSubmission("contact", { countryCode: "+91" });
  const b = makeTestSubmission("contact", { countryCode: "+91" });
  assert.notEqual(a.phone, b.phone);
  assert.equal(a.name, "Test Lead (contact)");
});
