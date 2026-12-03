import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/hero";
import { Button } from "@/components/ui/button";
import { NEWS_CARDS } from "@/data/news/cards";
import { SmartImg } from "@/lib/image-src";
import { NEWS_PAGE_SIZE, newsNextPage, newsVisibleCount, parseNewsPage } from "@/lib/news-list";
import { PAGES, absUrl, pageHead } from "@/lib/seo";

type NewsSearch = {
  page?: number;
};

export const Route = createFileRoute("/tin-tuc/")({
  validateSearch: (search: Record<string, unknown>): NewsSearch => {
    const page = parseNewsPage(search.page);
    return page > 1 ? { page } : {};
  },
  head: ({ match }) => {
    const base = pageHead(PAGES.news);
    const page = parseNewsPage(match.search.page);
    const last = Math.max(1, Math.ceil(NEWS_CARDS.length / NEWS_PAGE_SIZE));
    const links = [...(base.links ?? [])];
    if (page > 1) {
      const prev = page === 2 ? "/tin-tuc" : `/tin-tuc?page=${page - 1}`;
      links.push({ rel: "prev", href: absUrl(prev) });
    }
    if (page < last) {
      links.push({ rel: "next", href: absUrl(`/tin-tuc?page=${page + 1}`) });
    }
    return { ...base, links };
  },
  component: NewsIndex,
});

function NewsIndex() {
  const navigate = Route.useNavigate();
  const search = Route.useSearch();
  const page = parseNewsPage(search.page);
  const total = NEWS_CARDS.length;
  const minVisible = newsVisibleCount(page, total);
  const [loaded, setLoaded] = useState(minVisible);
  const visibleCount = Math.max(loaded, minVisible);
  const visible = NEWS_CARDS.slice(0, visibleCount);
  const nextPage = newsNextPage(visibleCount, total);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLoaded((current) => Math.max(current, minVisible));
  }, [minVisible]);

  useEffect(() => {
    const implied = Math.ceil(visibleCount / NEWS_PAGE_SIZE);
    if (implied > page) {
      void navigate({
        search: implied > 1 ? { page: implied } : {},
        replace: true,
        resetScroll: false,
      });
    }
  }, [navigate, page, visibleCount]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || visibleCount >= total || typeof IntersectionObserver === "undefined") {
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setLoaded((current) => Math.min(current + NEWS_PAGE_SIZE, total));
        }
      },
      { rootMargin: "320px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [total, visibleCount]);

  return (
    <>
      <PageHero
        kicker="Tin tức"
        title="Tin tức The Camellia Sơn Trà"
        crumbs={[{ label: "Tin tức" }]}
        slides={NEWS_CARDS.slice(0, 3).map((n) => ({ src: n.image, alt: n.title }))}
      >
        Sự kiện ra mắt, tiến độ pháp lý và những câu chuyện sống tại Sơn Trà.
      </PageHero>
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {visible.map((n, i) => (
              <Reveal key={n.slug} delay={(i % NEWS_PAGE_SIZE) * 80}>
                <Link
                  to="/tin-tuc/$slug"
                  params={{ slug: n.slug }}
                  className="group flex h-full flex-col overflow-hidden rounded-xl bg-paper shadow-border"
                >
                  <div className="aspect-video overflow-hidden rounded-t-xl">
                    <SmartImg
                      slot={`news:${n.slug}`}
                      src={n.image}
                      alt={n.title}
                      loading={i < 2 ? "eager" : "lazy"}
                      decoding="async"
                      className={`size-full object-cover transition-transform duration-700 group-hover:scale-105 ${n.imageObjectClass ?? ""}`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs tracking-[0.16em] uppercase text-muted">{n.date}</p>
                    <h2 className="mt-2 line-clamp-3 min-h-[4.5rem] font-display text-2xl leading-snug group-hover:text-terracotta sm:min-h-[4.875rem]">
                      {n.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{n.excerpt}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm text-terracotta">
                      Đọc bài viết <ArrowRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          {nextPage ? (
            <div className="mt-10 flex flex-col items-center gap-4">
              <div ref={sentinelRef} aria-hidden="true" className="h-px w-full" />
              <Button variant="outline" size="lg" asChild>
                <Link to="/tin-tuc" search={{ page: nextPage }} resetScroll={false}>
                  Xem thêm
                </Link>
              </Button>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
