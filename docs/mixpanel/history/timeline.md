---
title: Timeline
summary: Mixpanel started in Y Combinator's summer 2009 batch, is still independent, and changed its identity, pricing and retention rules several times since 2020.
status: reviewed
checked: 2026-12-16
sources:
  - https://en.wikipedia.org/wiki/Mixpanel
  - https://www.ycombinator.com/companies/mixpanel
  - https://docs.mixpanel.com/changelogs
  - https://docs.mixpanel.com/docs/tracking-methods/id-management
  - https://docs.mixpanel.com/docs/tracking-methods/id-management/identifying-users-simplified
  - https://docs.mixpanel.com/docs/privacy/gdpr-compliance
  - https://docs.mixpanel.com/docs/orgs-and-projects/managing-projects
  - https://docs.mixpanel.com/docs/reports/apps/jql
---

Mixpanel, Inc. is a private company in San Francisco. It has not been acquired.

| Date | What happened |
|---|---|
| 2009 | Founded by Suhail Doshi and Tim Trefren; Y Combinator summer 2009 batch |
| May 2012 | $10.25 million Series A led by Andreessen Horowitz |
| December 2014 | $65 million Series B, again led by Andreessen Horowitz |
| April 2018 | Doshi steps down as CEO; Amir Movafaghi takes over |
| March 2020 | Retroactive identity merge replaces `alias()` as the way to join a user's devices |
| November 2021 | $200 million Series C led by Bain Capital Tech Opportunities, at a valuation above $1 billion |
| January 2023 | New projects store events in UTC rather than the project time zone |
| August 2023 | Warehouse Connectors import from Snowflake and BigQuery |
| April 2024 | Simplified ID Merge becomes the default for new organizations |
| September 2024 | Session Replay generally available |
| October 2024 | India data residency |
| February 2025 | Autocapture for the web SDK |
| September 1, 2025 | Billing by ingestion time; default event retention cut from 5 to 2 years for new projects |
| September 2025 | Jen Taylor becomes CEO |
| November 2025 | Mixpanel discloses unauthorized access to part of its systems after an SMS phishing attack; OpenAI and others notify their users |
| July 2026 | US-to-EU forwarding ends for most older EU projects |
| August 2026 | Experiments and Feature Flags reach the Free and Growth plans |
| March 3, 2027 | Project API secrets stop working (announced) |

## Old names in older guides

| In an older guide | Today |
|---|---|
| `mixpanel.alias()` | `identify()` with Simplified ID Merge |
| Original ID Merge, `$identify` and `$merge` events | Still supported on older projects |
| MTU pricing | Event pricing; MTU only on some Enterprise contracts |
| API secret | Service accounts |
| Data Inspector | Mixpanel browser extension |
| JQL | In maintenance mode; Mixpanel advises moving to its export and query APIs |
