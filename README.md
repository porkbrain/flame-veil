# flame-veil

A configurable SVG+CSS animated loading stub to put in lieu of loading assets.

![Emerald flame-veil loading stub crossfading into a cutout subject](docs/demo.gif)

[Interactive playground](https://porkbrain.github.io/flame-veil/)

Every frame runs on native SVG filters and CSS keyframes with zero JavaScript per frame, no canvas or WebGL.
Respects `prefers-reduced-motion` without a render loop.

## Install

```sh
pnpm add github:porkbrain/flame-veil#<commit>
```

Or copy `flame-veil.min.js` (7.1 KB gzipped), which registers `<flame-veil>` by itself.

```html
<script type="module" src="flame-veil.min.js"></script>
```

## Web Component

Register `<flame-veil>` once and drop it into plain HTML, Svelte, React, or Vue.

```html
<script type="module">
  import "flame-veil/define";
</script>

<flame-veil preset="doll" palette="emerald" tone="dark"></flame-veil>
```

Pass any custom silhouette via `path` and `viewbox`, or nest an `<svg>` directly inside `<flame-veil>`.
Single-path silhouettes derive their outer aura, eroded mid plume, and hot inner core automatically with `feMorphology`.

```html
<flame-veil
  palette="emerald"
  viewbox="0 0 100 100"
  path="M 50 8 L 92 88 H 8 Z"
></flame-veil>

<flame-veil palette="mist">
  <svg viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="9" />
  </svg>
</flame-veil>
```

## SSR and inline SVG

```ts
import "flame-veil/flame-veil.css";
import { renderPresetSvg, speedFactor } from "flame-veil/preset";

const svg = renderPresetSvg({
  preset: "card",
  palette: "mist",
  speed: speedFactor(1.2),
});
```

For a custom `shape`, use `renderFlameVeilSvg` from `flame-veil`, which adds the SVG sanitizer.
Without a bundler for the stylesheet, `flameVeilCss()` from `flame-veil` returns it as a string.

## Development

Run `pnpm build` after changing `core.js` or `flame-veil.js`, and commit the new `flame-veil.min.js` and `flame-veil.css`.
