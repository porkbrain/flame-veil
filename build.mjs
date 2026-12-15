import { realpathSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build, transform } from "esbuild";
import { flameVeilCss } from "./flame-veil.js";

export const MINIFIED_FILE = fileURLToPath(new URL("flame-veil.min.js", import.meta.url));
export const CSS_FILE = fileURLToPath(new URL("flame-veil.css", import.meta.url));

export async function buildCss() {
  const minified = await transform(flameVeilCss(), { loader: "css", minify: true });
  return minified.code;
}

/** esbuild leaves template strings alone, so the stylesheet is minified first. */
const minifyInlineCss = {
  name: "minify-inline-css",
  setup({ onLoad }) {
    onLoad({ filter: /[\\/]flame-veil\.js$/ }, async ({ path }) => {
      const source = await readFile(path, "utf8");
      const css = flameVeilCss();
      if (!source.includes(css)) {
        throw new Error("flameVeilCss() no longer returns a literal of flame-veil.js");
      }
      const minified = await buildCss();
      return { contents: source.replace(css, () => minified.trim()) };
    });
  },
};

export async function buildMinified() {
  const result = await build({
    entryPoints: [fileURLToPath(new URL("define.js", import.meta.url))],
    bundle: true,
    format: "esm",
    minify: true,
    write: false,
    plugins: [minifyInlineCss],
  });
  return result.outputFiles[0].text;
}

if (realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await writeFile(MINIFIED_FILE, await buildMinified());
  await writeFile(CSS_FILE, await buildCss());
}
