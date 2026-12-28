#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiSurf.top
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `misurf-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs distinct visual specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/misurf-images";
const TOKEN = process.env.MISURF_IMG_TOKEN || "misurf-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level coastal boardwalk framing with crisp foreground focus on surf gear texture",
  "50mm shallow depth-of-field close-up highlighting technical neoprene seams and matte rubber grip",
  "three-quarter elevated editorial perspective across a sunlit wooden surf rack and ocean horizon",
  "45-degree diagonal overhead flat-lay composition on weathered cedar deck planks",
  "85mm tight editorial still life framing focusing on honeycomb fiberglass fins and water droplets",
  "low-angle shoreline perspective along golden sand dunes with soft Atlantic surf mist behind",
  "horizontal editorial lifestyle view inside an artisan coastal shaping workshop",
  "clean side-profile angle emphasizing surfboard rocker curve, rails, and coiled urethane leash",
  "wide daylight beach parking tailgate framing showing organized surf gear ready for dawn patrol",
  "angled top-down macro view across textured surf wax bumps, fin key, and EVA tail pad",
];

const LIGHTINGS = [
  "soft golden dawn patrol coastal sunlight grazing wet surfaces and ocean spray",
  "crisp morning Atlantic overcast skylight bringing out rich cobalt, matte black, and wood tones",
  "warm late-afternoon Pacific sunset glow casting long diagonal shadows across beach timber",
  "bright clean natural studio daylight reflecting subtly off epoxy gloss and honeycomb fins",
  "diffused coastal sea-mist daylight with balanced contrast and realistic wet highlights",
  "warm sunlit veranda illumination filtering through eucalyptus shade onto surf equipment",
  "bright high-clarity coastal midday light with crisp turquoise ocean bokeh in the distance",
];

const SETTINGS = [
  "weathered driftwood boardwalk overlooking a clean Cantabrian beach break in northern Spain",
  "sunlit artisan surfboard shaping studio with cedar racks and clean fiberglass workbenches",
  "golden Atlantic sand dunes beside coastal beach grass under an open morning sky",
  "open rear campervan surf station parked near a rocky Pacific point break",
  "minimalist coastal concrete terrace with warm teak deck planks and salt-spray breeze",
  "clean sandy shoreline edge with gentle whitewater foam rolling softly in the background",
  "rustic beach house porch with natural pine boards and hanging drying rack",
  "dark volcanic basalt coastal rocks contrasting against crisp surf gear in Canary Islands light",
  "warm terracotta and sandstone surf camp courtyard with tropical palm shadows",
  "clean coastal pier decking overlooking deep blue ocean swells in crisp focus",
];

const PALETTES = [
  "deep cobalt ocean blue, matte obsidian neoprene black, warm cream sand, crimson accent",
  "warm cedar wood, crisp white fiberglass, turquoise water mist, charcoal EVA foam",
  "sunlit ochre sand, deep navy swell, brushed steel, muted coral red detail",
  "slate volcanic rock, matte graphite, soft alabaster foam, electric ocean blue",
  "warm sandstone beige, forest pine coastal foliage, matte black rubber, amber resin",
  "clean coastal cream, marine teal, natural cork, carbon black weave",
  "rich walnut timber, burnt terracotta, deep Atlantic indigo, bright white highlight",
  "pale driftwood grey, sunlit gold, dark charcoal neoprene, subtle cobalt trim",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

async function compressUnderLimit(inputBuf, outPath) {
  let quality = 80;
  let width = 840;
  let height = 560;
  let buf = await sharp(inputBuf)
    .resize(width, height, { fit: "cover", position: "center" })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (buf.length >= MAX_BYTES && quality > 38) {
    quality -= 6;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (buf.length >= MAX_BYTES) {
    width = 760;
    height = 506;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality: 52, effort: 6 })
      .toBuffer();
  }

  fs.writeFileSync(outPath, buf);
  return { bytes: buf.length, width, height, quality };
}

async function generateOne(item, indexOffset) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES) {
    console.log(`[SKIP] ${item.slug}.webp already exists (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
    return true;
  }

  const existingCount = countExistingImages();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(`HARD CAP REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`);
  }

  if (item.type !== "transactional" || !item.requiresImage) {
    throw new Error(`Refusing image generation for non-required item: ${item.slug}`);
  }

  const angle = CAMERA_ANGLES[indexOffset % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(indexOffset * 3 + 1) % LIGHTINGS.length];
  const setting = SETTINGS[(indexOffset * 2 + 2) % SETTINGS.length];
  const palette = PALETTES[(indexOffset * 5 + 1) % PALETTES.length];

  const prompt = [
    item.uniqueVisualBrief || `Photorealistic editorial surf gear photo of ${item.primaryKeyword}`,
    `Setting: ${setting}`,
    `Lighting: ${lighting}`,
    `Camera angle: ${angle}`,
    `Color palette: ${palette}`,
    "Ultra-realistic commercial surf editorial photography, zero readable text, zero logos, zero watermarks.",
  ].join(". ");

  console.log(`[GEN] Generating ${item.slug}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-misurf-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`API error for ${item.slug}: ${JSON.stringify(data).slice(0, 300)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const comp = await compressUnderLimit(rawBuf, outPath);
  if (comp.bytes >= MAX_BYTES) {
    throw new Error(`Compressed image ${item.slug}.webp still >= 100 KB (${comp.bytes} bytes)`);
  }

  const used = loadUsedPrompts().filter((u) => u.slug !== item.slug);
  used.push({
    slug: item.slug,
    cluster: item.cluster,
    subject: item.uniqueVisualBrief,
    setting,
    lighting,
    cameraAngle: angle,
    palette,
    bytes: comp.bytes,
    dimensions: `${comp.width}x${comp.height}`,
    model: "gpt-image-2.5-flare",
    quality: "low",
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(used);

  console.log(`[OK] ${item.slug}.webp -> ${(comp.bytes / 1024).toFixed(1)} KB (${comp.width}x${comp.height}, q=${comp.quality})`);
  return true;
}

async function main() {
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const requiredItems = plan.filter((p) => p.type === "transactional" && p.requiresImage);

  if (requiredItems.length > MAX_TOTAL_IMAGES) {
    throw new Error(`Plan has ${requiredItems.length} requiresImage items, exceeding hard cap ${MAX_TOTAL_IMAGES}`);
  }

  const slugFlagIdx = process.argv.indexOf("--slug");
  if (slugFlagIdx !== -1 && process.argv[slugFlagIdx + 1]) {
    const slug = process.argv[slugFlagIdx + 1];
    const idx = requiredItems.findIndex((i) => i.slug === slug);
    if (idx === -1) throw new Error(`Slug ${slug} is not in the 20 requiresImage transactional items.`);
    await generateOne(requiredItems[idx], idx);
    return;
  }

  if (process.argv.includes("--all-required")) {
    const concurrency = 4;
    let cursor = 0;
    const workers = Array.from({ length: concurrency }, async () => {
      while (cursor < requiredItems.length) {
        const idx = cursor++;
        await generateOne(requiredItems[idx], idx);
      }
    });
    await Promise.all(workers);
    console.log(`\nALL IMAGES COMPLETE: ${countExistingImages()}/${MAX_TOTAL_IMAGES} WebP files (< 100 KB).`);
    return;
  }

  console.log("Usage: node scripts/generate-image.mjs --all-required | --slug <slug>");
}

main().catch((err) => {
  console.error("IMAGE PIPELINE ERROR:", err.message);
  process.exit(1);
});
