"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  setUserAmazonRegion,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  eyebrow: string;
  heading: string;
}

export default function AmazonLiveComparisonBlock({
  products,
  eyebrow,
  heading,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [itemsMap, setItemsMap] = useState<Record<string, AmazonLiveItem>>({});
  const [searchesMap, setSearchesMap] = useState<Record<string, AmazonLiveItem[]>>({});
  const [variationsByAsin, setVariationsByAsin] = useState<
    Record<string, { dimensions: string[]; variations: AmazonLiveVariation[] }>
  >({});
  const [isLiveBundle, setIsLiveBundle] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  const asinsKey = useMemo(
    () => products.map((p) => (p.asinES || "").trim().toUpperCase()).filter(Boolean).join(","),
    [products]
  );
  const queriesKey = useMemo(
    () => products.map((p) => (p.queryES || "").trim()).filter(Boolean).join("||"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) {
      setIsLiveBundle(false);
      return;
    }

    let cancelled = false;
    const asins = asinsKey ? asinsKey.split(",") : [];
    const searchQueries = queriesKey ? queriesKey.split("||") : [];
    const initialVarAsin = asins[0] || undefined;

    fetchAmazonBundle({
      asins,
      searchQueries,
      variationAsin: initialVarAsin,
    }).then(async (res) => {
      if (cancelled) return;
      if (!res.ok || !res.live) {
        setIsLiveBundle(false);
        return;
      }

      setItemsMap(res.items || {});
      setSearchesMap(res.searches || {});
      setIsLiveBundle(true);

      if (initialVarAsin && res.variations.length > 0) {
        setVariationsByAsin((prev) => ({
          ...prev,
          [initialVarAsin]: { dimensions: res.dimensions, variations: res.variations },
        }));
      } else {
        // Attempt GetVariations for the primary resolved ASIN when query-based
        const firstProd = products[0];
        const firstHits = firstProd?.queryES ? res.searches[firstProd.queryES] || [] : [];
        const firstResolved = firstHits.find((h) => h.in_stock) || firstHits[0];
        if (firstResolved?.asin) {
          const varRes = await fetchAmazonVariations(firstResolved.asin);
          if (!cancelled && varRes.live && varRes.variations.length > 1) {
            setVariationsByAsin((prev) => ({
              ...prev,
              [firstResolved.asin]: {
                dimensions: varRes.dimensions,
                variations: varRes.variations,
              },
            }));
          }
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [region, asinsKey, queriesKey, products]);

  const resolvedRows = useMemo(() => {
    return products.map((product) => {
      const asinKey = product.asinES ? product.asinES.trim().toUpperCase() : "";
      const byAsin = asinKey ? itemsMap[asinKey] || null : null;
      const searchHits = product.queryES ? searchesMap[product.queryES] || [] : [];
      const liveItem =
        region === "ES" && isLiveBundle
          ? byAsin || searchHits.find((h) => h.in_stock) || searchHits[0] || null
          : null;
      const alternatives =
        region === "ES" && isLiveBundle
          ? searchHits.filter((h) => h.in_stock && (!liveItem || h.asin !== liveItem.asin))
          : [];
      const varEntry =
        liveItem?.asin && variationsByAsin[liveItem.asin]
          ? variationsByAsin[liveItem.asin]
          : asinKey && variationsByAsin[asinKey]
            ? variationsByAsin[asinKey]
            : null;

      return {
        product,
        liveItem,
        alternatives,
        variations: varEntry?.variations || [],
        variationDimensions: varEntry?.dimensions || [],
      };
    });
  }, [products, itemsMap, searchesMap, variationsByAsin, region, isLiveBundle]);

  const anyTableLivePrice = useMemo(
    () =>
      region === "ES" &&
      isLiveBundle &&
      resolvedRows.some((r) => Boolean(r.liveItem?.price_display)),
    [region, isLiveBundle, resolvedRows]
  );

  const latestFetchedAt = useMemo(() => {
    if (!anyTableLivePrice) return null;
    const found = resolvedRows.find((r) => r.liveItem?.fetched_at)?.liveItem?.fetched_at;
    return formatAmazonFetchedAt(found);
  }, [anyTableLivePrice, resolvedRows]);

  if (!products || products.length === 0) return null;

  return (
    <section id="modelos-analizados" className="scroll-mt-28 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
            {eyebrow}
          </p>
          <h2 className="mt-1 text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
            {heading}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Cambiar vista de productos"
            className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/15 bg-white p-1 text-xs font-bold shadow-xs"
          >
            <button
              type="button"
              onClick={() => setViewMode("cards")}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                viewMode === "cards"
                  ? "bg-[#c8101a] text-white"
                  : "text-[#100d0c]/75 hover:text-[#100d0c]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                viewMode === "table"
                  ? "bg-[#c8101a] text-white"
                  : "text-[#100d0c]/75 hover:text-[#100d0c]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>

          <div
            role="group"
            aria-label="Seleccionar tienda Amazon"
            className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/12 bg-[#ece0d8]/80 p-1 text-[11px] font-bold"
          >
            <button
              type="button"
              onClick={() => setUserAmazonRegion("ES")}
              className={`rounded-full px-2.5 py-1.5 transition-colors ${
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
              className={`rounded-full px-2.5 py-1.5 transition-colors ${
                region === "US"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🌎 US·LATAM
            </button>
          </div>
        </div>
      </div>

      {viewMode === "cards" ? (
        <div className="space-y-6">
          {resolvedRows.map((row, idx) => (
            <AmazonProductCard
              key={idx}
              product={row.product}
              index={idx}
              region={region}
              liveItem={row.liveItem}
              alternatives={row.alternatives}
              variations={row.variations}
              variationDimensions={row.variationDimensions}
              isLiveBundle={isLiveBundle}
              liveDataManaged={true}
            />
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-[1.75rem] border border-[#100d0c]/12 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-[#100d0c] bg-[#f6eee9]">
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]">
                    Modelo
                  </th>
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]">
                    Ideal para
                  </th>
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]">
                    Claves técnicas
                  </th>
                  {anyTableLivePrice && (
                    <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]">
                      Precio · Stock (ES)
                    </th>
                  )}
                  <th className="px-4 py-3.5 text-right font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]">
                    Amazon
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#100d0c]/10">
                {resolvedRows.map((row, idx) => {
                  const img =
                    region === "ES" && isLiveBundle
                      ? row.liveItem?.image_medium_url || row.liveItem?.image_large_url
                      : null;
                  const hasLivePrice =
                    region === "ES" && isLiveBundle && Boolean(row.liveItem?.price_display);
                  return (
                    <tr key={idx} className="align-top hover:bg-[#faf5f2]">
                      <td className="px-4 py-4">
                        <div className="flex items-start gap-3">
                          {img && (
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1">
                              <img
                                src={img}
                                alt={row.product.name}
                                loading="lazy"
                                className="h-full w-full object-contain"
                              />
                            </div>
                          )}
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#100d0c] font-mono text-[10px] font-bold text-[#ece0d8]">
                                {idx + 1}
                              </span>
                              {row.product.badge && (
                                <span className="rounded-full bg-[#c8101a]/10 px-2 py-0.5 text-[10px] font-bold text-[#c8101a]">
                                  {row.product.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 font-black text-[#100d0c]">{row.product.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-xs font-semibold text-[#100d0c]/80">
                        {row.product.bestFor}
                      </td>
                      <td className="px-4 py-4">
                        <ul className="space-y-1 text-xs text-[#100d0c]/80">
                          {(row.product.keySpecs || []).slice(0, 3).map((s, si) => (
                            <li key={si} className="flex items-start gap-1.5">
                              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c8101a]" />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                      {anyTableLivePrice && (
                        <td className="px-4 py-4 whitespace-nowrap">
                          {hasLivePrice ? (
                            <div className="space-y-1">
                              <div className="flex items-baseline gap-1.5">
                                <span className="font-mono text-sm font-black text-[#100d0c]">
                                  {row.liveItem?.price_display}
                                </span>
                                {row.liveItem?.list_price_display &&
                                  row.liveItem.list_price_display !== row.liveItem.price_display && (
                                    <span className="font-mono text-[11px] text-[#100d0c]/45 line-through">
                                      {row.liveItem.list_price_display}
                                    </span>
                                  )}
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                {typeof row.liveItem?.savings_percentage === "number" &&
                                  row.liveItem.savings_percentage > 0 && (
                                    <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-black text-white">
                                      -{row.liveItem.savings_percentage}%
                                    </span>
                                  )}
                                {row.liveItem?.is_out_of_stock ? (
                                  <span className="text-[11px] font-bold text-amber-700">
                                    Temporalmente sin stock
                                  </span>
                                ) : row.liveItem?.in_stock ? (
                                  <span className="text-[11px] font-bold text-emerald-700">
                                    ✓ En stock
                                  </span>
                                ) : null}
                              </div>
                            </div>
                          ) : (
                            <span className="text-xs font-semibold text-[#100d0c]/55">
                              Ver en Amazon
                            </span>
                          )}
                        </td>
                      )}
                      <td className="px-4 py-4 text-right whitespace-nowrap">
                        <AmazonButton
                          queryES={row.product.queryES}
                          queryUS={row.product.queryUS}
                          asinES={row.liveItem?.asin || row.product.asinES}
                          asinUS={row.product.asinUS}
                          hrefOverride={row.liveItem?.detail_page_url || null}
                          regionOverride={region}
                          label="Ver oferta"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {latestFetchedAt && (
            <div className="border-t border-[#100d0c]/10 bg-[#faf5f2] px-4 py-2.5 font-mono text-[10px] text-[#100d0c]/55">
              Precios y disponibilidad de Amazon España actualizados el {latestFetchedAt}. Pueden variar en Amazon.
            </div>
          )}
        </div>
      )}
    </section>
  );
}
