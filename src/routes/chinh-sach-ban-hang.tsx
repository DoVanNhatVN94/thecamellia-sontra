import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/sections/hero";
import { PriceCalculatorSection } from "@/components/sections/price-calculator";
import { SalesPlansSection } from "@/components/sections/sales-plans";
import { GALLERIES, PROJECT } from "@/data/project";
import { SALES_PLANS_META } from "@/data/sales-plans";
import { PAGES, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/chinh-sach-ban-hang")({
  head: () => pageHead(PAGES.salesPolicy),
  component: SalesPolicyPage,
});

function SalesPolicyPage() {
  return (
    <SiteShell>
      <PageHero
        kicker={SALES_PLANS_META.kicker}
        title={`Chính sách bán hàng ${PROJECT.name}`}
        crumbs={[{ label: "Chính sách bán hàng" }]}
        slides={[...GALLERIES.exterior.slice(0, 3)]}
        galleryId="exterior"
      >
        {SALES_PLANS_META.sub} Tính giá và lịch thanh toán theo từng phương án
        ngay trên trang này.
      </PageHero>
      <SalesPlansSection />
      <PriceCalculatorSection />
    </SiteShell>
  );
}
