---
title: Timeline
summary: LogRocket was founded in 2016 by Matt Arbesfeld and Ben Edelstein, added mobile SDKs and Conditional Recording by 2022, and began keeping watched sessions for a year in January 2024.
status: reviewed
checked: 2026-12-16
sources:
  - https://techcrunch.com/2022/06/21/logrocket-nabs-25m-for-intelligent-app-analytics
  - https://docs.logrocket.com/docs/gdpr
  - https://docs.logrocket.com/docs/extended-session-retention
  - https://docs.logrocket.com/docs/legacy-api-key-deprecation
  - https://docs.logrocket.com/reference/dom
---

| Date | What happened |
|---|---|
| 2016 | Matt Arbesfeld and Ben Edelstein found LogRocket |
| September 2021 | The data processing agreement is updated for the new EU standard contractual clauses and UK GDPR; earlier signers are asked to re-sign |
| June 2022 | A $25 million Series C brings total funding to $55 million; mobile monitoring and Conditional Recording are described as recent |
| 18 January 2024 | Extended Session Retention starts keeping watched sessions for 12 months on Pro and Enterprise |
| 12 December 2026 | LogRocket Cloud stops accepting legacy project API keys. Source map uploads, the GDPR API and other integrations need keys from **Settings → API Keys**; recording with the app ID is unaffected |

## Old code you may find

- `privateAttributeBlocklist` and `privateClassNameBlocklist` in `init` are deprecated; use `redactSelectors`.
- The `_lr-hide` class still works but `hideSelectors` replaces it.
- LogRocket's docs call the middle plan "Professional" in places; the pricing page calls it Pro.
