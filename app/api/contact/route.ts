import { NextRequest, NextResponse } from "next/server";
import { storeControllerRecord } from "../../lib/enquiry-storage";
const topics = ["General enquiry", "Privacy / data request", "Withdraw consent", "Website feedback"];
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body || typeof body !== "object" || Object.keys(body).some(k => !["email", "topic", "website"].includes(k))) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    if (body.website) return NextResponse.json({ ok: true });
    if (typeof body.email !== "string" || body.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email) || !topics.includes(body.topic)) return NextResponse.json({ error: "Please check the required fields." }, { status: 400 });
    const ok = await storeControllerRecord("CareBridge contact request", JSON.stringify({ email: body.email, topic: body.topic, receivedAt: new Date().toISOString() }));
    return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Online contact is temporarily paused. Please use the postal address on our privacy policy." }, { status: 503 });
  } catch {
    return NextResponse.json({ error: "Unable to process your request." }, { status: 400 });
  }
}
