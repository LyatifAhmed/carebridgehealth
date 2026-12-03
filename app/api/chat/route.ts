import { NextResponse } from "next/server";

// Legacy clients cannot forward conversations to any external provider.
export async function POST() {
  return NextResponse.json({ reply: "Free-text chat is paused. Please use our general information pages. Do not share health or personal information here." }, { status: 410 });
}
