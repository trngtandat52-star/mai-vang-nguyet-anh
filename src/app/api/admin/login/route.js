import { NextResponse } from "next/server";
import {
  createAdminSessionCookie,
  hasAdminCredentialsConfigured,
  isSameOriginRequest,
  isValidAdminPin,
} from "@/lib/server/adminAuth";

const attempts = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 10;

function getAttemptKey(request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ success: false, error: "Yêu cầu không hợp lệ." }, { status: 403 });
  }
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 1024) {
    return NextResponse.json({ success: false, error: "Thông tin đăng nhập quá dài." }, { status: 413 });
  }

  if (!hasAdminCredentialsConfigured()) {
    return NextResponse.json(
      { success: false, error: "Chưa cấu hình mật khẩu quản trị trên máy chủ." },
      { status: 503 }
    );
  }

  const now = Date.now();
  const attemptKey = getAttemptKey(request);
  const previous = attempts.get(attemptKey);
  if (previous && now - previous.startedAt < WINDOW_MS && previous.count >= MAX_ATTEMPTS) {
    return NextResponse.json(
      { success: false, error: "Bạn đã thử quá nhiều lần. Vui lòng đợi 10 phút rồi thử lại." },
      { status: 429 }
    );
  }
  if (attempts.size > 10000) attempts.clear();

  let pin;
  try {
    ({ pin } = await request.json());
  } catch {
    return NextResponse.json({ success: false, error: "Thông tin đăng nhập không hợp lệ." }, { status: 400 });
  }

  if (!isValidAdminPin(pin)) {
    const count = previous && now - previous.startedAt < WINDOW_MS ? previous.count + 1 : 1;
    attempts.set(attemptKey, { startedAt: previous?.startedAt || now, count });
    return NextResponse.json(
      { success: false, error: "Mật khẩu không chính xác." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  attempts.delete(attemptKey);
  try {
    return NextResponse.json(
      { success: true },
      {
        headers: {
          "Cache-Control": "no-store",
          "Set-Cookie": createAdminSessionCookie(),
        },
      }
    );
  } catch (error) {
    console.error("Could not create admin session:", error);
    return NextResponse.json(
      { success: false, error: "Không thể tạo phiên đăng nhập. Vui lòng kiểm tra cấu hình máy chủ." },
      { status: 503 }
    );
  }
}
