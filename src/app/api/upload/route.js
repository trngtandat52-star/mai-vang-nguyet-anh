import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { isAdminRequest, isSameOriginRequest } from "@/lib/server/adminAuth";
import {
  getPublicStorageUrl,
  hasSupabaseConfiguration,
  isSupabaseConfigured,
  PRODUCT_IMAGE_BUCKET,
  supabaseRequest,
} from "@/lib/server/supabase";

const IMAGE_TYPES = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};
const MAX_FILE_SIZE = 4 * 1024 * 1024;

export async function POST(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json(
      { success: false, error: "Bạn cần đăng nhập quản trị để tải ảnh lên." },
      { status: 401 }
    );
  }
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ success: false, error: "Yêu cầu không hợp lệ." }, { status: 403 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!file || typeof file === "string" || !IMAGE_TYPES[file.type]) {
      return NextResponse.json(
        { success: false, error: "Chỉ hỗ trợ ảnh JPG, PNG, WEBP hoặc GIF." },
        { status: 400 }
      );
    }
    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, error: "Ảnh phải có dung lượng từ 1 byte đến 4 MB." },
        { status: 413 }
      );
    }

    const filename = `mai_vang_${Date.now()}_${randomUUID()}${IMAGE_TYPES[file.type]}`;
    if (!process.env.VERCEL && !hasSupabaseConfiguration()) {
      const uploadDir = path.join(process.cwd(), "public", "uploads");
      fs.mkdirSync(uploadDir, { recursive: true });
      fs.writeFileSync(
        path.join(uploadDir, filename),
        Buffer.from(await file.arrayBuffer())
      );
      return NextResponse.json({ success: true, url: `/uploads/${filename}` });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { success: false, error: "Dịch vụ lưu trữ ảnh chưa được cấu hình." },
        { status: 503 }
      );
    }

    await supabaseRequest(
      `/storage/v1/object/${PRODUCT_IMAGE_BUCKET}/${encodeURIComponent(filename)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": file.type,
          "Cache-Control": "public, max-age=31536000, immutable",
          "x-upsert": "false",
        },
        body: Buffer.from(await file.arrayBuffer()),
      }
    );

    return NextResponse.json({
      success: true,
      url: getPublicStorageUrl(filename),
    });
  } catch (error) {
    console.error("Could not upload product image:", error);
    return NextResponse.json(
      { success: false, error: "Không tải được ảnh lên. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}
