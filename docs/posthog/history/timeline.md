---
title: Timeline
summary: PostHog started in January 2020, launched as open-source product analytics through Y Combinator, ended paid self-hosting in 2023, and has grown into a suite of products.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/handbook/story
  - https://posthog.com/docs/data/events-retention
  - https://posthog.com/docs/api/capture-v1
  - https://posthog.com/docs/libraries/js
---

PostHog, Inc. is private and independent. Its founders are James Hawkins and Tim Glaser.

| Date | What happened |
|---|---|
| January 23, 2020 | PostHog founded |
| February 2020 | Y Combinator W20; open-source MVP launched on Hacker News |
| April 2020 | $3 million seed round |
| December 2020 | $9 million Series A |
| June 2021 | $15 million Series B |
| February 2023 | Paid Kubernetes self-hosting ended; session replay priced separately |
| July 2024 | Analytics and session replay prices cut by up to 80% |
| October 2024 | 100,000 customers |
| February 2025 | PostHog AI and AI observability |
| June 2025 | $70 million Series D led by Stripe |
| October 2025 | $75 million Series E led by Peak XV, at about $1.4 billion |
| Early 2026 | PostHog Desktop |
| October 2026 | Capture v1 endpoints in use by the newest SDKs (self-hosted instances from October 21) |
| November 5, 2026 | New retention rules: 2 years by default on paid plans, longer only with a package |

## Old names in older guides

| In an older guide | Today |
|---|---|
| `app.posthog.com`, `app.posthog.com/e` | `us.i.posthog.com` (ingestion) and `us.posthog.com` (app) |
| Apps, plugins | Data pipeline transformations and destinations |
| `ip: false` in `init` | No effect; use the project's IP setting |
| Paid self-hosted (Helm) | Hobby deploy only, unsupported |
