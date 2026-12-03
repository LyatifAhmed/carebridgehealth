import { Resend } from "resend";

// Enable only after documenting processor contracts, transfer safeguards,
// UK controller-only mailbox access, forwarding rules and retention/deletion.
export function enquiryStorageReady() {
  return process.env.CAREBRIDGE_STORAGE_APPROVED === "true" &&
    !!process.env.RESEND_API_KEY &&
    !!process.env.CAREBRIDGE_CONTROLLER_EMAIL &&
    !!process.env.CONSULTATION_FROM_EMAIL &&
    /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(process.env.CAREBRIDGE_CONTROLLER_EMAIL);
}

export async function storeControllerRecord(subject: string, text: string) {
  if (!enquiryStorageReady()) return false;
  const result = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: process.env.CONSULTATION_FROM_EMAIL!,
    to: process.env.CAREBRIDGE_CONTROLLER_EMAIL!,
    subject,
    text,
  });
  return !result.error && !!result.data?.id;
}
