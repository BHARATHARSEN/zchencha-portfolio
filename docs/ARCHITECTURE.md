# Architecture

## Design direction

The portfolio is a static, single-page creator site adapted from the MIT-licensed [Sarang Next.js cinematic portfolio](https://github.com/5araang/Nextjs-cinematic-portfolio). It carries over the template's cinematic dark canvas, oversized outlined serif type, orange accent, fine grain, large portrait framing, fixed navigation, and expressive scroll motion. The words, sections, image selection, and visual identity are tailored to zchencha. The original author's branding, avatar, developer/Shopify content, blog, seasonal assets, and backend features are not part of this site. See [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md) for the required MIT notice.

## Stack and rendering

- **Next.js 15 App Router** and **React 19** render a static portfolio route with metadata.
- **TypeScript** types the React application and content.
- **Tailwind CSS v4** remains available in the project; the portfolio's cinematic system uses authored CSS tokens and section styles.
- **GSAP 3 + ScrollTrigger** handle hero entrance, scroll-linked portrait/copy parallax, section reveals, transitions, magnetic links, custom pointer, and subtle card tilt.
- **Lenis** provides smooth scrolling and fragment links. It is initialized only when reduced motion is not requested.
- No database, API routes, server actions, analytics, CMS, email provider, or environment variables are needed. There is no Three.js/WebGL runtime.

The page is composed in `src/components/portfolio.tsx`. `src/data/site.ts` is the single source of truth for sample identity, bio, social links, contact email, projects, videos, and image paths. Keep the `isSample` flag, `TODO(zchencha)` markers, and sample data until zchencha supplies launch content.

## Motion and accessibility

`prefers-reduced-motion: reduce` is honored in both CSS and JavaScript. In that mode, Lenis is not created; ScrollTrigger timelines, parallax/scrub, section wipes/reveals, the custom cursor, magnetic buttons, and card tilt are not initialized. Native browser scrolling and static content remain available. Links use semantic anchors, visible keyboard focus, descriptive image alt text, and stable image frames with explicit responsive `sizes`; the hero portrait is prioritized to reduce layout shift.

## Sections and image roles

- **Hero:** `confident-studio-portrait.jpg`, a portrait parallax, oversized typography, and introductory links.
- **About:** `thoughtful-workday-window.jpg` and the sample bio.
- **Videos:** three local sample thumbnail SVGs and sample video content.
- **Projects:** sample project rows.
- **Gallery:** all four entries configured in `site.images.gallery` (including the two portraits, window photo, and neon waveform art).
- **Contact:** sample email and social profiles, all editable in `src/data/site.ts`.

## Folder layout

```text
src/
  app/                 App Router page, metadata, and global design system
  components/          Static page composition and motion initialization
  data/site.ts         Single source of truth for sample copy and media
public/images/         Supplied photography and local sample video art
docs/                  Architecture and deployment policy
```
