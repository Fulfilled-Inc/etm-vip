"use client";

import { useTranslations } from "next-intl";
import { getSiteSettings } from "@/lib/data";
import { MessageCircle, Send } from "lucide-react";

export default function CTASection() {
  const t = useTranslations("home");
  const settings = getSiteSettings();

  return (
    <section className="bg-gradient-to-br from-amber-500/10 to-amber-600/5 py-16">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-bold text-white">{t("bookingTitle")}</h2>
        <p className="mt-4 text-lg text-gray-300">{t("bookingDescription")}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={settings.messenger.kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FEE500] px-8 py-4 text-base font-bold text-[#3C1E1E] transition-transform hover:scale-105 sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" />
            KakaoTalk
          </a>
          <a
            href={settings.messenger.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0088CC] px-8 py-4 text-base font-bold text-white transition-transform hover:scale-105 sm:w-auto"
          >
            <Send className="h-5 w-5" />
            Telegram
          </a>
        </div>
      </div>
    </section>
  );
}
