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

export async function storeControllerRecord(subject: string, text: string) {
  if (!enquiryStorageReady()) return false;
  const result = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: process.env.CONSULTATION_FROM_EMAIL!,
    to: controllerEmail(),
    subject,
    text,
  });
  return !result.error && !!result.data?.id;
}
