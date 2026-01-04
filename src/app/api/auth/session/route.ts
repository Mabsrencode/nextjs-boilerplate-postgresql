import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    return NextResponse.json(session ?? null, { status: 200 });
  } catch (err) {
    console.error("/api/auth/session error:", err);
    return NextResponse.json(null, { status: 500 });
  }
}
