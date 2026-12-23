import { globSync, readFileSync } from "node:fs";
import { verify } from "./check-links.mjs";

const pages = new Map();
const assets = new Set();
const rewrites = new Map();
const read = (file) => readFileSync(file, "utf8");
const files = (dir) =>
  globSync("**/*", { cwd: dir }).map((name) => name.replaceAll("\\", "/"));
for (const file of files(".next/server/app")) {
  if (file.endsWith(".html") && !file.startsWith("_global-error")) {
    const route = file === "index.html" ? "/" : "/" + file.slice(0, -5);
    pages.set(route, read(".next/server/app/" + file));
  }
  if (file.endsWith(".body")) assets.add("/" + file.slice(0, -5));
}
for (const file of files("public")) assets.add("/" + file);
for (const file of files(".next/static")) assets.add("/_next/static/" + file);
for (const rule of JSON.parse(read(".next/routes-manifest.json")).rewrites
  .afterFiles) {
  if (!rule.source.includes(":")) rewrites.set(rule.source, rule.destination);
}
if (!pages.has("/") || !pages.has("/projects")) {
  console.error("Detected routes:", [...pages.keys()]);
  console.error(
    "HTML paths:",
    globSync([".next/**/*.html", ".vercel/output/**/*.html"]).slice(0, 30),
  );
  throw Error("Missing built pages");
}
await verify(pages, assets, rewrites);
