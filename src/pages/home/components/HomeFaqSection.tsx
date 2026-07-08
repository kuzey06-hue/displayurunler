import { useState } from "react";
import { Link } from "react-router-dom";
import { useFaqItems } from "@/lib/content";

export default function HomeFaqSection() {
  const { data: faqItems } = useFaqItems();
  const [openId, setOpenId] = useState<string | null>("faq1");
  const displayFaqs = faqItems.slice(0, 5);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold text-[#E63329] uppercase tracking-widest mb-3">Sıkça Sorulan Sorular</p>
          <h2 className="text-3xl md:text-4xl font-black text-[#0A1F44] mb-4">Merak Ettikleriniz</h2>
          <p className="text-gray-500 text-sm md:text-base">Ürünlerimiz ve hizmetlerimiz hakkında en çok sorulan sorular.</p>
        </div>

        <div className="space-y-3 mb-10">
          {displayFaqs.map((faq) => (
            <div
              key={faq.id}
              className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                openId === faq.id ? "border-[#E63329]/30 bg-red-50/50" : "border-gray-100 bg-white"
              }`}
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
              >
                <span className={`text-sm md:text-base font-semibold ${openId === faq.id ? "text-[#E63329]" : "text-[#0A1F44]"}`}>
                  {faq.question}
                </span>
                <div className={`w-6 h-6 flex items-center justify-center rounded-full flex-shrink-0 transition-all duration-200 ${openId === faq.id ? "bg-[#E63329] rotate-45" : "bg-gray-100"}`}>
                  <i className={`ri-add-line text-sm ${openId === faq.id ? "text-white" : "text-gray-500"}`} />
                </div>
              </button>
              {openId === faq.id && (
                <div className="px-6 pb-5">
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/sss" className="inline-flex items-center gap-2 text-[#E63329] font-semibold text-sm hover:gap-3 transition-all">
            Tüm Soruları Gör <i className="ri-arrow-right-line" />
          </Link>
        </div>
      </div>
    </section>
  );
}
