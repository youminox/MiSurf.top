import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import RavelSurfScrollFilm from "@/components/home/RavelSurfScrollFilm";
import RavelSurfShowcaseSection from "@/components/home/RavelSurfShowcaseSection";
import SurfVolumeCalculator from "@/components/SurfVolumeCalculator";
import AmazonHomeShowcase from "@/components/AmazonHomeShowcase";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Guía de Surf, Calculadora de Volumen de Tabla y Equipamiento`,
  description:
    "Guía especializada en surf para principiantes y deportistas de España y Latinoamérica. Calculadora orientativa de volumen en litros, análisis de tablas, neoprenos, quillas, inventos, fundas, ceras y destinos de surf.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Guía de Surf, Calculadora de Litros y Comparativas Reales`,
    description:
      "Calcula el volumen ideal de tu tabla de surf y compara neoprenos, softboards, quillas FCS II/Futures, inventos y accesorios en Amazon España y USA/Latam.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Cuántos litros necesita mi primera tabla de surf si soy principiante?",
    a: "Como regla orientativa (Guild Factor de iniciación entre 0.85 y 0.95 L/kg), un adulto de 70–80 kg que empieza en espuma suele progresar mucho más rápido con una softboard (corchopán) de 7'6\" a 8'0\" y entre 65 y 82 litros. Priorizar el volumen sobre una tabla corta acelera el take-off y multiplica el número de olas por sesión.",
  },
  {
    q: "¿Qué grosor de traje de neopreno debo elegir para surfear en España o Latinoamérica?",
    a: "Depende de la temperatura real del agua: 5/4 mm con capucha para aguas por debajo de 13 °C (invierno gallego, sur de Chile o Mar del Plata), 4/3 mm Chest Zip sellado entre 13 y 17 °C (norte de España, Lima o Pichilemu), 3/2 mm entre 17 y 21 °C (Canarias, Cádiz o Baja California) y shorty de 2 mm o licra UPF 50+ por encima de 21 °C (Costa Rica, El Salvador o verano mediterráneo).",
  },
  {
    q: "¿Las quillas FCS II encajan en una tabla con cajas Futures?",
    a: "No. Son dos sistemas incompatibles físicamente: FCS II utiliza dos tapones separados sin tornillo obligatorio (encaje por clic) mientras que Futures emplea una única ranura longitudinal continua con tornillo delantero. Antes de comprar un juego nuevo de quillas debes revisar siempre la base de tu tabla.",
  },
  {
    q: "¿Puedo reparar cualquier tabla de surf con resina solar Solarez de poliéster?",
    a: "Rotundamente no. La resina de poliéster disuelve al instante los núcleos de espuma EPS presentes en las tablas de epoxy. Si tu tabla es de epoxy o no estás seguro del núcleo, utiliza siempre resina Solarez UV Epoxy (compatible con ambos tipos de fibra).",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: LEGAL_OWNER.shortName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Ravel-Style Pinned Scroll-Scrubbed Surf Film (700svh) + Fixed Buoy Rail */}
      <RavelSurfScrollFilm />

      {/* 2. Ravel-Style 2-Row Showcase + Self-Drawing Continuous Red Surf Leash */}
      <RavelSurfShowcaseSection />

      {/* 3. Interactive Surfboard Volume (Liters) & Size Calculator */}
      <SurfVolumeCalculator publishedSlugs={publishedSlugs} />

      {/* 3b. Live Amazon Flagship Surf Showcase (ES Creators API Hybrid) */}
      <AmazonHomeShowcase />

      {/* 4. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="relative z-10 scroll-mt-24 bg-[#ece0d8] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Rankings y Modelos Estrella · Selección Visual
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Comparativas con foto real.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
                  Los análisis comerciales pilares de nuestra guía: rankings actualizados y pruebas
                  técnicas de tablas, neoprenos, quillas FCS II/Futures, inventos Dakine, ceras,
                  fundas, ponchos y relojes de mareas disponibles en Amazon.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Ver catálogo completo ({published.length} activas)
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  data-reveal=""
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/55 hover:shadow-xl"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#e0d4ce]">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                        {item.transactionalSubtype
                          ? SUBTYPE_LABELS[item.transactionalSubtype]
                          : "Comparativa"}
                      </span>
                      <h3 className="mt-2.5 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-xs font-black text-[#0a2a9c] group-hover:text-[#c8101a]">
                      Leer análisis →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. 8 Thematic Surf Silos / Categories */}
      <section
        id="categorias"
        className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-white py-16 sm:py-24"
      >
        <div className="wrap">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Arquitectura de Silos · 8 Categorías Especializadas
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Explora todo el equipamiento.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Cada categoría agrupa sus rankings principales, análisis de modelos concretos, guías
              de marca, comparativas cara a cara y tutoriales técnicos de técnica, mantenimiento y
              destinos en España y Latinoamérica.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((cluster) => (
              <Link
                key={cluster.id}
                href={`/categoria/${cluster.id}/`}
                data-reveal=""
                className="group flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-[#f6eee9] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a] hover:bg-white hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{cluster.icon}</span>
                    <span className="rounded-full bg-[#100d0c] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#ece0d8]">
                      {countByCluster.get(cluster.id) || 0} guías
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                    {cluster.shortName}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/75">
                    {cluster.description}
                  </p>
                </div>
                <p className="mt-4 font-mono text-[11px] font-bold uppercase text-[#c8101a]">
                  Explorar categoría →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Informational Guides (Technique, Maintenance & Destinations) */}
      {featuredInfos.length > 0 && (
        <section className="relative z-10 border-t border-[#100d0c]/12 bg-[#ece0d8] py-16 sm:py-24">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#0a2a9c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Técnica, Lectura del Mar y Destinos
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Guías prácticas de surf.
                </h2>
              </div>
              <Link href="/guias/" className="more">
                Explorar todas las guías
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  data-reveal=""
                  className="group flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0a2a9c] hover:shadow-lg"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase text-[#0a2a9c]">
                      Guía Técnica · {info.readTime}
                    </span>
                    <h3 className="mt-2.5 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                      {info.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#100d0c]/75">
                      {info.metaDescription}
                    </p>
                  </div>
                  <p className="mt-4 text-xs font-black text-[#100d0c] group-hover:text-[#c8101a]">
                    Leer guía →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Methodology & Home FAQs */}
      <section className="relative z-10 border-t border-[#100d0c]/12 bg-white py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="inline-flex rounded-full bg-[#7a4a00]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase text-[#7a4a00]">
              Cómo Investigamos y Evaluamos
            </span>
            <h2 className="ravel-h text-4xl sm:text-5xl">
              Criterio técnico sin humo.
            </h2>
            <p className="text-base leading-relaxed text-[#100d0c]/80">
              Cada comparativa de {SITE_DOMAIN} analiza materiales reales (EPS vs PU, neopreno
              limestone, costuras GBS, uretano de inventos y compatibilidad FCS II / Futures) junto
              a la disponibilidad efectiva en Amazon España y Amazon USA/Latinoamérica.
            </p>
            <div className="pt-2">
              <Link href="/sobre-nosotros/" className="more">
                Conocer nuestra metodología editorial
              </Link>
            </div>
          </div>

          <div className="divide-y divide-[#100d0c]/12 rounded-[1.75rem] border border-[#100d0c]/12 bg-[#f6eee9] p-6 sm:p-8 lg:col-span-7">
            {HOME_FAQS.map((item, idx) => (
              <details key={idx} className="group py-4 first:pt-1 last:pb-1" open={idx === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-black text-[#100d0c] group-hover:text-[#c8101a]">
                  <span>{item.q}</span>
                  <span className="font-mono text-lg text-[#c8101a] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-[#100d0c]/80">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
