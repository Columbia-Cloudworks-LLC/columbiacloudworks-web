import assert from "node:assert/strict";
import test from "node:test";
import { inspect, checkExternal } from "./check-links.mjs";

test("catches unfinished content, links, images and anchors", () => {
  const check = (text) =>
    inspect(
      new Map([
        ["/", text],
        ["/about/", '<h1 id="team">About</h1>'],
      ]),
      new Set(["/logo.svg"]),
    ).errors.size;
  assert.equal(
    check(
      '<a href="/about#team">Team</a><img src="/logo.svg"><a href="mailto:name@domain.org">Email</a>',
    ),
    0,
  );
  for (const invalid of [
    "[FILL: name]",
    "<p>TODO</p>",
    "<p>Lorem ipsum dolor sit amet</p>",
    '<a href="/missing">Link</a>',
    '<img src="/missing.svg">',
    '<a href="/about#wrong">Link</a>',
    '<a href="#">Empty</a>',
    '<a href="mailto:invalid">Email</a>',
    '<a href="https://127.0.0.1/">Local</a>',
  ])
    assert.ok(check(invalid), invalid);
});
test("retries missing pages, fails on confirmed errors and warns on bot blocks", async () => {
  const probe = (...codes) =>
    checkExternal("https://site.org", async () => codes.shift(), 0);
  assert.equal((await probe(404, 404)).level, "error");
  assert.equal((await probe(410, 410)).level, "error");
  assert.equal((await probe(503, 200)).level, "ok");
  assert.equal((await probe(403)).level, "warning");
});
