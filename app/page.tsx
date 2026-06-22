import type { Metadata } from "next";
import {
  AboutSection,
  BenefitsSection,
  ContactsSection,
  GallerySection,
  Hero,
  MenuSection,
} from "@/components/sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo/metadata";
import { homeJsonLdGraph } from "@/lib/seo/json-ld";
import { pageSeo, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = createPageMetadata({
  ...pageSeo.home,
  keywords: siteConfig.seo.keywords,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLdGraph()} />
      <Hero />
      <AboutSection />
      <BenefitsSection />
      <GallerySection />
      <MenuSection />
      <ContactsSection />
    </>
  );
}
