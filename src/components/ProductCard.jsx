"use client";

import { Heart, MessageCircle } from "lucide-react";
import { GARDEN_INFO } from "@/data/maiData";

export default function ProductCard({
  product,
  onViewDetails,
  isWishlisted = false,
  onToggleWishlist,
}) {
  const statusLabel =
    product.status === "reserved"
      ? { text: "Đang có cọc", cls: "bg-amber-100 text-amber-800" }
      : product.status === "sold"
        ? { text: "Đã bán", cls: "bg-stone-200 text-stone-700" }
        : null;

  return (
    <div className="bg-white rounded-xl border border-stone-200 hover:border-stone-300 transition-colors flex flex-col h-full overflow-hidden">
      {/* Image */}
      <div
        className="relative aspect-[4/3] bg-stone-100 overflow-hidden cursor-pointer"
        onClick={() => onViewDetails(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {statusLabel && (
          <span
            className={`absolute top-2 left-2 text-[11px] font-medium px-2 py-0.5 rounded ${statusLabel.cls}`}
          >
            {statusLabel.text}
          </span>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
            isWishlisted
              ? "bg-rose-500 text-white"
              : "bg-white/90 text-stone-600 hover:text-rose-500"
          }`}
          title={isWishlisted ? "Bỏ lưu" : "Lưu cây"}
          aria-label="Lưu cây"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-white" : ""}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <p className="text-[11px] text-stone-400 font-medium mb-1">
            {product.code}
            {product.height ? ` · Cao ${product.height}` : ""}
          </p>
          <h3
            onClick={() => onViewDetails(product)}
            className="text-sm sm:text-[15px] font-semibold text-stone-900 hover:text-amber-700 line-clamp-2 cursor-pointer leading-snug"
          >
            {product.name}
          </h3>
          {product.age && (
            <p className="text-xs text-stone-500 mt-1 truncate">
              {product.age}
            </p>
          )}
        </div>

        <div className="pt-2.5 border-t border-stone-100 space-y-2.5">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-sm sm:text-base font-bold text-amber-700">
              {product.priceFormatted}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-stone-400 line-through">
                {product.originalPrice}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => onViewDetails(product)}
              className="w-full py-2 px-2 rounded-lg border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-medium transition-colors"
            >
              Xem chi tiết
            </button>
            <a
              href={`${GARDEN_INFO.zaloUrl}?text=${encodeURIComponent(
                `Chào Nhà Vườn, tôi muốn hỏi mua cây mai mã ${product.code}: ${product.name}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1 py-2 px-2 rounded-lg bg-[#0068FF] hover:bg-[#0057d6] text-white text-xs font-medium transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Mua Zalo</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
