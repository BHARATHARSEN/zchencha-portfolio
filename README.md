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
- Main page sections and copy structure are in `src/components/portfolio.tsx`.
- Visual design, responsive behavior, and reduced-motion rules are in `src/app/globals.css`.

The current bio, projects, videos, profile links, and email are sample placeholders. Replace them with approved content in `src/data/site.ts`. The design is adapted from the MIT-licensed Sarang Next.js cinematic portfolio; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Deployment

Vercel builds the `feature/test` preview at `test.zchencha.com`, `feature/uat` at `uat.zchencha.com`, and `main` at `zchencha.com`. Promotion must follow test → UAT → production with zchencha’s approval at each stage. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for the branch policy, workflow enforcement, required GitHub settings, and Vercel setup.

Architecture and research notes are in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
