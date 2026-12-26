"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { GARDEN_INFO } from "@/data/maiData";
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  Heart,
  Lock,
  MoreVertical,
} from "lucide-react";

export default function Header({ wishlistCount = 0, onOpenWishlist }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);
  const adminMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (adminMenuRef.current && !adminMenuRef.current.contains(e.target)) {
        setAdminMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { name: "Cây mai", href: "#products" },
    { name: "Nhà vườn", href: "#about" },
    { name: "Liên hệ", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-3 sm:px-5">
        <div className="h-14 sm:h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <a href="#home" className="min-w-0">
            <span className="block text-base sm:text-lg font-bold text-green-900 leading-tight truncate">
              Vườn Mai Nguyệt Ánh
            </span>
            <span className="block text-[11px] text-gray-500">
              Chợ Lách, Bến Tre
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-700 hover:text-green-800 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={onOpenWishlist}
              className="relative p-2 rounded text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              title="Cây đã lưu"
              aria-label="Cây đã lưu"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-red-600 text-white text-[10px] font-bold min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <a
              href={GARDEN_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#0068FF] hover:bg-[#0057d6] text-white text-xs sm:text-sm font-medium px-3 py-1.5 rounded transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Zalo</span>
            </a>

            <a
              href={`tel:${GARDEN_INFO.hotlineRaw}`}
              className="inline-flex items-center gap-1.5 bg-green-800 hover:bg-green-900 text-white text-xs sm:text-sm font-medium px-3 py-1.5 rounded transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">{GARDEN_INFO.hotline}</span>
            </a>

            {/* Subtle dropdown icon for Admin */}
            <div className="relative" ref={adminMenuRef}>
              <button
                type="button"
                onClick={() => setAdminMenuOpen((prev) => !prev)}
                className="p-2 rounded text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                aria-label="Tùy chọn"
                title="Tùy chọn"
              >
                <MoreVertical className="w-4 h-4" />
              </button>

              {adminMenuOpen && (
                <div className="absolute right-0 mt-1.5 w-44 bg-white border border-gray-200 rounded-md shadow-md py-1 z-50">
                  <Link
                    href="/admin"
                    onClick={() => setAdminMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  >
                    <Lock className="w-3.5 h-3.5 text-gray-500" />
                    <span>Đăng nhập quản trị</span>
                  </Link>
                </div>
              )}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded text-gray-700 hover:bg-gray-100"
              aria-label="Mở menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-gray-800 hover:text-green-800"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 mt-2 border-t border-gray-100 grid grid-cols-2 gap-2">
            <a
              href={GARDEN_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 bg-[#0068FF] text-white text-sm font-medium py-2 rounded"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Nhắn Zalo</span>
            </a>
            <a
              href={`tel:${GARDEN_INFO.hotlineRaw}`}
              className="flex items-center justify-center gap-1.5 bg-green-800 text-white text-sm font-medium py-2 rounded"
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
