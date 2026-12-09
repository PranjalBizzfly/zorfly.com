# Design System: Light and Dark Theme

## Principle
The palette is anchored on the Zorfly logo (rounded mint-teal tile, white "Z") and the deep teal/green sign-in panel. Every surface, line and text colour is tinted from that same teal hue, so the logo sits naturally on both themes. The logo tile is identical in both themes; only the wordmark and surroundings change.

## Brand ramp (fixed, theme-independent)
| Token | Hex | Use |
|---|---|---|
| brand-50 / 100 / 200 | #ecfdf9 / #d0f7ef / #a3ede0 | light tints |
| brand-300 | #6fdcca | accents on dark panels, dark-theme links |
| brand-400 | #3cc5b0 | logo tile (top of gradient) |
| brand-500 | #26b29e | logo mid-tone |
| brand-600 | #1b8f80 | logo tile (bottom of gradient) |
| brand-700 | #17736a | primary buttons, light-theme links |
| brand-800 / 900 / 950 | #145b55 / #0f3f3b / #0a2a28 | hero panels, headings (light) |

## Semantic tokens (switch with `.dark` on `<html>`)
| Token | Light | Dark | Use |
|---|---|---|---|
| canvas | #f5faf9 | #071112 | page background |
| surface | #ffffff | #0e1c1d | cards, forms, menus |
| fg | #0c1a19 | #e6f2f0 | body text (`text-fg`, `text-fg/70` for secondary) |
| head | #0f3f3b | #d6f6ef | headings/titles on surfaces |
| link | #17736a | #6fdcca | links, eyebrows, accents |
| tint / tint2 / tintline | #ecfdf9 / #d4f5ee / #a3ede0 | #0c2322 / #123633 / #1e5a53 | soft panels, chips, borders |
| black (hairlines) | #0b2a27 | #ffffff | `border-black/10` etc. become teal hairlines (light) or white hairlines (dark) |
| footer | #0a1a1a | #040b0c | footer |

Always-dark panels (heroes, CTA bands, footer) use the brand ramp and white text in both themes.

## Behaviour
- Default follows the OS preference; the header toggle overrides and stores the choice in `localStorage` (`zorfly-theme`).
- An inline script in the layout sets the class before first paint (no flash). `theme-color` meta is set for light and dark.
- `dark:` utilities follow the `.dark` class via `@custom-variant`.

## Verification
`node scripts/contrast-check.mjs` computes WCAG ratios for the token pairs. Body text, secondary text, headings and links meet 4.5:1 in both themes; white text on heroes and buttons meets 4.5:1. The logo tile is a graphic mark (exempt from WCAG contrast): the white Z is about 2.9:1 on the tile and the tile is about 2.5:1 against the white canvas, matching the original brand artwork; an edge ring keeps it defined. Not yet verified visually in a real browser.
