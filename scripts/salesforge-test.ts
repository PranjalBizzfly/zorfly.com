/**
 * Test-lead command (same sender and forms list as the site, no retries).
 *   npm run salesforge:test -- --form contact
 *   npm run salesforge:test -- --all
 *   npm run salesforge:test -- --resend lead.json     (a "NOT delivered" log line, or just its JSON)
 * Exit code 0 when every lead it sent was delivered, else 1.
 */
import fs from "node:fs";
import { SALESFORGE_FORMS } from "../src/lib/salesforge/forms";
import { makeTestSubmission } from "../src/lib/salesforge/admin";
import { deliverPayload, sendLeadToSalesforge } from "../src/lib/salesforge/sender";
import { getSalesforgeSettings } from "../src/lib/salesforge/settings";

const args = process.argv.slice(2);
const opt = (n: string) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const line = (r: { formId: string; listener: string | null; status: number | null; body: string }) =>
  console.log(`${r.formId} · ${r.listener ?? "no listener"} · ${r.status ?? "no answer"} · ${r.body}`);

async function main(): Promise<number> {
  const resendFile = opt("--resend");
  if (resendFile) {
    const text = fs.readFileSync(resendFile, "utf8");
    const json = JSON.parse(text.slice(text.indexOf("{")));
    const payload = (json.body ?? json) as Record<string, unknown>;
    const formId = String((payload.form as { id?: string } | undefined)?.id ?? json.formId ?? "");
    const r = await deliverPayload(formId, payload, { retries: 0, keepOnFailure: false });
    line(r);
    return r.delivered ? 0 : 1;
  }
  const ids = args.includes("--all") ? Object.keys(SALESFORGE_FORMS) : opt("--form") ? [opt("--form")!] : [];
  if (!ids.length) {
    console.error("Use --form <id>, --all or --resend <file>. Forms: " + Object.keys(SALESFORGE_FORMS).join(", "));
    return 1;
  }
  const settings = getSalesforgeSettings();
  let ok = true;
  for (const id of ids) {
    if (!SALESFORGE_FORMS[id]) { console.error(`Unknown form: ${id}`); ok = false; continue; }
    const submission = makeTestSubmission(id, { countryCode: settings.countryCode, siteName: "zorfly.com" });
    const r = await sendLeadToSalesforge(id, submission, {}, { retries: 0, keepOnFailure: false, settings });
    line(r);
    if (!r.delivered) ok = false;
  }
  return ok ? 0 : 1;
}

main().then((c) => process.exit(c));
