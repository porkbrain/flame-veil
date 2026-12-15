declare const speedBrand: unique symbol;
declare const intensityBrand: unique symbol;
declare const sparkCountBrand: unique symbol;
declare const noiseSeedBrand: unique symbol;

export type SpeedFactor = number & { readonly [speedBrand]: "SpeedFactor" };
export type IntensityFactor = number & {
  readonly [intensityBrand]: "IntensityFactor";
};
export type SparkCount = number & { readonly [sparkCountBrand]: "SparkCount" };
export type NoiseSeed = number & { readonly [noiseSeedBrand]: "NoiseSeed" };

export const PALETTE_NAMES: readonly ["emerald", "mist"];
export const TONE_MODES: readonly ["dark", "light"];
export const QUALITY_MODES: readonly ["full", "compact"];
export const MOTION_STYLES: readonly ["flame", "mist"];
export const PLAYBACK_STATES: readonly ["running", "paused"];
export const PRESET_SHAPE_NAMES: readonly ["doll", "card"];

export type PaletteName = (typeof PALETTE_NAMES)[number];
export type ToneMode = (typeof TONE_MODES)[number];
export type QualityMode = (typeof QUALITY_MODES)[number];
export type MotionStyle = (typeof MOTION_STYLES)[number];
export type PlaybackState = (typeof PLAYBACK_STATES)[number];
export type PresetShapeName = (typeof PRESET_SHAPE_NAMES)[number];

export interface ColorStops {
  readonly aura: string;
  readonly outer: string;
  readonly mid: string;
  readonly core: string;
  readonly spark: string;
}

export interface PaletteDefinition {
  readonly name: PaletteName;
  readonly label: string;
  readonly defaultStyle: MotionStyle;
  readonly dark: ColorStops;
  readonly light: ColorStops;
}

export interface ViewBox {
  readonly minX: number;
  readonly minY: number;
  readonly width: number;
  readonly height: number;
}

export interface SparkSpec {
  readonly cx: number;
  readonly cy: number;
  readonly radius: number;
  readonly durationSec: number;
  readonly delaySec: number;
}

export interface LickSpec {
  readonly d: string;
  readonly originX: number;
  readonly originY: number;
  readonly role: "outer" | "mid" | "core";
  readonly durationSec: number;
  readonly delaySec: number;
}

export interface BaseEllipseSpec {
  readonly cx: number;
  readonly cy: number;
  readonly rx: number;
  readonly ry: number;
}

export interface LayeredShapeDefinition {
  readonly kind: "layered";
  readonly viewBox: ViewBox;
  readonly auraPath: string;
  readonly midPath: string;
  readonly corePath: string;
  readonly baseEllipse: BaseEllipseSpec;
  readonly licks: readonly LickSpec[];
  readonly sparks: readonly SparkSpec[];
}

export interface PresetOptions {
  readonly preset?: PresetShapeName;
  readonly palette?: PaletteName;
  readonly colors?: Partial<ColorStops>;
  readonly tone?: ToneMode;
  readonly style?: MotionStyle;
  readonly quality?: QualityMode;
  readonly speed?: SpeedFactor;
  readonly intensity?: IntensityFactor;
  readonly sparks?: SparkCount;
  readonly seed?: NoiseSeed;
  readonly playback?: PlaybackState;
  readonly idPrefix?: string;
  readonly className?: string;
  readonly label?: string;
}

export const PALETTES: Readonly<Record<PaletteName, PaletteDefinition>>;
export const PRESET_SHAPES: Readonly<
  Record<PresetShapeName, LayeredShapeDefinition>
>;

export function speedFactor(value: number): SpeedFactor;
export function intensityFactor(value: number): IntensityFactor;
export function sparkCount(value: number): SparkCount;
export function noiseSeed(value: number): NoiseSeed;

export function isPaletteName(value: string): value is PaletteName;
export function isToneMode(value: string): value is ToneMode;
export function isQualityMode(value: string): value is QualityMode;
export function isMotionStyle(value: string): value is MotionStyle;
export function isPresetShapeName(value: string): value is PresetShapeName;

export function nextFlameVeilIdPrefix(): string;
export function renderPresetSvg(options?: PresetOptions): string;
