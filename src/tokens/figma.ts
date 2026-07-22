/** Figma modal tokens from TalentPluto design file (node 2034:32) */
export const FIGMA = {
  colors: {
    page: "#FAFAFA",
    surface: "#FFFFFF",
    ink: "#000000", // Labels/Primary
    muted: "#8E8E93", // Grays/Gray — section headers, timestamps, footer hints
    placeholder: "#727272", // Labels - Vibrant - Controls/Secondary
    divider: "rgba(0,0,0,0.20)", // 0.5px hairlines
    itemHover: "#F3F3F3",
    keyCapBg: "rgba(116,116,128,0.08)", // Fills/Quaternary
  },
  modal: {
    width: 672,
    height: 552,
    radius: 13,
    border: "0.5px solid rgba(0,0,0,0.20)",
    // effects-002: 4-layer drop shadow + top white / bottom black inner edge
    shadow:
      "0 0.5px 0.5px 0 rgba(255,255,255,0.50) inset, 0 -0.5px 0.5px 0 rgba(0,0,0,0.20) inset, 0 0.5px 1px -1px rgba(0,0,0,0.20), 0 1px 2px -1px rgba(0,0,0,0.15), 0 2px 4px -2px rgba(0,0,0,0.10), 0 4px 6px -2px rgba(0,0,0,0.05)",
  },
  itemDimOpacity: 0.35,
} as const;
