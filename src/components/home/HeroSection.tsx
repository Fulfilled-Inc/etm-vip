"use client";

import { useTranslations } from "next-intl";
import { ArrowDown } from "lucide-react";

export default function HeroSection() {
  const t = useTranslations("home");

  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-gray-950">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-900/20 via-gray-950 to-gray-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          {t("heroTitle")}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl whitespace-pre-line text-lg text-gray-300 sm:text-xl">
          {t("heroSubtitle")}
        </p>
        <div className="mt-10">
          <a
            href="#booking"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-8 py-4 text-base font-bold text-gray-900 transition-transform hover:scale-105 hover:bg-amber-300"
          >
            {t("heroCTA")}
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-gray-500" />
      </div>
    </section>
  );
}
