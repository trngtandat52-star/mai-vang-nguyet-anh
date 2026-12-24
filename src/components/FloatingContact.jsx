"use client";

import { useState, useEffect } from "react";
import { GARDEN_INFO } from "@/data/maiData";
import { Phone, MessageCircle, ArrowUp } from "lucide-react";

export default function FloatingContact() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-center gap-2">
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-white text-stone-700 hover:bg-stone-50 border border-stone-300 shadow-sm flex items-center justify-center transition-colors"
          title="Lên đầu trang"
          aria-label="Lên đầu trang"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <a
        href={GARDEN_INFO.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-11 h-11 rounded-full bg-[#0068FF] hover:bg-[#0057d6] text-white shadow-md flex items-center justify-center transition-colors"
        title="Nhắn Zalo"
        aria-label="Nhắn Zalo"
      >
        <MessageCircle className="w-5 h-5" />
      </a>

      <a
        href={`tel:${GARDEN_INFO.hotlineRaw}`}
        className="w-11 h-11 rounded-full bg-amber-600 hover:bg-amber-700 text-white shadow-md flex items-center justify-center transition-colors"
        title={`Gọi ${GARDEN_INFO.hotline}`}
        aria-label="Gọi điện"
      >
        <Phone className="w-5 h-5" />
      </a>
    </div>
  );
}
