import { it } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { Script } from "node:vm";
import { siteConfig } from "../site.config.owner.js";
import { detailItemForSource } from "../state.js";

const views = await readFile(new URL("../views.js", import.meta.url), "utf8");
// Exercise the same hash parser as a direct browser visit, without loading media.
const route = new Script(`${views.slice(views.indexOf("export function routeFromHash()")).replace(/^export /, "")}\nrouteFromHash();`);
const { days } = JSON.parse(await readFile(new URL("../archive.json", import.meta.url), "utf8"));
const allItems = days.flatMap((day) => day.items);
const newOrigin = siteConfig.publishing.mediaOrigin;
const oldOrigin = siteConfig.archive.legacyMediaOrigin;

function navigate(scope, src, config = siteConfig, encode = true) {
  let result;
  route.runInNewContext({
    detailItemForSource,
    state: { allItems, page: "home" },
    location: { hash: `#detail/${encodeURIComponent(scope)}/${encode ? encodeURIComponent(src) : src}` },
    siteConfig: config,
    itemsForScope: (value) => value === "all" ? allItems : allItems.filter((item) => item.category === value),
    navigateToDetail(item, currentScope, updateHash) {
      assert.equal(currentScope, scope);
      assert.equal(updateHash, false);
      result = item;
    },
    navigateHome() { result = null; },
  });
  return result;
}

it("uses the new media origin throughout the owner site and archive", () => {
  const mediaUrls = [
    ...siteConfig.site.preconnectOrigins,
    ...siteConfig.archive.categories.flatMap(({ cover, preview }) => [cover, preview]),
    ...siteConfig.projects.map(({ image }) => image.src).filter((src) => !src.startsWith("/assets/")),
    ...allItems.map(({ src }) => src),
  ];
  assert.equal(newOrigin, "https://media.shanzoon.com");
  assert.equal(siteConfig.site.title, "shanzoon.com");
  for (const url of mediaUrls) assert.equal(new URL(url).origin, newOrigin);
});

it("opens old and new links to the exact archive entry when IDs repeat", () => {
  const first = new Map();
  const target = allItems.find((item) => {
    if (first.has(item.id)) return first.get(item.id).src !== item.src;
    first.set(item.id, item);
    return false;
  });
  assert.ok(target, "production archive must exercise actual duplicate IDs");
  const sameId = first.get(target.id);
  for (const item of [sameId, target]) {
    const path = item.src.slice(newOrigin.length);
    assert.equal(navigate(item.category, oldOrigin + path), item);
    assert.equal(navigate("all", item.src), item);
  }
  assert.notEqual(sameId.src, target.src);
});

it("does not guess at a missing path, wrong scope, malformed encoding, or lookalike host", () => {
  const item = allItems[0];
  const path = item.src.slice(newOrigin.length);
  const wrongScope = siteConfig.archive.categories.find(({ id }) => id !== item.category).id;
  assert.equal(navigate("all", oldOrigin + "/not-an-object.webp"), null);
  assert.equal(navigate(wrongScope, oldOrigin + path), null);
  assert.equal(navigate("all", "%broken", siteConfig, false), null);
  assert.equal(navigate("all", oldOrigin + ".example" + path), null);
  assert.equal(navigate("all", oldOrigin + path, { archive: {} }), null);
});
