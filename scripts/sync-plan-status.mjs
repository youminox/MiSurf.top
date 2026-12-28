#!/usr/bin/env node
/**
 * Synchronizes status: "completed" | "pending" in data/seo-plan.json against src/content/articles/*.json
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const existing = new Set(
  fs.existsSync(ARTICLES_DIR)
    ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).map((f) => f.replace(/\.json$/, ""))
    : []
);

let completed = 0;
for (const entry of plan) {
  if (existing.has(entry.slug)) {
    entry.status = "completed";
    completed++;
  } else {
    entry.status = "pending";
  }
}

fs.writeFileSync(
  PLAN_PATH,
  "[\n" + plan.map((p) => JSON.stringify(p)).join(",\n") + "\n]\n",
  "utf8"
);
console.log(`Synced data/seo-plan.json: ${completed}/${plan.length} completed.`);
