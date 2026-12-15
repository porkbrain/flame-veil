import {
  MOTION_STYLES,
  PALETTE_NAMES,
  PRESET_SHAPE_NAMES,
  QUALITY_MODES,
  TONE_MODES,
  escapeAttr,
  intensityFactor,
  nextFlameVeilIdPrefix,
  noiseSeed,
  renderPresetSvg,
  renderVeilSvg,
  resolvePresetConfig,
  round2,
  sparkCount,
  speedFactor,
} from "./core.js";

export * from "./preset.js";

export const FLAME_VEIL_TAG = "flame-veil";

export function parseViewBox(raw) {
  if (typeof raw === "string") {
    const parts = raw
      .trim()
      .split(/[\s,]+/)
      .map(Number);
    if (parts.length === 4 && parts.every((v) => Number.isFinite(v))) {
      const [minX, minY, width, height] = parts;
      if (width > 0 && height > 0) {
        return { minX, minY, width, height };
      }
    }
  }
  return { minX: 0, minY: 0, width: 200, height: 200 };
}

export function resolveFlameVeilConfig(options = {}) {
  return { ...resolvePresetConfig(options), shape: options.shape };
}

export function flameVeilCss() {
  return `
:host {
  display: inline-block;
  width: 100%;
  height: 100%;
  line-height: 0;
}

:host([hidden]) {
  display: none;
}

.flame-veil {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
  user-select: none;
  --fv-aura: var(--flame-aura, var(--fv-default-aura));
  --fv-outer: var(--flame-outer, var(--fv-default-outer));
  --fv-mid: var(--flame-mid, var(--fv-default-mid));
  --fv-core: var(--flame-core, var(--fv-default-core));
  --fv-spark: var(--flame-spark, var(--fv-default-spark));
  --fv-speed: var(--flame-speed, var(--fv-default-speed, 1));
}

.flame-veil.tone-dark {
  --fv-aura-opacity: 0.7;
  --fv-base-opacity: 0.55;
  --fv-outer-opacity: 0.78;
  --fv-mid-opacity: 0.86;
  --fv-core-opacity: 0.92;
}

.flame-veil.tone-dark.style-mist {
  --fv-aura-opacity: 0.42;
  --fv-base-opacity: 0.28;
  --fv-outer-opacity: 0.52;
  --fv-mid-opacity: 0.62;
  --fv-core-opacity: 0.74;
}

.flame-veil.tone-light {
  --fv-aura-opacity: 0.28;
  --fv-base-opacity: 0.22;
  --fv-outer-opacity: 0.48;
  --fv-mid-opacity: 0.55;
  --fv-core-opacity: 0.5;
}

.flame-veil.tone-light.style-mist {
  --fv-aura-opacity: 0.22;
  --fv-base-opacity: 0.14;
  --fv-outer-opacity: 0.36;
  --fv-mid-opacity: 0.42;
  --fv-core-opacity: 0.48;
}

.flame-veil.tone-dark .fv-snow-guard {
  fill: rgba(10, 15, 18, 0.36);
}

.flame-veil.tone-dark.style-mist .fv-snow-guard {
  fill: rgba(10, 15, 18, 0.18);
}

.flame-veil.tone-light .fv-snow-guard {
  fill: none;
}

.flame-veil .fv-aura-shape,
.flame-veil .fv-aura-base {
  fill: var(--fv-aura);
  fill-opacity: var(--fv-aura-opacity);
  animation: fv-aura calc(3.4s / var(--fv-speed)) ease-in-out infinite;
}

.flame-veil .fv-aura-base {
  fill-opacity: var(--fv-base-opacity);
}

.flame-veil .fv-plume-outer {
  fill: var(--fv-outer);
  fill-opacity: var(--fv-outer-opacity);
  animation: fv-sway calc(2.8s / var(--fv-speed)) ease-in-out infinite;
}

.flame-veil .fv-plume-mid {
  fill: var(--fv-mid);
  fill-opacity: var(--fv-mid-opacity);
  animation: fv-rise calc(2.1s / var(--fv-speed)) ease-in-out infinite;
}

.flame-veil .fv-plume-core {
  fill: var(--fv-core);
  fill-opacity: var(--fv-core-opacity);
  animation: fv-pulse calc(1.7s / var(--fv-speed)) ease-in-out infinite;
}

.flame-veil .fv-lick {
  animation: fv-lick calc(var(--fv-dur, 2s) / var(--fv-speed)) ease-in-out calc(var(--fv-delay, 0s) / var(--fv-speed)) infinite;
}

.flame-veil .fv-lick-outer {
  fill: var(--fv-outer);
}

.flame-veil .fv-lick-mid {
  fill: var(--fv-mid);
}

.flame-veil .fv-lick-core {
  fill: var(--fv-core);
}

.flame-veil .fv-spark {
  fill: var(--fv-spark);
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  animation: fv-spark calc(var(--fv-dur, 2s) / var(--fv-speed)) ease-out calc(var(--fv-delay, 0s) / var(--fv-speed)) infinite;
}

.flame-veil.style-mist .fv-aura-shape,
.flame-veil.style-mist .fv-aura-base {
  animation-name: fv-mist-aura;
  animation-duration: calc(5.4s / var(--fv-speed));
}

.flame-veil.style-mist .fv-plume-outer {
  animation-name: fv-mist-drift-a;
  animation-duration: calc(6.2s / var(--fv-speed));
}

.flame-veil.style-mist .fv-plume-mid {
  animation-name: fv-mist-drift-b;
  animation-duration: calc(4.8s / var(--fv-speed));
}

.flame-veil.style-mist .fv-plume-core {
  animation-name: fv-mist-breathe;
  animation-duration: calc(4.2s / var(--fv-speed));
}

.flame-veil.style-mist .fv-spark {
  animation-name: fv-mist-mote;
  animation-duration: calc((var(--fv-dur, 2.2s) * 1.9) / var(--fv-speed));
  animation-timing-function: ease-in-out;
}

.flame-veil.is-paused * {
  animation-play-state: paused;
}

@keyframes fv-aura {
  0%, 100% { transform: scale(0.97, 0.98); }
  50% { transform: scale(1.04, 1.03); }
}

@keyframes fv-sway {
  0%, 100% { transform: translate(0, 0) scale(1, 1); }
  33% { transform: translate(-3px, -7px) scale(1.03, 1.04); }
  66% { transform: translate(3px, -3px) scale(0.98, 1.02); }
}

@keyframes fv-rise {
  0%, 100% { transform: translate(0, 4px) scale(0.97, 0.98); }
  50% { transform: translate(2px, -11px) scale(1.04, 1.06); }
}

@keyframes fv-pulse {
  0%, 100% { transform: translate(0, 3px) scale(0.94, 0.96); }
  50% { transform: translate(-1.5px, -8px) scale(1.05, 1.05); }
}

@keyframes fv-lick {
  0% { transform: translate(-3px, 18px) scale(0.92, 0.9); opacity: 0.2; }
  40% { transform: translate(4px, -8px) scale(1.06, 1.12); opacity: 0.88; }
  100% { transform: translate(-2px, -34px) scale(0.75, 0.85); opacity: 0; }
}

@keyframes fv-spark {
  0% { transform: translate(0, 16px) scale(0.6); opacity: 0; }
  18% { opacity: 1; }
  65% { opacity: 0.75; }
  100% { transform: translate(5px, -62px) scale(0.2); opacity: 0; }
}

@keyframes fv-mist-aura {
  0%, 100% { transform: translate(-3px, 0) scale(0.98, 0.99); }
  50% { transform: translate(4px, -2px) scale(1.05, 1.02); }
}

@keyframes fv-mist-drift-a {
  0%, 100% { transform: translate(-7px, 2px) scale(1.02, 0.98); }
  50% { transform: translate(8px, -4px) scale(1.05, 1.01); }
}

@keyframes fv-mist-drift-b {
  0%, 100% { transform: translate(6px, -2px) scale(0.99, 1.01); }
  50% { transform: translate(-7px, 3px) scale(1.04, 0.98); }
}

@keyframes fv-mist-breathe {
  0%, 100% { transform: translate(-2px, 1px) scale(0.95, 0.97); }
  50% { transform: translate(3px, -2px) scale(1.03, 1.02); }
}

@keyframes fv-mist-mote {
  0% { transform: translate(-10px, 6px) scale(0.65); opacity: 0; }
  30% { opacity: 0.65; }
  70% { opacity: 0.5; }
  100% { transform: translate(16px, -18px) scale(0.45); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .flame-veil * {
    animation: none !important;
  }

  .flame-veil .fv-lick {
    opacity: 0.55;
  }
}
`.trim();
}

const SAFE_SVG_TAGS = new Set([
  "path",
  "circle",
  "ellipse",
  "rect",
  "polygon",
  "polyline",
  "g",
]);

const SAFE_SVG_ATTRS = new Set([
  "d",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "x",
  "y",
  "width",
  "height",
  "points",
  "transform",
  "fill-rule",
  "clip-rule",
]);

/** Containers whose shapes are never drawn in place. */
const UNDRAWN_SVG_TAGS = new Set([
  "defs",
  "clippath",
  "mask",
  "pattern",
  "marker",
  "symbol",
  "script",
  "style",
  "foreignobject",
]);

/**
 * Strips scripts, event handlers, IDs, fill overrides, and hidden or never drawn geometry.
 * Returns an empty string when no shape is left.
 */
export function sanitizeSvgMarkup(raw) {
  const tokenPattern =
    /<(\/?)([a-zA-Z][\w:-]*)((?:\s(?:[^<>"']|"[^"]*"|'[^']*')*?)?)(\/?)>/g;
  let output = "";
  let hasShape = false;
  let openGroups = 0;
  let skippedTag = "";
  let skippedDepth = 0;

  for (const [, closing, rawTag, rawAttrs, selfClosing] of String(raw)
    .replace(/<!--[\s\S]*?-->/g, "")
    .matchAll(tokenPattern)) {
    const tag = rawTag.toLowerCase();

    if (skippedDepth > 0) {
      if (tag === skippedTag && !selfClosing) skippedDepth += closing ? -1 : 1;
      continue;
    }
    if (closing) {
      if (tag === "g" && openGroups > 0) {
        output += "</g>";
        openGroups -= 1;
      }
      continue;
    }

    const attrs = SAFE_SVG_TAGS.has(tag) ? parseSafeAttrs(tag, rawAttrs) : null;
    if (attrs === null) {
      if (!selfClosing && (tag === "g" || UNDRAWN_SVG_TAGS.has(tag))) {
        skippedTag = tag;
        skippedDepth = 1;
      }
    } else if (tag !== "g") {
      output += `<${[tag, ...attrs].join(" ")} />`;
      hasShape = true;
    } else if (!selfClosing) {
      output += `<${[tag, ...attrs].join(" ")}>`;
      openGroups += 1;
    }
  }

  return hasShape ? output + "</g>".repeat(openGroups) : "";
}

export function renderFlameVeilSvg(options = {}) {
  const markup = buildCustomShapeMarkup(options.shape);
  if (markup === null) return renderPresetSvg(options);
  const cfg = resolveFlameVeilConfig(options);
  return renderVeilSvg(cfg, customGeometry(cfg, markup));
}

function customGeometry({ shape, idPrefix }, markup) {
  const rawBox = parseViewBox(shape.viewBox);
  const scale = 200 / Math.min(rawBox.width, rawBox.height);
  const width = round2(rawBox.width * scale);
  const height = round2(rawBox.height * scale);
  const group = `<g transform="scale(${Math.round(scale * 10000) / 10000}) translate(${round2(-rawBox.minX)}, ${round2(-rawBox.minY)})">${markup}</g>`;
  // A custom silhouette can be a flat line, whose bounding box has no size to take percentages of.
  const pad = 90;
  const region = `filterUnits="userSpaceOnUse" x="${-pad}" y="${-pad}" width="${round2(width + pad * 2)}" height="${round2(height + pad * 2)}"`;
  const erode = (name, radius) =>
    `<filter id="${idPrefix}-${name}" ${region} color-interpolation-filters="sRGB"><feMorphology operator="erode" radius="${radius}" /></filter>`;
  const filterByLayer = { "plume-mid": "erode-mid", "plume-core": "erode-core" };

  return {
    width,
    height,
    originRatios: { aura: 0.85, outer: 0.88, mid: 0.86, core: 0.8 },
    base: {
      cx: round2(width / 2),
      cy: round2(height * 0.93),
      rx: round2(width * 0.24),
      ry: round2(height * 0.04),
    },
    licks: buildLicksForCanonicalBox(width, height),
    sparks: undefined,
    defs: erode("erode-mid", 5) + erode("erode-core", 14),
    filterRegion: () => region,
    layer: (name, attrs) => {
      const filter = filterByLayer[name];
      return `<g ${attrs}${filter ? ` filter="url(#${idPrefix}-${filter})"` : ""}>${group}</g>`;
    },
  };
}

export function renderFlameVeilHtml(options = {}) {
  return `<style>${flameVeilCss()}</style>${renderFlameVeilSvg(options)}`;
}

let sharedSheet = null;
let primaryRegistered = false;

function getSharedStyleSheet() {
  if (
    typeof CSSStyleSheet === "undefined" ||
    !("replaceSync" in CSSStyleSheet.prototype)
  ) {
    return null;
  }
  if (sharedSheet === null) {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(flameVeilCss());
    sharedSheet = sheet;
  }
  return sharedSheet;
}

const BaseHTMLElement = typeof HTMLElement !== "undefined" ? HTMLElement : Object;

export const FlameVeilElement = /* @__PURE__ */ (() => class FlameVeilElement extends BaseHTMLElement {
  static observedAttributes = /* @__PURE__ */ Object.freeze([
    "preset",
    "palette",
    "tone",
    "style-mode",
    "quality",
    "speed",
    "intensity",
    "sparks",
    "seed",
    "paused",
    "path",
    "viewbox",
    "label",
  ]);

  constructor() {
    super();
    this._shadow = this.attachShadow({ mode: "open" });
    this._idPrefix = nextFlameVeilIdPrefix();

    const sheet = getSharedStyleSheet();
    if (sheet !== null && "adoptedStyleSheets" in this._shadow) {
      this._shadow.adoptedStyleSheets = [sheet];
    } else {
      const styleEl = document.createElement("style");
      styleEl.textContent = flameVeilCss();
      this._shadow.appendChild(styleEl);
    }

    const wrapper = document.createElement("div");
    wrapper.style.width = "100%";
    wrapper.style.height = "100%";
    this._shadow.appendChild(wrapper);
    this._container = wrapper;

    this._observer = new MutationObserver((records) => {
      const hasChildChange = records.some(
        (record) => record.target !== this || record.type === "childList",
      );
      if (hasChildChange) {
        this.render();
      }
    });
  }

  connectedCallback() {
    this._observer.observe(this, {
      childList: true,
      subtree: true,
      attributes: true,
    });
    this._connected = true;
    this.render();
  }

  disconnectedCallback() {
    this._connected = false;
    this._observer.disconnect();
  }

  attributeChangedCallback(_name, oldValue, newValue) {
    // `isConnected` is already true while an upgrade replays each attribute.
    if (this._connected && oldValue !== newValue) {
      this.render();
    }
  }

  render() {
    this._container.innerHTML = renderFlameVeilSvg(this._readOptions());
  }

  _readOptions() {
    const options = {
      idPrefix: this._idPrefix,
      playback: this.hasAttribute("paused") ? "paused" : "running",
      label: this.getAttribute("label") ?? undefined,
      shape: this._readCustomShape(),
    };
    for (const [option, attribute, names] of [
      ["preset", "preset", PRESET_SHAPE_NAMES],
      ["palette", "palette", PALETTE_NAMES],
      ["tone", "tone", TONE_MODES],
      ["style", "style-mode", MOTION_STYLES],
      ["quality", "quality", QUALITY_MODES],
    ]) {
      const value = this.getAttribute(attribute);
      if (names.includes(value)) options[option] = value;
    }
    for (const [option, toScalar] of [
      ["speed", speedFactor],
      ["intensity", intensityFactor],
      ["sparks", sparkCount],
      ["seed", noiseSeed],
    ]) {
      const value = parseFiniteAttr(this.getAttribute(option));
      if (value !== undefined) options[option] = toScalar(value);
    }
    return options;
  }

  _readCustomShape() {
    const path = this.getAttribute("path")?.trim();
    const viewBox = this.getAttribute("viewbox")?.trim() || undefined;
    if (path) return { path, viewBox };

    for (const source of [this.querySelector("svg"), this]) {
      const svgMarkup = source && sanitizeSvgMarkup(source.innerHTML);
      if (svgMarkup) {
        return {
          svgMarkup,
          viewBox: viewBox ?? source.getAttribute("viewBox") ?? undefined,
        };
      }
    }
    return undefined;
  }
})();

export function defineFlameVeil(tagName = FLAME_VEIL_TAG) {
  if (
    typeof customElements === "undefined" ||
    customElements.get(tagName) !== undefined
  ) {
    return;
  }
  if (!primaryRegistered) {
    primaryRegistered = true;
    customElements.define(tagName, FlameVeilElement);
  } else {
    customElements.define(tagName, class extends FlameVeilElement {});
  }
}

function buildCustomShapeMarkup(shape) {
  if (shape === undefined) {
    return null;
  }
  const path = shape.path?.trim();
  if (path !== undefined && path.length > 0) {
    return `<path d="${escapeAttr(path)}" />`;
  }
  const svgMarkup = shape.svgMarkup?.trim();
  if (svgMarkup !== undefined && svgMarkup.length > 0) {
    const sanitized = sanitizeSvgMarkup(svgMarkup);
    return sanitized.length > 0 ? sanitized : null;
  }
  return null;
}

function parseSafeAttrs(tag, rawAttrs) {
  const attrPattern = /([a-zA-Z_:][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  const kept = [];

  for (const match of rawAttrs.matchAll(attrPattern)) {
    const name = (match[1] ?? "").toLowerCase();
    const value = (match[2] ?? match[3] ?? "").trim();

    if (
      // A group's fill is only a default that its shapes may override.
      (name === "fill" && tag !== "g" && value.toLowerCase() === "none") ||
      (name === "display" && value.toLowerCase() === "none") ||
      (name === "visibility" && value.toLowerCase() === "hidden") ||
      (name === "opacity" && value.length > 0 && Number(value) === 0)
    ) {
      return null;
    }

    if (SAFE_SVG_ATTRS.has(name)) {
      kept.push(`${name}="${escapeAttr(value)}"`);
    }
  }

  return kept;
}

function buildLicksForCanonicalBox(width, height) {
  // Coordinates are fractions of the box, x measured from its centre.
  const x = (fraction) => round2(width * (0.5 + fraction));
  const y = (fraction) => round2(height * fraction);
  const path = (fractions) => {
    const [start, ...points] = fractions.map(
      ([across, down]) => `${x(across)} ${y(down)}`,
    );
    return `M ${start} C ${points.slice(0, 3).join(", ")} C ${points.slice(3).join(", ")} Z`;
  };

  return [
    {
      d: path([[-0.12, 0.78], [-0.2, 0.62], [-0.14, 0.46], [-0.06, 0.24], [-0.02, 0.48], [-0.02, 0.65], [-0.08, 0.81]]),
      originX: x(-0.07),
      originY: y(0.66),
      role: "mid",
      durationSec: 1.9,
      delaySec: 0,
    },
    {
      d: path([[0.12, 0.75], [0.2, 0.6], [0.15, 0.44], [0.06, 0.22], [0.03, 0.46], [0.02, 0.63], [0.08, 0.79]]),
      originX: x(0.08),
      originY: y(0.62),
      role: "outer",
      durationSec: 2.3,
      delaySec: -0.7,
    },
    {
      d: path([[-0.03, 0.56], [-0.06, 0.42], [-0.02, 0.27], [0.01, 0.14], [0.05, 0.27], [0.06, 0.42], [0.025, 0.57]]),
      originX: x(0),
      originY: y(0.5),
      role: "core",
      durationSec: 2.0,
      delaySec: -1.3,
    },
  ];
}

function parseFiniteAttr(raw) {
  if (raw === null) return undefined;
  const trimmed = raw.trim();
  if (trimmed.length === 0) return undefined;
  const value = Number(trimmed);
  return Number.isFinite(value) ? value : undefined;
}
