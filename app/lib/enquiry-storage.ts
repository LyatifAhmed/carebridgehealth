import { Resend } from "resend";

// Production-only switch, enabled at the controller's direction.
// Use the existing controller mailbox; do not accept destinations from requests.
function controllerEmail() {
  return process.env.CAREBRIDGE_CONTROLLER_EMAIL || process.env.CONSULTATION_TO_EMAIL || "";
}

export function enquiryStorageReady() {
  return process.env.CAREBRIDGE_ENQUIRIES_ENABLED === "true" &&
    !!process.env.RESEND_API_KEY &&
    !!process.env.CONSULTATION_FROM_EMAIL &&
    /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(controllerEmail());
}

function formatRecord(text: string) {
  const record = JSON.parse(text) as Record<string, unknown>;
  const labels: Record<string, string> = {
    email: "Email", topic: "Topic", receivedAt: "Received at (UTC)",
    leadId: "Reference", submittedAt: "Submitted at (UTC)",
    fullName: "Full name", name: "Name", treatment: "Treatment interest",
    adultConfirmed: "Adult confirmed", explicitConsent: "Explicit consent",
    disclaimerAccepted: "Disclaimer accepted", consentVersion: "Consent version",
    consentText: "Consent text",
  };
  const escapeHtml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const rows = Object.entries(record).map(([key, value]) => [
    labels[key] || key,
    typeof value === "boolean" ? (value ? "Yes" : "No") : String(value ?? ""),
  ]);
  return {
    text: rows.map(([label, value]) => label + ": " + value).join("\n"),
    html: '<div style="font-family:Arial,sans-serif;color:#0f172a;max-width:760px;margin:auto"><h2>CareBridge Health — website enquiry</h2><table style="border-collapse:collapse;width:100%">' +
      rows.map(([label, value]) => '<tr><td style="padding:10px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:bold">' + escapeHtml(label) + '</td><td style="padding:10px;border:1px solid #e2e8f0;white-space:pre-wrap">' + escapeHtml(value) + '</td></tr>').join("") +
      '</table></div>',
  };
}

export async function storeControllerRecord(subject: string, text: string) {
  if (!enquiryStorageReady()) return false;
  const result = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: process.env.CONSULTATION_FROM_EMAIL!,
    to: controllerEmail(),
    subject,
    ...formatRecord(text),
  });
  return !result.error && !!result.data?.id;
}
