"use client";

import { SERVICES, GARDEN_INFO } from "@/data/maiData";
import { 
  Compass, 
  Building2, 
  HeartHandshake, 
  Scissors, 
  Truck, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  MessageCircle,
  Phone
} from "lucide-react";

export default function ServicesSection() {
  const getServiceIcon = (iconName) => {
    switch (iconName) {
      case "Compass": return <Compass className="w-6 h-6 text-amber-600" />;
      case "Building2": return <Building2 className="w-6 h-6 text-amber-600" />;
      case "HeartHandshake": return <HeartHandshake className="w-6 h-6 text-amber-600" />;
      case "Scissors": return <Scissors className="w-6 h-6 text-amber-600" />;
      case "Truck": return <Truck className="w-6 h-6 text-amber-600" />;
      default: return <Sparkles className="w-6 h-6 text-amber-600" />;
    }
  };

  return (
    <section id="services" className="py-20 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            Dịch Vụ Nhà Vườn Trọn Gói
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight">
            DỊCH VỤ <span className="text-amber-600">CHĂM SÓC & CHO THUÊ MAI VÀNG</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
            Đáp ứng mọi nhu cầu chơi mai Tết của cá nhân, gia đình và doanh nghiệp với phong cách chuyên nghiệp, tận tâm và chu đáo nhất.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((srv, idx) => (
            <div
              key={srv.id}
              className={`rounded-3xl p-7 border transition-all duration-300 flex flex-col justify-between group ${
                idx === 1
                  ? "bg-gradient-to-b from-amber-500/10 via-white to-amber-50/50 border-amber-300 shadow-lg relative overflow-hidden"
                  : "bg-stone-50/70 hover:bg-white border-stone-200/90 hover:border-amber-400 hover:shadow-xl"
              }`}
            >
              {idx === 1 && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                  Hot Nhất Mùa Tết
                </div>
              )}

              <div>
                {/* Icon & Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center group-hover:scale-110 group-hover:bg-amber-200/80 transition-all">
                    {getServiceIcon(srv.icon)}
                  </div>
                  {idx !== 1 && (
                    <span className="text-[11px] font-bold text-amber-700 bg-amber-100/70 px-2.5 py-1 rounded-full">
                      {srv.badge}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-stone-900 group-hover:text-amber-700 transition-colors mb-2.5">
                  {srv.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-6">
                  {srv.shortDesc}
                </p>

                {/* Feature bullet list */}
                <div className="space-y-2.5 pt-4 border-t border-stone-200/70 mb-6">
                  {srv.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-stone-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Consultation CTA */}
              <a
                href={`${GARDEN_INFO.zaloUrl}?text=${encodeURIComponent(`Tôi muốn nhận tư vấn chi tiết về dịch vụ: ${srv.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-white group-hover:bg-amber-500 group-hover:text-stone-950 text-stone-800 border border-stone-300 group-hover:border-amber-500 shadow-sm transition-all"
              >
                <span>Tư Vấn Dịch Vụ Này</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}

          {/* Special Banner Card for Custom Garden Visits */}
          <div className="rounded-3xl p-7 bg-gradient-to-br from-emerald-950 to-stone-950 text-white flex flex-col justify-between border border-amber-500/30">
            <div>
              <span className="text-amber-400 text-xs font-bold uppercase tracking-wider block mb-2">
                Trải Nghiệm Trực Tiếp
              </span>
              <h3 className="text-xl font-bold text-white mb-3">
                Đón Tiếp Quý Khách Tham Quan Vườn Nguyệt Ánh
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed mb-6">
                Nhà vườn hân hạnh đón tiếp các bác, các anh chị ghé thăm Chợ Lách ngắm mai, uống trà và đàm đạo cây kiểng cùng nghệ nhân Nguyệt Ánh.
              </p>
              <div className="p-3 bg-white/10 rounded-xl text-xs text-amber-200 border border-white/10 mb-6">
                📍 Có bến đậu xe ô tô 4 - 45 chỗ thoải mái, hỗ trợ bữa cơm quê thân mật.
              </div>
            </div>

            <a
              href={`tel:${GARDEN_INFO.hotlineRaw}`}
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-md transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Hẹn Giờ Ghé Thăm Vườn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
