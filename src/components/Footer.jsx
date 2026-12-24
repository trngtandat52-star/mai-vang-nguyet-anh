"use client";

import { GARDEN_INFO } from "@/data/maiData";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div>
            <p className="font-bold text-white text-base mb-2">
              Mai Vàng Nguyệt Ánh
            </p>
            <p className="text-stone-400 text-xs leading-relaxed">
              Chuyên cung cấp sỉ và lẻ mai giống, mai ghép và mai bonsai tại Chợ Lách, Bến Tre.
            </p>
          </div>

          <div className="space-y-1.5 text-xs text-stone-400">
            <p className="font-semibold text-white text-sm mb-2">Liên hệ</p>
            <p>{GARDEN_INFO.address} – Chợ Lách, Bến Tre</p>
            <p>
              Điện thoại:{" "}
              <a
                href={`tel:${GARDEN_INFO.hotlineRaw}`}
                className="text-amber-400 hover:underline font-medium"
              >
                {GARDEN_INFO.hotline}
              </a>
            </p>
            <p>
              Zalo:{" "}
              <a
                href={GARDEN_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-200 hover:underline"
              >
                {GARDEN_INFO.hotline}
              </a>
            </p>
          </div>

          <div className="space-y-1.5 text-xs text-stone-400">
            <p className="font-semibold text-white text-sm mb-2">Mục lục</p>
            <ul className="space-y-1.5">
              <li>
                <a href="#products" className="hover:text-white">
                  Danh sách cây mai
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white">
                  Về nhà vườn
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white">
                  Câu hỏi thường gặp
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  Liên hệ & bản đồ
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <span>© {new Date().getFullYear()} {GARDEN_INFO.brandName}.</span>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 text-stone-400 hover:text-white"
          >
            <span>Về đầu trang</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
