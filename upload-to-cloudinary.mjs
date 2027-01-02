// NUVIQ -> Cloudinary video upload (run on the VPS, in /var/www/nuviq)
// Usage:
//   node upload-to-cloudinary.mjs --dry-run          list files, upload nothing
//   CLOUDINARY_URL=cloudinary://<key>:<secret>@<cloud_name> node upload-to-cloudinary.mjs
// The secret stays on the server only. Never paste it in chat.
// Writes cloudinary-urls.json mapping "/videos/x.webm" -> Cloudinary secure_url.
import { createHash } from "node:crypto";
import { readdir, stat, writeFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import path from "node:path";

const dryRun = process.argv.includes("--dry-run");
const dir = path.join(process.cwd(), "public", "videos");
const files = (await readdir(dir))
  .filter((f) => /\.(webm|mp4|mov)$/i.test(f))
  .sort();

let total = 0;
for (const f of files) total += (await stat(path.join(dir, f))).size;
console.log(`${files.length} videos, ${(total / 1e6).toFixed(1)} MB total`);
for (const f of files) console.log(" ", f);
if (dryRun) process.exit(0);

let apiKey = process.env.CLOUDINARY_API_KEY || "";
let apiSecret = process.env.CLOUDINARY_API_SECRET || "";
let cloudName = process.env.CLOUDINARY_CLOUD_NAME || "sbvkl5gm";
if (!apiKey || !apiSecret) {
  try {
    const url = new URL(process.env.CLOUDINARY_URL || "");
    apiKey = decodeURIComponent(url.username); apiSecret = decodeURIComponent(url.password); cloudName = url.hostname || cloudName;
  } catch {}
}
if (!apiKey || !apiSecret) {
  console.error("Set CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET on the server first (Dashboard -> API Keys).");
  process.exit(1);
}
console.log(`Cloud: ${cloudName}, API key ends ...${apiKey.slice(-4)}, secret length ${apiSecret.length}`);

const mapping = {};
for (const f of files) {
  const publicId = `nuviq/videos/${f.replace(/\.[^.]+$/, "")}`;
  const timestamp = Math.floor(Date.now() / 1000);
  let res, data;
  for (const algo of ["sha1", "sha256"]) {
    const signature = createHash(algo)
      .update(`public_id=${publicId}&timestamp=${timestamp}${apiSecret}`)
      .digest("hex");
    const form = new FormData();
    form.append("file", new Blob([readFileSync(path.join(dir, f))]), f);
    form.append("public_id", publicId);
    form.append("timestamp", String(timestamp));
    form.append("api_key", apiKey);
    form.append("signature", signature);
    res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/video/upload`,
      { method: "POST", body: form }
    );
    data = await res.json();
    if (res.ok || !/Invalid Signature/i.test(data.error?.message || "")) break;
  }
  if (!res.ok) {
    console.error(`FAILED ${f}:`, data.error?.message || res.status);
    continue;
  }
  mapping[`/videos/${f}`] = data.secure_url;
  console.log(`OK ${f} -> ${data.secure_url}`);
}
await writeFile("cloudinary-urls.json", JSON.stringify(mapping, null, 2));
console.log(`Done. ${Object.keys(mapping).length}/${files.length} uploaded.`);
console.log("Send cloudinary-urls.json contents back to Muse to wire the URLs into code.");
