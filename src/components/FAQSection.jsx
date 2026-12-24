"use client";

import { useState } from "react";
import { FAQS } from "@/data/maiData";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FAQSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="faq" className="py-10 sm:py-14 bg-[#FAF9F6] border-t border-stone-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 mb-6">
          Câu hỏi thường gặp
        </h2>

        <div className="bg-white rounded-xl border border-stone-200 divide-y divide-stone-200">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx}>
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full text-left px-4 sm:px-5 py-4 flex items-center justify-between gap-4 font-medium text-stone-900 hover:bg-stone-50 transition-colors"
                >
                  <span className="text-sm sm:text-base">{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-stone-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 text-sm text-stone-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
