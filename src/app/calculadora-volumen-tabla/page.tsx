import type { Metadata } from "next";
import Link from "next/link";
import SurfVolumeCalculator from "@/components/SurfVolumeCalculator";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Calculadora de Volumen y Tamaño de Tabla de Surf (Litros) | ${SITE_DOMAIN}`,
  description:
    "Calcula los litros exactos y el tamaño orientativo de tu tabla de surf según tu peso, estatura, condición física, nivel de experiencia y tipo de olas. Incluye recomendación de neopreno y quillas.",
  alternates: { canonical: `${SITE_URL}/calculadora-volumen-tabla/` },
};

export default function CalculatorPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `Calculadora de Volumen y Tamaño de Tabla de Surf — ${SITE_DOMAIN}`,
    url: `${SITE_URL}/calculadora-volumen-tabla/`,
    applicationCategory: "SportsApplication",
    operatingSystem: "Web",
    inLanguage: "es",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="pt-24">
        <div className="wrap pt-6">
          <nav
            aria-label="Migas de pan"
            className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#100d0c]/65"
          >
            <Link href="/" className="hover:text-[#c8101a]">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#100d0c]">Calculadora de Volumen y Tamaño de Tabla</span>
          </nav>
        </div>

        <SurfVolumeCalculator publishedSlugs={publishedSlugs} compact />

        <section className="bg-[#ece0d8] py-16">
          <div className="wrap max-w-4xl space-y-6">
            <h2 className="ravel-h text-3xl sm:text-5xl">
              Cómo interpretar tus litros.
            </h2>
            <p className="text-base leading-relaxed text-[#100d0c]/85">
              El volumen de una tabla de surf se expresa en <strong>litros (L)</strong> y resume
              cuánta flotabilidad ofrece el núcleo bajo tu peso corporal. Multiplicar tu peso en
              kilogramos por el <em>Guild Factor</em> adecuado a tu nivel y forma física te da un
              punto de partida mucho más fiable que mirar únicamente la longitud en pies.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-[#100d0c]/12 bg-white p-5">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-[#100d0c] bg-[#f6eee9]">
                    <th className="px-3 py-2.5 font-mono text-xs uppercase">Nivel</th>
                    <th className="px-3 py-2.5 font-mono text-xs uppercase">Guild Factor</th>
                    <th className="px-3 py-2.5 font-mono text-xs uppercase">Ejemplo 75 kg</th>
                    <th className="px-3 py-2.5 font-mono text-xs uppercase">Shape recomendado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#100d0c]/10">
                  <tr>
                    <td className="px-3 py-2.5 font-bold">Debutante (espumas)</td>
                    <td className="px-3 py-2.5">0.88 – 0.96</td>
                    <td className="px-3 py-2.5">66 – 74 L</td>
                    <td className="px-3 py-2.5">Softboard 8&apos;0&quot;</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-bold">Principiante (olas verdes)</td>
                    <td className="px-3 py-2.5">0.68 – 0.76</td>
                    <td className="px-3 py-2.5">51 – 58 L</td>
                    <td className="px-3 py-2.5">Mini Malibu / Evolutiva 7&apos;3&quot;–7&apos;6&quot;</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-bold">Intermedio</td>
                    <td className="px-3 py-2.5">0.50 – 0.58</td>
                    <td className="px-3 py-2.5">38 – 44 L</td>
                    <td className="px-3 py-2.5">Mid-Length / Híbrida 6&apos;4&quot;–6&apos;8&quot;</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-bold">Intermedio-Avanzado</td>
                    <td className="px-3 py-2.5">0.40 – 0.45</td>
                    <td className="px-3 py-2.5">30 – 34 L</td>
                    <td className="px-3 py-2.5">Fish / Shortboard Hybrid</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-bold">Avanzado / Experto</td>
                    <td className="px-3 py-2.5">0.35 – 0.39</td>
                    <td className="px-3 py-2.5">26 – 29 L</td>
                    <td className="px-3 py-2.5">Shortboard Performance</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
