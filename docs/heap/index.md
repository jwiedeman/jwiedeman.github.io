---
title: Heap
summary: Product analytics that captures every click, form change, submit and page view without code, so events can be defined later and still cover past data. Owned by Contentsquare since December 2023 and still sold as Heap.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.heap.io/hc/en-us/articles/37271983537937-Events-overview
  - https://help.heap.io/hc/en-us/articles/37271985221137-Autocaptured-Data
  - https://help.heap.io/hc/en-us/articles/37271837236113-Data-history
  - https://www.heap.io/pricing
  - https://contentsquare.com/heap/
  - https://contentsquare.com/press/contentsquare-completes-acquisition-heap/
---

Heap answers product questions (which features are used, where people drop out of a flow, who comes back) without asking developers to tag each button first. Its snippet records every page view, click, form field change and submit on its own. You then **define** an event in Heap, such as "Click Sign up button", and it applies to everything recorded since installation.

Heap was bought by Contentsquare, completed December 7, 2023. Heap is still sold and documented under its own name at heap.io, and Contentsquare says existing Heap accounts, plans and workflows continue unchanged. Heap's capabilities are also built into Contentsquare's own Product Analytics. Session replay in Heap now uses Contentsquare's tag.

## How it works

1. Your account has projects, each with environments (Production and Development by default). Each environment has an ID.
2. You paste the snippet with that ID in the `<head>`. It sets first-party cookies and sends autocaptured events.
3. In Heap you label events from the raw data, visually or by rules such as CSS selector and page.
4. You call `heap.identify()` when someone logs in, and optionally `heap.track()` for things autocapture cannot see.
5. Charts (usage over time, funnels, retention, journeys) run on users, sessions, page views and events.

## Who it suits

- Teams without spare engineering time for a tracking plan.
- Teams that keep discovering new questions and want history for events they did not think to track.
- Sites with B2B accounts, through account properties.

## When to use something else

- **You want a free tool with long history.** Free keeps [[fact:heap#history_by_plan]]; beyond three years needs Heap Connect to a warehouse.
- **Your pages show sensitive text.** Autocapture records element text by default; you must turn that off or redact.
- **Most of your important events happen on the server.** Server events get none of the autocaptured context and must be tied to a Heap identity or user ID you pass from the browser.
- **You need to self-host.** Heap is hosted only, in the US or the EU.

## What surprises people

- Billing is by **sessions**, not events or users.
- Autocapture records a lot, but a click is only useful once someone defines it as an event. Labeling is ongoing work.
- Ad blockers stop the snippet completely, so blocked visitors have no data at all.
- Some identity mistakes, such as calling `identify("guest")`, cannot be undone.

Start with [plans](doc:heap/admin/plans), then [install](doc:heap/setup/install).
