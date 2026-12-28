#!/usr/bin/env node
/**
 * Vault CLI Manager for MiSurf.top (fuxion.site ISR model)
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const todayIso = new Date().toISOString().slice(0, 10);

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const cmd = process.argv[2] || "status";

if (cmd === "status") {
  const active = plan.filter((p) => p.seoStatus === "indexed" || p.releaseAt <= todayIso);
  const vault = plan.filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso);
  const byMonth = new Map();
  for (const p of vault) {
    const m = p.releaseAt.slice(0, 7);
    byMonth.set(m, (byMonth.get(m) || 0) + 1);
  }
  const completed = plan.filter((p) => p.status === "completed").length;
  console.log(`=== VAULT STATUS (MiSurf.top · ${todayIso}) ===`);
  console.log(`Total plan: ${plan.length} | Completed on disk: ${completed}/${plan.length}`);
  console.log(`Active / Indexable today: ${active.length} | Scheduled in Vault: ${vault.length}`);
  console.log("Monthly vault schedule:", Object.fromEntries([...byMonth.entries()].sort()));
  process.exit(0);
}

if (cmd === "release") {
  const countIdx = process.argv.indexOf("--count");
  const count = countIdx !== -1 ? Number(process.argv[countIdx + 1]) : 0;
  if (!Number.isInteger(count) || count <= 0) {
    console.error("Usage: node scripts/manage_vault.mjs release --count <N>");
    process.exit(1);
  }

  const locked = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const item of locked) {
    item.seoStatus = "indexed";
    item.releaseAt = todayIso;
    const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(artPath)) {
      const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = todayIso;
      art.publishedAt = todayIso;
      art.updatedAt = todayIso;
      fs.writeFileSync(artPath, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }

  fs.writeFileSync(
    PLAN_PATH,
    "[\n" + plan.map((p) => JSON.stringify(p)).join(",\n") + "\n]\n",
    "utf8"
  );
  console.log(`Released ${locked.length} vault articles to active indexed (${todayIso}).`);
  process.exit(0);
}

console.log("Unknown command. Use: status | release --count <N>");
