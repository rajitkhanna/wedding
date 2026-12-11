/**
 * Sends the post-wedding thank-you email to everyone who came.
 *
 * Audience = guest parties with at least one invitee attending an event,
 * minus parties the planner's list no longer includes (dropped out after
 * RSVPing: Saarth Shah, Krishnamurti Tanniru).
 *
 * Each address gets its own copy (no shared To: line).
 *
 * Usage:
 *   bun scripts/send-thank-you.ts --dry-run   # list recipients, send nothing
 *   bun scripts/send-thank-you.ts --draft     # one email to Rajit
 *   bun scripts/send-thank-you.ts --send      # everyone
 */
export {};

import { init } from "@instantdb/admin";
import { Resend } from "resend";
import { render } from "@react-email/render";
import { ThankYouEmail } from "@/emails/ThankYouEmail";
import { cld } from "@/lib/cloudflare";
import { guestRecipientEmails } from "@/lib/recipients";
import * as React from "react";

const APP_ID = process.env.NEXT_PUBLIC_INSTANT_APP_ID!;
const ADMIN_TOKEN = process.env.INSTANT_ADMIN_TOKEN!;
const RESEND_API_KEY = process.env.RESEND_API_KEY!;
const EMAIL_FROM =
  process.env.EMAIL_FROM ?? "Meghana & Rajit <hi@meghanarajit.com>";
const REPLY_TO = "hi@meghanarajit.com";
const DRAFT_TO = "rajitskhanna@gmail.com";

if (!APP_ID || !ADMIN_TOKEN || !RESEND_API_KEY) {
  console.error(
    "Missing env vars: NEXT_PUBLIC_INSTANT_APP_ID, INSTANT_ADMIN_TOKEN, RESEND_API_KEY",
  );
  process.exit(1);
}

const isDraft = process.argv.includes("--draft");
const isSend = process.argv.includes("--send");
const isDryRun = process.argv.includes("--dry-run");

if (!isDraft && !isSend && !isDryRun) {
  console.error("Pass --dry-run, --draft, or --send");
  process.exit(1);
}

/** Parties who RSVP'd yes but dropped out — absent from the planner's list. */
const EXCLUDED_PARTIES = new Set(["saarth shah", "krishnamurti tanniru"]);

const db = init({ appId: APP_ID, adminToken: ADMIN_TOKEN });
const resend = new Resend(RESEND_API_KEY);

const result = await db.query({
  guests: {
    invitees: { attendingEvents: {}, $: { fields: ["name"] } },
    $: { fields: ["id", "name", "email", "contactEmail", "code"] },
  },
});
const guests: any[] = (result as any).guests ?? [];

const attending = guests.filter(
  (g) =>
    (g.invitees ?? []).some((i: any) => (i.attendingEvents ?? []).length > 0) &&
    !EXCLUDED_PARTIES.has(String(g.name).toLowerCase().trim()),
);

const reachable = attending.filter((g) => guestRecipientEmails([g]).length > 0);
const unreachable = attending.filter(
  (g) => guestRecipientEmails([g]).length === 0,
);

const seen = new Set<string>();
const emails: string[] = [];
for (const g of reachable) {
  for (const addr of guestRecipientEmails([g])) {
    const key = addr.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    emails.push(addr);
  }
}

console.log(
  `${guests.length} parties · ${attending.length} attended · ${emails.length} addresses`,
);
if (unreachable.length) {
  console.log(
    `No real email (skipped): ${unreachable.map((g: any) => g.name).join(", ")}`,
  );
}

if (isDryRun) {
  for (const email of emails) console.log(`  ${email}`);
  console.log(`\n${emails.length} addresses total.`);
  process.exit(0);
}

const filesResult = await db.query({ $files: {} });
const allFiles: any[] = (filesResult as any).$files ?? [];
/** Top of the email: the two of you on the Boston waterfront. */
const HERO_PATH = "hero/thank-you-night.jpg";
/** Bottom row, side by side. */
const FOOTER_PATHS = [
  "hero/thank-you-garden.jpg",
  "hero/thank-you-ceremony.jpg",
];
/** Used when there is only one footer photo. */
const FOOTER_WIDE_PATH = "hero/thank-you-night-wide.jpg";

function imageUrl(path: string, width: number) {
  const file = allFiles.find((f: any) => f.path === path);
  if (!file) {
    console.error(`Missing $files image: ${path}`);
    process.exit(1);
  }
  return cld(file.url, { width, quality: 85 });
}

const heroUrl = imageUrl(HERO_PATH, 1200);
const footerUrls = FOOTER_PATHS.map((p) => imageUrl(p, 600));
const footerWideUrl = FOOTER_WIDE_PATH
  ? imageUrl(FOOTER_WIDE_PATH, 1200)
  : undefined;

const subject = "Thank you — Meghana & Rajit";
const html = await render(
  React.createElement(ThankYouEmail, { heroUrl, footerUrls, footerWideUrl }),
);

if (isDraft) {
  await resend.emails.send({
    from: EMAIL_FROM,
    to: [DRAFT_TO],
    subject: `[DRAFT] ${subject}`,
    html,
    replyTo: REPLY_TO,
  });
  console.log(`Draft sent to ${DRAFT_TO}`);
  process.exit(0);
}

let sent = 0;
let failed = 0;
for (const email of emails) {
  process.stdout.write(`  ${email}… `);
  const { error } = await resend.emails.send({
    from: EMAIL_FROM,
    to: [email],
    subject,
    html,
    replyTo: REPLY_TO,
  });
  if (error) {
    console.log(`✗ ${error.message}`);
    failed++;
  } else {
    console.log("✓");
    sent++;
  }
  // Resend caps ~2 req/sec.
  await new Promise((r) => setTimeout(r, 600));
}

console.log(`\nDone: ${sent} sent, ${failed} failed`);
