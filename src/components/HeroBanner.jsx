"use client";

import { GARDEN_INFO } from "@/data/maiData";
import { MessageCircle, Phone } from "lucide-react";

export default function HeroBanner() {
  return (
    <section id="home" className="bg-white border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-center">
          <div className="md:col-span-7 space-y-4">
            <p className="text-sm font-medium text-amber-700">
              Vườn mai tại Chợ Lách, Bến Tre
            </p>
            <h1 className="text-2xl sm:text-4xl font-bold text-stone-900 tracking-tight leading-tight">
              Mai Vàng Nguyệt Ánh
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-xl">
              Chuyên cung cấp sỉ và lẻ mai giống, mai ghép Giảo Thủ Đức, Cúc Thọ Hương, Siêu Bông Sài Gòn và mai bonsai để bàn. Tư vấn chọn cây trực tiếp qua Zalo và hướng dẫn chăm sóc tận vườn.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#products"
                className="inline-flex items-center justify-center bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
              >
                Xem cây mai
              </a>
              <a
                href={GARDEN_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 bg-[#0068FF] hover:bg-[#0057d6] text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Nhắn Zalo tư vấn</span>
              </a>
              <a
                href={`tel:${GARDEN_INFO.hotlineRaw}`}
                className="inline-flex items-center justify-center gap-1.5 border border-stone-300 hover:bg-stone-50 text-stone-800 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-700" />
                <span>{GARDEN_INFO.hotline}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden bg-stone-100 border border-stone-200">
              <img
                src="/images/hero_garden.jpg"
                alt="Vườn Mai Vàng Nguyệt Ánh tại Chợ Lách, Bến Tre"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
