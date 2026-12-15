export const PALETTE_NAMES = /* @__PURE__ */ Object.freeze(["emerald", "mist"]);
export const TONE_MODES = /* @__PURE__ */ Object.freeze(["dark", "light"]);
export const QUALITY_MODES = /* @__PURE__ */ Object.freeze(["full", "compact"]);
export const MOTION_STYLES = /* @__PURE__ */ Object.freeze(["flame", "mist"]);
export const PLAYBACK_STATES = /* @__PURE__ */ Object.freeze(["running", "paused"]);
export const PRESET_SHAPE_NAMES = /* @__PURE__ */ Object.freeze(["doll", "card"]);

export const PALETTES = /* @__PURE__ */ (() => Object.freeze({
  emerald: Object.freeze({
    name: "emerald",
    label: "Emerald",
    defaultStyle: "flame",
    dark: Object.freeze({
      aura: "#094a2d",
      outer: "#118c52",
      mid: "#28e084",
      core: "#d8ffea",
      spark: "#b8ffda",
    }),
    light: Object.freeze({
      aura: "#216646",
      outer: "#1b6e47",
      mid: "#289c66",
      core: "#9be8be",
      spark: "#1c7049",
    }),
  }),
  mist: Object.freeze({
    name: "mist",
    label: "Mist",
    defaultStyle: "mist",
    dark: Object.freeze({
      aura: "#6c7f91",
      outer: "#a3b5c7",
      mid: "#d8e4f0",
      core: "#f7fbff",
      spark: "#eef5fc",
    }),
    light: Object.freeze({
      aura: "#52606e",
      outer: "#697987",
      mid: "#8d9ead",
      core: "#d5dfe8",
      spark: "#5a6978",
    }),
  }),
}))();

const DOLL_AURA_PATH =
  "M 100 54 " +
  "C 126 54, 138 69, 136 90 " +
  "C 134 106, 122 114, 114 119 " +
  "C 134 125, 146 146, 150 184 " +
  "C 152 200, 142 206, 134 198 " +
  "C 134 226, 136 258, 134 282 " +
  "C 122 288, 108 286, 102 272 " +
  "C 100 256, 100 256, 98 272 " +
  "C 92 286, 78 288, 66 282 " +
  "C 64 258, 66 226, 66 198 " +
  "C 58 206, 48 200, 50 184 " +
  "C 54 146, 66 125, 86 119 " +
  "C 78 114, 66 106, 64 90 " +
  "C 62 69, 74 54, 100 54 Z";

const DOLL_MID_PATH =
  "M 100 62 " +
  "C 120 62, 130 75, 128 92 " +
  "C 126 106, 116 113, 110 119 " +
  "C 126 125, 138 145, 140 178 " +
  "C 134 184, 128 180, 125 174 " +
  "C 126 208, 128 248, 124 276 " +
  "C 114 280, 106 274, 103 252 " +
  "L 97 252 " +
  "C 94 274, 86 280, 76 276 " +
  "C 72 248, 74 208, 75 174 " +
  "C 72 180, 66 184, 60 178 " +
  "C 62 145, 74 125, 90 119 " +
  "C 84 113, 74 106, 72 92 " +
  "C 70 75, 80 62, 100 62 Z";

const DOLL_CORE_PATH =
  "M 100 76 " +
  "C 112 76, 117 85, 115 97 " +
  "C 113 108, 106 116, 106 125 " +
  "C 115 135, 118 164, 116 206 " +
  "C 114 234, 110 258, 100 264 " +
  "C 90 258, 86 234, 84 206 " +
  "C 82 164, 85 135, 94 125 " +
  "C 94 116, 87 108, 85 97 " +
  "C 83 85, 88 76, 100 76 Z";

export const PRESET_SHAPES = /* @__PURE__ */ (() => Object.freeze({
  doll: Object.freeze({
    kind: "layered",
    viewBox: Object.freeze({ minX: 0, minY: 0, width: 200, height: 300 }),
    auraPath: DOLL_AURA_PATH,
    midPath: DOLL_MID_PATH,
    corePath: DOLL_CORE_PATH,
    baseEllipse: Object.freeze({ cx: 100, cy: 280, rx: 44, ry: 12 }),
    licks: Object.freeze([
      {
        d: "M 76 235 C 62 195, 74 150, 86 112 C 94 148, 96 196, 86 242 Z",
        originX: 86,
        originY: 200,
        role: "mid",
        durationSec: 1.9,
        delaySec: 0,
      },
      {
        d: "M 122 225 C 138 188, 128 142, 114 106 C 108 142, 106 190, 114 234 Z",
        originX: 118,
        originY: 190,
        role: "outer",
        durationSec: 2.3,
        delaySec: -0.7,
      },
      {
        d: "M 94 165 C 88 125, 96 82, 102 44 C 110 82, 112 125, 105 168 Z",
        originX: 100,
        originY: 150,
        role: "core",
        durationSec: 2.0,
        delaySec: -1.3,
      },
    ]),
    sparks: Object.freeze([
      { cx: 76, cy: 230, radius: 2.6, durationSec: 2.0, delaySec: 0.0 },
      { cx: 122, cy: 210, radius: 2.1, durationSec: 2.4, delaySec: 0.4 },
      { cx: 94, cy: 175, radius: 2.5, durationSec: 1.8, delaySec: 0.85 },
      { cx: 114, cy: 140, radius: 2.0, durationSec: 2.6, delaySec: 1.25 },
      { cx: 84, cy: 112, radius: 1.9, durationSec: 2.1, delaySec: 1.65 },
      { cx: 105, cy: 252, radius: 2.8, durationSec: 2.3, delaySec: 0.65 },
      { cx: 100, cy: 86, radius: 1.8, durationSec: 1.9, delaySec: 1.45 },
    ]),
  }),
  card: Object.freeze({
    kind: "layered",
    viewBox: Object.freeze({ minX: 0, minY: 0, width: 200, height: 260 }),
    auraPath: "M 34 30 H 166 V 230 H 34 Z",
    midPath: "M 46 44 H 154 V 216 H 46 Z",
    corePath: "M 66 70 H 134 V 192 H 66 Z",
    baseEllipse: Object.freeze({ cx: 100, cy: 234, rx: 60, ry: 10 }),
    licks: Object.freeze([
      {
        d: "M 64 206 C 50 166, 62 122, 76 84 C 84 122, 86 168, 74 212 Z",
        originX: 72,
        originY: 176,
        role: "mid",
        durationSec: 1.9,
        delaySec: 0,
      },
      {
        d: "M 136 202 C 150 162, 138 118, 124 80 C 116 118, 114 164, 126 208 Z",
        originX: 128,
        originY: 172,
        role: "outer",
        durationSec: 2.25,
        delaySec: -0.7,
      },
      {
        d: "M 94 156 C 88 114, 96 70, 102 32 C 110 70, 112 114, 105 158 Z",
        originX: 100,
        originY: 130,
        role: "core",
        durationSec: 2.0,
        delaySec: -1.3,
      },
    ]),
    sparks: Object.freeze([
      { cx: 56, cy: 206, radius: 2.5, durationSec: 2.0, delaySec: 0.0 },
      { cx: 144, cy: 194, radius: 2.1, durationSec: 2.4, delaySec: 0.45 },
      { cx: 88, cy: 162, radius: 2.4, durationSec: 1.85, delaySec: 0.9 },
      { cx: 118, cy: 124, radius: 2.0, durationSec: 2.6, delaySec: 1.25 },
      { cx: 74, cy: 88, radius: 1.9, durationSec: 2.1, delaySec: 1.65 },
      { cx: 104, cy: 218, radius: 2.7, durationSec: 2.25, delaySec: 0.65 },
      { cx: 102, cy: 62, radius: 1.8, durationSec: 1.9, delaySec: 1.45 },
    ]),
  }),
}))();

function clampFinite(value, { min, max, fallback }) {
  return Math.min(max, Math.max(min, Number.isFinite(value) ? value : fallback));
}

export function speedFactor(value) {
  return round2(clampFinite(value, { min: 0.1, max: 4, fallback: 1 }));
}

export function intensityFactor(value) {
  return round2(clampFinite(value, { min: 0, max: 2.5, fallback: 1 }));
}

export function sparkCount(value) {
  return Math.round(clampFinite(value, { min: 0, max: 16, fallback: 7 }));
}

export function noiseSeed(value) {
  return Math.round(clampFinite(value, { min: 0, max: 9999, fallback: 7 }));
}

export function isPaletteName(value) {
  return PALETTE_NAMES.includes(value);
}

export function isToneMode(value) {
  return TONE_MODES.includes(value);
}

export function isQualityMode(value) {
  return QUALITY_MODES.includes(value);
}

export function isMotionStyle(value) {
  return MOTION_STYLES.includes(value);
}

export function isPresetShapeName(value) {
  return PRESET_SHAPE_NAMES.includes(value);
}

let nextAutoId = 1;

export function nextFlameVeilIdPrefix() {
  const id = `fv-${String(nextAutoId)}`;
  nextAutoId += 1;
  return id;
}

export function resolvePresetConfig(options = {}) {
  const palette = options.palette ?? "emerald";
  const paletteDef = PALETTES[palette];
  const tone = options.tone ?? "dark";
  const style = options.style ?? paletteDef.defaultStyle;
  const quality = options.quality ?? "full";
  const speed = options.speed ?? speedFactor(1);
  const intensity = options.intensity ?? intensityFactor(1);
  const sparks = options.sparks ?? sparkCount(style === "mist" ? 0 : 7);
  const seed = options.seed ?? noiseSeed(7);
  const playback = options.playback ?? "running";
  const baseStops = tone === "light" ? paletteDef.light : paletteDef.dark;

  return {
    preset: options.preset ?? "doll",
    palette,
    colors: Object.fromEntries(
      Object.entries(baseStops).map(([stop, color]) => [
        stop,
        options.colors?.[stop] ?? color,
      ]),
    ),
    tone,
    style,
    quality,
    speed,
    intensity,
    sparks,
    seed,
    playback,
    idPrefix: sanitizeIdPrefix(options.idPrefix ?? nextFlameVeilIdPrefix()),
    className: options.className ?? "",
    label: options.label,
  };
}

export function renderPresetSvg(options = {}) {
  const cfg = resolvePresetConfig(options);
  return renderVeilSvg(cfg, presetGeometry(PRESET_SHAPES[cfg.preset]));
}

function presetGeometry(preset) {
  const pathByLayer = {
    "snow-guard": preset.auraPath,
    "aura-shape": preset.auraPath,
    "plume-outer": preset.auraPath,
    "plume-mid": preset.midPath,
    "plume-core": preset.corePath,
  };
  return {
    width: preset.viewBox.width,
    height: preset.viewBox.height,
    originRatios: { aura: 0.867, outer: 0.9, mid: 0.883, core: 0.817 },
    base: preset.baseEllipse,
    licks: preset.licks,
    sparks: preset.sparks,
    defs: "",
    filterRegion: (padX, padY) =>
      `x="${-padX}%" y="${-padY}%" width="${100 + padX * 2}%" height="${100 + padY * 2}%"`,
    layer: (name, attrs) => `<path ${attrs} d="${pathByLayer[name]}" />`,
  };
}

/** Draws any silhouette, given the geometry that differs between presets and custom shapes. */
export function renderVeilSvg(cfg, geometry) {
  const { width, height, base } = geometry;
  const isFull = cfg.quality === "full";
  const centerX = round2(width / 2);
  const filterRef = (name) => ` filter="url(#${cfg.idPrefix}-${name})"`;
  const layer = (name, originRatio) => {
    const origin =
      originRatio === undefined
        ? ""
        : ` style="transform-origin: ${centerX}px ${round2(height * originRatio)}px"`;
    return geometry.layer(name, `class="fv-${name}"${origin}`);
  };

  const licks = isFull && cfg.style === "flame" ? geometry.licks : [];
  const sparks = isFull
    ? buildSparksForCanonicalBox({
        width,
        height,
        count: cfg.sparks,
        seed: cfg.seed,
        baseSparks: geometry.sparks,
      })
    : [];
  const timing = ({ durationSec, delaySec }) =>
    `--fv-dur: ${durationSec}s; --fv-delay: ${delaySec}s`;

  const { originRatios } = geometry;
  const auraGroup = isFull
    ? `<g${filterRef("aura")}>` +
      layer("snow-guard") +
      layer("aura-shape", originRatios.aura) +
      `<ellipse class="fv-aura-base" style="transform-origin: ${base.cx}px ${base.cy}px" cx="${base.cx}" cy="${base.cy}" rx="${base.rx}" ry="${base.ry}" /></g>`
    : "";
  const outerLayer = layer("plume-outer", originRatios.outer);
  const midLayer = layer("plume-mid", originRatios.mid);
  const coreLayer = layer("plume-core", originRatios.core);
  const licksMarkup = licks
    .map(
      (spec) =>
        `<path class="fv-lick fv-lick-${spec.role}" style="transform-origin: ${spec.originX}px ${spec.originY}px; ${timing(spec)}" d="${spec.d}" />`,
    )
    .join("");
  const sparksMarkup = sparks
    .map(
      (spec) =>
        `<circle class="fv-spark" style="${timing(spec)}" cx="${spec.cx}" cy="${spec.cy}" r="${spec.radius}" />`,
    )
    .join("");

  const inlineStyle = Object.entries({ ...cfg.colors, speed: cfg.speed })
    .map(([name, value]) => `--fv-default-${name}: ${escapeAttr(value)}`)
    .join("; ");
  const classes = [
    "flame-veil",
    `tone-${cfg.tone}`,
    `style-${cfg.style}`,
    `quality-${cfg.quality}`,
    cfg.playback === "paused" && "is-paused",
    cfg.className.trim(),
  ]
    .filter(Boolean)
    .join(" ");
  const label = cfg.label?.trim();
  const a11yAttrs = label
    ? `role="img" aria-label="${escapeAttr(label)}"`
    : `aria-hidden="true"`;

  const defs = geometry.defs + buildDefs({ ...cfg, sparks, filterRegion: geometry.filterRegion });
  const mainFilter = filterRef(isFull ? "main" : "compact");
  const sparksGroup =
    sparksMarkup && `<g${filterRef("spark")}>${sparksMarkup}</g>`;

  return `<svg class="${escapeAttr(classes)}" style="${inlineStyle}" viewBox="0 0 ${width} ${height}" ${a11yAttrs} focusable="false"><defs>${defs}</defs>${auraGroup}<g${mainFilter}>${outerLayer}${midLayer}${licksMarkup}${coreLayer}</g>${sparksGroup}</svg>`;
}

function buildDefs({
  idPrefix,
  quality,
  style,
  intensity,
  seed,
  sparks,
  filterRegion,
}) {
  const filter = (name, region, primitives) =>
    `<filter id="${idPrefix}-${name}" ${region} color-interpolation-filters="sRGB">${primitives}</filter>`;
  const blur = (deviation, { input, result } = {}) =>
    `<feGaussianBlur${input ? ` in="${input}"` : ""} stdDeviation="${deviation}"${result ? ` result="${result}"` : ""} />`;
  const isMist = style === "mist";

  if (quality === "compact") {
    return filter("compact", filterRegion(35, 25), blur(isMist ? 8.5 : 6.5));
  }
  // Stronger warping throws the flame further out, so its region grows with it.
  const extraWarp = Math.max(0, intensity - 1);
  return (
    filter("aura", filterRegion(45, 30), blur(isMist ? 16 : 13)) +
    filter(
      "main",
      filterRegion(round2(40 + 14 * extraWarp), round2(30 + 7 * extraWarp)),
      blur(isMist ? 5.2 : 3.2, { input: "SourceGraphic", result: "soft" }) +
        `<feTurbulence type="fractalNoise" baseFrequency="${isMist ? "0.015 0.022" : "0.032 0.013"}" numOctaves="${isMist ? 3 : 4}" seed="${seed}" result="noise" />` +
        `<feDisplacementMap in="soft" in2="noise" scale="${round2((isMist ? 26 : 32) * intensity)}" xChannelSelector="R" yChannelSelector="G" result="warped" />` +
        blur(isMist ? 2.8 : 1.2, { input: "warped" }),
    ) +
    (sparks.length > 0
      ? filter(
          "spark",
          sparkRegion(sparks),
          blur(1.4, { result: "glow" }) +
            `<feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>`,
        )
      : "")
  );
}

/**
 * Covers how far the fv-spark and fv-mist-mote keyframes carry the sparks.
 * Firefox leaves that motion out of the bounding box, so percentages would cut sparks off.
 */
function sparkRegion(sparks) {
  const travel = { left: 10, right: 16, up: 62, down: 16 };
  const glow = 8;
  const xs = sparks.map(({ cx }) => cx);
  const ys = sparks.map(({ cy }) => cy);
  const x = round2(Math.min(...xs) - travel.left - glow);
  const y = round2(Math.min(...ys) - travel.up - glow);
  const width = round2(Math.max(...xs) + travel.right + glow - x);
  const height = round2(Math.max(...ys) + travel.down + glow - y);
  return `filterUnits="userSpaceOnUse" x="${x}" y="${y}" width="${width}" height="${height}"`;
}

function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

function buildSparksForCanonicalBox({ width, height, count, seed, baseSparks }) {
  if (count <= 0) return [];
  if (baseSparks !== undefined && count <= baseSparks.length) {
    return baseSparks.slice(0, count);
  }
  const result = baseSparks !== undefined ? [...baseSparks] : [];
  const rand = mulberry32(seed * 2654435761 + 17);
  while (result.length < count) {
    result.push({
      cx: round2(width * (0.28 + rand() * 0.44)),
      cy: round2(height * (0.24 + rand() * 0.62)),
      radius: round2(1.7 + rand() * 1.2),
      durationSec: round2(1.75 + rand() * 0.95),
      delaySec: round2(rand() * 2.1),
    });
  }
  return result;
}

function sanitizeIdPrefix(raw) {
  const cleaned = String(raw).replace(/[^a-zA-Z0-9_-]/g, "");
  return cleaned.length > 0 ? cleaned : "fv";
}

export function escapeAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function round2(value) {
  return Math.round(value * 100) / 100;
}
