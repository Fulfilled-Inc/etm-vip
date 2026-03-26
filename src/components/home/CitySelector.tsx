import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getCities } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function CitySelector() {
  const t = useTranslations("home");
  const locale = useLocale();
  const cities = getCities();

  return (
    <section className="bg-gray-900/30 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-white">
          {t("citiesTitle")}
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {cities.map((city) => (
            <Link
              key={city.id}
              href={`/${city.slug}`}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gray-900/50 transition-all hover:border-amber-400/30"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-gray-800 sm:h-64">
                <Image
                  src={city.heroImage}
                  alt={city.name[locale] ?? city.name.ko}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 to-transparent" />
              </div>

              {/* Text overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white">
                  {city.name[locale] ?? city.name.ko}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-gray-300">
                  {city.description[locale] ?? city.description.ko}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-amber-400 transition-transform group-hover:translate-x-1">
                  {t("citiesTitle")} <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
