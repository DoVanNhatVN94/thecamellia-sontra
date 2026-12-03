/** Homepage shows this many newest cards (virtual:news-latest). */
export const NEWS_HOME_COUNT = 6;

/** /tin-tuc first paint and each infinite-scroll / ?page= batch. */
export const NEWS_PAGE_SIZE = 8;

/** 1-based page from a search value. Invalid or missing values become 1. */
export function parseNewsPage(value: unknown): number {
  const raw = typeof value === "string" || typeof value === "number" ? Number(value) : NaN;
  if (!Number.isFinite(raw) || raw < 1) return 1;
  return Math.floor(raw);
}

/** How many cards to render for a 1-based ?page= value. */
export function newsVisibleCount(
  page: number,
  total: number,
  pageSize = NEWS_PAGE_SIZE,
): number {
  if (total <= 0 || pageSize <= 0) return 0;
  const safePage = Math.max(1, page);
  return Math.min(total, safePage * pageSize);
}

/** Next 1-based page, or null when everything is already visible. */
export function newsNextPage(
  visibleCount: number,
  total: number,
  pageSize = NEWS_PAGE_SIZE,
): number | null {
  if (visibleCount >= total || pageSize <= 0) return null;
  return Math.floor(visibleCount / pageSize) + 1;
}
