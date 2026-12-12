import { existsSync } from "node:fs";
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config as loadEnv } from "dotenv";
import { v2 as cloudinary } from "cloudinary";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const envPath = existsSync(path.join(root, ".env.local"))
  ? path.join(root, ".env.local")
  : path.join(root, ".env");
loadEnv({ path: envPath });

const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } =
  process.env;

const missing = [
  ["CLOUDINARY_CLOUD_NAME", CLOUDINARY_CLOUD_NAME],
  ["CLOUDINARY_API_KEY", CLOUDINARY_API_KEY],
  ["CLOUDINARY_API_SECRET", CLOUDINARY_API_SECRET],
].filter(([, value]) => !value);

if (missing.length > 0) {
  console.error(
    `Missing required env var(s): ${missing.map(([name]) => name).join(", ")}. ` +
      `Set them in .env.local or .env.`,
  );
  process.exit(1);
}

cloudinary.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_API_SECRET,
  secure: true,
});

const MEDIA_DIRS = ["media", "hero", "clips", "about"];
const CONCURRENCY = 4;
const MAX_ATTEMPTS = 3;
const MANIFEST_PATH = path.join(root, "scripts", "cloudinary-manifest.json");

async function collectFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(full)));
    } else if (entry.isFile() && !entry.name.toLowerCase().endsWith(".json")) {
      files.push(full);
    }
  }
  return files;
}

function toPublicId(absPath) {
  const rel = path.relative(path.join(root, "public"), absPath);
  const parsed = path.parse(rel);
  return path.join(parsed.dir, parsed.name).split(path.sep).join("/");
}

function toLocalKey(absPath) {
  const rel = path.relative(path.join(root, "public"), absPath);
  return `/${rel.split(path.sep).join("/")}`;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function uploadWithRetry(absPath) {
  const publicId = toPublicId(absPath);
  const resourceType = absPath.toLowerCase().endsWith(".mp4")
    ? "video"
    : "image";
  let lastError;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const result = await cloudinary.uploader.upload(absPath, {
        public_id: publicId,
        resource_type: resourceType,
        overwrite: false,
        unique_filename: false,
        use_filename: false,
      });
      return result;
    } catch (err) {
      lastError = err;
      if (attempt < MAX_ATTEMPTS) {
        await sleep(500 * 2 ** (attempt - 1));
      }
    }
  }

  throw lastError;
}

async function runPool(items, limit, worker) {
  let index = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const i = index++;
      if (i >= items.length) break;
      await worker(items[i], i);
    }
  });
  await Promise.all(runners);
}

async function main() {
  const files = [];
  for (const dir of MEDIA_DIRS) {
    const absDir = path.join(root, "public", dir);
    if (!existsSync(absDir)) continue;
    files.push(...(await collectFiles(absDir)));
  }
  files.sort();

  const total = files.length;
  const manifest = {};
  let uploaded = 0;
  let skipped = 0;
  let failed = 0;
  const failures = [];

  await runPool(files, CONCURRENCY, async (absPath, i) => {
    const localKey = toLocalKey(absPath);
    const label = path.relative(path.join(root, "public"), absPath);
    process.stdout.write(`${i + 1}/${total} ${label}\n`);

    try {
      const result = await uploadWithRetry(absPath);
      manifest[localKey] = result.secure_url;
      if (result.existing) {
        skipped += 1;
      } else {
        uploaded += 1;
      }
    } catch (err) {
      failed += 1;
      failures.push({
        path: localKey,
        error: err?.message || String(err),
      });
    }
  });

  await writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);

  console.log(`\nuploaded: ${uploaded}`);
  console.log(`skipped:  ${skipped}`);
  console.log(`failed:   ${failed}`);
  console.log(`manifest: ${path.relative(root, MANIFEST_PATH)}`);

  if (failures.length > 0) {
    console.log("\nfailures:");
    for (const f of failures) {
      console.log(`  ${f.path}: ${f.error}`);
    }
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err?.message || err);
  process.exit(1);
});
