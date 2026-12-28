import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto | ${SITE_DOMAIN}`,
  description: `Datos identificativos del propietario legal y canales de contacto oficiales de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-6">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-white sm:p-10">
          <h1 className="text-3xl font-black tracking-[-0.04em] sm:text-5xl">
            Aviso Legal y Contacto
          </h1>
          <p className="mt-2 font-mono text-xs text-[#ece0d8]/70">
            Información Corporativa · {SITE_DOMAIN}
          </p>
        </header>

        <div className="space-y-4 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 text-[16px] leading-relaxed text-[#100d0c]/85 sm:p-10">
          <h2 className="text-xl font-black text-[#100d0c]">Titular del Sitio Web</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <strong>Propietario Legal:</strong>{" "}
              <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
                {LEGAL_OWNER.name}
              </Link>
            </li>
            <li>
              <strong>Domicilio:</strong> {LEGAL_OWNER.address}
            </li>
            <li>
              <strong>Dominio:</strong> {SITE_DOMAIN} ({SITE_URL})
            </li>
            <li>
              <strong>Correo electrónico de contacto:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
                {LEGAL_OWNER.email}
              </a>
            </li>
          </ul>
          <p className="pt-2">
            Si detectas algún dato técnico desactualizado, deseas ejercer tus derechos de privacidad
            o tienes una consulta editorial sobre nuestras guías de surf, escríbenos directamente a{" "}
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
