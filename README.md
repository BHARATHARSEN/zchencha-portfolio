# zchencha.com

Personal portfolio for zchencha, focused on Instagram Reels, YouTube vlogs, creative projects, and photography.

## Local development

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Build and run the production version locally with `npm run build` and `npm start`.

## Updating content

- Social profile URLs, name, and project cards are in `src/data/site.ts`.
- The home composition is in `src/components/portfolio.tsx`. Section modules live in `src/components/sections`.
- Visual design, responsive behavior, and reduced-motion rules are in `src/app/globals.css`.

The bio, projects, videos, three marked social profiles, and email contain sample content. Replace them with approved content in `src/data/site.ts`. The design is adapted from the MIT-licensed Sarang Next.js cinematic portfolio; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Deployment

Vercel builds the `feature/test` preview at `test.zchencha.com`, `feature/uat` at `uat.zchencha.com`, and `main` at `zchencha.com`. Promotion must follow test → UAT → production with zchencha’s approval at each stage. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for the branch policy, workflow enforcement, required GitHub settings, and Vercel setup.

See [architecture](docs/ARCHITECTURE.md) and [design](docs/DESIGN.md) for image roles, layout and motion.

## Verification

Run `npm ci`, then `npx playwright install chromium webkit`. Use `npm run check` to lint, typecheck, build and run the browser matrix. Individual commands are `test:smoke`, `test:regression`, `test:visual` and `test:a11y` through npm. Playwright starts the production application on port 3100. Stop an older local server before testing changed source.

Update macOS visual baselines with `npx playwright test --grep @visual --update-snapshots`. Inspect the PNGs under `tests/visual.spec.ts-snapshots`, then run `npm run test:visual` again. CI checks behavior on Linux. The two Instagram accounts and YouTube channel come from the owner. Three additional profiles are explicitly marked as placeholders.
