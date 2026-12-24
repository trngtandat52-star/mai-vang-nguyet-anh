"use client";

import { PRODUCTS, GARDEN_INFO } from "@/data/maiData";
import { 
  X, 
  Trash2, 
  MessageCircle, 
  Phone, 
  ExternalLink, 
  Heart, 
  ArrowRight,
  Sparkles
} from "lucide-react";

export default function WishlistDrawer({ 
  isOpen, 
  onClose, 
  wishlist = [], 
  products = PRODUCTS,
  onRemoveFromWishlist, 
  onClearWishlist, 
  onSelectProduct 
}) {
  if (!isOpen) return null;

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));
  const totalPrice = wishlistedProducts.reduce((sum, p) => sum + p.price, 0);

  const formattedTotal = new Intl.NumberFormat("vi-VN").format(totalPrice) + " đ";

  const handleSendWishlistToZalo = () => {
    if (wishlistedProducts.length === 0) return;
    const treeListText = wishlistedProducts
      .map((p, i) => `${i + 1}. [${p.code}] ${p.name} - Giá: ${p.priceFormatted}`)
      .join("\n");

    const message = `Xin chào Nhà Vườn Mai Vàng Nguyệt Ánh!\nTôi đang rất ưng ý ${wishlistedProducts.length} cây mai này từ website của vườn:\n${treeListText}\nTổng giá trị: ${formattedTotal}\nNhà vườn vui lòng tư vấn chi tiết tình trạng cây và video thực tế giúp tôi!`;

    window.open(`${GARDEN_INFO.zaloUrl}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-stone-950/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-stone-200 animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
                <Heart className="w-4 h-4 fill-rose-600" />
              </div>
              <div>
                <h3 className="text-base font-bold text-stone-900">
                  Sổ Tay Mai Ưng Ý
                </h3>
                <span className="text-xs text-stone-500">
                  {wishlistedProducts.length} cây đã chọn
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-stone-800 rounded-full hover:bg-stone-200/60 transition-colors"
              aria-label="Đóng sổ tay"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List of Wishlisted Items */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {wishlistedProducts.length > 0 ? (
              wishlistedProducts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-3 bg-stone-50 rounded-2xl p-3 border border-stone-200/80 hover:border-amber-400 transition-all group"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-18 h-18 rounded-xl object-cover bg-stone-200 shrink-0 cursor-pointer"
                    onClick={() => {
                      onSelectProduct(p);
                      onClose();
                    }}
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.2 rounded">
                        {p.code}
                      </span>
                      <span className="text-[11px] text-stone-500 truncate">
                        {p.categoryName}
                      </span>
                    </div>

                    <h4 
                      onClick={() => {
                        onSelectProduct(p);
                        onClose();
                      }}
                      className="text-xs font-bold text-stone-900 truncate group-hover:text-amber-700 cursor-pointer"
                    >
                      {p.name}
                    </h4>

                    <span className="text-sm font-extrabold text-amber-700 block mt-1">
                      {p.priceFormatted}
                    </span>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveFromWishlist(p.id)}
                    className="p-2 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors shrink-0"
                    title="Xóa khỏi sổ tay"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-16 px-4">
                <div className="w-16 h-16 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-stone-800 mb-1">
                  Sổ tay của bạn đang trống
                </h4>
                <p className="text-xs text-stone-500 mb-6 leading-relaxed">
                  Hãy nhấn biểu tượng trái tim trên các cây mai bạn yêu thích để dễ dàng so sánh và gửi cho nghệ nhân tư vấn cùng lúc!
                </p>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-xs shadow-sm transition-all"
                >
                  Khám Phá Cây Ngay
                </button>
              </div>
            )}
          </div>

          {/* Footer of Drawer with Total and Zalo Send */}
          {wishlistedProducts.length > 0 && (
            <div className="p-5 border-t border-stone-200 bg-stone-50 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-stone-500">Tổng giá trị dự kiến:</span>
                <span className="text-lg font-extrabold text-amber-700">
                  {formattedTotal}
                </span>
              </div>

              <button
                onClick={handleSendWishlistToZalo}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-all text-xs sm:text-sm"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Gửi Toàn Bộ Danh Sách Qua Zalo</span>
              </button>

              <div className="flex items-center justify-between text-xs text-stone-500 pt-1">
                <button
                  onClick={onClearWishlist}
                  className="hover:text-rose-600 transition-colors"
                >
                  Xóa toàn bộ
                </button>
                <span>Nhà vườn sẽ gửi video chi tiết từng cây</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
