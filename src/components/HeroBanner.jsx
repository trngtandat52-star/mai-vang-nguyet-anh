"use client";

import { useRef, useState, useEffect } from "react";
import { GARDEN_INFO } from "@/data/maiData";
import { MessageCircle, Phone, ChevronLeft, ChevronRight } from "lucide-react";

const DEFAULT_BANNER_IMAGES = [
  {
    src: "/images/hero_garden.jpg",
    alt: "Vườn Mai Vàng Nguyệt Ánh tại Chợ Lách, Bến Tre",
  },
  {
    src: "/images/mai_tet_livingroom.jpg",
    alt: "Mai vàng nở rực rỡ chưng Tết",
  },
  {
    src: "/images/mai_ancient.jpg",
    alt: "Mai vàng bonsai tuyển chọn tại vườn",
  },
];

export default function HeroBanner() {
  const sliderRef = useRef(null);
  const [banners, setBanners] = useState(DEFAULT_BANNER_IMAGES);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    fetch("/api/banners")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.banners) && data.banners.length > 0) {
          setBanners(data.banners);
        }
      })
      .catch(() => {});
  }, []);

  const handleScroll = () => {
    const el = sliderRef.current;
    if (!el || !el.clientWidth) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    setActiveIndex(Math.min(Math.max(idx, 0), banners.length - 1));
  };

  const goToSlide = (index) => {
    const el = sliderRef.current;
    if (!el) return;
    const target = (index + banners.length) % banners.length;
    el.scrollTo({ left: target * el.clientWidth, behavior: "smooth" });
    setActiveIndex(target);
  };

  return (
    <section id="home" className="bg-white border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="md:col-span-5 space-y-4">
            <p className="text-sm font-medium text-amber-700">
              Vườn mai tại Chợ Lách, Bến Tre
            </p>
            <h1 className="text-2xl sm:text-4xl font-bold text-stone-900 tracking-tight leading-tight">
              Mai Vàng Nguyệt Ánh
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Chuyên cung cấp sỉ và lẻ mai giống, mai ghép Giảo Thủ Đức, Cúc Thọ Hương, Siêu Bông Sài Gòn và mai bonsai để bàn. Tư vấn chọn cây trực tiếp qua Zalo và hướng dẫn chăm sóc tận vườn.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="#products"
                className="inline-flex items-center justify-center bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
              >
                Xem cây mai
              </a>
              <a
                href={GARDEN_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 bg-[#0068FF] hover:bg-[#0057d6] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Nhắn Zalo tư vấn</span>
              </a>
              <a
                href={`tel:${GARDEN_INFO.hotlineRaw}`}
                className="inline-flex items-center justify-center gap-1.5 border border-stone-300 hover:bg-stone-50 text-stone-800 text-sm font-medium px-3.5 py-2.5 rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-700" />
                <span>{GARDEN_INFO.hotline}</span>
              </a>
            </div>
          </div>

          {/* 3-Photo Swipeable Banner */}
          <div className="md:col-span-7">
            <div className="relative rounded-xl overflow-hidden bg-stone-100 border border-stone-200">
              <div
                ref={sliderRef}
                onScroll={handleScroll}
                className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {banners.map((img, idx) => (
                  <div
                    key={idx}
                    className="w-full shrink-0 snap-start aspect-[16/10] sm:aspect-[16/10]"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Left / Right Controls */}
              <button
                type="button"
                onClick={() => goToSlide(activeIndex - 1)}
                aria-label="Ảnh trước"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-stone-800 shadow-sm flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => goToSlide(activeIndex + 1)}
                aria-label="Ảnh tiếp theo"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-stone-800 shadow-sm flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Dots + Counter */}
              <div className="absolute bottom-3 inset-x-0 flex items-center justify-center gap-1.5">
                {banners.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Xem ảnh ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      activeIndex === idx
                        ? "w-6 bg-white"
                        : "w-2 bg-white/60 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
