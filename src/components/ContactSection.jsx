"use client";

import { GARDEN_INFO } from "@/data/maiData";
import { MapPin, Phone, MessageCircle, ExternalLink } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-10 sm:py-14 bg-white border-t border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 mb-6">
          Liên hệ nhà vườn
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-[#FAF9F6] rounded-xl p-5 border border-stone-200 space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-stone-500">Địa chỉ</p>
                <p className="text-sm font-medium text-stone-900 mt-0.5">
                  {GARDEN_INFO.address} – Chợ Lách, Bến Tre
                </p>
                <p className="text-xs text-stone-500 mt-0.5">
                  {GARDEN_INFO.operatingHours}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-stone-500">Điện thoại</p>
                <a
                  href={`tel:${GARDEN_INFO.hotlineRaw}`}
                  className="text-base font-bold text-stone-900 hover:text-amber-700 block mt-0.5"
                >
                  {GARDEN_INFO.hotline}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MessageCircle className="w-5 h-5 text-[#0068FF] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-stone-500">Zalo xem cây trực tiếp</p>
                <a
                  href={GARDEN_INFO.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#0068FF] hover:underline block mt-0.5"
                >
                  zalo.me/{GARDEN_INFO.hotlineRaw}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-xl border border-stone-200 overflow-hidden">
            <div className="px-4 py-3 border-b border-stone-200 flex items-center justify-between">
              <span className="text-sm font-medium text-stone-800">
                Bản đồ chỉ đường
              </span>
              <a
                href="https://maps.google.com/?q=V%C6%B0%E1%BB%9Dn+Mai+Nguy%E1%BB%87t+%C3%81nh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#0068FF] hover:underline inline-flex items-center gap-1"
              >
                <span>Mở Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="aspect-[16/9] bg-stone-100">
              <iframe
                title="Bản đồ Vườn Mai Nguyệt Ánh"
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                marginHeight="0"
                marginWidth="0"
                src="https://maps.google.com/maps?q=V%C6%B0%E1%BB%9Dn+Mai+Nguy%E1%BB%87t+%C3%81nh&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
