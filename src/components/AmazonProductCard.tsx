"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  setUserAmazonRegion,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

interface AmazonProductCardProps {
  product: ArticleProduct;
  index?: number;
  region?: AmazonRegion;
  liveItem?: AmazonLiveItem | null;
  alternatives?: AmazonLiveItem[];
  variations?: AmazonLiveVariation[];
  variationDimensions?: string[];
  isLiveBundle?: boolean;
  liveDataManaged?: boolean;
}

export default function AmazonProductCard({
  product,
  index,
  region: regionProp,
  liveItem: liveItemProp = null,
  alternatives: alternativesProp = [],
  variations: variationsProp = [],
  variationDimensions: variationDimensionsProp = [],
  isLiveBundle = false,
  liveDataManaged = false,
}: AmazonProductCardProps) {
  const [internalRegion, setInternalRegion] = useState<AmazonRegion>("ES");
  const [fetchedItem, setFetchedItem] = useState<AmazonLiveItem | null>(null);
  const [fetchedAlts, setFetchedAlts] = useState<AmazonLiveItem[]>([]);
  const [fetchedVars, setFetchedVars] = useState<AmazonLiveVariation[]>([]);
  const [fetchedDims, setFetchedDims] = useState<string[]>([]);
  const [fetchedLive, setFetchedLive] = useState(false);
  const [selectedVarAsin, setSelectedVarAsin] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  const region = regionProp ?? internalRegion;

  useEffect(() => {
    if (regionProp) return;
    setInternalRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setInternalRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, [regionProp]);

  // Standalone auto-hydration when rendered outside AmazonLiveComparisonBlock
  useEffect(() => {
    if (liveDataManaged || region !== "ES") return;
    let cancelled = false;
    fetchAmazonBundle({
      asins: product.asinES ? [product.asinES] : [],
      searchQueries: product.queryES ? [product.queryES] : [],
      variationAsin: product.asinES,
    }).then((res) => {
      if (cancelled || !res.ok || !res.live) return;
      const byAsin = product.asinES ? res.items[product.asinES.toUpperCase()] : undefined;
      const searchHits = product.queryES ? res.searches[product.queryES] || [] : [];
      const primary = byAsin || searchHits.find((h) => h.in_stock) || searchHits[0] || null;
      const alts = searchHits.filter(
        (h) => h.in_stock && (!primary || h.asin !== primary.asin)
      );
      setFetchedItem(primary);
      setFetchedAlts(alts);
      setFetchedVars(res.variations || []);
      setFetchedDims(res.dimensions || []);
      setFetchedLive(Boolean(primary));
    });
    return () => {
      cancelled = true;
    };
  }, [liveDataManaged, region, product.asinES, product.queryES]);

  const liveItem = liveDataManaged ? liveItemProp : fetchedItem;
  const alternatives = liveDataManaged ? alternativesProp : fetchedAlts;
  const variations = liveDataManaged ? variationsProp : fetchedVars;
  const variationDimensions = liveDataManaged ? variationDimensionsProp : fetchedDims;
  const isLive = region === "ES" && (liveDataManaged ? isLiveBundle : fetchedLive) && Boolean(liveItem);

  const selectedVariation = useMemo(() => {
    if (!selectedVarAsin || variations.length === 0) return null;
    return variations.find((v) => v.asin === selectedVarAsin) || null;
  }, [selectedVarAsin, variations]);

  useEffect(() => {
    setImgError(false);
  }, [selectedVarAsin, liveItem?.image_large_url, region]);

  const activeImageUrl =
    isLive
      ? selectedVariation?.image_url ||
        liveItem?.image_large_url ||
        liveItem?.image_medium_url ||
        null
      : null;

  const activePriceDisplay = isLive
    ? selectedVariation?.price_display ?? liveItem?.price_display ?? null
    : null;
  const activeListPriceDisplay = isLive
    ? selectedVariation?.list_price_display ?? liveItem?.list_price_display ?? null
    : null;
  const activeSavingsPct = isLive
    ? selectedVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeInStock = isLive
    ? selectedVariation
      ? selectedVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;
  const activeOutOfStock = isLive
    ? selectedVariation
      ? selectedVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;
  const activeDetailUrl = isLive
    ? selectedVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;
  const activeAsin = selectedVariation?.asin || liveItem?.asin || product.asinES;

  const showLivePriceBlock =
    region === "ES" && isLive && Boolean(activePriceDisplay);
  const showDiscount =
    showLivePriceBlock &&
    typeof activeSavingsPct === "number" &&
    activeSavingsPct > 0;
  const showStrikethrough =
    showLivePriceBlock &&
    Boolean(activeListPriceDisplay) &&
    activeListPriceDisplay !== activePriceDisplay;

  const inStockAlternatives = useMemo(() => {
    if (!isLive || !activeOutOfStock) return [];
    return alternatives
      .filter((a) => a.in_stock && !a.is_out_of_stock && a.asin !== activeAsin)
      .slice(0, 3);
  }, [isLive, activeOutOfStock, alternatives, activeAsin]);

  const formattedUpdatedAt = showLivePriceBlock
    ? formatAmazonFetchedAt(liveItem?.fetched_at)
    : null;

  return (
    <article className="group relative overflow-hidden rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8101a]/35 hover:shadow-lg sm:p-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {activeImageUrl && !imgError && (
          <a
            href={activeDetailUrl || undefined}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            aria-label={`Ver ${product.name} en Amazon España`}
            className="flex h-40 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#100d0c]/10 bg-white p-3 sm:h-44 sm:w-44"
          >
            <img
              src={activeImageUrl}
              alt={product.name}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>
        )}

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                {typeof index === "number" && (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#100d0c] font-mono text-xs font-bold text-[#ece0d8]">
                    #{index + 1}
                  </span>
                )}
                {product.badge && (
                  <span className="inline-flex rounded-full bg-[#c8101a]/10 px-3 py-1 text-xs font-bold text-[#c8101a]">
                    {product.badge}
                  </span>
                )}
                {showLivePriceBlock && activeInStock && !activeOutOfStock && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 ring-1 ring-emerald-700/20">
                    ✓ En stock
                  </span>
                )}
                {showDiscount && (
                  <span className="inline-flex rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-[11px] font-black text-white">
                    -{activeSavingsPct}%
                  </span>
                )}
              </div>

              <h3 className="text-xl font-black tracking-tight text-[#100d0c] sm:text-2xl">
                {product.name}
              </h3>
              <p className="text-sm font-semibold text-[#0a2a9c]">
                Ideal para:{" "}
                <span className="font-semibold text-[#100d0c]/80">{product.bestFor}</span>
              </p>
            </div>

            {!regionProp && (
              <div className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/12 bg-[#ece0d8]/70 p-1 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setUserAmazonRegion("ES")}
                  className={`rounded-full px-2.5 py-1 transition-colors ${
                    region === "ES"
                      ? "bg-[#100d0c] text-[#ece0d8]"
                      : "text-[#100d0c]/70 hover:text-[#100d0c]"
                  }`}
                >
                  🇪🇸 ES
                </button>
                <button
                  type="button"
                  onClick={() => setUserAmazonRegion("US")}
                  className={`rounded-full px-2.5 py-1 transition-colors ${
                    region === "US"
                      ? "bg-[#100d0c] text-[#ece0d8]"
                      : "text-[#100d0c]/70 hover:text-[#100d0c]"
                  }`}
                >
                  🌎 US·LATAM
                </button>
              </div>
            )}
          </div>

          {showLivePriceBlock && (
            <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
              <span className="font-mono text-2xl font-black tracking-tight text-[#100d0c]">
                {activePriceDisplay}
              </span>
              {showStrikethrough && (
                <span className="font-mono text-sm font-semibold text-[#100d0c]/45 line-through">
                  {activeListPriceDisplay}
                </span>
              )}
              <span className="font-mono text-[11px] font-bold uppercase text-[#100d0c]/55">
                Amazon España
              </span>
            </div>
          )}

          {region === "ES" && isLive && variations.length > 1 && (
            <div className="pt-2">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/60">
                {variationDimensions.length > 0
                  ? `Opciones disponibles (${variationDimensions.join(" / ")})`
                  : "Variantes en Amazon España"}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {variations.map((v) => {
                  const isSelected = (selectedVariation?.asin || liveItem?.asin) === v.asin;
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => setSelectedVarAsin(v.asin)}
                      className={`rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                        isSelected
                          ? "border-[#100d0c] bg-[#100d0c] text-white"
                          : v.is_out_of_stock
                            ? "border-[#100d0c]/15 bg-[#faf5f2] text-[#100d0c]/45 line-through hover:border-[#100d0c]/30"
                            : "border-[#100d0c]/20 bg-[#faf5f2] text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
                      }`}
                    >
                      {v.label}
                      {v.price_display ? ` · ${v.price_display}` : ""}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {region === "ES" && isLive && activeOutOfStock && (
        <div className="mt-4 rounded-2xl border border-amber-400/50 bg-amber-50 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex rounded-full bg-amber-500 px-2.5 py-0.5 font-mono text-[10px] font-black uppercase text-white">
              Temporalmente sin stock
            </span>
            <p className="text-xs font-bold text-amber-950">
              Este modelo figura temporalmente sin stock en Amazon España.
            </p>
          </div>
          {inStockAlternatives.length > 0 && (
            <div className="mt-3 space-y-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-900">
                Alternativas disponibles en stock ahora mismo:
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {inStockAlternatives.map((alt) => (
                  <a
                    key={alt.asin}
                    href={
                      alt.detail_page_url ||
                      `https://www.amazon.es/dp/${alt.asin}?tag=charlielingan-21`
                    }
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-amber-900/15 bg-white p-2.5 transition-colors hover:border-[#c8101a]"
                  >
                    {(alt.image_medium_url || alt.image_large_url) && (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#100d0c]/10 bg-white p-1">
                        <img
                          src={alt.image_medium_url || alt.image_large_url || ""}
                          alt={alt.title || "Alternativa en stock"}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-xs font-bold leading-snug text-[#100d0c]">
                        {alt.title || "Ver alternativa disponible"}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        {alt.price_display && (
                          <span className="font-mono text-xs font-black text-[#c8101a]">
                            {alt.price_display}
                          </span>
                        )}
                        <span className="text-[10px] font-bold text-emerald-700">
                          ✓ En stock →
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.keySpecs.map((spec, idx) => (
            <span
              key={idx}
              className="rounded-lg border border-[#100d0c]/10 bg-[#faf5f2] px-2.5 py-1 font-mono text-xs text-[#100d0c]/85"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <p className="mt-4 text-[15px] leading-relaxed text-[#100d0c]/85">{product.analysis}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/10 bg-emerald-50/60 p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-900">
            Puntos fuertes
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.pros || []).map((pro, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 font-black text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-[#c8101a]/15 bg-[#c8101a]/[0.04] p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
            A tener en cuenta
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.cons || []).map((con, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 font-black text-[#c8101a]">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
        <div className="space-y-0.5">
          <span className="block text-xs font-semibold text-[#100d0c]/60">
            Enlace verificado de afiliado Amazon · Sin coste extra para ti
          </span>
          {formattedUpdatedAt && (
            <span className="block font-mono text-[10px] text-[#100d0c]/50">
              Precio y disponibilidad en Amazon.es actualizados el {formattedUpdatedAt}. Pueden variar.
            </span>
          )}
        </div>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={activeAsin || product.asinES}
          asinUS={product.asinUS}
          hrefOverride={activeDetailUrl}
          regionOverride={region}
          label={showLivePriceBlock ? "Ver oferta en Amazon" : "Ver precio en Amazon"}
        />
      </div>
    </article>
  );
}
