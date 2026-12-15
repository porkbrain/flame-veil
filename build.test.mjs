import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { it } from "node:test";
import { build } from "esbuild";
import { CSS_FILE, MINIFIED_FILE, buildCss, buildMinified } from "./build.mjs";

it("flame-veil.min.js is up to date, else run `pnpm build`", async () => {
  assert.ok((await readFile(MINIFIED_FILE, "utf8")) === (await buildMinified()));
});

it("flame-veil.css is up to date, else run `pnpm build`", async () => {
  assert.ok((await readFile(CSS_FILE, "utf8")) === (await buildCss()));
});

it("publishes every file that the entry points load", async () => {
  const { exports, files } = JSON.parse(
    await readFile(new URL("package.json", import.meta.url), "utf8"),
  );
  const entries = Object.values(exports)
    .flatMap((entry) => (typeof entry === "string" ? [entry] : Object.values(entry)))
    .map((path) => path.replace("./", ""));
  const { metafile } = await build({
    entryPoints: entries.filter((path) => !path.endsWith(".d.ts")),
    absWorkingDir: import.meta.dirname,
    outdir: "unused",
    bundle: true,
    format: "esm",
    write: false,
    metafile: true,
  });
  for (const path of [...entries, ...Object.keys(metafile.inputs)]) {
    assert.ok(files.includes(path), path);
  }
});

it("importing only the preset renderer leaves custom shapes, the element, and CSS out", async () => {
  const code = await bundle(`export { renderPresetSvg } from "flame-veil/preset";`);
  assert.ok(code.includes("feTurbulence"));
  assert.ok(!code.includes("feMorphology"));
  assert.ok(!code.includes("foreignobject"));
  assert.ok(!code.includes("attachShadow"));
  assert.ok(!code.includes("@keyframes"));
});

it("importing only the SVG renderer leaves the element and CSS out", async () => {
  const code = await bundle(`export { renderFlameVeilSvg } from "flame-veil";`);
  assert.ok(code.includes("feTurbulence"));
  assert.ok(!code.includes("attachShadow"));
  assert.ok(!code.includes("@keyframes"));
});

async function bundle(contents) {
  const result = await build({
    stdin: { contents, resolveDir: import.meta.dirname },
    bundle: true,
    format: "esm",
    write: false,
  });
  return result.outputFiles[0].text;
}
