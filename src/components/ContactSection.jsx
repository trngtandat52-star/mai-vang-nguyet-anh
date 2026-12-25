"use client";

import { GARDEN_INFO } from "@/data/maiData";
import { MapPin, Phone, MessageCircle, ExternalLink } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-8 sm:py-10 bg-[#F5F5F5] border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-3 sm:px-5">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Địa chỉ & Liên hệ
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 bg-white rounded-md p-4 sm:p-5 border border-gray-200 space-y-3.5 text-sm">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-green-800 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900">
                  {GARDEN_INFO.address} – Chợ Lách, Bến Tre
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {GARDEN_INFO.operatingHours}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-green-800 shrink-0" />
              <a
                href={`tel:${GARDEN_INFO.hotlineRaw}`}
                className="font-bold text-gray-900 hover:text-green-800"
              >
                {GARDEN_INFO.hotline}
              </a>
            </div>

            <div className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-[#0068FF] shrink-0" />
              <a
                href={GARDEN_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0068FF] hover:underline"
              >
                Zalo: {GARDEN_INFO.hotline}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-md border border-gray-200 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-gray-200 flex items-center justify-between text-xs">
              <span className="font-medium text-gray-800">Bản đồ đến vườn</span>
              <a
                href="https://maps.google.com/?q=V%C6%B0%E1%BB%9Dn+Mai+Nguy%E1%BB%87t+%C3%81nh"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0068FF] hover:underline inline-flex items-center gap-1"
              >
                <span>Mở Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="aspect-[16/9] bg-gray-100">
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
