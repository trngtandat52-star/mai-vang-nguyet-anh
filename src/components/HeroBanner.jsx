"use client";

import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
    <section id="home" className="bg-[#F5F5F5] pt-3 sm:pt-4">
      <div className="max-w-6xl mx-auto px-3 sm:px-5">
        <div className="relative rounded-md overflow-hidden bg-gray-200 border border-gray-200">
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {banners.map((img, idx) => (
              <div
                key={idx}
                className="w-full shrink-0 snap-start aspect-[16/9] sm:aspect-[21/9]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => goToSlide(activeIndex - 1)}
            aria-label="Ảnh trước"
            className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => goToSlide(activeIndex + 1)}
            aria-label="Ảnh tiếp theo"
            className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="absolute bottom-2.5 inset-x-0 flex items-center justify-center gap-1.5">
            {banners.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Xem ảnh ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  activeIndex === idx
                    ? "w-6 bg-white"
                    : "w-1.5 bg-white/60 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
