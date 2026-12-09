const B = process.env.AMA_TEST_URL ?? "http://localhost:3000";
const PW = process.env.AMA_ADMIN_PASSWORD;
if (!PW) { console.error("Set AMA_ADMIN_PASSWORD (same value the server uses) and optionally AMA_TEST_URL."); process.exit(2); }
// Usage: AMA_ADMIN_PASSWORD=... AMA_TEST_URL=http://localhost:3000 node scripts/ama-e2e.mjs
// Creates and deletes its own test questions; use against a dev/staging database.
let fails = 0;
const check = (name, cond, extra = "") => { console.log(cond ? "PASS" : "FAIL", name, cond ? "" : extra); if (!cond) fails++; };
const IP = `10.${Math.floor(Math.random()*250)}.${Math.floor(Math.random()*250)}.${Math.floor(Math.random()*250)}`;
const J = { "Content-Type": "application/json", "x-forwarded-for": IP };
const post = (u, b, h = {}) => fetch(B + u, { method: "POST", headers: { ...J, ...h }, body: JSON.stringify(b) });

// pages
for (const p of ["/", "/ama", "/admin/ama"]) check("GET " + p, (await fetch(B + p)).status === 200);
const home = await (await fetch(B + "/")).text();
check("home has AMA CTA -> /ama#ask", home.includes('href="/ama#ask"') && home.includes("Ask Your Question"));
const adminHtml = await (await fetch(B + "/admin/ama")).text();
check("admin page unauth shows only login", adminHtml.includes("AMA admin") && !adminHtml.includes("Question details"));
check("admin page noindex", /name="robots" content="noindex/.test(adminHtml));

// unauth admin
for (const [m, u] of [["GET", "/api/ama/admin/questions"], ["PATCH", "/api/ama/admin/questions/00000000-0000-0000-0000-000000000000"], ["DELETE", "/api/ama/admin/questions/00000000-0000-0000-0000-000000000000"], ["POST", "/api/ama/admin/questions/bulk"]])
  check(`unauth ${m} ${u} -> 401`, (await fetch(B + u, { method: m, headers: J, body: m === "GET" || m === "DELETE" ? undefined : "{}" })).status === 401);
check("forged cookie rejected", (await fetch(B + "/api/ama/admin/questions", { headers: { cookie: "ama_admin=abc.def" } })).status === 401);

// validation
let r = await post("/api/ama/questions", { question: "short", category: "x" });
check("validation 422", r.status === 422 && (await r.json()).fields.question);
r = await fetch(B + "/api/ama/questions", { method: "POST", headers: { "x-forwarded-for": IP }, body: "{}" });
check("non-json content-type 415", r.status === 415);
r = await post("/api/ama/questions", { question: "Cross-site attempt here please", category: "Other" }, { Origin: "https://evil.example" });
check("cross-origin rejected 403", r.status === 403);
r = await post("/api/ama/questions", { question: "x".repeat(1001), category: "Other" });
check("over-long question 422", r.status === 422);

// submit
const tag = Date.now();
r = await post("/api/ama/questions", { question: `How did you start your first business ${tag}? <script>alert(1)</script>`, category: "Business & Entrepreneurship", name: "Asha Rao", email: "asha@example.com", anonymous: false });
check("submit named 201", r.status === 201, await r.text());
r = await post("/api/ama/questions", { question: `Best career advice for juniors ${tag}?`, category: "Career & Growth", name: "Secret Person", email: "secret@example.com", anonymous: true });
check("submit anonymous 201", r.status === 201);
r = await post("/api/ama/questions", { question: `Best career advice for juniors ${tag}?`, category: "Career & Growth", anonymous: true });
check("duplicate reported as ok", r.status === 201);
r = await post("/api/ama/questions", { question: "Bot submission should be dropped", category: "Other", website: "http://spam" });
check("honeypot returns ok", r.status === 200);

// public sees nothing yet
let pub = await (await fetch(B + "/api/ama/questions")).json();
check("nothing public before publishing", pub.total === 0 && !pub.items.length);

// admin login
r = await post("/api/ama/admin/login", { password: "wrong-password" });
check("bad password 401", r.status === 401);
r = await post("/api/ama/admin/login", { password: PW });
check("login ok", r.status === 200);
const setCookie = r.headers.get("set-cookie") ?? "";
check("cookie httpOnly+SameSite=strict", /HttpOnly/i.test(setCookie) && /SameSite=strict/i.test(setCookie));
const cookie = setCookie.split(";")[0];
const A = { cookie };
const adm = async (u, m = "GET", b) => { const x = await fetch(B + u, { method: m, headers: { ...J, ...A }, body: b ? JSON.stringify(b) : undefined }); return { s: x.status, j: await x.json().catch(() => ({})) }; };

let list = await adm(`/api/ama/admin/questions?q=${tag}`);
check("admin sees both (2) w/ search", list.j.total === 2, JSON.stringify(list.j.total));
const named = list.j.items.find((i) => !i.isAnonymous);
const anon = list.j.items.find((i) => i.isAnonymous);
check("named stored; script tag stripped", named.name === "Asha Rao" && !named.question.includes("<script>") && named.status === "pending");
check("anonymous: name/email NOT stored", anon.name === null && anon.email === null);

// workflow rules
let x = await adm(`/api/ama/admin/questions/${named.id}`, "PATCH", { action: "publish" });
check("cannot publish pending (409)", x.s === 409);
x = await adm(`/api/ama/admin/questions/${named.id}`, "PATCH", { action: "shortlist" });
check("shortlist -> status shortlisted", x.j.item.status === "shortlisted" && x.j.item.shortlisted);
check("shortlisted filter", (await adm(`/api/ama/admin/questions?shortlisted=1&q=${tag}`)).j.total === 1);
x = await adm(`/api/ama/admin/questions/${named.id}`, "PATCH", { action: "status", status: "approved" });
check("approve", x.j.item.status === "approved");
x = await adm(`/api/ama/admin/questions/${named.id}`, "PATCH", { action: "publish" });
check("cannot publish without answer (409)", x.s === 409);
x = await adm(`/api/ama/admin/questions/${named.id}`, "PATCH", { action: "save_answer", answer: "I started it with <b>savings</b> and a friend.\n\nStart small." });
check("save draft keeps status, strips html", x.j.item.status === "approved" && x.j.item.answer.startsWith("I started it with savings"));
check("draft not public", (await (await fetch(B + "/api/ama/questions")).json()).total === 0);
x = await adm(`/api/ama/admin/questions/${named.id}`, "PATCH", { action: "save_answer", answer: x.j.item.answer, markAnswered: true });
check("mark answered", x.j.item.status === "answered");
x = await adm(`/api/ama/admin/questions/${named.id}`, "PATCH", { action: "publish" });
check("publish", x.s === 200 && x.j.item.published && x.j.item.publishedAt);
x = await adm(`/api/ama/admin/questions/${named.id}`, "PATCH", { action: "save_answer", answer: "edit while live" });
check("cannot edit while published (409)", x.s === 409);

pub = await (await fetch(B + "/api/ama/questions")).json();
check("public sees exactly 1", pub.total === 1);
check("named but name not approved => Anonymous", pub.items[0].author === "Anonymous");
check("public item has no private fields", !("email" in pub.items[0]) && !("name" in pub.items[0]) && !("status" in pub.items[0]));
check("public JSON has no email anywhere", !JSON.stringify(pub).includes("asha@example.com"));
x = await adm(`/api/ama/admin/questions/${named.id}`, "PATCH", { action: "unpublish" });
x = await adm(`/api/ama/admin/questions/${named.id}`, "PATCH", { action: "show_name", value: true });
check("approve showing name", x.j.item.showName);
x = await adm(`/api/ama/admin/questions/${named.id}`, "PATCH", { action: "publish" });
pub = await (await fetch(B + "/api/ama/questions")).json();
check("name now displayed", pub.items[0].author === "Asha Rao");
x = await adm(`/api/ama/admin/questions/${anon.id}`, "PATCH", { action: "show_name", value: true });
check("cannot show name of anonymous (409)", x.s === 409);

// public search + category + pagination
check("public search hit", (await (await fetch(B + "/api/ama/questions?q=savings")).json()).total === 1);
check("public search miss", (await (await fetch(B + "/api/ama/questions?q=zzzqqq")).json()).total === 0);
check("public category filter", (await (await fetch(B + "/api/ama/questions?category=" + encodeURIComponent("Business & Entrepreneurship"))).json()).total === 1);
check("public wrong category", (await (await fetch(B + "/api/ama/questions?category=Other")).json()).total === 0);
check("SQL-ish input harmless", (await fetch(B + "/api/ama/questions?q=" + encodeURIComponent("' OR 1=1 --"))).status === 200);
check("LIKE wildcard escaped", (await (await fetch(B + "/api/ama/questions?q=%25")).json()).total === 0);

// SSR contains published content (crawlable) and JSON-LD
const ama = await (await fetch(B + "/ama")).text();
check("/ama SSR includes published answer + FAQPage", ama.includes("Start small") && ama.includes("FAQPage"));
check("/ama SSR leaks no email/unpublished", !ama.includes("asha@example.com") && !ama.includes("Best career advice for juniors"));

// bulk
x = await adm("/api/ama/admin/questions/bulk", "POST", { ids: [anon.id], action: "shortlist" });
check("bulk shortlist", x.j.done === 1);
x = await adm("/api/ama/admin/questions/bulk", "POST", { ids: [anon.id], action: "status", status: "published" });
check("bulk publish refused", x.j.done === 0 && x.j.failed.length === 1);
x = await adm("/api/ama/admin/questions/bulk", "POST", { ids: [anon.id], action: "status", status: "rejected" });
check("bulk status reject", x.j.done === 1);
x = await adm("/api/ama/admin/questions/bulk", "POST", { ids: [anon.id], action: "status", status: "archived" });
check("bulk archive", x.j.done === 1);
check("status filter archived", (await adm(`/api/ama/admin/questions?status=archived&q=${tag}`)).j.total === 1);
check("sort asc works", (await adm(`/api/ama/admin/questions?sort=asc&q=${tag}`)).s === 200);
x = await adm("/api/ama/admin/questions/bulk", "POST", { ids: [anon.id], action: "delete" });
check("bulk delete", x.j.done === 1);
x = await adm(`/api/ama/admin/questions/${named.id}`, "DELETE");
check("delete published", x.s === 200 && (await (await fetch(B + "/api/ama/questions")).json()).total === 0);

// admin cross-origin write rejected
r = await fetch(B + "/api/ama/admin/questions/bulk", { method: "POST", headers: { ...J, ...A, Origin: "https://evil.example" }, body: JSON.stringify({ ids: [], action: "delete" }) });
check("admin cross-origin write 403", r.status === 403);

// rate limit (3 / 10 min per IP; we already used 4 successful-path calls)
let limited = false;
for (let i = 0; i < 4 && !limited; i++) { const q = await post("/api/ama/questions", { question: `Rate limit probe number ${i} ${tag}`, category: "Other" }); limited = q.status === 429 && !!q.headers.get("retry-after"); }
check("submission rate limited (429 + Retry-After)", limited);

// login rate limit
let loginLimited = false;
for (let i = 0; i < 8 && !loginLimited; i++) loginLimited = (await post("/api/ama/admin/login", { password: "nope" + i })).status === 429;
check("login rate limited", loginLimited);

// logout
console.log(fails ? `\n${fails} FAILED` : "\nALL PASSED");
process.exit(fails ? 1 : 0);
