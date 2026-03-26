import { useLocale, useTranslations } from "next-intl";
import { getCategories } from "@/lib/data";

export default function ServiceGrid() {
  const t = useTranslations("home");
  const locale = useLocale();
  const categories = getCategories();

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-white">
          {t("categoriesTitle")}
        </h2>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gray-900/50 p-6 text-center transition-all hover:border-amber-400/30 hover:bg-gray-900/80 sm:p-8"
            >
              <span className="text-4xl">{category.icon}</span>
              <h3 className="mt-3 text-sm font-semibold text-white sm:text-base">
                {category.name[locale] ?? category.name.ko}
              </h3>
              <p className="mt-1 hidden text-xs text-gray-400 sm:block">
                {category.description[locale] ?? category.description.ko}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
