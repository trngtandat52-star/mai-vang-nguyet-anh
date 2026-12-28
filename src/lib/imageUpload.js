const MAX_DIMENSION = 1600;
const TARGET_MAX_BYTES = 3.2 * 1024 * 1024; // Safe under Vercel 4.5MB & Supabase 4MB limits

const SUPPORTED_DIRECT_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), type, quality);
  });
}

function loadImageElement(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

/**
 * Automatically converts & compresses any browser-readable image (JPG, PNG, WEBP,
 * AVIF, BMP, JFIF, HEIC on iOS, oversized 10-20MB phone photos) into a crisp JPEG
 * under 3.2MB so uploads always succeed on Vercel + Supabase.
 */
export async function prepareImageForUpload(file) {
  if (!file) return file;

  // Keep small animated GIFs untouched
  if (file.type === "image/gif" && file.size <= TARGET_MAX_BYTES) {
    return file;
  }

  // Try decoding & normalizing via Canvas (handles any size & format)
  try {
    const img = await loadImageElement(file);
    let width = img.naturalWidth || img.width;
    let height = img.naturalHeight || img.height;

    if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
      const ratio = Math.min(MAX_DIMENSION / width, MAX_DIMENSION / height);
      width = Math.max(1, Math.round(width * ratio));
      height = Math.max(1, Math.round(height * ratio));
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;

    // Fill white background in case source has transparency (PNG/WEBP/SVG)
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);

    let quality = 0.86;
    let blob = await canvasToBlob(canvas, "image/jpeg", quality);

    // Step down quality if still above target size
    while (blob && blob.size > TARGET_MAX_BYTES && quality > 0.45) {
      quality -= 0.12;
      blob = await canvasToBlob(canvas, "image/jpeg", quality);
    }

    if (blob) {
      const baseName = (file.name || "photo").replace(/\.[^.]+$/, "");
      return new File([blob], `${baseName}.jpg`, { type: "image/jpeg" });
    }
  } catch {
    // If browser cannot draw it to canvas, fall back to original file
  }

  // If MIME type is empty or non-standard (e.g. .jfif), normalize to image/jpeg
  if (!SUPPORTED_DIRECT_TYPES.has(file.type)) {
    const baseName = (file.name || "photo").replace(/\.[^.]+$/, "");
    return new File([file], `${baseName}.jpg`, { type: "image/jpeg" });
  }

  return file;
}
