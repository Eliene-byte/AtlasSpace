import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const root = "dist/assets";
const files = readdirSync(root).map((name) => join(root, name));
const js = files.filter((file) => file.endsWith(".js"));
const css = files.filter((file) => file.endsWith(".css"));
const total = (items) => items.reduce((sum, file) => sum + gzipSync(readFileSync(file)).length, 0);
const raw = (items) => items.reduce((sum, file) => sum + statSync(file).size, 0);
const jsGzip = total(js);
const cssGzip = total(css);
const jsLimit = 40 * 1024;
const cssLimit = 30 * 1024;

console.log("AtlasSpace production bundle budget");
console.log("JavaScript: " + (raw(js) / 1024).toFixed(1) + " KB raw / " + (jsGzip / 1024).toFixed(1) + " KB gzip (limit 40 KB gzip)");
console.log("CSS:        " + (raw(css) / 1024).toFixed(1) + " KB raw / " + (cssGzip / 1024).toFixed(1) + " KB gzip (limit 30 KB gzip)");

if (jsGzip > jsLimit || cssGzip > cssLimit) {
  console.error("Bundle budget exceeded. Reduce or lazy-load the affected assets.");
  process.exitCode = 1;
} else {
  console.log("Bundle budget passed.");
}
