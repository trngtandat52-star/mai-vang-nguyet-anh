"use client";

import { useState } from "react";
import { GARDEN_INFO } from "@/data/maiData";
import { Phone, MessageCircle, Menu, X, Heart } from "lucide-react";

export default function Header({ wishlistCount = 0, onOpenWishlist }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Sản phẩm", href: "#products" },
    { name: "Giới thiệu", href: "#about" },
    { name: "Hỏi đáp", href: "#faq" },
    { name: "Liên hệ", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <a href="#home" className="min-w-0">
            <span className="block text-base sm:text-lg font-bold text-stone-900 tracking-tight truncate">
              Mai Vàng Nguyệt Ánh
            </span>
            <span className="block text-xs text-stone-500">
              Chợ Lách, Bến Tre
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenWishlist}
              className="relative p-2 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
              title="Cây đã lưu"
              aria-label="Cây đã lưu"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-amber-600 text-white text-[10px] font-bold min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <a
              href={GARDEN_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#0068FF] hover:bg-[#0057d6] text-white text-sm font-medium px-3.5 py-2 rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Zalo</span>
            </a>

            <a
              href={`tel:${GARDEN_INFO.hotlineRaw}`}
              className="inline-flex items-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium px-3.5 py-2 rounded-lg transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">{GARDEN_INFO.hotline}</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100 transition-colors"
              aria-label="Mở menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-stone-200 px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 px-2 text-sm font-medium text-stone-700 hover:text-stone-900 hover:bg-stone-50 rounded-lg"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 mt-2 border-t border-stone-100 grid grid-cols-2 gap-2">
            <a
              href={GARDEN_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 bg-[#0068FF] text-white text-sm font-medium py-2 rounded-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Nhắn Zalo</span>
            </a>
            <a
              href={`tel:${GARDEN_INFO.hotlineRaw}`}
              className="flex items-center justify-center gap-1.5 bg-amber-600 text-white text-sm font-medium py-2 rounded-lg"
            >
              <Phone className="w-4 h-4" />
              <span>Gọi ngay</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
