import type { NewsCard } from "./types";
import { NEWS_LATEST as loadedLatest } from "virtual:news-latest";

/** Newest listing cards for the homepage. A separate virtual module so the home chunk does not ship the full catalog. */
export const NEWS_LATEST: readonly NewsCard[] = loadedLatest;
