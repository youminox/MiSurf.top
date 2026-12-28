#!/usr/bin/env node
/**
 * Deep SEO & Anti-Cannibalization Audit for MiSurf.top data/seo-plan.json
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const VALID_SUBTYPES = new Set([
  "single-product",
  "brand",
  "product-type",
  "top-ranking",
  "vs-comparison",
]);
const VALID_CLUSTERS = new Set([
  "tablas-softboards-surfskate",
  "trajes-neopreno-termicos",
  "quillas-sistemas-surf",
  "inventos-leashes-grips",
  "ceras-parafinas-reparacion",
  "fundas-transporte-seguridad",
  "ponchos-cambiadores-secado",
  "relojes-mareas-salud-destinos",
]);

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];

if (plan.length !== 300) {
  errors.push(`Expected 300 entries in seo-plan.json, got ${plan.length}`);
}

const slugs = new Set();
const titles = new Set();
const metas = new Set();
const pks = new Set();
const bySlug = new Map(plan.map((p) => [p.slug, p]));

let txCount = 0;
let infoCount = 0;
let imgCount = 0;
let indexedCount = 0;
let vaultCount = 0;
const indexedByCluster = new Map();
const vaultByDate = new Map();
const subtypeCounts = new Map();

for (const item of plan) {
  if (!item.slug || !/^[a-z0-9-]+$/.test(item.slug)) {
    errors.push(`Invalid slug: ${item.slug}`);
  }
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const normTitle = (item.title || "").trim().toLowerCase();
  if (!normTitle) errors.push(`${item.slug}: missing title`);
  if (titles.has(normTitle)) errors.push(`Duplicate title: ${item.title}`);
  titles.add(normTitle);

  const normMeta = (item.metaDescription || "").trim().toLowerCase();
  if (!normMeta) errors.push(`${item.slug}: missing metaDescription`);
  if (metas.has(normMeta)) errors.push(`Duplicate metaDescription: ${item.slug}`);
  metas.add(normMeta);

  const normPk = (item.primaryKeyword || "").trim().toLowerCase();
  if (!normPk) errors.push(`${item.slug}: missing primaryKeyword`);
  if (pks.has(normPk)) errors.push(`Duplicate primaryKeyword: ${item.primaryKeyword}`);
  pks.add(normPk);

  if (!VALID_CLUSTERS.has(item.cluster)) {
    errors.push(`${item.slug}: invalid cluster ${item.cluster}`);
  }

  if (item.type === "transactional") {
    txCount++;
    if (!VALID_SUBTYPES.has(item.transactionalSubtype)) {
      errors.push(`${item.slug}: invalid transactionalSubtype ${item.transactionalSubtype}`);
    }
    subtypeCounts.set(
      item.transactionalSubtype,
      (subtypeCounts.get(item.transactionalSubtype) || 0) + 1
    );
    if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length === 0) {
      errors.push(`${item.slug}: missing amazonBrandsModels`);
    }
    if (item.minWords < 1100) errors.push(`${item.slug}: minWords < 1100`);
  } else if (item.type === "informational") {
    infoCount++;
    if (item.transactionalSubtype !== null) {
      errors.push(`${item.slug}: informational must have transactionalSubtype: null`);
    }
    if (item.requiresImage) errors.push(`${item.slug}: informational MUST NOT require image`);
    if (item.minWords < 850) errors.push(`${item.slug}: minWords < 850`);
  } else {
    errors.push(`${item.slug}: invalid type ${item.type}`);
  }

  if (item.requiresImage) {
    imgCount++;
    if (item.seoStatus !== "indexed") {
      errors.push(`${item.slug}: requiresImage=true MUST be seoStatus="indexed"`);
    }
    if (!item.uniqueVisualBrief) {
      errors.push(`${item.slug}: requiresImage=true missing uniqueVisualBrief`);
    }
  }

  if (item.seoStatus === "indexed") {
    indexedCount++;
    indexedByCluster.set(item.cluster, (indexedByCluster.get(item.cluster) || 0) + 1);
  } else if (item.seoStatus === "vault") {
    vaultCount++;
    if (!vaultByDate.has(item.releaseAt)) vaultByDate.set(item.releaseAt, []);
    vaultByDate.get(item.releaseAt).push(item);
  } else {
    errors.push(`${item.slug}: invalid seoStatus ${item.seoStatus}`);
  }

  for (const rel of item.relatedClusterSlugs || []) {
    const target = bySlug.get(rel);
    if (!target) {
      errors.push(`${item.slug}: relatedClusterSlugs points to unknown slug "${rel}"`);
    } else if (target.releaseAt > item.releaseAt) {
      errors.push(
        `${item.slug} (${item.releaseAt}) links to future vault item ${rel} (${target.releaseAt})`
      );
    }
  }
}

if (txCount !== 160) errors.push(`Expected 160 transactional, got ${txCount}`);
if (infoCount !== 140) errors.push(`Expected 140 informational, got ${infoCount}`);
if (imgCount !== 20) errors.push(`Expected 20 requiresImage=true, got ${imgCount}`);
if (indexedCount !== 60) errors.push(`Expected 60 indexed (20%), got ${indexedCount}`);
if (vaultCount !== 240) errors.push(`Expected 240 vault (80%), got ${vaultCount}`);

for (const c of VALID_CLUSTERS) {
  const cnt = indexedByCluster.get(c) || 0;
  if (cnt < 3) errors.push(`Cluster ${c} has only ${cnt} Day-1 indexed articles (< 3 min)`);
}

for (const [dt, list] of vaultByDate.entries()) {
  if (list.length !== 2) {
    errors.push(`Vault date ${dt} has ${list.length} items (expected 2/day)`);
  }
  const dayClusters = new Set(list.map((i) => i.cluster));
  if (dayClusters.size < list.length) {
    errors.push(`Vault date ${dt} repeats cluster on the same day`);
  }
}

console.log("=== SEO PLAN AUDIT (MiSurf.top) ===");
console.log(
  `Total: ${plan.length} | TX: ${txCount} | INFO: ${infoCount} | Images: ${imgCount} | Indexed: ${indexedCount} | Vault: ${vaultCount} (${vaultByDate.size} days)`
);
console.log("Subtypes:", Object.fromEntries(subtypeCounts));
console.log("Day-1 Indexed by cluster:", Object.fromEntries(indexedByCluster));

if (errors.length > 0) {
  console.error(`\nSEO PLAN VALIDATION FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 40)) console.error("  -", e);
  process.exit(1);
}
console.log("SEO PLAN VALIDATION PASSED (0 errors).");
