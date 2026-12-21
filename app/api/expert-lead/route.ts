import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Twigg has closed: nothing is collected or forwarded any more.
export async function POST() {
  return NextResponse.json(
    { ok: false, error: "Twigg has closed." },
    { status: 410 },
  );
}
