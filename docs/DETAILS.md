# Collections & Back-office Console: details

Full technical text. The short version is in the [README](../README.md).

[![CI](https://github.com/Daniel5569/ai-collections-console/actions/workflows/ci.yml/badge.svg)](https://github.com/Daniel5569/ai-collections-console/actions/workflows/ci.yml)

![Screenshot of an earlier version](screenshot.png)

The screenshot shows an earlier version, when title and labels still said "AI". Today they do not: no AI model is used.

![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=next.js&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-22c55e)


An interface demo for overdue B2B accounts: a queue sorted by risk, a suggested next step for each account, an approval button, and a log of the actions.

> **What it is today:** a screen with invented data. **No AI model is used:** the suggestions, risk levels, scores and draft texts are written by hand in `lib/demoData.ts`. Nothing is sent to anyone, and approvals and log are lost when the page is reloaded.

## What It Shows

- Overdue B2B accounts with balances, risk levels and days past due
- A prewritten suggested next action for each account
- Recovery estimate (balance × a prewritten likelihood) and a prewritten score per account
- Draft email/call/payment-plan text
- Suggested payment path for human review
- Human approval queue
- Guardrails for disputes, escalation and brand-safe communication
- On-screen log after every demo action (not saved)

## Tech Stack

- **Next.js 15** with App Router and TypeScript 5.7
- **React 19** — client components, `useState`, `useMemo`, `useEffect`
- **REST API** — `GET /api/accounts`, `GET /api/accounts/:id`
- **Lucide React** for icons (minimal dependency footprint)
- Pure CSS design system with custom properties (no Tailwind)
- Node.js native test runner, 4 tests on filtering, metrics, approval and the demo batch

## Run Locally

```bash
npm install
npm run dev
```

Then open:

```text
http://127.0.0.1:3000
```

Quality checks:

```bash
npm run check
```

The check command runs lint, type check, unit tests, production build and dependency audit.

## Docker

> **Not working at the moment.** The `Dockerfile` copies a `public/` folder that is not in the repository, so the image does not build. The start command also listens only on `127.0.0.1` inside the container. Use `npm run dev` instead.

```bash
docker build -t ai-collections-console .
docker run -p 3000:3000 ai-collections-console
```

## API

The API routes serve deterministic demo data so reviewers can inspect the full-stack shape without requiring external services.

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/api/accounts` | All overdue accounts |
| `GET` | `/api/accounts/:id` | Single account by ID |

## Demo Script

1. Open the dashboard and show total recoverable balance, review count and high-risk accounts.
2. Filter to `Needs review` or `Escalation hold`.
3. Select an account and explain the suggested action plus reason code.
4. Show the draft next action.
5. Point to the forecast recovery and payment path to show business prioritization.
6. Click `Approve action` and point to the audit log update.
7. Click `Run demo batch` and show the queue metrics and statuses changing.
8. Use search/sort to find a high-risk or large-balance account.
9. Explain that the useful part is not the prewritten text, but the human-reviewed workflow around it.


## Deliberate Limits

- Fake customer data only
- No AI API call, and no code for one yet
- No collection/legal advice
- No production claim
- No sensitive data

## Next Improvements

- Add Supabase/PostgreSQL schema and real persistence
- Add role-based review states and auth (NextAuth)
- Add CSV import for overdue accounts
- Add payment-plan calculator
- Add exportable audit log
- Add source-of-truth sync with CRM/accounting tools
- Wire in a real LLM API for live AI recommendations
