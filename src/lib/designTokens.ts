// Same values as the --dr-* CSS variables in assets/scss/pilot.scss.
// Three.js materials cannot read CSS variables, so they are repeated here.
export const tokens = {
    bg: "#080D19",
    surface: "#101B2D",
    primary: "#176BFF",
    cyan: "#19D5E8",
    violet: "#8664FF",
    text: "#EAF2FF",
} as const;

export const ORBIT_COLORS = [tokens.cyan, tokens.primary, tokens.violet, tokens.cyan, tokens.violet] as const;
