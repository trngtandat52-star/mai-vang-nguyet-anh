import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/+$/, "");
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const bucket = "product-images";
const productsPath = path.join(root, "src", "data", "products.json");
const uploadsPath = path.join(root, "public", "uploads");
const mimeTypes = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

if (!supabaseUrl || !serviceKey) {
  throw new Error("Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local first.");
}

const products = JSON.parse(fs.readFileSync(productsPath, "utf8"));
if (!Array.isArray(products)) throw new Error("src/data/products.json must contain an array.");

const headers = {
  apikey: serviceKey,
  Authorization: `Bearer ${serviceKey}`,
};
const uploadedUrls = new Map();
if (fs.existsSync(uploadsPath)) {
  const files = fs.readdirSync(uploadsPath);
  for (const filename of files) {
    const extension = path.extname(filename).toLowerCase();
    const contentType = mimeTypes[extension];
    if (!contentType) continue;

    const objectName = `${Date.now()}_${randomUUID()}_${filename}`;
    const uploadResponse = await fetch(
      `${supabaseUrl}/storage/v1/object/${bucket}/${encodeURIComponent(objectName)}`,
      {
        method: "POST",
        headers: {
          ...headers,
          "Content-Type": contentType,
          "x-upsert": "false",
        },
        body: fs.readFileSync(path.join(uploadsPath, filename)),
      }
    );
    if (!uploadResponse.ok) {
      throw new Error(`Could not migrate ${filename}: ${await uploadResponse.text()}`);
    }

    uploadedUrls.set(
      `/uploads/${filename}`,
      `${supabaseUrl}/storage/v1/object/public/${bucket}/${encodeURIComponent(objectName)}`
    );
    console.log(`Migrated image: ${filename}`);
  }
}

function migrateImageUrl(url) {
  if (typeof url !== "string" || !url.startsWith("/uploads/")) return url;
  const migrated = uploadedUrls.get(url);
  if (!migrated) throw new Error(`Missing local upload referenced by a product: ${url}`);
  return migrated;
}

const migratedProducts = products.map((product) => ({
  ...product,
  image: migrateImageUrl(product.image),
  ...(Array.isArray(product.gallery)
    ? { gallery: product.gallery.map(migrateImageUrl) }
    : {}),
}));

const response = await fetch(`${supabaseUrl}/rest/v1/site_data?on_conflict=key`, {
  method: "POST",
  headers: {
    ...headers,
    "Content-Type": "application/json",
    Prefer: "resolution=merge-duplicates,return=minimal",
  },
  body: JSON.stringify([{
    key: "products",
    products: migratedProducts,
    updated_at: new Date().toISOString(),
  }]),
});
if (!response.ok) {
  throw new Error(`Could not import products: ${await response.text()}`);
}

console.log(`Imported ${migratedProducts.length} products into Supabase.`);
