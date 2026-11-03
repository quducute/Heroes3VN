import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { fetchAllModLatest } from "../src/lib/update.js";
import { mergeSources } from "./lib/versions.js";

const PREVIOUS_URLS = [
  "https://quducute.github.io/Heroes3VN/versions.json",
  "https://heroes3vn.vercel.app/versions.json",
];

const out = fileURLToPath(new URL("../dist/versions.json", import.meta.url));

async function loadPrevious(url) {
  try {
    const res = await fetch(url, { cache: "no-store" });
    return res.ok ? (await res.json()).sources || {} : {};
  } catch {
    return {};
  }
}

const [fresh, ...olds] = await Promise.all([
  fetchAllModLatest(),
  ...PREVIOUS_URLS.map(loadPrevious),
]);
const previous = olds.reduceRight(
  (fallback, old) => mergeSources(old, fallback).sources,
  {},
);
const { sources, kept } = mergeSources(fresh, previous);
const keptNames = [
  ...Object.keys(previous).filter((id) => fresh[id] === undefined),
  ...kept.map((i) => i.label),
];
if (keptNames.length) {
  console.warn(`Giữ lại từ bản trước: ${keptNames.join(", ")}`);
}
writeFileSync(
  out,
  JSON.stringify({ generatedAt: new Date().toISOString(), sources }, null, 2),
);
console.log(`Đã ghi ${Object.keys(sources).length} nguồn vào ${out}`);
