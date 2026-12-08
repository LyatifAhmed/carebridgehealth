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

function formatRecord(subject: string, text: string) {
  const record = JSON.parse(text) as Record<string, unknown>;
  const isContact = subject === "CareBridge contact request";
  const heading = isContact ? "New contact request — CareBridge Health" : "New treatment enquiry — CareBridge Health";
  const intro = isContact
    ? "A visitor has contacted CareBridge Health through the general contact form."
    : "A visitor has submitted a treatment-interest enquiry for demand assessment only. Do not forward this record to Turkish partners.";
  const labels: Record<string, string> = {
    leadId: "Enquiry reference",
    fullName: "Full name", name: "Name", email: "Email address",
    topic: "Enquiry topic", treatment: "Treatment interest",
    receivedAt: "Received at (UTC)", submittedAt: "Submitted at (UTC)",
    adultConfirmed: "Age 18+ confirmed", explicitConsent: "Explicit consent",
    disclaimerAccepted: "Disclaimer accepted", consentVersion: "Consent version",
    consentText: "Consent wording",
  };
  const order = ["leadId", "fullName", "name", "email", "topic", "treatment", "receivedAt", "submittedAt", "adultConfirmed", "explicitConsent", "disclaimerAccepted", "consentVersion", "consentText"];
  const escapeHtml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const keys = [...order.filter(key => Object.prototype.hasOwnProperty.call(record, key)), ...Object.keys(record).filter(key => !order.includes(key))];
  const rows = keys.map(key => {
    const value = record[key];
    return [Object.prototype.hasOwnProperty.call(labels, key) ? labels[key] : key, typeof value === "boolean" ? (value ? "Yes" : "No") : String(value ?? "")];
  });
  const footer = "Confidential — internal controller mailbox only.";
  return {
    text: [heading, intro, "", ...rows.map(([label, value]) => label + ": " + value), "", footer].join("\n"),
    html: '<div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#0f172a;max-width:760px;margin:0 auto">' +
      '<h2 style="margin:0 0 16px;color:#075f63">' + escapeHtml(heading) + '</h2>' +
      '<p style="margin:0 0 18px;color:#475569;font-size:14px">' + escapeHtml(intro) + '</p>' +
      '<table style="border-collapse:collapse;width:100%;font-size:14px"><tbody>' +
      rows.map(([label, value]) => '<tr><td style="padding:10px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:600;width:190px;vertical-align:top">' + escapeHtml(label) + '</td><td style="padding:10px 12px;border:1px solid #e2e8f0;vertical-align:top;white-space:pre-wrap;overflow-wrap:anywhere">' + escapeHtml(value) + '</td></tr>').join("") +
      '</tbody></table><p style="font-size:12px;color:#64748b;margin-top:18px">' + escapeHtml(footer) + '</p></div>',
  };
}

export async function storeControllerRecord(subject: string, text: string) {
  if (!enquiryStorageReady()) return false;
  const record = JSON.parse(text) as Record<string, unknown>;
  const replyTo = record.email;
  // Both enquiry routes validate the email; reject unsafe or multiple addresses here too.
  if (typeof replyTo !== "string" || replyTo.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(replyTo)) return false;
  const result = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: process.env.CONSULTATION_FROM_EMAIL!,
    to: controllerEmail(),
    replyTo,
    subject,
    ...formatRecord(subject, text),
  });
  return !result.error && !!result.data?.id;
}
