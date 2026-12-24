"use client";

import { useState, useEffect } from "react";
import { 
  X, 
  Phone, 
  MessageCircle, 
  Heart, 
  Share2, 
  Ruler, 
  Clock, 
  Sparkles, 
  ShieldCheck, 
  Truck, 
  CheckCircle,
  HelpCircle,
  Info,
  Copy,
  Check
} from "lucide-react";
import { GARDEN_INFO } from "@/data/maiData";

export default function ProductDetailModal({ 
  product, 
  onClose, 
  isWishlisted = false, 
  onToggleWishlist 
}) {
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [onClose]);

  if (!product) return null;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const zaloOrderUrl = `${GARDEN_INFO.zaloUrl}?text=${encodeURIComponent(
    `Xin chào Nhà Vườn Mai Vàng Nguyệt Ánh, tôi muốn tư vấn & đặt mua cây Mai Vàng:\n- Mã sản phẩm: ${product.code}\n- Tên cây: ${product.name}\n- Giá bán: ${product.priceFormatted}\nNhà vườn vui lòng gửi video thực tế 360 độ và tư vấn phí vận chuyển giúp tôi!`
  )}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-3 sm:p-6 text-center">
        {/* Modal Dialog Card */}
        <div 
          className="relative w-full max-w-5xl transform overflow-hidden rounded-3xl bg-white text-left align-middle shadow-2xl transition-all border border-stone-200 my-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Bar of Modal */}
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-stone-200/80 bg-white/95 px-5 py-3.5 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <span className="bg-amber-100 text-amber-800 text-xs font-extrabold px-2.5 py-0.5 rounded-full border border-amber-300">
                {product.code}
              </span>
              <span className="text-xs text-stone-500 hidden sm:inline">
                {product.categoryName}
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="p-2 rounded-full text-stone-500 hover:text-stone-800 hover:bg-stone-100 transition-colors"
                title="Sao chép link chia sẻ"
              >
                {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>

              <button
                onClick={() => onToggleWishlist(product)}
                className={`p-2 rounded-full transition-colors ${
                  isWishlisted ? "bg-rose-50 text-rose-600" : "text-stone-500 hover:bg-stone-100"
                }`}
                title={isWishlisted ? "Bỏ khỏi yêu thích" : "Thêm vào yêu thích"}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? "fill-rose-600" : ""}`} />
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-full text-stone-400 hover:text-stone-800 hover:bg-stone-100 transition-colors"
                aria-label="Đóng cửa sổ"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-5 sm:p-8 max-h-[85vh] overflow-y-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Gallery */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                {/* Main Large Image */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 group">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500"
                  />
                </div>

                {/* Video call advice card */}
                <div className="bg-amber-50/70 rounded-2xl p-4 border border-amber-200/80 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-800 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-amber-600" />
                  </div>
                  <div className="text-xs text-stone-700">
                    <strong className="block text-amber-950 font-bold mb-0.5">
                      Xem Cây Trực Tiếp 360° Qua Video Zalo:
                    </strong>
                    Nghệ nhân Nguyệt Ánh sẵn sàng gọi video trực tiếp tại vườn Chợ Lách để quý khách soi từng mắt ghép, kiểm tra bộ rễ và đếm nụ hoa trước khi quyết định.
                  </div>
                </div>
              </div>

              {/* Right Column: Information & Actions */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  {/* Status Badge */}
                  <div className="mb-2">
                    {product.status === "in_stock" && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                        <CheckCircle className="w-3.5 h-3.5" /> Có sẵn tại vườn Chợ Lách – Sẵn sàng giao ngay
                      </span>
                    )}
                    {product.status === "reserved" && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                        Đang có khách cọc – Vui lòng liên hệ để kiểm tra
                      </span>
                    )}
                    {product.status === "sold" && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-stone-700 bg-stone-200 px-3 py-1 rounded-full">
                        Đã bàn giao cho gia chủ
                      </span>
                    )}
                  </div>

                  {/* Tree Title */}
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 leading-tight mb-3">
                    {product.name}
                  </h2>

                  {/* Price Block */}
                  <div className="bg-stone-50 rounded-2xl p-4 border border-stone-100 mb-6 flex items-baseline justify-between">
                    <div>
                      <span className="text-xs text-stone-500 block">Giá bán trực tiếp tại vườn:</span>
                      <span className="text-2xl sm:text-3xl font-extrabold text-amber-700">
                        {product.priceFormatted}
                      </span>
                    </div>
                    {product.originalPrice && (
                      <div className="text-right">
                        <span className="text-xs text-stone-400 block">Giá niêm yết:</span>
                        <span className="text-sm text-stone-400 line-through">
                          {product.originalPrice}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Technical Specifications Table */}
                  <div className="mb-6">
                    <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2.5">
                      Thông Số Kỹ Thuật Chi Tiết
                    </h4>
                    <div className="divide-y divide-stone-100 text-xs sm:text-sm">
                      <div className="py-2 flex justify-between">
                        <span className="text-stone-500">Mã sản phẩm:</span>
                        <span className="font-bold text-stone-900">{product.code}</span>
                      </div>
                      <div className="py-2 flex justify-between">
                        <span className="text-stone-500">Chiều cao cây:</span>
                        <span className="font-bold text-stone-900">{product.height}</span>
                      </div>
                      <div className="py-2 flex justify-between">
                        <span className="text-stone-500">Hoành thân & đế:</span>
                        <span className="font-bold text-stone-900">{product.trunkGirth}</span>
                      </div>
                      <div className="py-2 flex justify-between">
                        <span className="text-stone-500">Tuổi đời của cây:</span>
                        <span className="font-bold text-stone-900">{product.age}</span>
                      </div>
                      <div className="py-2 flex justify-between">
                        <span className="text-stone-500">Kiểu dáng nghệ thuật:</span>
                        <span className="font-bold text-stone-900">{product.style}</span>
                      </div>
                      <div className="py-2 flex justify-between">
                        <span className="text-stone-500">Giống hoa & số cánh:</span>
                        <span className="font-bold text-amber-800">{product.flowerType}</span>
                      </div>
                      <div className="py-2 flex justify-between">
                        <span className="text-stone-500">Tỉ lệ nở Tết:</span>
                        <span className="font-bold text-emerald-800">{product.bloomRate}</span>
                      </div>
                      <div className="py-2 flex justify-between">
                        <span className="text-stone-500">Chất liệu chậu:</span>
                        <span className="font-bold text-stone-900">{product.potType}</span>
                      </div>
                    </div>
                  </div>

                  {/* Detailed Description */}
                  <div className="mb-5">
                    <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1.5">
                      Mô Tả Nguồn Gốc & Vẻ Đẹp
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Feng Shui meaning */}
                  {product.fengShui && (
                    <div className="mb-5 p-3.5 bg-emerald-50/60 rounded-xl border border-emerald-200/60 text-xs sm:text-sm text-emerald-950">
                      <strong className="block text-emerald-900 font-bold mb-1">
                        Ý nghĩa phong thủy tài lộc:
                      </strong>
                      {product.fengShui}
                    </div>
                  )}

                  {/* Care Notes */}
                  {product.careNotes && (
                    <div className="mb-6 p-3.5 bg-stone-100 rounded-xl text-xs text-stone-600">
                      <strong className="block text-stone-800 font-semibold mb-1">
                        Lưu ý chăm sóc cho cây này:
                      </strong>
                      {product.careNotes}
                    </div>
                  )}
                </div>

                {/* Main Action Buttons */}
                <div className="space-y-2.5 pt-4 border-t border-stone-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href={zaloOrderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-2xl shadow-md hover:shadow-lg transition-all text-sm"
                    >
                      <MessageCircle className="w-5 h-5 fill-white" />
                      <span>Nhắn Zalo Đặt Mua</span>
                    </a>

                    <a
                      href={`tel:${GARDEN_INFO.hotlineRaw}`}
                      className="flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-stone-950 font-extrabold py-3.5 px-4 rounded-2xl shadow-md shadow-amber-500/20 hover:shadow-lg transition-all text-sm"
                    >
                      <Phone className="w-5 h-5" />
                      <span>Gọi: {GARDEN_INFO.hotline}</span>
                    </a>
                  </div>

                  {/* Secondary wishlist toggle */}
                  <button
                    onClick={() => onToggleWishlist(product)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-stone-300 hover:bg-stone-50 text-xs font-semibold text-stone-700 transition-colors"
                  >
                    <Heart className={`w-4 h-4 text-rose-500 ${isWishlisted ? "fill-rose-500" : ""}`} />
                    <span>{isWishlisted ? "Đã lưu vào sổ tay ưng ý" : "Thêm cây này vào sổ tay cây ưng ý"}</span>
                  </button>

                  {/* Delivery commitments */}
                  <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] text-stone-500">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Bảo hành nở hoa đúng Tết</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Giao xe cẩu tận nơi toàn quốc</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
