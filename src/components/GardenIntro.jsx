"use client";

import { GARDEN_INFO } from "@/data/maiData";
import { Phone, MessageCircle } from "lucide-react";

export default function GardenIntro() {
  return (
    <section id="about" className="py-8 sm:py-10 bg-white border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-3 sm:px-5">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-lg font-bold text-gray-900">
            Vườn Mai Nguyệt Ánh – Chợ Lách, Bến Tre
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Chủ vườn: <strong>Nguyễn Thị Ánh Nguyệt</strong>. Nhà vườn chuyên bán sỉ và lẻ mai giống, mai ghép Giảo Thủ Đức, Cúc Thọ Hương, Siêu Bông Sài Gòn và mai để bàn.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Khách ở xa có thể gọi video Zalo xem từng cây trực tiếp tại vườn trước khi chốt. Nhà vườn hỗ trợ đóng gói, gửi hàng và hướng dẫn chăm sóc cây sau khi nhận.
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-2.5">
            <a
              href={GARDEN_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#0068FF] hover:bg-[#0057d6] text-white text-xs sm:text-sm font-medium px-4 py-2 rounded transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Nhắn Zalo xem cây</span>
            </a>
            <a
              href={`tel:${GARDEN_INFO.hotlineRaw}`}
              className="inline-flex items-center gap-1.5 border border-gray-300 hover:bg-gray-50 text-gray-800 text-xs sm:text-sm font-medium px-4 py-2 rounded transition-colors"
            >
              <Phone className="w-4 h-4 text-green-800" />
              <span>Gọi {GARDEN_INFO.hotline}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
