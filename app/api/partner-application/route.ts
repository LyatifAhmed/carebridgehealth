import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ error: "Partner applications are temporarily closed." }, { status: 403 });
}
