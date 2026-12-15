import type {
  ColorStops,
  IntensityFactor,
  MotionStyle,
  NoiseSeed,
  PaletteName,
  PlaybackState,
  PresetOptions,
  PresetShapeName,
  QualityMode,
  SparkCount,
  SpeedFactor,
  ToneMode,
  ViewBox,
} from "./preset.js";

export * from "./preset.js";

export const FLAME_VEIL_TAG: "flame-veil";
export interface SingleSilhouetteInput {
  readonly viewBox?: string;
  readonly path?: string;
  readonly svgMarkup?: string;
}

export interface FlameVeilOptions extends PresetOptions {
  readonly shape?: SingleSilhouetteInput;
}

export interface ResolvedFlameVeilConfig {
  readonly preset: PresetShapeName;
  readonly shape: SingleSilhouetteInput | undefined;
  readonly palette: PaletteName;
  readonly colors: ColorStops;
  readonly tone: ToneMode;
  readonly style: MotionStyle;
  readonly quality: QualityMode;
  readonly speed: SpeedFactor;
  readonly intensity: IntensityFactor;
  readonly sparks: SparkCount;
  readonly seed: NoiseSeed;
  readonly playback: PlaybackState;
  readonly idPrefix: string;
  readonly className: string;
  readonly label: string | undefined;
}

export function parseViewBox(raw: string | undefined): ViewBox;
export function resolveFlameVeilConfig(
  options?: FlameVeilOptions,
): ResolvedFlameVeilConfig;
export function flameVeilCss(): string;
export function sanitizeSvgMarkup(raw: string): string;
export function renderFlameVeilSvg(options?: FlameVeilOptions): string;
export function renderFlameVeilHtml(options?: FlameVeilOptions): string;

export class FlameVeilElement extends HTMLElement {
  static readonly observedAttributes: readonly string[];
  render(): void;
}

export function defineFlameVeil(tagName?: string): void;
