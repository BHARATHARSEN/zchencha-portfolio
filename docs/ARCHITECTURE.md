# Architecture and reference research

## Recommendation

Use **Next.js App Router, React, TypeScript, and Tailwind CSS v4** on Vercel. Keep the portfolio static-first: server-rendered page content, no client JavaScript for the MVP, and content stored as typed data alongside the page components. Add MDX only if zchencha starts publishing long-form essays or a real editorial archive. Avoid a CMS, database, analytics, and 3D runtime until there is a clear need for them.

This stack fits the project because Vercel has first-party Next.js support, previews each branch, and can map branches to the requested domains. Next.js metadata covers SEO and social sharing without extra packages. A content creator portfolio benefits more from quick-loading social links, clear project storytelling, and easy updates than from a complex app shell. Static rendering also keeps the first version inexpensive and simple to maintain.

### Libraries

- **Next.js 15 App Router** — routing, rendering, metadata, and Vercel deployment.
- **React 19** — composable sections; keep them server-rendered until interactivity is needed.
- **TypeScript** — typed content and reliable changes as the site grows.
- **Tailwind CSS v4** — utility styling and a small, build-time CSS layer. The MVP uses authored CSS for the distinct art direction; Tailwind is available for component work as the design system expands.
- **DM Sans, DM Mono, and Playfair Display** — restrained sans/mono hierarchy with a sparing editorial serif accent. The current CSS loads these via Google Fonts; consider `next/font` with locally self-hosted files before launch if font privacy or third-party fetch control is important.

No motion, icon, or 3D libraries are needed for this first page. This avoids the client bundle and maintenance burden demonstrated by the more animation-heavy Three.js portfolios.

## Research notes

Reviewed repository metadata, root layouts, and package manifests for the ten requested repositories on 30 November 2026. Notes below are about structure and technology, not copied implementation.

| Reference | Observed pattern | Application here |
| --- | --- | --- |
| `timlrx/tailwind-nextjs-starter-blog` | Next.js, TypeScript, Tailwind, focused `app`/`components`/`data` separation, mature publishing features | Adopt the small `app` + `components` + `data` separation; defer blog-specific tooling until needed. MIT. |
| `bchiang7/v4` | Gatsby and styled-components; clear one-page story from intro through about, work, and contact | Borrow the concise narrative sequence and strong section hierarchy, not the visual identity. MIT. |
| `leerob/next-mdx-blog` | Next.js App Router, Tailwind, TypeScript, MDX-oriented content | Keep App Router and add MDX only when editorial content exists. No license declared. |
| `adrianhajdin/project_3D_developer_portfolio` | React Three Fiber and Three.js for immersive 3D | Skip 3D for the MVP; its asset and performance cost does not help a content-first portfolio enough. No license declared; ideas only. |
| `arthelokyo/astrowind` | Astro/Tailwind, reusable widgets, SEO and publishing features | Confirms a static-first approach; Next is preferred here for direct Vercel integration and broader React familiarity. MIT. |
| `Cveinnt/LiveTerm` | Config-driven Next.js site | Keep creator and project data separate from markup for quick updates. MIT. |
| `satnaing/astro-paper` | Astro, TypeScript, accessible and search-friendly content system | Defer RSS/search because there is no article corpus yet. MIT. |
| `RyanFitzgerald/devportfolio` | Minimal Astro portfolio driven by a central config | Follow the simple, data-driven content pattern in `src/data/site.ts`. MIT. |
| `adrianhajdin/portfolio` | Next.js, Tailwind, motion, bento cards and 3D globe | Use modular section thinking; defer animation and globe. No license declared; ideas only. |
| `said7388/developer-portfolio` | Recent Next App Router, React, Tailwind, data-driven sections | Confirms a modern section-based Next structure; adapt the sections to a creator rather than a developer. No license declared. |

## Folder layout

```text
src/
  app/
    globals.css        Design tokens, responsive styling, and global resets
    layout.tsx         Root document and SEO/social metadata
    page.tsx           Home route
  components/
    portfolio.tsx      One-page navigation and content sections
  data/
    site.ts            Profile links and editable project cards
docs/
  ARCHITECTURE.md      Stack rationale and reference research
  DEPLOYMENT.md        Promotion policy and admin setup
.github/workflows/
  promotion-policy.yml Branch source and approval enforcement checks
```

As the site grows, split `portfolio.tsx` into section components and move repeated content into typed data modules. Add `content/` and MDX tooling only for an actual publishing workflow.
