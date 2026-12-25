"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { GARDEN_INFO } from "@/data/maiData";
import {
  ArrowLeft,
  MessageCircle,
  Phone,
  Share2,
  Check,
} from "lucide-react";

export default function TreeDetailClient({ paramsPromise }) {
  const { code: rawCode } = use(paramsPromise);
  const code = decodeURIComponent(rawCode || "");

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.products)) {
          const target = code.trim().toLowerCase();
          const found = data.products.find(
            (p) =>
              (p.code && p.code.toLowerCase() === target) ||
              (p.id && p.id.toLowerCase() === target)
          );
          if (found) {
            setProduct(found);
            setActiveImage(found.image || "");
          }
        }
      })
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, [code]);

  const handleCopyLink = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center text-sm text-stone-500">
        Đang tải thông tin cây mai...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-lg font-bold text-stone-900 mb-2">
          Không tìm thấy cây mai mã &ldquo;{code}&rdquo;
        </h1>
        <p className="text-sm text-stone-500 mb-5">
          Cây có thể đã được bán hoặc đổi mã. Bạn quay lại danh sách để xem các cây hiện có nhé.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-stone-900 text-white text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Về danh sách cây mai</span>
        </Link>
      </div>
    );
  }

  const gallery =
    Array.isArray(product.gallery) && product.gallery.length > 0
      ? [...new Set([product.image, ...product.gallery].filter(Boolean))]
      : product.image
        ? [product.image]
        : [];

  const statusInfo =
    product.status === "reserved"
      ? { text: "Đang có cọc", cls: "bg-amber-100 text-amber-800" }
      : product.status === "sold"
        ? { text: "Đã bán", cls: "bg-stone-200 text-stone-700" }
        : { text: "Còn hàng", cls: "bg-emerald-100 text-emerald-800" };

  const specs = [
    { label: "Mã cây", value: product.code },
    { label: "Danh mục", value: product.categoryName },
    { label: "Chiều cao", value: product.height },
    { label: "Hoành thân", value: product.trunkGirth },
    { label: "Tuổi cây", value: product.age },
    { label: "Kiểu dáng", value: product.style },
    { label: "Giống hoa", value: product.flowerType },
    { label: "Chậu", value: product.potType },
  ].filter((s) => s.value);

  const zaloMessage = `Chào Nhà Vườn, tôi muốn hỏi mua cây mai mã ${product.code}: ${product.name}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 pb-16">
      {/* Simple Top Bar */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <Link
            href="/#products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-700 hover:text-stone-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Danh sách cây</span>
          </Link>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-300 hover:bg-stone-50 text-xs sm:text-sm font-medium text-stone-700 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Đã copy link</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" />
                <span>Copy link cây</span>
              </>
            )}
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        <div className="bg-white rounded-xl border border-stone-200 p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Left: Images */}
            <div className="lg:col-span-6 space-y-3">
              <div className="aspect-square rounded-xl overflow-hidden bg-stone-50 border border-stone-200 flex items-center justify-center">
                {activeImage && (
                  <img
                    src={activeImage}
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                )}
              </div>

              {gallery.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {gallery.map((url, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImage(url)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 shrink-0 ${
                        activeImage === url
                          ? "border-amber-600"
                          : "border-stone-200 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={url}
                        alt={`${product.name} ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Info & Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-mono text-stone-500 bg-stone-100 px-2 py-0.5 rounded">
                    {product.code}
                  </span>
                  <span
                    className={`text-xs font-medium px-2.5 py-0.5 rounded ${statusInfo.cls}`}
                  >
                    {statusInfo.text}
                  </span>
                </div>

                <h1 className="text-xl sm:text-2xl font-bold text-stone-900 leading-snug">
                  {product.name}
                </h1>

                <div className="bg-[#FAF9F6] rounded-lg p-3.5 border border-stone-200">
                  <span className="text-xs text-stone-500 block">Giá bán tại vườn</span>
                  <span className="text-2xl font-bold text-amber-700">
                    {product.priceFormatted ||
                      `${new Intl.NumberFormat("vi-VN").format(product.price || 0)} đ`}
                  </span>
                </div>

                {specs.length > 0 && (
                  <div className="divide-y divide-stone-100 border-t border-b border-stone-100 text-sm">
                    {specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-2 flex items-start justify-between gap-4"
                      >
                        <span className="text-stone-500 shrink-0">{spec.label}</span>
                        <span className="font-medium text-stone-900 text-right">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {product.description && (
                  <div className="text-sm text-stone-600 leading-relaxed">
                    <p className="font-medium text-stone-900 mb-1">Mô tả chi tiết</p>
                    <p>{product.description}</p>
                  </div>
                )}

                {product.careNotes && (
                  <div className="text-sm text-stone-600 leading-relaxed">
                    <p className="font-medium text-stone-900 mb-1">Lưu ý chăm sóc</p>
                    <p>{product.careNotes}</p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                <a
                  href={`${GARDEN_INFO.zaloUrl}?text=${encodeURIComponent(zaloMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#0068FF] hover:bg-[#0057d6] text-white text-sm font-medium transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Mua qua Zalo</span>
                </a>

                <a
                  href={`tel:${GARDEN_INFO.hotlineRaw}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-stone-300 hover:bg-stone-50 text-stone-800 text-sm font-medium transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-700" />
                  <span>Gọi {GARDEN_INFO.hotline}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
