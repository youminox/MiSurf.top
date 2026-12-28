import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso | ${SITE_DOMAIN}`,
  description: `Condiciones de uso, exención de responsabilidad deportiva y propiedad intelectual de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-6">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-white sm:p-10">
          <h1 className="text-3xl font-black tracking-[-0.04em] sm:text-5xl">
            Términos y Condiciones de Uso
          </h1>
          <p className="mt-2 font-mono text-xs text-[#ece0d8]/70">
            Titular: {LEGAL_OWNER.name} · {SITE_DOMAIN}
          </p>
        </header>

        <div className="space-y-4 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 text-[16px] leading-relaxed text-[#100d0c]/85 sm:p-10">
          <h2 className="text-xl font-black text-[#100d0c]">1. Aceptación de los Términos</h2>
          <p>
            El acceso y navegación en <strong>{SITE_DOMAIN}</strong>, sitio web propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}), implica la aceptación de estos términos de uso.
          </p>

          <h2 className="text-xl font-black text-[#100d0c]">2. Carácter Orientativo y Seguridad en el Mar</h2>
          <p>
            La Calculadora de Volumen y Tamaño de Tabla, las guías de spots y todos los contenidos
            técnicos publicados en {SITE_DOMAIN} tienen carácter informativo y orientativo. El surf
            es un deporte acuático sometido a corrientes, oleaje y condiciones cambiantes: evalúa
            siempre tu nivel de natación, respeta las señales de socorrismo locales y consulta con
            instructores titulados si te estás iniciando.
          </p>

          <h2 className="text-xl font-black text-[#100d0c]">3. Propiedad Intelectual y Enlaces Externos</h2>
          <p>
            Los textos, estructura, código y recursos gráficos originales de {SITE_DOMAIN} están
            protegidos por las leyes de propiedad intelectual. Las marcas comerciales citadas en las
            comparativas (como Catch Surf, O&apos;Neill, Rip Curl, Quiksilver, FCS, Futures, Dakine
            o Casio) pertenecen a sus respectivos propietarios y se mencionan con fines informativos
            y comparativos.
          </p>

          <h2 className="text-xl font-black text-[#100d0c]">4. Contacto</h2>
          <p>
            Para cualquier cuestión relacionada con estos términos, contacta con{" "}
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
