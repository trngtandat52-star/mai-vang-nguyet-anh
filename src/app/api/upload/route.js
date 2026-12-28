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

const MIME_TO_EXT = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/pjpeg": ".jpg",
  "image/jfif": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

const EXT_TO_MIME = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".jfif": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

const MAX_FILE_SIZE = 4 * 1024 * 1024;

function resolveImageMeta(file) {
  const rawType = (file.type || "").toLowerCase();
  if (MIME_TO_EXT[rawType]) {
    const ext = MIME_TO_EXT[rawType];
    const contentType = ext === ".jpg" ? "image/jpeg" : rawType;
    return { ext, contentType };
  }

  const fileExt = path.extname(file.name || "").toLowerCase();
  if (EXT_TO_MIME[fileExt]) {
    const contentType = EXT_TO_MIME[fileExt];
    const ext = contentType === "image/jpeg" ? ".jpg" : fileExt;
    return { ext, contentType };
  }

  if (rawType.startsWith("image/")) {
    return { ext: ".jpg", contentType: "image/jpeg" };
  }

  return null;
}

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
    if (!file || typeof file === "string") {
      return NextResponse.json(
        { success: false, error: "Không tìm thấy tệp ảnh hợp lệ." },
        { status: 400 }
      );
    }

    const meta = resolveImageMeta(file);
    if (!meta) {
      return NextResponse.json(
        { success: false, error: "Tệp tải lên không phải là hình ảnh hợp lệ." },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, error: "Ảnh sau khi nén vẫn lớn hơn 4 MB. Vui lòng thử ảnh khác." },
        { status: 413 }
      );
    }

    const filename = `mai_vang_${Date.now()}_${randomUUID()}${meta.ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    if (!process.env.VERCEL && !hasSupabaseConfiguration()) {
      const uploadDir = path.join(process.cwd(), "public", "uploads");
      fs.mkdirSync(uploadDir, { recursive: true });
      fs.writeFileSync(path.join(uploadDir, filename), buffer);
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
          "Content-Type": meta.contentType,
          "Cache-Control": "public, max-age=31536000, immutable",
          "x-upsert": "false",
        },
        body: buffer,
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
