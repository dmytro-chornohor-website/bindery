/**
 * Colour tokens for code that cannot read CSS variables: the PDF (react-pdf), canvas drawing,
 * <meta name="theme-color"> and the /system reference page.
 *
 * globals.css stays the source of truth for the app; this file mirrors its semantic colours as plain values.
 * Keys are the CSS variable names in camelCase (textPrimary ↔ --text-primary), and
 * tests/unit/tokens.test.ts fails if a value here and its CSS variable ever disagree.
 */
export const color = {
  // background
  bgCanvas: "#f6f3ef",
  bgSurface: "#ffffff",
  bgSubtle: "#f4f7fb",
  bgMuted: "#eaf1f9",
  bgMutedHover: "#dce6f2",
  bgInverse: "#141413",
  bgInverseHover: "#262624",
  bgAccent: "#ff6b35",
  bgAccentHover: "#e8551f",
  bgSelection: "#ffdccb",
  // tints: soft fills that carry a hue (always with a same-hue border and icon)
  tintPeach: "#fdede3",
  tintPeachHover: "#ffdccb",
  tintSky: "#eaf1f9",
  tintMint: "#e3f5ec",
  tintMintHover: "#c8ebd6",
  tintLilac: "#efeafc",
  tintButter: "#fff5d6",
  tintDanger: "#fdeceb",
  tintPaper: "#fbf3e8",
  // text
  textPrimary: "#141413",
  textSecondary: "#5a5a55",
  textTertiary: "#65655f",
  textDisabled: "#9d9d96",
  textInverse: "#ffffff",
  textAccent: "#b8410f",
  textSky: "#2459b8",
  textSuccess: "#176b3b",
  textWarning: "#995c00",
  textDanger: "#b42318",
  // border
  borderSubtle: "#eaf1f9",
  borderDefault: "#dce6f2",
  borderStrong: "#c9d6e6",
  borderFocus: "#2f6fdb",
  borderSelected: "#141413",
  borderPeach: "#ffdccb",
  borderSky: "#dce6f2",
  borderMint: "#c8ebd6",
  borderLilac: "#ded5fb",
  borderButter: "#fbe6a6",
  borderDanger: "#f8d3d0",
  focusHalo: "#eaf1f9",
  // icon
  iconPrimary: "#141413",
  iconSecondary: "#73736d",
  iconAccent: "#e8551f",
  iconSky: "#2f6fdb",
  iconSuccess: "#1f8a4c",
  iconLilac: "#6a4fd1",
  iconButter: "#a87b00",
  iconDanger: "#d92d20",
} as const;

export type ColorToken = keyof typeof color;

/** The CSS custom property behind a colour token: cssVar("textPrimary") → "--text-primary". */
export const cssVar = (token: ColorToken) => `--${token.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;

/**
 * Ink and backdrop for illustrated covers, shared by the on-screen Cover and the PDF cover page.
 * Cover art is its own palette (like the mood palettes in content/catalog.ts), so it has no CSS variable.
 */
export const coverArt = {
  /** Title and author on a light picture. */
  inkDark: "#2a1a12",
  /** Title and author on a dark picture. */
  inkLight: "#fbf7f0",
  /** Page colour behind a cover picture in the PDF. */
  backdrop: "#1c1a17",
} as const;

/** The five colours the landing page's background shader blends (warm paper, peach, sky, lilac, butter). */
export const shaderPalette = ["#f6f1ea", "#ffc2a1", "#b9d1f3", "#d4c4fa", "#f7d993"] as const;
