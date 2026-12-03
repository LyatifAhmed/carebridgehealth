import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { CONSENT_TEXT, CONSENT_VERSION, validateEnquiry } from "../../lib/consent";
import { enquiryStorageReady, storeControllerRecord } from "../../lib/enquiry-storage";

export async function POST(req: NextRequest) {
  try {
    const data = validateEnquiry(await req.json());
    if (!data) return NextResponse.json({ error: "Please check the required fields and explicit consent." }, { status: 400 });
    if (!enquiryStorageReady()) return NextResponse.json({ error: "Enquiries are temporarily paused." }, { status: 503 });
    const leadId = randomUUID();
    const submittedAt = new Date().toISOString();
    const record = { leadId, submittedAt, ...data, adultConfirmed: true, explicitConsent: true, disclaimerAccepted: true, consentVersion: CONSENT_VERSION, consentText: CONSENT_TEXT };
    if (!await storeControllerRecord("CareBridge enquiry record", JSON.stringify(record))) {
      return NextResponse.json({ error: "Unable to record your enquiry." }, { status: 503 });
    }
    return NextResponse.json({ success: true, leadId }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Unable to process your enquiry." }, { status: 400 });
  }
}
