/**
 * Inline the skin stylesheet and its badge in the DSH client entry.
 *
 *   node scripts/build.mjs
 *
 * No dependencies, no bundler — the DSH Web UI loads a plain ES module, so the
 * only job here is moving the stylesheet into the module as one string.
 */
import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFile(resolve(root, p), "utf8");

const [css, badge, template] = await Promise.all([
  read("src/skin.css"),
  read("src/badge.svg"),
  read("src/client.template.js"),
]);

if (!css.includes("__BADGE__") || !template.includes("__CSS__")) {
  throw new Error("Missing skin build placeholder");
}

const badgeUrl = "data:image/svg+xml;base64," + Buffer.from(badge.trim()).toString("base64");
const skin = css.replaceAll("__BADGE__", badgeUrl);

const output = template.replace("__CSS__", () => JSON.stringify(skin));

if (/__CSS__|__BADGE__/.test(output)) {
  throw new Error("template placeholders were not fully replaced");
}

await writeFile(resolve(root, "lib/client.js"), output, "utf8");

const bytes = Buffer.byteLength(output);
console.log(
  `lib/client.js written (${(bytes / 1024).toFixed(1)} kB, css ${(skin.length / 1024).toFixed(1)} kB)`,
);
