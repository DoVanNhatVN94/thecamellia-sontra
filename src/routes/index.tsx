import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/site-shell";
import { Hero } from "@/components/sections/hero";
import {
  AmenitiesPreview,
  ArchitectureSection,
  CtaBand,
  ExteriorSlider,
  FactsSection,
  FaqSection,
  InteriorGallery,
  LegalSection,
  LocationSection,
  NewsPreview,
  PartnerStrip,
  PolicySection,
  StatementBand,
  StorySection,
  UnderstandSection,
  UnitsPreview,
} from "@/components/sections/home-sections";
import { SalesPlansSection } from "@/components/sections/sales-plans";
import { PAGES, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => {
    const base = pageHead(PAGES.home);
    // Homepage-only SEO override: "Website chính thức chủ đầu tư".
    // PAGES.home stays unchanged because its description also feeds the JSON-LD.
    const title = "The Camellia Sơn Trà – Website chính thức chủ đầu tư | Căn hộ biển Đà Nẵng";
    const description =
      "Website chính thức chủ đầu tư The Camellia Sơn Trà – Đà Nẵng: 469 căn hộ biển kề rừng, sổ hồng lâu dài, giá từ 1,98 tỷ. Giao lộ Lê Văn Lương – Lê Đức Thọ, P. Sơn Trà. Nhận bảng giá.";
    const siteName = "The Camellia Sơn Trà – Website chính thức chủ đầu tư";
    const meta = base.meta.map((m) => {
      if ("title" in m) return { title };
      if ("name" in m && (m.name === "description" || m.name === "twitter:description")) return { ...m, content: description };
      if ("name" in m && m.name === "twitter:title") return { ...m, content: title };
      if ("property" in m && m.property === "og:description") return { ...m, content: description };
      if ("property" in m && m.property === "og:title") return { ...m, content: title };
      if ("property" in m && m.property === "og:site_name") return { ...m, content: siteName };
      return m;
    });
    return {
      ...base,
      meta,
      links: [
        ...(base.links ?? []),
        {
          rel: "preload",
          as: "image",
          href: "/images/hero-aerial.webp",
          type: "image/webp",
          imageSrcSet: "/images/hero-aerial-640.webp 640w, /images/hero-aerial.webp 1080w",
          imageSizes: "100vw",
        },
      ],
    };
  },
  component: Home,
});

function Home() {
  return (
    <SiteShell>
      <Hero />
      <StatementBand />
      <StorySection />
      <ExteriorSlider />
      <FactsSection />
      <UnderstandSection />
      <LocationSection />
      <ArchitectureSection />
      <AmenitiesPreview />
      <InteriorGallery />
      <UnitsPreview />
      <PolicySection />
      <SalesPlansSection />
      <LegalSection />
      <FaqSection />
      <NewsPreview />
      <PartnerStrip />
      <CtaBand />
    </SiteShell>
  );
}
