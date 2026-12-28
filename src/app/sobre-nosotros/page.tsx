import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial | ${SITE_DOMAIN}`,
  description: `Conoce la metodología de evaluación técnica de tablas, neoprenos, quillas y accesorios de surf en ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2.25rem] border border-[#100d0c]/12 bg-[#100d0c] p-8 text-[#ece0d8] sm:p-11">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3 py-1 font-mono text-[11px] font-bold uppercase text-white">
            Metodología Editorial · E-E-A-T
          </span>
          <h1 className="mt-4 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
            Sobre {SITE_DOMAIN} y cómo evaluamos cada equipo de surf
          </h1>
          <p className="mt-3 text-base text-[#ece0d8]/80">
            Guía independiente en español enfocada en ayudar a principiantes y surfistas de España y
            Latinoamérica a elegir el volumen correcto, el neopreno adecuado y accesorios duraderos.
          </p>
        </header>

        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 text-[16px] leading-relaxed text-[#100d0c]/85 sm:p-10">
          <h2 className="text-2xl font-black text-[#100d0c]">Nuestra Metodología de Análisis</h2>
          <p>
            En <strong>{SITE_DOMAIN}</strong> no publicamos fichas copiadas de catálogos ni
            recomendamos tablas imposibles de encontrar. Cada artículo transaccional y guía técnica
            pasa por cuatro filtros estrictos:
          </p>
          <ul className="space-y-2.5 pl-4">
            <li>
              <strong>1. Stock real verificable en Amazon:</strong> Analizamos únicamente marcas y
              modelos con disponibilidad contrastada en Amazon España y Amazon USA/Latinoamérica.
            </li>
            <li>
              <strong>2. Compatibilidad y seguridad técnica:</strong> Verificamos sistemas de cajas
              (FCS II vs Futures), compatibilidad química de resinas (Epoxy para EPS vs Poliéster
              para PU), tablas de temperaturas para neoprenos y ratios de volumen en litros.
            </li>
            <li>
              <strong>3. Pros y contras honestos:</strong> Señalamos claramente cuándo un modelo de
              iniciación se queda corto para olas potentes o cuándo una gama alta no justifica el
              sobrecoste para quien surfea diez días al año.
            </li>
            <li>
              <strong>4. Independencia editorial:</strong> Nuestras recomendaciones se basan en
              relación calidad-precio y durabilidad, nunca en acuerdos patrocinados ocultos.
            </li>
          </ul>

          <h2 className="pt-2 text-2xl font-black text-[#100d0c]">Titularidad y Contacto</h2>
          <p>
            Este sitio web es propiedad legal y responsabilidad editorial de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-black text-[#c8101a] underline">
              {LEGAL_OWNER.name}
            </Link>
            , domiciliado en {LEGAL_OWNER.address}. Para correcciones, consultas técnicas o
            sugerencias, escríbenos a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
