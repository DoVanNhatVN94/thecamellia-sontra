import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  NEWS_HOME_COUNT,
  NEWS_PAGE_SIZE,
  newsNextPage,
  newsVisibleCount,
  parseNewsPage,
} from "./news-list.ts";

describe("news list paging", () => {
  it("keeps the homepage and listing batch sizes", () => {
    assert.equal(NEWS_HOME_COUNT, 6);
    assert.equal(NEWS_PAGE_SIZE, 8);
  });

  it("parses a 1-based page and falls back to 1", () => {
    assert.equal(parseNewsPage(undefined), 1);
    assert.equal(parseNewsPage("2"), 2);
    assert.equal(parseNewsPage(3), 3);
    assert.equal(parseNewsPage("2.9"), 2);
    assert.equal(parseNewsPage("0"), 1);
    assert.equal(parseNewsPage("-4"), 1);
    assert.equal(parseNewsPage("foo"), 1);
    assert.equal(parseNewsPage({ page: 2 }), 1);
  });

  it("renders page-sized batches and stops at the total", () => {
    assert.equal(newsVisibleCount(1, 108), 8);
    assert.equal(newsVisibleCount(2, 108), 16);
    assert.equal(newsVisibleCount(14, 108), 108);
    assert.equal(newsVisibleCount(1, 3), 3);
    assert.equal(newsVisibleCount(1, 0), 0);
  });

  it("returns the next page only while cards remain", () => {
    assert.equal(newsNextPage(8, 108), 2);
    assert.equal(newsNextPage(16, 108), 3);
    assert.equal(newsNextPage(104, 108), 14);
    assert.equal(newsNextPage(108, 108), null);
    assert.equal(newsNextPage(8, 8), null);
  });
});
