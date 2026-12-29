export const themeDefaults = { hue: 265, radius: "0.5rem" };

export function themeCss({ hue, radius } = themeDefaults) {
  return `:root {
  --primary: oklch(42% 0.15 ${hue});
  --primary-hover: oklch(35% 0.15 ${hue});
  --radius: ${radius};
}

.dark {
  --primary: oklch(70% 0.15 ${hue});
  --primary-hover: oklch(78% 0.12 ${hue});
}`;
}
