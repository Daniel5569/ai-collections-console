# Collections & Back-office Console

A screen for companies with unpaid invoices: it lists late customers by risk, suggests the next step for each, and waits for a person to approve it.

![List of overdue accounts, a prewritten suggested action and the guardrails](docs/screenshot.png)

*The opening screen with invented accounts. The suggested action and the draft are prewritten.*

This is an interface demonstration with invented data. There is no online demo.

## How it works

1. The list shows overdue accounts, with the highest risk first.
2. You open one and see the amount, the days late, a suggested action and a draft message.
3. You approve the action, or undo the approval.
4. The totals at the top show the money owed and an estimate of what could be recovered.
5. Every action appears in a log on the screen.

## Try it

```bash
npm install
npm run dev
```

Then open `http://127.0.0.1:3000`.

## Built with

Next.js, React and TypeScript.

## What works and what doesn't

- Works: search, filters, sorting, approval, undo and the on-screen log, with 4 automatic tests.
- No AI model is used. Suggestions, risk levels, scores and draft messages are written by hand in the code.
- Nothing is sent to anyone.
- Approvals and log are lost when the page is reloaded.
- "Run demo batch" applies prepared changes to three sample accounts. It does not calculate anything new.
- It gives no collection or legal advice.

More: [technical details](docs/DETAILS.md).
