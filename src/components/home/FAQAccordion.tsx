"use client";

import { useLocale, useTranslations } from "next-intl";
import { getFAQs } from "@/lib/data";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function FAQAccordion() {
  const t = useTranslations("home");
  const locale = useLocale();
  const faqs = getFAQs();
  const [openId, setOpenId] = useState<string | null>(null);

  function toggle(id: string) {
    setOpenId(openId === id ? null : id);
  }

  return (
    <section className="py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center text-3xl font-bold text-white">
          {t("faqTitle")}
        </h2>
        <div className="mt-10 space-y-3">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="overflow-hidden rounded-xl border border-white/10 bg-gray-900/50"
            >
              <button
                onClick={() => toggle(faq.id)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="pr-4 text-base font-medium text-white">
                  {faq.question[locale] ?? faq.question.ko}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-gray-400 transition-transform duration-200 ${
                    openId === faq.id ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openId === faq.id && (
                <div className="border-t border-white/5 px-6 py-5">
                  <p className="text-sm leading-relaxed text-gray-300">
                    {faq.answer[locale] ?? faq.answer.ko}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
