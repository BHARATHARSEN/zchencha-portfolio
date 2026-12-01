# Deployment and promotion policy

## Required flow

1. New work is committed to `feature/test`; Vercel creates a preview on `test.zchencha.com`.
2. A pull request from `feature/test` to `feature/uat` is opened only after zchencha approves the test preview. zchencha reviews and approves the UAT promotion before merging. Vercel maps UAT to `uat.zchencha.com`.
3. A pull request from `feature/uat` to `main` is opened only after zchencha approves the UAT preview. Production deploys from `main` to `zchencha.com` only after zchencha explicitly approves the PR.

Never promote directly from `feature/test` to `main`, and do not merge work around the review gates.

## Automated checks in this repository

`.github/workflows/promotion-policy.yml` runs on pull requests targeting `feature/uat` or `main`. It fails unless:

- `feature/uat` receives changes only from `feature/test`.
- `main` receives changes only from `feature/uat`.
- The PR includes an approval review from GitHub user `BHARATHARSEN`.

The workflow uses GitHub's PR base/head and review API and does not need secrets. It is an additional check, not a substitute for preventing direct pushes or requiring the check before merge.

## GitHub settings zchencha must configure

In **Settings → Rules → Rulesets** (or **Branches → Branch protection rules**), create rules for `feature/uat` and `main`:

- Require a pull request before merging.
- Require the `promotion-policy` Actions check to pass.
- Require at least one approving review; restrict who can dismiss reviews.
- Block force pushes and branch deletion.
- Restrict direct pushes if the plan supports it. Keep `feature/test` writable for normal development.
- For `main`, require approval by `BHARATHARSEN` (or set the sole eligible required reviewer to that account). For UAT, require zchencha's approval as well.

GitHub may not allow a user to approve their own PR. If `BHARATHARSEN` is the actor submitting promotions, configure zchencha as the eligible reviewer and update the workflow's `PROMOTION_REVIEWER` value to zchencha's GitHub login. Required reviews and required checks take effect only after these rules are saved by a repository administrator.

To enable stronger deployment gating, add the GitHub Environment `production`, require `BHARATHARSEN` (or zchencha, if they are the approver) as a deployment reviewer, and configure the `main` Vercel deployment workflow/job to target that environment. The current site deploys through Vercel's Git integration, so the GitHub Environment alone does not gate that external deployment. Use Vercel's deployment protection or move production deployment to a GitHub Actions job that waits on the `production` environment if an enforced environment gate is required.

## Vercel setup

In the Vercel project `zchencha-portfolio` under team `zchencha`:

- Production branch: `main`.
- Framework preset: Next.js (set during this MVP setup after the initial deployment exposed the default `Other`/`public` output mismatch).
- Build command: `npm run build`; install command: `npm install` (set during this MVP setup).
- Remove the current Ignored Build Step command `exit 0`; it skips every build. Use no ignored-build command, or use a command that skips only branches other than `feature/test`, `feature/uat`, and `main`.
- Assign `test.zchencha.com` to the `feature/test` branch and `uat.zchencha.com` to `feature/uat` using Vercel branch domain settings. Keep `zchencha.com` on production only. If the Vercel plan cannot associate a custom domain with a non-production branch, use the immutable deployment URL or Vercel branch alias for review until branch domains are enabled.
- Do not add secrets or production-only environment variables for this static MVP.

Branch domains and deployment protection are Vercel project settings. Verify each alias against a successful deployment before sharing it. The first build's commit ref was `feature/test` but its API `target` was reported as `production`; the Next.js framework setting was corrected afterward. Confirm Vercel's project Git/deployment settings and branch domain mapping in its dashboard before attaching `test.zchencha.com`. Avoid manually promoting a test or UAT deployment to production; production must be built from approved `main`.

## Current session boundary

The MVP is intended for `feature/test` only. Do not merge or push it to `feature/uat` or `main`, and do not trigger a production deployment. If the Vercel ignore command is adjusted, inspect the project settings after the change and confirm the production branch remains `main`; do not manually trigger a production build to verify it.
