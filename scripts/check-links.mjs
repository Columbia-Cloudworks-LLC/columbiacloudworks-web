import { parse } from "parse5";
import { get } from "node:https";
import { lookup } from "node:dns";
import { isIP } from "node:net";
import { setTimeout as pause } from "node:timers/promises";
import ipaddr from "ipaddr.js";

const placeholder =
  /\[\s*(?:fill|insert|replace|placeholder|your\b)|\b(?:TODO|FIXME|TBD|TK-TK|replace me|under construction|coming soon)\b|^\s*lorem ipsum\b|(?:^|\s)placeholder(?:\s|$)|\{\{[^}]+\}\}/i;
const normalize = (path) => path.replace(/\/+$/, "") || "/";

export function inspect(pages, assets, rewrites = new Map()) {
  const errors = new Set();
  const external = new Map();
  const anchors = new Map();
  const links = [];
  for (const [path, html] of pages) {
    const ids = new Set();
    anchors.set(normalize(path), ids);
    function scan(text) {
      if (placeholder.test(text))
        errors.add(path + " unfinished content: " + text.trim().slice(0, 140));
    }
    function visit(node) {
      if (node.nodeName === "#text") scan(node.value);
      const attrs = Object.fromEntries(
        (node.attrs || []).map((a) => [a.name, a.value]),
      );
      if (attrs.id) ids.add(attrs.id);
      for (const key of [
        "title",
        "aria-label",
        "alt",
        "content",
        "placeholder",
      ])
        if (attrs[key]) scan(attrs[key]);
      for (const key of ["href", "src", "action"]) {
        if (key in attrs) links.push([path, attrs[key].trim()]);
      }
      if (node.tagName === "script" || node.tagName === "style") return;
      node.childNodes?.forEach(visit);
    }
    visit(parse(html));
  }
  for (const [path, raw] of links) {
    try {
      if (!raw || raw === "#" || placeholder.test(decodeURIComponent(raw)))
        throw Error("empty or unfinished link");
      const base = new URL(path, "https://columbiacloudworks.com");
      let url = new URL(raw, base);
      if (url.protocol === "mailto:") {
        if (
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(decodeURIComponent(url.pathname))
        )
          throw Error("invalid email");
        continue;
      }
      if (url.origin === base.origin && url.pathname === "/_next/image") {
        url = new URL(url.searchParams.get("url"), base);
      }
      if (url.origin === base.origin) {
        const target = normalize(decodeURIComponent(url.pathname));
        if (anchors.has(target)) {
          if (
            url.hash &&
            !anchors.get(target).has(decodeURIComponent(url.hash.slice(1)))
          )
            throw Error("missing anchor");
          continue;
        }
        if (assets.has(target)) continue;
        if (!rewrites.has(target)) throw Error("missing route or asset");
        url = new URL(rewrites.get(target));
      }
      validate(url);
      url.hash = "";
      if (!external.has(url.href)) external.set(url.href, new Set());
      external.get(url.href).add(path);
    } catch (error) {
      errors.add(path + " → " + raw + ": " + error.message);
    }
  }
  return { errors, external };
}

// Only contact public HTTPS hosts. Validate redirects and the actual socket address.
function validate(url) {
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.port ||
    isIP(url.hostname) ||
    url.hostname.startsWith("[") ||
    !url.hostname.includes(".") ||
    /(^|\.)(localhost|invalid|test|example|example\.(com|net|org))$/i.test(
      url.hostname,
    )
  ) {
    throw Error("unsafe or placeholder destination");
  }
}
function publicLookup(host, options, done) {
  lookup(host, options, (error, addresses, family) => {
    if (error) return done(error);
    const list = options.all ? addresses : [{ address: addresses }];
    if (
      !list.every((item) => ipaddr.process(item.address).range() === "unicast")
    ) {
      return done(
        Object.assign(Error("non-public address"), { code: "PRIVATE_ADDRESS" }),
      );
    }
    done(null, addresses, family);
  });
}
async function probe(href) {
  let url = new URL(href);
  const signal = AbortSignal.timeout(10000);
  for (let hop = 0; hop <= 6; hop++) {
    validate(url);
    const { statusCode, headers } = await new Promise((resolve, reject) => {
      get(
        url,
        {
          lookup: publicLookup,
          agent: false,
          signal,
          headers: { "user-agent": "ColumbiaCloudworks-LinkCheck/1.0" },
        },
        (response) => {
          resolve(response);
          response.destroy();
        },
      ).on("error", reject);
    });
    if (statusCode < 300 || statusCode >= 400) return statusCode;
    if (!headers.location) return "missing redirect destination";
    url = new URL(headers.location, url);
  }
  return "too many redirects";
}

export async function checkExternal(href, request = probe, delay = 700) {
  for (let attempt = 0; attempt < 2; attempt++) {
    let result;
    try {
      result = await request(href);
    } catch (err) {
      result = err.code || err.message;
    }
    if (typeof result === "number" && result >= 200 && result < 300)
      return { level: "ok" };
    if ([401, 403, 429, 999].includes(result))
      return { level: "warning", result };
    if (attempt) {
      const temporary =
        (result >= 500 && result < 600) ||
        [
          408,
          425,
          "ABORT_ERR",
          "ETIMEDOUT",
          "ECONNRESET",
          "EAI_AGAIN",
          "ENETUNREACH",
          "EHOSTUNREACH",
        ].includes(result);
      return { level: temporary ? "warning" : "error", result };
    }
    await pause(delay);
  }
}

export async function verify(pages, assets, rewrites) {
  const { errors, external } = inspect(pages, assets, rewrites);
  const queue = [...external];
  let warnings = 0;
  async function worker() {
    while (queue.length) {
      const [href, sources] = queue.shift();
      const { level, result } = await checkExternal(href);
      const message =
        [...sources].join(", ") + " → " + href + " (" + result + ")";
      if (level === "error") errors.add(message);
      if (level === "warning") {
        warnings++;
        console.warn("::warning::Could not verify " + message);
      }
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  console.log(
    pages.size +
      " pages, " +
      external.size +
      " external URLs, " +
      warnings +
      " warnings, " +
      errors.size +
      " errors",
  );
  for (const error of errors) console.error("::error::" + error);
  if (errors.size) process.exitCode = 1;
}
