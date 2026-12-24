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

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

function listLocalImages(directory, prefix) {
  if (!fs.existsSync(directory)) return [];
  return fs
    .readdirSync(directory)
    .filter((name) => IMAGE_EXTENSIONS.has(path.extname(name).toLowerCase()))
    .map((name) => {
      const filePath = path.join(directory, name);
      const stats = fs.statSync(filePath);
      return {
        url: `${prefix}/${name}`,
        name,
        size: stats.size,
        mtime: stats.mtime.toISOString(),
      };
    })
    .sort((left, right) => right.mtime.localeCompare(left.mtime));
}

function isLocalDevelopment() {
  return !process.env.VERCEL && !hasSupabaseConfiguration();
}

export async function GET(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ success: false, error: "Cần đăng nhập quản trị." }, { status: 401 });
  }

  try {
    const builtin = listLocalImages(
      path.join(process.cwd(), "public", "images"),
      "/images"
    );

    if (isLocalDevelopment()) {
      const uploads = listLocalImages(
        path.join(process.cwd(), "public", "uploads"),
        "/uploads"
      );
      return NextResponse.json({ success: true, uploads, builtin });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { success: false, error: "Dịch vụ lưu trữ ảnh chưa được cấu hình." },
        { status: 503 }
      );
    }

    const response = await supabaseRequest(
      `/storage/v1/object/list/${PRODUCT_IMAGE_BUCKET}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prefix: "",
          limit: 1000,
          offset: 0,
          sortBy: { column: "created_at", order: "desc" },
        }),
      }
    );
    const objects = await response.json();
    const uploads = objects
      .filter((item) => item.name && IMAGE_EXTENSIONS.has(path.extname(item.name).toLowerCase()))
      .map((item) => ({
        url: getPublicStorageUrl(item.name),
        name: item.name,
        size: Number(item.metadata?.size || 0),
        mtime: item.updated_at || item.created_at || null,
      }));

    return NextResponse.json({ success: true, uploads, builtin });
  } catch (error) {
    console.error("Could not list product images:", error);
    return NextResponse.json(
      { success: false, error: "Không tải được thư viện ảnh." },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ success: false, error: "Cần đăng nhập quản trị." }, { status: 401 });
  }
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ success: false, error: "Yêu cầu không hợp lệ." }, { status: 403 });
  }

  try {
    const { url } = await request.json();
    if (typeof url !== "string") {
      return NextResponse.json({ success: false, error: "Đường dẫn ảnh không hợp lệ." }, { status: 400 });
    }

    if (isLocalDevelopment()) {
      if (!url.startsWith("/uploads/") || path.basename(url) !== url.slice("/uploads/".length)) {
        return NextResponse.json(
          { success: false, error: "Chỉ có thể xóa ảnh đã tải lên." },
          { status: 403 }
        );
      }
      const filePath = path.join(process.cwd(), "public", "uploads", path.basename(url));
      if (!fs.existsSync(filePath)) {
        return NextResponse.json({ success: false, error: "Không tìm thấy ảnh." }, { status: 404 });
      }
      fs.unlinkSync(filePath);
      return NextResponse.json({ success: true });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { success: false, error: "Dịch vụ lưu trữ ảnh chưa được cấu hình." },
        { status: 503 }
      );
    }

    const publicPrefix = getPublicStorageUrl("");
    if (!url.startsWith(publicPrefix)) {
      return NextResponse.json(
        { success: false, error: "Chỉ có thể xóa ảnh đã tải lên." },
        { status: 403 }
      );
    }
    const filename = decodeURIComponent(url.slice(publicPrefix.length));
    if (!filename || filename.includes("/") || filename === "." || filename === "..") {
      return NextResponse.json({ success: false, error: "Đường dẫn ảnh không hợp lệ." }, { status: 400 });
    }

    await supabaseRequest(`/storage/v1/object/${PRODUCT_IMAGE_BUCKET}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prefixes: [filename] }),
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Could not delete product image:", error);
    return NextResponse.json(
      { success: false, error: "Không xóa được ảnh. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}
