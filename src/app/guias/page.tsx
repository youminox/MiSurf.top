import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Surf | ${SITE_DOMAIN}`,
  description:
    "Explora todas las comparativas activas de tablas, neoprenos, quillas, inventos, ceras, fundas, ponchos, relojes de mareas y guías técnicas de surf.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasPage() {
  const articles = getPublishedArticleIndex();
  return (
    <ClusterHubView
      title="Todas las Guías y Comparativas de Surf"
      badge="Catálogo Activo · España y Latinoamérica"
      description="Índice completo de análisis reales de equipamiento en Amazon, guías de técnica, mantenimiento y destinos de surf publicados hasta hoy."
      articles={articles}
      currentPage={1}
      basePath="/guias"
    />
  );
}
