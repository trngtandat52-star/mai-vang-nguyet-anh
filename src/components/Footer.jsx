"use client";

import Link from "next/link";
import { GARDEN_INFO } from "@/data/maiData";
import { ArrowUp, Lock } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white text-gray-600 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-3 sm:px-5 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="text-center sm:text-left">
          <span className="font-semibold text-gray-900">{GARDEN_INFO.brandName}</span>
          <span className="mx-2 text-gray-300">|</span>
          <span>Chợ Lách, Bến Tre</span>
          <span className="mx-2 text-gray-300">|</span>
          <a href={`tel:${GARDEN_INFO.hotlineRaw}`} className="hover:underline font-medium text-gray-800">
            {GARDEN_INFO.hotline}
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            aria-label="Quản trị"
            title="Quản trị"
            className="text-gray-400 hover:text-gray-700 p-1"
          >
            <Lock className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 text-gray-500 hover:text-gray-900"
          >
            <span>Lên đầu trang</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
