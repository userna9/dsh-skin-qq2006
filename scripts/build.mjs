import { readdir, readFile, writeFile } from "node:fs/promises";

const read = (name, encoding) => readFile(new URL(name, import.meta.url), encoding);
const [stylesheet, entry, penguin, toolCase, nameplate, iconFiles] = await Promise.all([
  read("../src/skin.css", "utf8"),
  read("../src/client.template.js", "utf8"),
  read("../src/penguin.png"),
  read("../src/tool-case.png"),
  read("../src/glass08-mark.png"),
  readdir(new URL("../src/icons/", import.meta.url)),
]);

const pngUrl = png => "data:image/png;base64," + png.toString("base64");
const assets = { __PENGUIN__: penguin, __TOOL_CASE__: toolCase, __NAMEPLATE__: nameplate };
let css = stylesheet;
for (const [placeholder, png] of Object.entries(assets)) {
  if (!css.includes(placeholder)) throw new Error("Missing skin asset reference: " + placeholder);
  css = css.replaceAll(placeholder, pngUrl(png));
}

const icons = await Promise.all(iconFiles.sort().map(async file => {
  if (!/^[a-z0-9-]+\.png$/.test(file)) throw new Error("Invalid product icon file: " + file);
  return {
    selector: `svg[data-icon^="dsw-icon-${file.slice(0, -4)}-"]:has(> use)`,
    url: pngUrl(await read("../src/icons/" + file)),
  };
}));
if (icons.length === 0) throw new Error("No product icons to bundle");

const themedIcons = `html[data-glass2008] :is(${icons.map(icon => icon.selector).join(", ")})`;
const iconCss = `@media (forced-colors: none) {
  ${themedIcons} { background: var(--lg-product-icon) center / contain no-repeat; }
  ${themedIcons} > use { opacity: 0; }
  ${icons.map(({ selector, url }) =>
    `html[data-glass2008] ${selector} { --lg-product-icon: url("${url}"); }`).join("\n  ")}
}`;

if (!entry.includes("__CSS__") || !entry.includes("__ICON_CSS__")) {
  throw new Error("Missing stylesheet placeholder");
}
const output = entry
  .replace("__CSS__", () => JSON.stringify(css))
  .replace("__ICON_CSS__", () => JSON.stringify(iconCss));
await writeFile(new URL("../lib/client.js", import.meta.url), output);
console.log("Built dsh-skin-glass2008 client");
