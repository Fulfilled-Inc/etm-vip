"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { useRouter } from "@/i18n/navigation";
import { locales } from "@/i18n/config";
import { Menu, X, Globe } from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/" as const, labelKey: "home" as const },
  { href: "/blog" as const, labelKey: "blog" as const },
  { href: "/guide" as const, labelKey: "guide" as const },
];

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  function switchLocale(newLocale: string) {
    router.replace(pathname, { locale: newLocale });
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-gray-950/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-white">
            ETM <span className="text-amber-400">VIP</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.labelKey}
              href={item.href}
              className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
            >
              {t(item.labelKey)}
            </Link>
          ))}
        </nav>

        {/* Right side: Language + Mobile Toggle */}
        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <div className="flex items-center gap-1 rounded-lg border border-white/10 px-2 py-1">
            <Globe className="h-4 w-4 text-gray-400" />
            {locales.map((loc) => (
              <button
                key={loc}
                onClick={() => switchLocale(loc)}
                className={`rounded px-2 py-0.5 text-xs font-medium transition-colors ${
                  locale === loc
                    ? "bg-amber-400 text-gray-900"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {loc.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-gray-300"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <nav className="border-t border-white/10 bg-gray-950 px-4 py-4 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.labelKey}
              href={item.href}
              className="block py-3 text-sm font-medium text-gray-300 hover:text-white"
              onClick={() => setMobileOpen(false)}
            >
              {t(item.labelKey)}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
