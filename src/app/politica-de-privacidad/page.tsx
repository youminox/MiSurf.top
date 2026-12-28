import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad | ${SITE_DOMAIN}`,
  description: `Política de privacidad, tratamiento de datos y cookies de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PrivacidadPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-6">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-white sm:p-10">
          <h1 className="text-3xl font-black tracking-[-0.04em] sm:text-5xl">
            Política de Privacidad
          </h1>
          <p className="mt-2 font-mono text-xs text-[#ece0d8]/70">
            Responsable: {LEGAL_OWNER.name} · {LEGAL_OWNER.address}
          </p>
        </header>

        <div className="space-y-4 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 text-[16px] leading-relaxed text-[#100d0c]/85 sm:p-10">
          <h2 className="text-xl font-black text-[#100d0c]">1. Responsable del Tratamiento</h2>
          <p>
            El responsable de este sitio web ({SITE_DOMAIN}) es{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.name}
            </Link>
            , domiciliado en {LEGAL_OWNER.address}, con correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>

          <h2 className="text-xl font-black text-[#100d0c]">2. Datos Recopilados y Finalidad</h2>
          <p>
            {SITE_DOMAIN} no exige registro de cuenta para navegar ni para utilizar la Calculadora de
            Volumen de Tabla. Almacenamos únicamente: (a) tu preferencia local de tienda Amazon
            (España o USA/Latam) en el almacenamiento local del navegador; (b) las consultas que
            envíes voluntariamente al asistente de chat online para responder tus dudas técnicas de
            surf; y (c) los datos que remitas directamente por correo electrónico.
          </p>

          <h2 className="text-xl font-black text-[#100d0c]">3. Publicidad (Google AdSense) y Afiliación</h2>
          <p>
            Este sitio utiliza Google AdSense para mostrar anuncios y participa en el Programa de
            Afiliados de Amazon. Proveedores terceros, incluido Google, pueden utilizar cookies para
            mostrar anuncios basados en visitas anteriores del usuario a este u otros sitios web.
            Puedes gestionar o inhabilitar la publicidad personalizada desde la configuración de
            anuncios de tu cuenta de Google o mediante las opciones de cookies de tu navegador.
          </p>

          <h2 className="text-xl font-black text-[#100d0c]">4. Derechos del Usuario</h2>
          <p>
            Puedes solicitar el acceso, rectificación o eliminación de cualquier comunicación
            enviada a nuestro chat o correo electrónico escribiendo a{" "}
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
