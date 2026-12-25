"use client";

import Link from "next/link";
import { Heart, MessageCircle } from "lucide-react";
import { GARDEN_INFO } from "@/data/maiData";

export default function ProductCard({
  product,
  isWishlisted = false,
  onToggleWishlist,
}) {
  const detailHref = `/cay/${encodeURIComponent(product.code || product.id)}`;

  const statusLabel =
    product.status === "reserved"
      ? { text: "Đang cọc", cls: "bg-amber-600 text-white" }
      : product.status === "sold"
        ? { text: "Đã bán", cls: "bg-gray-700 text-white" }
        : null;

  return (
    <div className="bg-white rounded-md border border-gray-200 hover:border-gray-300 transition-colors flex flex-col h-full overflow-hidden">
      {/* Image */}
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        <Link href={detailHref} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </Link>

        {statusLabel && (
          <span
            className={`absolute top-2 left-2 text-[11px] font-medium px-2 py-0.5 rounded-sm pointer-events-none ${statusLabel.cls}`}
          >
            {statusLabel.text}
          </span>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
            isWishlisted
              ? "bg-red-500 text-white"
              : "bg-white/90 text-gray-500 hover:text-red-500"
          }`}
          title={isWishlisted ? "Bỏ lưu" : "Lưu cây"}
          aria-label="Lưu cây"
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-white" : ""}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-2.5 sm:p-3 flex-1 flex flex-col justify-between gap-2">
        <div>
          <p className="text-[11px] text-gray-400 mb-0.5">
            {product.code}
            {product.height ? ` · Cao ${product.height}` : ""}
          </p>
          <Link
            href={detailHref}
            className="block text-sm font-medium text-gray-900 hover:text-green-800 line-clamp-2 leading-snug"
          >
            {product.name}
          </Link>
        </div>

        <div className="space-y-2 pt-1">
          <p className="text-sm sm:text-base font-bold text-red-600">
            {product.priceFormatted}
          </p>

          <div className="grid grid-cols-2 gap-1.5">
            <Link
              href={detailHref}
              className="w-full py-1.5 px-2 rounded border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-medium text-center transition-colors"
            >
              Xem cây
            </Link>
            <a
              href={`${GARDEN_INFO.zaloUrl}?text=${encodeURIComponent(
                `Chào Nhà Vườn, tôi muốn hỏi mua cây mai mã ${product.code}: ${product.name}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded bg-[#0068FF] hover:bg-[#0057d6] text-white text-xs font-medium transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Zalo</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
