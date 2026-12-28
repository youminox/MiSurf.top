import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `${LEGAL_OWNER.name} (Charlie Lingan) — Propietario y Fundador de ${SITE_DOMAIN}`,
  description: `Conoce a ${LEGAL_OWNER.name} (Charlie Lingan), propietario legal, fundador y responsable editorial de ${SITE_DOMAIN}. Contacto directo, propósito editorial y trayectoria empresarial.`,
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    title: `${LEGAL_OWNER.name} — Fundador y Propietario de ${SITE_DOMAIN}`,
    description: `Responsable editorial y propietario legal de ${SITE_DOMAIN}. Contacto: ${LEGAL_OWNER.email}.`,
  },
};

export default function OwnerProfilePage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/carlos-eden-lingan-borja/#profilepage`,
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        name: `${LEGAL_OWNER.name} — Propietario de ${SITE_DOMAIN}`,
        inLanguage: "es",
        mainEntity: {
          "@id": `${SITE_URL}/carlos-eden-lingan-borja/#person`,
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/carlos-eden-lingan-borja/#person`,
        name: LEGAL_OWNER.name,
        alternateName: LEGAL_OWNER.shortName,
        email: `mailto:${LEGAL_OWNER.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lima",
          addressCountry: "PE",
        },
        jobTitle: `Fundador y Responsable Editorial de ${SITE_NAME}`,
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        sameAs: [LEGAL_OWNER.officialUrl],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <section className="pb-24 pt-28 sm:pt-32">
        <div className="wrap max-w-5xl space-y-10">
          <header className="relative overflow-hidden rounded-[2.5rem] border border-[#100d0c]/15 bg-[#100d0c] p-8 text-[#ece0d8] shadow-2xl sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#c8101a]/25 blur-3xl"
            />
            <div className="relative z-10 max-w-3xl space-y-5">
              <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                Propietario Legal · Fundador y Responsable Editorial
              </span>
              <h1 className="text-4xl font-black leading-[0.98] tracking-[-0.045em] text-white sm:text-6xl">
                {LEGAL_OWNER.name}
              </h1>
              <p className="text-base leading-relaxed text-[#ece0d8]/85 sm:text-lg">
                Soy el propietario legal, fundador y responsable editorial de{" "}
                <strong>{SITE_DOMAIN}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>.
                Esta página acredita con total claridad quién está detrás de este proyecto, por qué
                creamos esta guía especializada en surf y cómo puedes contactar conmigo directamente.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a href={`mailto:${LEGAL_OWNER.email}`} className="btn text-base">
                  Escribir a {LEGAL_OWNER.email}
                </a>
                <Link href="/calculadora-volumen-tabla/" className="more text-white">
                  Probar la calculadora de volumen
                </Link>
              </div>
            </div>
          </header>

          <div className="grid gap-6 md:grid-cols-12">
            <article className="space-y-4 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm md:col-span-7 sm:p-9">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
                Propósito Editorial de {SITE_DOMAIN}
              </span>
              <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
                Por qué creamos esta guía especializada en surf para España y Latinoamérica
              </h2>
              <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
                Cuando alguien da sus primeros pasos en el surf o busca renovar su equipo tras
                varias temporadas, suele toparse con las mismas frustraciones: tablas compradas sin
                el volumen suficiente para su peso, neoprenos que dejan pasar agua por una talla o
                grosor mal elegidos, quillas incompatibles entre cajas FCS II y Futures o resinas
                que arruinan el núcleo de espuma EPS.
              </p>
              <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
                Creamos <strong>{SITE_DOMAIN}</strong> con el propósito real de ayudar a cada
                lector a resolver esas dudas técnicas sin rodeos, calcular sus litros orientativos
                de forma sencilla y tomar decisiones de compra inteligentes mediante guías claras y
                comparativas honestas de equipamiento disponible en Amazon España y Latinoamérica.
              </p>
            </article>

            <aside className="flex flex-col justify-between space-y-5 rounded-[2rem] border border-[#100d0c]/12 bg-[#f6eee9] p-7 md:col-span-5 sm:p-9">
              <div className="space-y-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                  Transparencia y Contacto Directo
                </span>
                <h3 className="text-2xl font-black tracking-tight text-[#100d0c]">
                  ¿Tienes dudas o consultas?
                </h3>
                <p className="text-sm leading-relaxed text-[#100d0c]/82">
                  Si tienes dudas sobre medidas de tablas, compatibilidad de accesorios, sugerencias
                  de destinos o cualquier consulta editorial o comercial relacionada con{" "}
                  {SITE_DOMAIN}, puedes escribirme directamente a mi correo:
                </p>
                <p className="pt-1">
                  <a
                    href={`mailto:${LEGAL_OWNER.email}`}
                    className="inline-flex items-center gap-2 font-mono text-sm font-black text-[#c8101a] underline decoration-2 underline-offset-4 hover:text-[#100d0c]"
                  >
                    {LEGAL_OWNER.email}
                  </a>
                </p>
              </div>

              <div className="rounded-2xl border border-[#100d0c]/10 bg-white p-4 text-xs leading-relaxed text-[#100d0c]/75">
                <strong>Cumplimiento AdSense y Amazon Afiliados:</strong> Todos los enlaces
                comerciales hacia Amazon cumplen estrictamente el Acuerdo Operativo de Afiliados y
                las directrices de transparencia y calidad de Google.
              </div>
            </aside>
          </div>

          <article className="space-y-5 rounded-[2.25rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-10">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a4a00]">
              Trayectoria Empresarial y Respaldo
            </span>
            <h2 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-4xl">
              Trayectoria de Charlie Lingan y proyectos que respaldan esta publicación
            </h2>
            <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
              Detrás de cada plataforma digital y guía especializada que desarrollo existe una
              gestión real enfocada en utilidad práctica, calidad de producto y transparencia desde
              Lima, Peru. Mi trayectoria empresarial incluye proyectos consolidados como{" "}
              <strong>You Minox</strong>, <strong>Venzzio</strong> y <strong>Proflimsa</strong>, que
              respaldan nuestra visión exigente al analizar marcas, materiales y servicio al
              consumidor.
            </p>
            <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
              Si quieres conocer más sobre mi recorrido emprendedor, mis proyectos digitales y otras
              publicaciones especializadas, puedes visitar mi web oficial en{" "}
              <a
                href="https://charlielingan.com"
                className="font-black text-[#c8101a] underline decoration-2 underline-offset-4 hover:text-[#100d0c]"
              >
                charlielingan.com
              </a>
              .
            </p>

            <div className="grid gap-4 pt-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#100d0c]/10 bg-[#f6eee9] p-5">
                <p className="font-mono text-xs font-bold uppercase text-[#c8101a]">Referencia 01</p>
                <p className="mt-1.5 text-lg font-black text-[#100d0c]">You Minox</p>
                <p className="mt-1 text-xs leading-relaxed text-[#100d0c]/75">
                  Proyecto enfocado en comercio electrónico especializado, calidad de producto y
                  atención directa al cliente.
                </p>
              </div>
              <div className="rounded-2xl border border-[#100d0c]/10 bg-[#f6eee9] p-5">
                <p className="font-mono text-xs font-bold uppercase text-[#0a2a9c]">Referencia 02</p>
                <p className="mt-1.5 text-lg font-black text-[#100d0c]">Venzzio</p>
                <p className="mt-1 text-xs leading-relaxed text-[#100d0c]/75">
                  Marca orientada al desarrollo comercial, diseño de catálogo y posicionamiento
                  digital sostenido.
                </p>
              </div>
              <div className="rounded-2xl border border-[#100d0c]/10 bg-[#f6eee9] p-5">
                <p className="font-mono text-xs font-bold uppercase text-[#7a4a00]">Referencia 03</p>
                <p className="mt-1.5 text-lg font-black text-[#100d0c]">Proflimsa</p>
                <p className="mt-1 text-xs leading-relaxed text-[#100d0c]/75">
                  Operación empresarial respaldada por gestión logística confiable y soluciones
                  técnicas profesionales.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
