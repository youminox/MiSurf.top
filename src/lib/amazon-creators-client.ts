"use client";

import { AMAZON_TAG_ES } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_SEARCH_QUERIES_PER_BUNDLE = 6;
const MAX_ASINS_PER_BUNDLE = 10;
const MEMORY_CACHE_TTL_MS = 10 * 60 * 1000;

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  partnerTag?: string;
}

export interface AmazonBundleResponse {
  ok: boolean;
  live: boolean;
  reason?: string;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const bundleCache = new Map<string, CacheEntry<AmazonBundleResponse>>();
const inflightBundles = new Map<string, Promise<AmazonBundleResponse>>();

const variationCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonLiveVariation[]; live: boolean }>
>();
const inflightVariations = new Map<
  string,
  Promise<{ dimensions: string[]; variations: AmazonLiveVariation[]; live: boolean }>
>();

function normalizeAsins(asins?: string[]): string[] {
  if (!Array.isArray(asins)) return [];
  const unique = new Set<string>();
  for (const raw of asins) {
    const clean = String(raw || "").trim().toUpperCase();
    if (ASIN_RE.test(clean)) unique.add(clean);
  }
  return Array.from(unique);
}

function normalizeQueries(queries?: string[]): string[] {
  if (!Array.isArray(queries)) return [];
  const unique = new Set<string>();
  for (const raw of queries) {
    const clean = String(raw || "").trim();
    if (clean) unique.add(clean);
  }
  return Array.from(unique);
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  if (arr.length === 0) return [];
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

function buildBundleCacheKey(
  asins: string[],
  searchQueries: string[],
  variationAsin: string,
  partnerTag: string
): string {
  return JSON.stringify({
    a: [...asins].sort(),
    q: [...searchQueries].sort(),
    v: variationAsin,
    t: partnerTag,
  });
}

async function fetchSingleBundleChunk(payload: {
  asins: string[];
  searchQueries: string[];
  variationAsin: string;
  partnerTag: string;
}): Promise<AmazonBundleResponse> {
  const key = buildBundleCacheKey(
    payload.asins,
    payload.searchQueries,
    payload.variationAsin,
    payload.partnerTag
  );

  const now = Date.now();
  const cached = bundleCache.get(key);
  if (cached && cached.expiresAt > now) {
    return cached.value;
  }

  const inflight = inflightBundles.get(key);
  if (inflight) return inflight;

  const promise = (async (): Promise<AmazonBundleResponse> => {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country: "ES",
          partner_tag: payload.partnerTag,
          asins: payload.asins,
          search_queries: payload.searchQueries,
          variation_asin: payload.variationAsin || undefined,
        }),
        signal: controller.signal,
      }).finally(() => clearTimeout(timeout));

      const data = await res.json().catch(() => null);
      if (!res.ok || !data || data.ok !== true) {
        return {
          ok: false,
          live: false,
          reason: data?.reason || `http_${res.status}`,
          items: {},
          searches: {},
          dimensions: [],
          variations: [],
        };
      }

      const result: AmazonBundleResponse = {
        ok: true,
        live: Boolean(data.live),
        reason: data.reason,
        items: (data.items && typeof data.items === "object" ? data.items : {}) as Record<
          string,
          AmazonLiveItem
        >,
        searches: (data.searches && typeof data.searches === "object"
          ? data.searches
          : {}) as Record<string, AmazonLiveItem[]>,
        dimensions: Array.isArray(data.dimensions) ? data.dimensions : [],
        variations: Array.isArray(data.variations) ? data.variations : [],
      };

      bundleCache.set(key, {
        value: result,
        expiresAt: Date.now() + MEMORY_CACHE_TTL_MS,
      });
      return result;
    } catch {
      return {
        ok: false,
        live: false,
        reason: "network_error",
        items: {},
        searches: {},
        dimensions: [],
        variations: [],
      };
    } finally {
      inflightBundles.delete(key);
    }
  })();

  inflightBundles.set(key, promise);
  return promise;
}

/**
 * Deduplicated client for Amazon Creators API ES (`amazon-products` Edge Function).
 * Automatically chunks ASINs (up to 10) and search_queries (up to 6) per bundle call.
 */
export async function fetchAmazonBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResponse> {
  const partnerTag = req.partnerTag || AMAZON_TAG_ES;
  const asins = normalizeAsins(req.asins);
  const searchQueries = normalizeQueries(req.searchQueries);
  const variationAsin = ASIN_RE.test(String(req.variationAsin || "").trim().toUpperCase())
    ? String(req.variationAsin || "").trim().toUpperCase()
    : "";

  if (asins.length === 0 && searchQueries.length === 0 && !variationAsin) {
    return {
      ok: true,
      live: false,
      items: {},
      searches: {},
      dimensions: [],
      variations: [],
    };
  }

  const asinChunks = chunkArray(asins, MAX_ASINS_PER_BUNDLE);
  const queryChunks = chunkArray(searchQueries, MAX_SEARCH_QUERIES_PER_BUNDLE);
  const totalChunks = Math.max(asinChunks.length, queryChunks.length, 1);

  const chunkPromises: Promise<AmazonBundleResponse>[] = [];
  for (let i = 0; i < totalChunks; i++) {
    chunkPromises.push(
      fetchSingleBundleChunk({
        asins: asinChunks[i] || [],
        searchQueries: queryChunks[i] || [],
        variationAsin: i === 0 ? variationAsin : "",
        partnerTag,
      })
    );
  }

  const responses = await Promise.all(chunkPromises);
  const mergedItems: Record<string, AmazonLiveItem> = {};
  const mergedSearches: Record<string, AmazonLiveItem[]> = {};
  let mergedDimensions: string[] = [];
  let mergedVariations: AmazonLiveVariation[] = [];
  let anyLive = false;
  let anyOk = false;
  let firstReason: string | undefined;

  for (const r of responses) {
    if (r.ok) anyOk = true;
    if (r.live) anyLive = true;
    if (!firstReason && r.reason) firstReason = r.reason;
    Object.assign(mergedItems, r.items);
    Object.assign(mergedSearches, r.searches);
    if (r.variations.length > 0 && mergedVariations.length === 0) {
      mergedVariations = r.variations;
      mergedDimensions = r.dimensions;
    }
  }

  return {
    ok: anyOk,
    live: anyLive,
    reason: anyLive ? undefined : firstReason,
    items: mergedItems,
    searches: mergedSearches,
    dimensions: mergedDimensions,
    variations: mergedVariations,
  };
}

export async function fetchAmazonVariations(
  asin: string,
  partnerTag = AMAZON_TAG_ES
): Promise<{ dimensions: string[]; variations: AmazonLiveVariation[]; live: boolean }> {
  const cleanAsin = String(asin || "").trim().toUpperCase();
  if (!ASIN_RE.test(cleanAsin)) {
    return { dimensions: [], variations: [], live: false };
  }

  const key = `${cleanAsin}:${partnerTag}`;
  const cached = variationCache.get(key);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value;
  }
  const inflight = inflightVariations.get(key);
  if (inflight) return inflight;

  const promise = (async () => {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6500);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "variations",
          country: "ES",
          partner_tag: partnerTag,
          asin: cleanAsin,
        }),
        signal: controller.signal,
      }).finally(() => clearTimeout(timeout));

      const data = await res.json().catch(() => null);
      const result = {
        dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
        variations: Array.isArray(data?.variations) ? data.variations : [],
        live: Boolean(data?.live && Array.isArray(data?.variations) && data.variations.length > 0),
      };
      variationCache.set(key, { value: result, expiresAt: Date.now() + MEMORY_CACHE_TTL_MS });
      return result;
    } catch {
      return { dimensions: [], variations: [], live: false };
    } finally {
      inflightVariations.delete(key);
    }
  })();

  inflightVariations.set(key, promise);
  return promise;
}

export function formatAmazonFetchedAt(iso?: string | null): string | null {
  if (!iso) return null;
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return null;
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  } catch {
    return null;
  }
}
