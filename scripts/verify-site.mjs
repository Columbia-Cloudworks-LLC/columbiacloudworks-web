import { globSync, readFileSync, statSync } from "node:fs";
import { verify } from "./check-links.mjs";

const pages = new Map();
const assets = new Set();
const rewrites = new Map();
const read = (file) => readFileSync(file, "utf8");
const files = (dir) =>
  globSync("**/*", { cwd: dir })
    .filter((file) => statSync(dir + "/" + file).isFile())
    .map((file) => file.replaceAll("\\", "/"));

// The Vercel adapter puts each page in a hashed route-cache folder.
// Local Next builds store the same paths directly under server/app.
for (const dir of [".next/server/app", ".next/server/route-cache"]) {
  for (const file of files(dir)) {
    const name = file.split("/$/").at(-1);
    if (name.endsWith(".html") && name !== "_global-error.html") {
      const route = name === "index.html" ? "/" : "/" + name.slice(0, -5);
      pages.set(route, read(dir + "/" + file));
    }
    if (name.endsWith(".body")) assets.add("/" + name.slice(0, -5));
  }
}
for (const file of files("public")) assets.add("/" + file);
for (const file of files(".next/static")) assets.add("/_next/static/" + file);
for (const rule of JSON.parse(read(".next/routes-manifest.json")).rewrites
  .afterFiles) {
  if (!rule.source.includes(":")) rewrites.set(rule.source, rule.destination);
}
for (const path of ["/", "/about", "/projects", "/terms", "/privacy"]) {
  if (!pages.has(path)) throw Error("Missing built page: " + path);
}
await verify(pages, assets, rewrites);
