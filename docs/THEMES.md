# Site themes

The Theme tab opens a sidebar on desktop and a bottom sheet on mobile. Choose a theme with the mouse or the radio group’s arrow keys. Enter applies the focused theme and closes the picker. Alt+T toggles the picker from outside text controls.

| ID | Label | Background / ink / accents | Display and label fonts | Hero | Route | Cursor | Graphics |
|---|---|---|---|---|---|---|---|
| cinematic | Cinematic | `#0B0B0C` / `#F2EFE9` / `#FF5B1F` | Geist, Instrument Serif | Expand | Curtain up | Ring | Static grain |
| editorial | Editorial | `#F4F1EA` / `#151413` / `#9E1B32`, `#1F3A5F` | Fraunces, Instrument Sans | Split gate | Columns | Serif dot | CSS rules |
| neon | Neon | `#07070D` / `#E8F0FF` / `#00F0FF`, `#FF2BD6` | Unbounded, JetBrains Mono | Glitch in | Scanline | Crosshair | Letter canvas |
| film | Film | `#19130F` / `#F3E6D3` / `#E8A33D`, `#C0442B` | Cormorant Garamond, IBM Plex Mono | Film gate | Film burn | Film dot | Grain, vignette and sprockets |
| brutalist | Brutalist | `#F2F2EE` / `#0A0A0A` / `#FFE500`, `#FF3B00` | Archivo, IBM Plex Mono | Slab drop | Hard cut | Square | CSS grid |
| aurora | Aurora | `#0B0D17` / `#EEF1FF` / `#A094FF`, `#3FE0C5` | Sora, Geist | Bloom | Dissolve | Blob | Radial gradients |

Aurora uses `#A094FF` for small violet text and controls while its swatch and decorative glow use `#8B7CFF`. Brutalist uses yellow as a fill under dark ink.

## Preferences

A valid `?theme=` or `?motion=` takes precedence over browser storage and becomes the saved preference. With neither, the site uses Cinematic and Full. Changing a preference from the picker updates its query parameter when that parameter is present. The copy action produces a shareable theme URL.

Full uses each theme’s motion preset. Calm retains the four desktop pins with shorter decorative travel, slower marquee speed and line-based text motion. Decorative graphics render a static frame and the cursor uses no text morphs. An OS reduced-motion preference uses native scrolling and keeps content in document flow. Theme selection is available in all three modes.

## Add a theme

1. Add its ID, label, tagline, swatches and color scheme in `src/themes/registry.ts`.
2. Add a scoped stylesheet in `src/themes/css/`, import it from `globals.css` and verify text and focus contrast.
3. Declare fonts in `src/themes/fonts.ts` with `preload: false`.
4. Add a motion preset, then reuse or extend the lazy section variants. Keep the shared pin triggers and cleanup.
5. Add its image IDs. Register decorative graphics as a lazy import when they need JavaScript.
6. Add the theme to the CI matrix. Run behavior, axe, size and visual gates before committing its snapshots.

## Image slots

| Theme | Hero | About | Gallery 1 | Gallery 2 | Gallery 3 | Gallery 4 | Open Graph |
|---|---|---|---|---|---|---|---|
| Cinematic | CIN-HERO | CIN-ABOUT | CIN-G1 | CIN-G2 | CIN-G3 | CIN-G4 | CIN-OG |
| Editorial | EDI-HERO | EDI-ABOUT | EDI-G1 | EDI-G2 | EDI-G3 | EDI-G4 | EDI-OG |
| Neon | NEO-HERO | NEO-ABOUT | NEO-G1 | NEO-G2 | NEO-G3 | NEO-G4 | NEO-OG |
| Film | FLM-HERO | FLM-ABOUT | FLM-G1 | FLM-G2 | FLM-G3 | FLM-G4 | FLM-OG |
| Brutalist | BRU-HERO | BRU-ABOUT | BRU-G1 | BRU-G2 | BRU-G3 | BRU-G4 | BRU-OG |
| Aurora | AUR-HERO | AUR-ABOUT | AUR-G1 | AUR-G2 | AUR-G3 | AUR-G4 | AUR-OG |

Run `node scripts/import-theme-images.mjs [sourceDir]` after the source exports are available. The importer selects the highest numbered PNG for each ID and writes optimized images plus the generated manifest. The current build uses the original four JPEGs and Open Graph poster. Next Image keeps the existing alt text, sizes and hero priority. Page metadata uses the cinematic Open Graph slot for the canonical URL.

## Budgets and test matrix

- First-load JavaScript for `/` has a 220 kB gzip ceiling. The baseline was 212.74 kB on `4b3bda2`.
- Each non-default theme has a 14 kB minified CSS budget and a 35 kB gzip lazy JavaScript budget. Theme fonts load when CSS references them. The pinned Latin WOFF2 files and license notices are in `src/themes/fonts/`, so the build runs without a Google Fonts connection.
- `npx playwright test` runs the five Cinematic device projects. `npm run test:themes` runs all six themes on those projects and omits visuals. The frame-time checks run serially so other Playwright browsers cannot compete for the same compositor.
- `npm run test:visual` runs desktop and mobile Chromium snapshots for each theme. Cinematic retains all 20 screenshots from `4b3bda2`.
- CI uses Node 22 and Chromium. Linux runs the behavior matrix from one build. A dedicated macOS runner samples desktop frame times across all six themes.
