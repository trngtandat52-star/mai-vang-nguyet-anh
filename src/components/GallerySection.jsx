"use client";

import { useState } from "react";
import { GALLERY_ITEMS } from "@/data/maiData";
import { 
  Sparkles, 
  ZoomIn, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Camera,
  Maximize2
} from "lucide-react";

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);

  const categories = [
    { id: "all", label: "Tất cả ảnh" },
    { id: "Vườn mai Nguyệt Ánh", label: "Hình ảnh nhà vườn" },
    { id: "Mai cổ thụ", label: "Mai cổ thụ" },
    { id: "Mai bonsai", label: "Mai bonsai" },
    { id: "Mai dáng long", label: "Mai dáng long" },
    { id: "Mai thế nghệ thuật", label: "Mai thế nghệ thuật" },
    { id: "Không gian Tết", label: "Mai nở ngày Tết" },
  ];

  const filteredItems = selectedCategory === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const openLightbox = (index) => {
    setActiveLightboxIndex(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
    document.body.style.overflow = "auto";
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveLightboxIndex((prev) => 
      prev === filteredItems.length - 1 ? 0 : prev + 1
    );
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveLightboxIndex((prev) => 
      prev === 0 ? filteredItems.length - 1 : prev - 1
    );
  };

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Camera className="w-3.5 h-3.5 text-amber-700" />
            Thư Viện Ảnh Thực Tế
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight">
            BỘ SƯU TẬP <span className="text-amber-600">MAI VÀNG NỞ RỰC RỠ</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
            Hình ảnh thực tế những tác phẩm mai vàng thuần chậu, mai cổ thụ và không gian ngày Tết sum vầy được lưu giữ qua các mùa hoa Chợ Lách.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-thin">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? "bg-amber-600 text-white shadow-md shadow-amber-600/30"
                  : "bg-white text-stone-700 hover:bg-stone-100 border border-stone-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className="group relative rounded-2xl overflow-hidden bg-stone-200 aspect-[4/3] cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-200"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Top Zoom Icon */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-stone-800 opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all">
                <ZoomIn className="w-4 h-4 text-amber-700" />
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-0 inset-x-0 p-4 text-white transform translate-y-1 group-hover:translate-y-0 transition-transform">
                <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider block mb-1">
                  {item.category}
                </span>
                <h4 className="text-sm font-bold text-white line-clamp-1 leading-snug">
                  {item.title}
                </h4>
                <p className="text-[11px] text-stone-300 line-clamp-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Fullscreen Modal */}
      {activeLightboxIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
            aria-label="Đóng ảnh"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Button */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-md transition-colors"
            aria-label="Ảnh trước"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-md transition-colors"
            aria-label="Ảnh kế tiếp"
          >
            <ChevronRight className="w-7 h-7" />
          </button>

          {/* Centered Image and Info Container */}
          <div 
            className="relative max-w-4xl max-h-[85vh] w-full flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredItems[activeLightboxIndex]?.image}
              alt={filteredItems[activeLightboxIndex]?.title}
              className="max-h-[70vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-white/15"
            />

            {/* Photo Info Banner */}
            <div className="mt-4 text-center max-w-xl text-white">
              <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">
                {filteredItems[activeLightboxIndex]?.category} • {activeLightboxIndex + 1}/{filteredItems.length}
              </span>
              <h3 className="text-lg sm:text-xl font-bold mt-1 text-white">
                {filteredItems[activeLightboxIndex]?.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 mt-1">
                {filteredItems[activeLightboxIndex]?.desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
