import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon | ${SITE_DOMAIN}`,
  description: `Divulgación transparente del Programa de Afiliados de Amazon en ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-6">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-white sm:p-10">
          <h1 className="text-3xl font-black tracking-[-0.04em] sm:text-5xl">
            Aviso de Afiliados de Amazon
          </h1>
          <p className="mt-2 font-mono text-xs text-[#ece0d8]/70">
            Titular: {LEGAL_OWNER.name} · {SITE_DOMAIN}
          </p>
        </header>

        <div className="space-y-4 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 text-[16px] leading-relaxed text-[#100d0c]/85 sm:p-10">
          <p>
            <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            (domiciliado en {LEGAL_OWNER.address}), participa en el Programa de Afiliados de Amazon
            EU (Amazon.es) y en el Programa de Afiliados de Amazon Services LLC (Amazon.com),
            programas diseñados para ofrecer a los sitios web un modo de obtener comisiones por
            publicidad, publicitando e incluyendo enlaces hacia Amazon.es y Amazon.com.
          </p>
          <p>
            <strong>En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas
            que cumplen los requisitos aplicables.</strong>
          </p>
          <p>
            Los precios, tallas, colores y disponibilidad de los productos de surf mostrados pueden
            variar en cualquier momento en la plataforma de Amazon. El precio final y las condiciones
            de compra aplicables son siempre los indicados en el sitio web de Amazon en el momento
            de efectuar el pedido. Comprar a través de nuestros enlaces nunca supone ningún recargo
            ni coste adicional para el usuario.
          </p>
          <p>
            Para cualquier consulta sobre nuestra política de afiliación, puedes escribirnos a{" "}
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
