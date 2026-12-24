import { NextResponse } from "next/server";
import {
  clearAdminSessionCookie,
  isSameOriginRequest,
} from "@/lib/server/adminAuth";

export async function POST(request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ success: false, error: "Yêu cầu không hợp lệ." }, { status: 403 });
  }

  return NextResponse.json(
    { success: true },
    {
      headers: {
        "Cache-Control": "no-store",
        "Set-Cookie": clearAdminSessionCookie(),
      },
    }
  );
}
