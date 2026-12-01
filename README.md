# zchencha.com

Personal portfolio for zchencha, creator of @godsecain and @Whatsyourplanbro.

## Local development

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Build and run the production version locally with `npm run build` and `npm start`.

## Updating content

- Social profile URLs, name, and project cards are in `src/data/site.ts`.
- Main page sections and copy are in `src/components/portfolio.tsx`.
- Visual design and responsive behavior are in `src/app/globals.css`.

The current project descriptions and visual treatments are intentional placeholders. Replace them with approved bio copy, real project links, and creator-provided photography or video thumbnails when available.

## Deployment

Vercel builds the `feature/test` preview at `test.zchencha.com`, `feature/uat` at `uat.zchencha.com`, and `main` at `zchencha.com`. Promotion must follow test → UAT → production with zchencha’s approval at each stage. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for the branch policy, workflow enforcement, required GitHub settings, and Vercel setup.

Architecture and research notes are in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
