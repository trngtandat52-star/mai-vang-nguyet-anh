import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import {
  hasSupabaseConfiguration,
  isSupabaseConfigured,
  supabaseRequest,
} from "@/lib/server/supabase";
import {
  getMySqlProducts,
  isMySqlConfigured,
  saveMySqlProducts,
} from "@/lib/server/mysql";
import { isAdminRequest, isSameOriginRequest } from "@/lib/server/adminAuth";

const dataFilePath = path.join(process.cwd(), "src", "data", "products.json");

function getLocalProducts() {
  if (!fs.existsSync(dataFilePath)) return [];
  const parsed = JSON.parse(fs.readFileSync(dataFilePath, "utf8"));
  if (!Array.isArray(parsed)) throw new Error("products.json must contain an array.");
  return parsed;
}

function isLocalDevelopment() {
  return !process.env.VERCEL && !hasSupabaseConfiguration() && !isMySqlConfigured();
}

export async function GET() {
  try {
    if (isMySqlConfigured()) {
      const products = await getMySqlProducts();
      return NextResponse.json(
        { success: true, products, source: "mysql" },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    if (isLocalDevelopment()) {
      return NextResponse.json(
        { success: true, products: getLocalProducts(), source: "local-json" },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { success: false, error: "Dịch vụ lưu trữ dữ liệu chưa được cấu hình." },
        { status: 503, headers: { "Cache-Control": "no-store" } }
      );
    }

    const response = await supabaseRequest(
      "/rest/v1/site_data?key=eq.products&select=products&limit=1"
    );
    const rows = await response.json();
    const products = rows[0]?.products ?? [];
    if (!Array.isArray(products)) throw new Error("Supabase returned invalid products data.");

    return NextResponse.json(
      { success: true, products, source: "supabase" },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Could not load products:", error);
    return NextResponse.json(
      { success: false, error: "Không tải được danh sách sản phẩm." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function POST(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json(
      { success: false, error: "Bạn cần đăng nhập quản trị để lưu sản phẩm." },
      { status: 401 }
    );
  }
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ success: false, error: "Yêu cầu không hợp lệ." }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { products } = body;
    if (!Array.isArray(products) || products.length > 2000) {
      return NextResponse.json(
        { success: false, error: "Dữ liệu sản phẩm không hợp lệ" },
        { status: 400 }
      );
    }

    const invalidPriceProduct = products.find((product) => {
      if (!product.originalPrice) return false;
      const originalPrice = Number(String(product.originalPrice).replace(/[^\d]/g, ""));
      return Number.isFinite(originalPrice) && Number(product.price) > originalPrice;
    });
    if (invalidPriceProduct) {
      return NextResponse.json(
        {
          success: false,
          error: `Giá bán thực tế của ${invalidPriceProduct.code || "sản phẩm"} không được lớn hơn giá gốc.`,
        },
        { status: 400 }
      );
    }

    if (isMySqlConfigured()) {
      await saveMySqlProducts(products);
    } else if (isLocalDevelopment()) {
      fs.writeFileSync(dataFilePath, JSON.stringify(products, null, 2), "utf8");
    } else {
      if (!isSupabaseConfigured()) {
        return NextResponse.json(
          { success: false, error: "Dịch vụ lưu trữ dữ liệu chưa được cấu hình." },
          { status: 503 }
        );
      }
      await supabaseRequest("/rest/v1/site_data?on_conflict=key", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=minimal",
        },
        body: JSON.stringify([{
          key: "products",
          products,
          updated_at: new Date().toISOString(),
        }]),
      });
    }

    return NextResponse.json({ success: true, count: products.length });
  } catch (err) {
    console.error("Error saving products:", err);
    return NextResponse.json(
      { success: false, error: "Không lưu được sản phẩm. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}
