import { getLocale } from "next-intl/server";
import { getFAQs } from "@/lib/data";
import { generateOrganizationJsonLd, generateWebSiteJsonLd, generateFAQPageJsonLd } from "@/lib/jsonld";
import JsonLd from "@/components/shared/JsonLd";
import HeroSection from "@/components/home/HeroSection";
import ServiceGrid from "@/components/home/ServiceGrid";
import CitySelector from "@/components/home/CitySelector";
import RecentPosts from "@/components/home/RecentPosts";
import CTASection from "@/components/shared/CTASection";
import FAQAccordion from "@/components/home/FAQAccordion";

export default async function HomePage() {
  const locale = await getLocale();
  const faqs = getFAQs();

  return (
    <>
      <JsonLd data={generateOrganizationJsonLd()} />
      <JsonLd data={generateWebSiteJsonLd()} />
      <JsonLd data={generateFAQPageJsonLd(faqs, locale)} />
      <HeroSection />
      <ServiceGrid />
      <CitySelector />
      <RecentPosts />
      <div id="booking">
        <CTASection />
      </div>
      <FAQAccordion />
    </>
  );
}
