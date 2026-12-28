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

const DEFAULT_BANNERS = [
  {
    slot: 1,
    src: "/images/hero_garden.jpg",
    alt: "Vườn Mai Vàng Nguyệt Ánh tại Chợ Lách, Bến Tre",
  },
  {
    slot: 2,
    src: "/images/mai_tet_livingroom.jpg",
    alt: "Mai vàng nở rực rỡ chưng Tết",
  },
  {
    slot: 3,
    src: "/images/mai_ancient.jpg",
    alt: "Mai vàng bonsai tuyển chọn tại vườn",
  },
];

const IMAGE_TYPES = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/pjpeg": ".jpg",
  "image/jfif": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};
const MAX_FILE_SIZE = 4 * 1024 * 1024;

function resolveBannerImageMeta(file) {
  const rawType = (file.type || "").toLowerCase();
  if (IMAGE_TYPES[rawType]) {
    const ext = IMAGE_TYPES[rawType];
    return { ext, contentType: ext === ".jpg" ? "image/jpeg" : rawType };
  }
  const fileExt = path.extname(file.name || "").toLowerCase();
  if ([".jpg", ".jpeg", ".jfif"].includes(fileExt)) {
    return { ext: ".jpg", contentType: "image/jpeg" };
  }
  if (fileExt === ".png") return { ext: ".png", contentType: "image/png" };
  if (fileExt === ".webp") return { ext: ".webp", contentType: "image/webp" };
  if (fileExt === ".gif") return { ext: ".gif", contentType: "image/gif" };
  if (rawType.startsWith("image/")) {
    return { ext: ".jpg", contentType: "image/jpeg" };
  }
  return null;
}
const localBannersFile = path.join(process.cwd(), "src", "data", "banners.json");

function isLocalMode() {
  return !process.env.VERCEL && !hasSupabaseConfiguration();
}

function readLocalBanners() {
  try {
    if (fs.existsSync(localBannersFile)) {
      const parsed = JSON.parse(fs.readFileSync(localBannersFile, "utf8"));
      if (Array.isArray(parsed)) {
        return DEFAULT_BANNERS.map((def) => {
          const custom = parsed.find((item) => Number(item.slot) === def.slot && item.src);
          return custom
            ? { ...def, src: custom.src, isCustom: custom.src !== def.src }
            : { ...def, isCustom: false };
        });
      }
    }
  } catch (err) {
    console.error("Error reading local banners.json:", err);
  }
  return DEFAULT_BANNERS.map((def) => ({ ...def, isCustom: false }));
}

async function listSupabaseBannerObjects() {
  const response = await supabaseRequest(
    `/storage/v1/object/list/${PRODUCT_IMAGE_BUCKET}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prefix: "banners",
        limit: 100,
        offset: 0,
        sortBy: { column: "created_at", order: "desc" },
      }),
    }
  );
  const objects = await response.json();
  return Array.isArray(objects) ? objects : [];
}

async function readSupabaseBanners() {
  const objects = await listSupabaseBannerObjects();
  return DEFAULT_BANNERS.map((def) => {
    const prefix = `slide-${def.slot}_`;
    const match = objects.find(
      (obj) => typeof obj?.name === "string" && obj.name.startsWith(prefix)
    );
    if (match) {
      return {
        ...def,
        src: getPublicStorageUrl(`banners/${match.name}`),
        isCustom: true,
      };
    }
    return { ...def, isCustom: false };
  });
}

export async function GET() {
  try {
    if (isLocalMode()) {
      return NextResponse.json(
        { success: true, banners: readLocalBanners() },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          success: true,
          banners: DEFAULT_BANNERS.map((def) => ({ ...def, isCustom: false })),
        },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    const banners = await readSupabaseBanners();
    return NextResponse.json(
      { success: true, banners },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Could not load banners:", error);
    return NextResponse.json(
      {
        success: true,
        banners: DEFAULT_BANNERS.map((def) => ({ ...def, isCustom: false })),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function POST(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json(
      { success: false, error: "Bạn cần đăng nhập quản trị để đổi ảnh bìa." },
      { status: 401 }
    );
  }
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ success: false, error: "Yêu cầu không hợp lệ." }, { status: 403 });
  }

  try {
    const formData = await request.formData();
    const slot = Number(formData.get("slot"));
    const file = formData.get("file");

    if (![1, 2, 3].includes(slot)) {
      return NextResponse.json(
        { success: false, error: "Vị trí ảnh bìa không hợp lệ (chỉ từ 1 đến 3)." },
        { status: 400 }
      );
    }
    const meta = file && typeof file !== "string" ? resolveBannerImageMeta(file) : null;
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

    const ext = meta.ext;
    const buffer = Buffer.from(await file.arrayBuffer());

    if (isLocalMode()) {
      const filename = `banner_slide-${slot}_${Date.now()}_${randomUUID().slice(0, 8)}${ext}`;
      const uploadDir = path.join(process.cwd(), "public", "uploads");
      fs.mkdirSync(uploadDir, { recursive: true });
      fs.writeFileSync(path.join(uploadDir, filename), buffer);

      const url = `/uploads/${filename}`;
      const current = readLocalBanners().map((item) =>
        item.slot === slot ? { ...item, src: url, isCustom: true } : item
      );
      fs.writeFileSync(localBannersFile, JSON.stringify(current, null, 2), "utf8");
      return NextResponse.json({ success: true, url, banners: current });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { success: false, error: "Dịch vụ lưu trữ ảnh chưa được cấu hình." },
        { status: 503 }
      );
    }

    // Delete old banner image(s) for this slot if any
    const existing = await listSupabaseBannerObjects();
    const oldFiles = existing
      .filter((obj) => typeof obj?.name === "string" && obj.name.startsWith(`slide-${slot}_`))
      .map((obj) => `banners/${obj.name}`);

    const objectName = `banners/slide-${slot}_${Date.now()}_${randomUUID().slice(0, 8)}${ext}`;
    await supabaseRequest(
      `/storage/v1/object/${PRODUCT_IMAGE_BUCKET}/${objectName}`,
      {
        method: "POST",
        headers: {
          "Content-Type": meta.contentType,
          "x-upsert": "true",
        },
        body: buffer,
      }
    );

    if (oldFiles.length > 0) {
      await supabaseRequest(`/storage/v1/object/${PRODUCT_IMAGE_BUCKET}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prefixes: oldFiles }),
      }).catch(() => {});
    }

    const banners = await readSupabaseBanners();
    return NextResponse.json({
      success: true,
      url: getPublicStorageUrl(objectName),
      banners,
    });
  } catch (error) {
    console.error("Error updating banner:", error);
    return NextResponse.json(
      { success: false, error: "Không lưu được ảnh bìa. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json(
      { success: false, error: "Bạn cần đăng nhập quản trị." },
      { status: 401 }
    );
  }
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ success: false, error: "Yêu cầu không hợp lệ." }, { status: 403 });
  }

  try {
    const { slot } = await request.json();
    const slotNum = Number(slot);
    if (![1, 2, 3].includes(slotNum)) {
      return NextResponse.json({ success: false, error: "Vị trí ảnh bìa không hợp lệ." }, { status: 400 });
    }

    if (isLocalMode()) {
      const def = DEFAULT_BANNERS.find((b) => b.slot === slotNum);
      const current = readLocalBanners().map((item) =>
        item.slot === slotNum ? { ...def, isCustom: false } : item
      );
      fs.writeFileSync(localBannersFile, JSON.stringify(current, null, 2), "utf8");
      return NextResponse.json({ success: true, banners: current });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { success: false, error: "Dịch vụ lưu trữ ảnh chưa được cấu hình." },
        { status: 503 }
      );
    }

    const existing = await listSupabaseBannerObjects();
    const toDelete = existing
      .filter((obj) => typeof obj?.name === "string" && obj.name.startsWith(`slide-${slotNum}_`))
      .map((obj) => `banners/${obj.name}`);

    if (toDelete.length > 0) {
      await supabaseRequest(`/storage/v1/object/${PRODUCT_IMAGE_BUCKET}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prefixes: toDelete }),
      });
    }

    const banners = await readSupabaseBanners();
    return NextResponse.json({ success: true, banners });
  } catch (error) {
    console.error("Error resetting banner:", error);
    return NextResponse.json(
      { success: false, error: "Không đặt lại được ảnh bìa." },
      { status: 500 }
    );
  }
}
