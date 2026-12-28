import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Number(page);
  if (!Number.isInteger(pageNum) || pageNum < 2) {
    return { title: "Página no encontrada", robots: { index: false, follow: false } };
  }
  return {
    title: `Guías y Comparativas de Surf — Página ${pageNum} | ${SITE_DOMAIN}`,
    description: "Archivo paginado de análisis de equipamiento y guías técnicas de surf.",
    alternates: { canonical: `${SITE_URL}/guias/pagina/${pageNum}/` },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  if (!Number.isInteger(pageNum) || pageNum < 2) notFound();

  const articles = getPublishedArticleIndex();
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (pageNum > totalPages) notFound();

  return (
    <ClusterHubView
      title="Todas las Guías y Comparativas de Surf"
      badge="Catálogo Activo · España y Latinoamérica"
      description="Índice completo de análisis reales de equipamiento en Amazon, guías de técnica, mantenimiento y destinos de surf publicados hasta hoy."
      articles={articles}
      currentPage={pageNum}
      basePath="/guias"
    />
  );
}
