# Architecture

Next.js 15 and React 19 prerender the home page, the custom 404 and four case studies. The work route reads the sample slugs from `src/data/site.ts` in `generateStaticParams`. That file also holds the biography, sample statistics, credits, video details, image roles and six social destinations. Reels and vlogs open native dialogs with a profile link. The gallery dialog adds arrow-key navigation and restores focus to its trigger.

`src/components/portfolio.tsx` composes the home layout and sections. Individual sections own their controls and state. Case studies and the 404 render independently. Geist and Instrument Serif are self-hosted through Next Font. Next Image supplies responsive images from the four approved JPEGs. The hero uses the blazer portrait, About uses the window photograph, and the gallery uses all four photographs. The Open Graph poster is a composition using the same blazer portrait.

## Browser motion and navigation

The root MotionProvider creates one Lenis instance on `prefers-reduced-motion: no-preference` and drives its clock from the GSAP ticker. Its scroll callback updates ScrollTrigger, and anchor navigation resolves pinned sections to their trigger start. Project links remain ordinary anchors until hydration. The client route transition closes a curtain, loads the target and opens the curtain. New routes start at the top or their requested section. History navigation clears any in-flight curtain.

The home motion director scopes GSAP to the home tree. Desktop pins the hero, about stage, reel rail and gallery. Motion preferences and breakpoint changes revert that context before new setup. The director refreshes after fonts and the hero image decode. Small Motion interactions load their animation features on demand. The loader only runs on the first home visit in a tab.

Reduced motion uses native scrolling, a static gallery, and visible content in document flow. The reel viewport uses native scroll snap when it is unpinned. The mobile menu traps focus and locks scrolling until it closes. Email copy feedback uses a live region.

## Verification

Playwright runs against a production build in Chromium and WebKit, including mobile and reduced-motion projects. macOS Chromium baselines cover the home sections, a case study and the 404. CI checks behavior and accessibility on Linux. The repository keeps the default Next Image optimizer for `next start` and Vercel. When building for a host that serves only files, set `output: "export"` and `images: { unoptimized: true }` in the Next configuration.

## Theme state

An inline script in the root layout applies URL or stored preferences before hydration. ThemeProvider keeps the picker and director in sync with the document’s theme attributes. The provider holds the active section and scroll offset during a change. After fonts settle, the director reverts its GSAP context, builds the next preset and refreshes ScrollTrigger before restoring the position through the existing Lenis instance.

Cinematic motion remains in the initial load. Other motion implementations and animated graphics load on demand. CSS-only rules and the static theme palette work before JavaScript loads. The desktop sidebar and mobile sheet share a native modal with keyboard handling and scroll locking. See [Site themes](THEMES.md).
