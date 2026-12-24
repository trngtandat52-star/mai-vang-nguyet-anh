"use client";

import { GARDEN_INFO, GARDEN_HISTORY } from "@/data/maiData";
import { Phone, MessageCircle } from "lucide-react";

export default function GardenIntro() {
  return (
    <section id="about" className="py-10 sm:py-14 bg-white border-t border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-stone-200 bg-stone-100">
              <img
                src="/images/mai_ancient.jpg"
                alt="Vườn Mai Vàng Nguyệt Ánh"
                className="w-full h-auto object-cover"
              />
            </div>
            <p className="text-xs text-stone-500 mt-2">
              Chủ vườn: Nguyễn Thị Ánh Nguyệt – Chợ Lách, Bến Tre
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm font-medium text-amber-700">Về nhà vườn</p>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900">
              {GARDEN_HISTORY.title}
            </h2>

            {GARDEN_HISTORY.paragraphs.map((p, idx) => (
              <p key={idx} className="text-sm sm:text-base text-stone-600 leading-relaxed">
                {p}
              </p>
            ))}

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={GARDEN_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#0068FF] hover:bg-[#0057d6] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Nhắn Zalo tư vấn</span>
              </a>
              <a
                href={`tel:${GARDEN_INFO.hotlineRaw}`}
                className="inline-flex items-center gap-1.5 border border-stone-300 hover:bg-stone-50 text-stone-800 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-700" />
                <span>Gọi {GARDEN_INFO.hotline}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
