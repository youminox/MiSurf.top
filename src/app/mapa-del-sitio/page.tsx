import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio — Todas las Páginas Activas | ${SITE_DOMAIN}`,
  description: `Índice HTML completo y actualizado de todas las categorías, calculadora de volumen, páginas legales y artículos activos de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();

  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-5xl space-y-10">
        <header className="rounded-[2.25rem] border border-[#100d0c]/12 bg-[#100d0c] p-8 text-[#ece0d8] sm:p-11">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3 py-1 font-mono text-[11px] font-bold uppercase text-white">
            Índice HTML Rastrear-Fácil
          </span>
          <h1 className="mt-4 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
            Mapa del Sitio de {SITE_DOMAIN}
          </h1>
          <p className="mt-3 text-base text-[#ece0d8]/80">
            Acceso directo a la portada, la calculadora de volumen de tabla, páginas institucionales,
            las 8 categorías temáticas y las {published.length} publicaciones activas a fecha de hoy.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6">
            <h2 className="text-xl font-black text-[#100d0c]">Páginas Principales y Legales</h2>
            <ul className="mt-4 space-y-2 text-sm font-semibold text-[#100d0c]/85">
              <li><Link href="/" className="hover:text-[#c8101a]">Inicio — MiSurf.top</Link></li>
              <li><Link href="/calculadora-volumen-tabla/" className="hover:text-[#c8101a]">Calculadora de Volumen y Tamaño de Tabla</Link></li>
              <li><Link href="/guias/" className="hover:text-[#c8101a]">Catálogo Completo de Guías y Comparativas</Link></li>
              <li><Link href="/carlos-eden-lingan-borja/" className="hover:text-[#c8101a]">Propietario Legal — CARLOS EDEN LINGAN BORJA</Link></li>
              <li><Link href="/sobre-nosotros/" className="hover:text-[#c8101a]">Sobre Nosotros y Metodología Editorial</Link></li>
              <li><Link href="/aviso-afiliados-amazon/" className="hover:text-[#c8101a]">Aviso de Afiliados de Amazon</Link></li>
              <li><Link href="/politica-de-privacidad/" className="hover:text-[#c8101a]">Política de Privacidad</Link></li>
              <li><Link href="/terminos-y-condiciones/" className="hover:text-[#c8101a]">Términos y Condiciones</Link></li>
              <li><Link href="/aviso-legal/" className="hover:text-[#c8101a]">Aviso Legal y Contacto</Link></li>
            </ul>
          </div>

          <div className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6">
            <h2 className="text-xl font-black text-[#100d0c]">8 Categorías de Surf</h2>
            <ul className="mt-4 space-y-2 text-sm font-semibold text-[#100d0c]/85">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-[#c8101a]">
                    {c.icon} {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          {CLUSTERS.map((cluster) => {
            const list = published.filter((a) => a.cluster === cluster.id);
            if (list.length === 0) return null;
            return (
              <section
                key={cluster.id}
                className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#100d0c]/10 pb-3">
                  <h2 className="text-xl font-black text-[#100d0c]">
                    <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#c8101a]">
                      {cluster.name}
                    </Link>
                  </h2>
                  <span className="font-mono text-xs font-bold text-[#c8101a]">
                    {list.length} activas
                  </span>
                </div>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {list.map((art) => (
                    <li key={art.slug} className="text-sm">
                      <Link
                        href={`/${art.slug}/`}
                        className="font-semibold text-[#100d0c]/85 hover:text-[#c8101a] hover:underline"
                      >
                        {art.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
