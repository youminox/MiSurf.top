#!/usr/bin/env node
/**
 * Rebuilds lightweight data/article-index.json from src/content/articles/*.json
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const OUT_PATH = path.join(ROOT, "data", "article-index.json");

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
const files = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort()
  : [];

const index = [];
for (const file of files) {
  const art = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8"));
  index.push({
    slug: art.slug,
    type: art.type,
    transactionalSubtype: art.transactionalSubtype ?? null,
    cluster: art.cluster,
    title: art.title,
    metaDescription: art.metaDescription,
    primaryKeyword: art.primaryKeyword,
    wordCount: art.wordCount || 0,
    requiresImage: Boolean(art.requiresImage),
    image: art.image || null,
    imageWidth: art.image ? art.imageWidth || 840 : null,
    imageHeight: art.image ? art.imageHeight || 560 : null,
    imageAlt: art.image ? art.imageAlt || art.title : null,
    readTime: art.readTime || `${Math.max(4, Math.ceil((art.wordCount || 1100) / 210))} min de lectura`,
    seoStatus: art.seoStatus || "indexed",
    releaseAt: art.releaseAt,
    publishedAt: art.publishedAt || art.releaseAt,
    updatedAt: art.updatedAt || art.releaseAt,
  });
}

fs.writeFileSync(OUT_PATH, JSON.stringify(index, null, 2) + "\n", "utf8");
console.log(`Rebuilt data/article-index.json with ${index.length} entries.`);
