"use client";

import { useState } from "react";
import { CARE_GUIDES, GARDEN_INFO } from "@/data/maiData";
import { 
  BookOpen, 
  Clock, 
  Calendar, 
  ArrowRight, 
  X, 
  Sparkles, 
  MessageCircle, 
  Phone,
  CheckCircle2
} from "lucide-react";

export default function CareGuideSection() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <section id="care-guide" className="py-20 sm:py-28 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5 text-amber-700" />
            Cẩm Nang Nghề Mai Gia Truyền
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight">
            KINH NGHIỆM <span className="text-amber-600">CHĂM SÓC MAI VÀNG</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
            Những đúc kết quý báu từ gần 30 năm gắn bó cùng cây mai miền Tây của Nghệ nhân Nguyệt Ánh giúp hoa mai nở đúng mùng 1 và khỏe mạnh quanh năm.
          </p>
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CARE_GUIDES.map((guide) => (
            <div
              key={guide.id}
              className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
              onClick={() => setSelectedArticle(guide)}
            >
              {/* Article Cover Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                <img
                  src={guide.image}
                  alt={guide.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-sm text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-full">
                  {guide.category}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-stone-400 mb-2.5">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {guide.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {guide.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-stone-900 group-hover:text-amber-700 transition-colors line-clamp-2 leading-snug mb-3">
                    {guide.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-stone-600 line-clamp-3 leading-relaxed mb-4">
                    {guide.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-amber-700 group-hover:text-amber-800">
                  <span>Đọc toàn bộ bài viết</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div 
          className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center"
          onClick={() => setSelectedArticle(null)}
        >
          <div 
            className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-stone-200 my-8 max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-md border-b border-stone-200">
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                {selectedArticle.category}
              </span>
              <button
                onClick={() => setSelectedArticle(null)}
                className="p-2 text-stone-400 hover:text-stone-800 hover:bg-stone-100 rounded-full transition-colors"
                aria-label="Đóng bài viết"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 leading-tight mb-4">
                {selectedArticle.title}
              </h2>

              <div className="flex items-center gap-4 text-xs text-stone-500 mb-6 pb-4 border-b border-stone-100">
                <span>Nghệ nhân Nguyệt Ánh chia sẻ</span>
                <span>•</span>
                <span>{selectedArticle.date}</span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              {/* Cover Image in Article */}
              <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-6 bg-stone-100">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Formatted Content */}
              <div className="prose prose-stone max-w-none text-sm sm:text-base leading-relaxed text-stone-700 space-y-4">
                {selectedArticle.content.split('\n\n').map((block, idx) => {
                  if (block.startsWith('### ')) {
                    return (
                      <h4 key={idx} className="text-lg font-bold text-stone-900 pt-3 border-t border-stone-100">
                        {block.replace('### ', '')}
                      </h4>
                    );
                  }
                  return (
                    <div key={idx} className="whitespace-pre-line">
                      {block}
                    </div>
                  );
                })}
              </div>

              {/* Consultation callout inside guide */}
              <div className="mt-8 p-5 bg-amber-50 rounded-2xl border border-amber-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-stone-700 text-center sm:text-left">
                  <strong className="block text-amber-950 font-bold mb-0.5">
                    Cây mai nhà quý khách đang gặp vấn đề về nụ hoặc sâu bệnh?
                  </strong>
                  Chụp hình cây gửi qua Zalo để Bác Ba tư vấn phác đồ xử lý miễn phí 100%!
                </div>
                <a
                  href={GARDEN_INFO.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shrink-0 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Hỏi Bác Ba Qua Zalo</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
