import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  PALETTES,
  PALETTE_NAMES,
  PRESET_SHAPES,
  PRESET_SHAPE_NAMES,
  flameVeilCss,
  intensityFactor,
  noiseSeed,
  parseViewBox,
  renderFlameVeilHtml,
  renderFlameVeilSvg,
  renderPresetSvg,
  resolveFlameVeilConfig,
  sanitizeSvgMarkup,
  sparkCount,
  speedFactor,
} from "./flame-veil.js";

describe("scalar constructors", () => {
  it("clamps speed, intensity, spark count, and seed", () => {
    assert.equal(speedFactor(0.01), 0.1);
    assert.equal(speedFactor(10), 4);
    assert.equal(speedFactor(Number.NaN), 1);

    assert.equal(intensityFactor(-1), 0);
    assert.equal(intensityFactor(9), 2.5);
    assert.equal(intensityFactor(Number.NaN), 1);

    assert.equal(sparkCount(-5), 0);
    assert.equal(sparkCount(99), 16);
    assert.equal(sparkCount(3.6), 4);

    assert.equal(noiseSeed(-1), 0);
    assert.equal(noiseSeed(20000), 9999);
    assert.equal(noiseSeed(42.2), 42);
  });
});

describe("parseViewBox", () => {
  it("parses space and comma separated viewBox strings", () => {
    assert.deepEqual(parseViewBox("0 0 24 24"), { minX: 0, minY: 0, width: 24, height: 24 });
    assert.deepEqual(parseViewBox("-10, -20, 120, 160"), { minX: -10, minY: -20, width: 120, height: 160 });
    assert.deepEqual(parseViewBox("bad"), { minX: 0, minY: 0, width: 200, height: 200 });
  });
});

describe("renderFlameVeilSvg", () => {
  it("renders emerald doll defaults in Node SSR without DOM", () => {
    const svg = renderFlameVeilSvg({ idPrefix: "test" });
    assert.match(svg, /viewBox="0 0 200 300"/);
    assert.match(svg, /aria-hidden="true"/);
    assert.match(svg, /tone-dark style-flame quality-full/);
    assert.match(svg, /--fv-default-aura: #094a2d/);
    assert.match(svg, /baseFrequency="0\.032 0\.013"/);
    assert.equal(svg.match(/class="fv-spark"/g)?.length, 7);
    assert.equal(svg.match(/class="fv-lick /g)?.length, 3);
  });

  it("generates distinct filter IDs across calls", () => {
    const first = /id="(fv-\d+)-aura"/.exec(renderFlameVeilSvg())?.[1];
    const second = /id="(fv-\d+)-aura"/.exec(renderFlameVeilSvg())?.[1];
    assert.ok(first);
    assert.ok(second);
    assert.notEqual(first, second);
  });

  it("renders every preset shape and palette", () => {
    for (const preset of PRESET_SHAPE_NAMES) {
      for (const palette of PALETTE_NAMES) {
        const svg = renderFlameVeilSvg({ preset, palette, idPrefix: `${preset}-${palette}` });
        assert.ok(svg.includes(PALETTES[palette].dark.outer));
      }
    }
  });

  it("defaults mist palette to mist motion and zero sparks", () => {
    const cfg = resolveFlameVeilConfig({ palette: "mist" });
    assert.equal(cfg.style, "mist");
    assert.equal(cfg.sparks, 0);

    const svg = renderFlameVeilSvg({ palette: "mist", idPrefix: "mist" });
    assert.ok(svg.includes("style-mist"));
    assert.ok(!svg.includes("fv-lick"));
    assert.ok(!svg.includes("fv-spark"));
  });

  it("sizes preset filter areas to the silhouette and custom ones to the viewBox", () => {
    const mainFilter = (options) =>
      /<filter id="fit-main" ([^>]*?) color-/.exec(renderFlameVeilSvg({ idPrefix: "fit", ...options }))?.[1];
    assert.equal(mainFilter({}), 'x="-40%" y="-30%" width="180%" height="160%"');
    assert.equal(
      mainFilter({ intensity: intensityFactor(2) }),
      'x="-54%" y="-37%" width="208%" height="174%"',
    );
    assert.equal(
      mainFilter({ shape: { viewBox: "0 0 24 24", path: "M 2 12 H 22" } }),
      'filterUnits="userSpaceOnUse" x="-90" y="-90" width="380" height="380"',
    );
  });

  it("sizes the spark filter area to how far the sparks travel", () => {
    const svg = renderFlameVeilSvg({ idPrefix: "one", sparks: sparkCount(1) });
    assert.ok(
      svg.includes('<filter id="one-spark" filterUnits="userSpaceOnUse" x="58" y="160" width="42" height="94"'),
    );
    assert.ok(!renderFlameVeilSvg({ idPrefix: "none", sparks: sparkCount(0) }).includes("none-spark"));
  });

  it("covers every step of the spark keyframes with the spark filter area", () => {
    const css = flameVeilCss();
    const spark = PRESET_SHAPES.doll.sparks[0];
    const svg = renderFlameVeilSvg({ idPrefix: "one", sparks: sparkCount(1) });
    const [x, y, width, height] = /id="one-spark" filterUnits="userSpaceOnUse" x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)"/
      .exec(svg)
      .slice(1)
      .map(Number);
    for (const name of ["fv-spark", "fv-mist-mote"]) {
      const keyframes = css.split(`@keyframes ${name} {`)[1].split("\n}")[0];
      const steps = [...keyframes.matchAll(/translate\((-?[\d.]+)(?:px)?, (-?[\d.]+)(?:px)?\)/g)];
      assert.ok(steps.length >= 2);
      for (const [, dx, dy] of steps) {
        const cx = spark.cx + Number(dx);
        const cy = spark.cy + Number(dy);
        assert.ok(cx - spark.radius >= x && cx + spark.radius <= x + width, name);
        assert.ok(cy - spark.radius >= y && cy + spark.radius <= y + height, name);
      }
    }
  });

  it("renders presets the same through renderPresetSvg", () => {
    for (const preset of PRESET_SHAPE_NAMES) {
      const options = { preset, idPrefix: "same" };
      assert.equal(renderPresetSvg(options), renderFlameVeilSvg(options));
    }
  });

  it("drops turbulence, aura, licks, and sparks in compact mode", () => {
    const svg = renderFlameVeilSvg({ quality: "compact", idPrefix: "cmp" });
    assert.ok(svg.includes('id="cmp-compact"'));
    assert.ok(!svg.includes("feTurbulence"));
    assert.ok(!svg.includes("fv-aura-shape"));
  });

  it("normalizes custom viewBoxes and adds erosion filters", () => {
    const svg = renderFlameVeilSvg({
      idPrefix: "star",
      shape: { viewBox: "0 0 24 24", path: "M 12 2 L 22 22 L 2 22 Z" },
    });
    assert.ok(svg.includes('viewBox="0 0 200 200"'));
    assert.ok(svg.includes("scale(8.3333)"));
    assert.ok(svg.includes('operator="erode"'));
  });

  it("sanitizes raw svgMarkup and skips fill=none rects", () => {
    const clean = sanitizeSvgMarkup(
      '<rect width="24" height="24" fill="none" /><script>alert(1)</script><path id="p1" d="M 2 2 H 22 V 22 Z" fill="red" onclick="evil()" />',
    );
    assert.equal(clean, '<path d="M 2 2 H 22 V 22 Z" />');
  });

  it("drops the children of hidden and unsafe svgMarkup elements", () => {
    const clean = sanitizeSvgMarkup(
      '<svg><defs><clipPath><path d="M 9 9" /></clipPath></defs><g><g display="none"><g><path d="M 0 0" /></g></g><path d="M 1 1" /></g></svg>',
    );
    assert.equal(clean, '<g><path d="M 1 1" /></g>');
  });

  it("keeps visible svgMarkup shapes next to or inside dropped elements", () => {
    const path = '<path d="M 2 2" />';
    for (const raw of [
      `<image aria-label="a > b" href="x.png" />${path}`,
      `<img src=x>${path}`,
      `<rect fill="none">${path}`,
      `<switch><foreignObject><path d="M 9 9" /></foreignObject>${path}</switch>`,
      '<path aria-label="a > b" d="M 2 2" />',
    ]) {
      assert.equal(sanitizeSvgMarkup(raw), path, raw);
    }
    assert.equal(
      sanitizeSvgMarkup('<g fill="none" fill-rule="evenodd"><path fill="#000" d="M 2 2" /></g>'),
      `<g fill-rule="evenodd">${path}</g>`,
    );
  });

  it("falls back to the preset when svgMarkup holds no shape", () => {
    const svg = renderFlameVeilSvg({ shape: { svgMarkup: "<g><title>x</title></g>" } });
    assert.match(svg, /viewBox="0 0 200 300"/);
  });

  it("includes hidden host rule and reduced-motion media query in CSS", () => {
    const css = flameVeilCss();
    assert.ok(css.includes(":host([hidden])"));
    assert.ok(css.includes("prefers-reduced-motion: reduce"));
    assert.ok(css.includes("animation: none !important"));
    assert.ok(renderFlameVeilHtml({ idPrefix: "ssr" }).startsWith("<style>"));
  });
});
