import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/server/adminAuth";

export async function GET(request) {
  return NextResponse.json(
    { authenticated: isAdminRequest(request) },
    { headers: { "Cache-Control": "no-store" } }
  );
}
