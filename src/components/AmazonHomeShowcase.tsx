"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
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
} from "@/lib/amazon-creators-client";

interface ShowcaseItem {
  id: string;
  badge: string;
  name: string;
  bestFor: string;
  specs: string[];
  queryES: string;
  queryUS: string;
  guideSlug: string;
  guideLabel: string;
}

const FLAGSHIP_SURF_PRODUCTS: ShowcaseItem[] = [
  {
    id: "catch-surf-odysea-log",
    badge: "Softboard #1 Iniciación",
    name: "Catch Surf Odysea Log 7'0\" / 8'0\"",
    bestFor: "Principiantes y progresión rápida con máximo volumen y triple stringer",
    specs: ["72 L (7'0\") – 86 L (8'0\")", "Triple stringer de arce", "Quillas desmontables"],
    queryES: "Catch Surf Odysea Log tabla surf",
    queryUS: "Catch Surf Odysea Log surfboard",
    guideSlug: "catch-surf-odysea-log",
    guideLabel: "Leer prueba completa",
  },
  {
    id: "rip-curl-dawn-patrol-43",
    badge: "Neopreno Invierno",
    name: "Rip Curl Dawn Patrol 4/3 Chest Zip",
    bestFor: "Aguas de 12–17 °C (Norte de España, Galicia, Perú y Chile)",
    specs: ["Neopreno E5 + Flash Lining", "Costuras GBS selladas", "Chest Zip"],
    queryES: "Rip Curl Dawn Patrol 4 3 neopreno",
    queryUS: "Rip Curl Dawn Patrol 4 3 wetsuit",
    guideSlug: "oneill-epic-vs-rip-curl-dawn-patrol",
    guideLabel: "Ver comparativa vs O'Neill",
  },
  {
    id: "fcs-ii-performer-pc",
    badge: "Quillas Polivalentes",
    name: "FCS II Performer PC Thruster",
    bestFor: "Todo tipo de olas con equilibrio entre velocidad, giro y control",
    specs: ["Núcleo Performance Core", "Sistema click FCS II", "Tallas S / M / L"],
    queryES: "FCS II Performer PC quillas",
    queryUS: "FCS II Performer PC thruster fins",
    guideSlug: "fcs-ii-performer-thruster",
    guideLabel: "Ver análisis técnico",
  },
  {
    id: "casio-gshock-gbx-100",
    badge: "Reloj de Mareas",
    name: "Casio G-Shock G-Lide GBX-100",
    bestFor: "Gráficos de mareas MIP de alto contraste y ~2 años sin cargar",
    specs: ["Pantalla MIP antirreflejo", "3.300 spots pregrabados", "200 m / 20 ATM"],
    queryES: "Casio G-Shock GBX-100 surf",
    queryUS: "Casio G-Shock GBX-100 surf tide watch",
    guideSlug: "mejores-relojes-mareas-surf",
    guideLabel: "Ver ranking de relojes",
  },
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [searchesMap, setSearchesMap] = useState<Record<string, AmazonLiveItem[]>>({});
  const [isLive, setIsLive] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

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

  useEffect(() => {
    if (region !== "ES") {
      setIsLive(false);
      return;
    }
    let cancelled = false;
    fetchAmazonBundle({
      searchQueries: FLAGSHIP_SURF_PRODUCTS.map((p) => p.queryES),
    }).then((res) => {
      if (cancelled) return;
      if (res.ok && res.live) {
        setSearchesMap(res.searches || {});
        setIsLive(true);
      } else {
        setIsLive(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [region]);

  const cards = useMemo(() => {
    return FLAGSHIP_SURF_PRODUCTS.map((item) => {
      const hits = region === "ES" && isLive ? searchesMap[item.queryES] || [] : [];
      const liveItem = hits.find((h) => h.in_stock) || hits[0] || null;
      const alternatives = hits.filter(
        (h) => h.in_stock && !h.is_out_of_stock && (!liveItem || h.asin !== liveItem.asin)
      );
      return { item, liveItem, alternatives };
    });
  }, [region, isLive, searchesMap]);

  const fetchedAtLabel = useMemo(() => {
    if (region !== "ES" || !isLive) return null;
    const firstWithPrice = cards.find((c) => c.liveItem?.price_display && c.liveItem?.fetched_at);
    return formatAmazonFetchedAt(firstWithPrice?.liveItem?.fetched_at);
  }, [region, isLive, cards]);

  return (
    <section
      id="vitrina-amazon"
      className="relative z-10 scroll-mt-24 border-b border-[#100d0c]/12 bg-[#f6eee9] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Equipamiento Estrella · Amazon Verificado
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Los 4 imprescindibles del quiver.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Selección editorial de los cuatro pilares más recomendados en nuestras comparativas
              de surf: softboard de referencia, neopreno 4/3 sellado, quillas polivalentes FCS II
              y reloj de mareas.
            </p>
          </div>

          <div
            role="group"
            aria-label="Cambiar región de Amazon"
            className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/15 bg-white p-1 text-xs font-bold shadow-xs"
          >
            <button
              type="button"
              onClick={() => setUserAmazonRegion("ES")}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                region === "ES"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🇪🇸 Amazon España
            </button>
            <button
              type="button"
              onClick={() => setUserAmazonRegion("US")}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                region === "US"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🌎 USA / Latam
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ item, liveItem, alternatives }) => {
            const imgUrl =
              region === "ES" && isLive && !brokenImages[item.id]
                ? liveItem?.image_large_url || liveItem?.image_medium_url || null
                : null;
            const showLivePrice =
              region === "ES" && isLive && Boolean(liveItem?.price_display);
            const showDiscount =
              showLivePrice &&
              typeof liveItem?.savings_percentage === "number" &&
              liveItem.savings_percentage > 0;
            const showOutOfStock =
              region === "ES" && isLive && Boolean(liveItem?.is_out_of_stock);

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-[1.5rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-xl"
              >
                <div className="space-y-3">
                  {imgUrl && (
                    <a
                      href={liveItem?.detail_page_url || undefined}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border border-[#100d0c]/10 bg-white p-3"
                    >
                      <img
                        src={imgUrl}
                        alt={item.name}
                        loading="lazy"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="h-full w-full object-contain"
                      />
                    </a>
                  )}

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                      {item.badge}
                    </span>
                    {showLivePrice && liveItem?.in_stock && !showOutOfStock && (
                      <span className="inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                        ✓ En stock
                      </span>
                    )}
                    {showDiscount && (
                      <span className="inline-flex rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-black text-white">
                        -{liveItem?.savings_percentage}%
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-black leading-snug text-[#100d0c]">
                    {item.name}
                  </h3>

                  <p className="text-xs leading-relaxed text-[#100d0c]/75">
                    {item.bestFor}
                  </p>

                  {showLivePrice && (
                    <div className="flex flex-wrap items-baseline gap-2 pt-0.5">
                      <span className="font-mono text-xl font-black text-[#100d0c]">
                        {liveItem?.price_display}
                      </span>
                      {liveItem?.list_price_display &&
                        liveItem.list_price_display !== liveItem.price_display && (
                          <span className="font-mono text-xs text-[#100d0c]/45 line-through">
                            {liveItem.list_price_display}
                          </span>
                        )}
                    </div>
                  )}

                  {showOutOfStock && (
                    <div className="rounded-xl border border-amber-400/50 bg-amber-50 p-2.5 text-[11px] font-bold text-amber-950">
                      Temporalmente sin stock en Amazon España.
                      {alternatives[0] && (
                        <a
                          href={
                            alternatives[0].detail_page_url ||
                            `https://www.amazon.es/dp/${alternatives[0].asin}?tag=charlielingan-21`
                          }
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className="mt-1 block text-[#c8101a] underline"
                        >
                          Ver alternativa en stock →
                        </a>
                      )}
                    </div>
                  )}

                  <ul className="space-y-1 pt-1">
                    {item.specs.map((spec, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-1.5 font-mono text-[11px] text-[#100d0c]/80"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0a2a9c]" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 space-y-2.5 border-t border-[#100d0c]/10 pt-4">
                  <AmazonButton
                    queryES={item.queryES}
                    queryUS={item.queryUS}
                    asinES={liveItem?.asin}
                    hrefOverride={liveItem?.detail_page_url || null}
                    regionOverride={region}
                    label="Ver en Amazon"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                  />
                  <Link
                    href={`/${item.guideSlug}/`}
                    className="block text-center text-xs font-bold text-[#0a2a9c] hover:text-[#c8101a]"
                  >
                    {item.guideLabel} →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {fetchedAtLabel && (
          <p className="mt-5 font-mono text-[11px] text-[#100d0c]/55">
            Precios y disponibilidad de Amazon España actualizados el {fetchedAtLabel}. Pueden
            variar en Amazon. Enlaces de afiliado sin coste extra para ti.
          </p>
        )}
      </div>
    </section>
  );
}
