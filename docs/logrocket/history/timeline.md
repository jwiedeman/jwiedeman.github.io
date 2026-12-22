---
title: Timeline
summary: LogRocket was founded in 2016 by Matt Arbesfeld and Ben Edelstein, raised its Series C in 2022 around the time it added mobile monitoring and Conditional Recording, and stopped accepting legacy API keys in December 2026.
status: proven
checked: 2026-12-22
sources:
  - url: https://techcrunch.com/2022/06/21/logrocket-nabs-25m-for-intelligent-app-analytics
    quotes:
      - 'Arbesfeld co-founded LogRocket in 2016 with Ben Edelstein'
      - 'raised $25 million in a Series C round co-led by Delta-V Capital and Battery Ventures'
      - 'To date, LogRocket has raised $55 million in venture capital.'
      - 'LogRocket recently launched a mobile app monitoring product and a feature called Conditional Recording'
  - url: https://www.apmdigest.com/logrocket-metrics-released
    quotes:
      - 'November 07, 2019'
      - 'LogRocket announced the launch of LogRocket Metrics'
      - 'LogRocket also announced that it has raised $15 million in Series B funding.'
  - url: https://docs.logrocket.com/docs/gdpr
    quotes:
      - 'September, 2021 Update'
      - 'We have updated our DPA to include the new Standard Contractual Clauses (SCCs) as well as accommodate the UK GDPR (post-Brexit).'
      - 'If you previously signed an older version of our DPA, please sign the new version above.'
  - url: https://docs.logrocket.com/docs/extended-session-retention
    quotes:
      - 'Starting January 18, 2024, LogRocket will automatically save all sessions watched by a member of your organization, up to 12 months from the session''s recording date.'
      - 'Extended Session Retention is available on Pro and Enterprise plans.'
  - url: https://docs.logrocket.com/docs/legacy-api-key-deprecation
    quotes:
      - 'As of December 12, 2026, LogRocket no longer accepts legacy project API keys on LogRocket Cloud.'
      - 'is not an API key and is not affected by this change'
      - 'Legacy API keys are disabled in LogRocket self-hosted release 27.110.0 and later.'
  - url: https://docs.logrocket.com/reference/dom
    quotes:
      - 'Use redactSelectors with attribute selectors instead.'
      - 'Use redactSelectors with class selectors instead.'
      - 'Use hideSelectors instead of adding the _lr-hide class.'
      - 'DOM trees containing the _lr-hide class are automatically hidden from session replay.'
---

| Date | What happened |
|---|---|
| 2016 | Matt Arbesfeld and Ben Edelstein found LogRocket[^1] |
| November 2019 | LogRocket Metrics adds performance monitoring; a $15 million Series B is announced with it[^2] |
| September 2021 | The data processing agreement is updated for the new EU standard contractual clauses and UK GDPR; earlier signers are asked to sign again[^3] |
| June 2022 | A $25 million Series C brings total funding to $55 million; mobile monitoring and Conditional Recording are described as recent[^1] |
| 18 January 2024 | Extended Session Retention starts keeping watched sessions for up to 12 months on Pro and Enterprise[^4] |
| 12 December 2026 | LogRocket Cloud stops accepting legacy project API keys. Recording with the app ID is unaffected. Self-hosted installations lose the old keys when they upgrade to release 27.110.0 or later[^5] |

If a build or integration broke in December 2026, see [API calls fail with 401 or 403](doc:logrocket/troubleshoot/common-problems#api-calls-fail-with-401-or-403).

## Old code you may find

These options belong to the `dom` settings in `init`, except the class, which is written in the page:[^6]

| Old | Status | Use instead |
|---|---|---|
| `privateAttributeBlocklist: ['data-x']` | Deprecated | `redactSelectors: ['[data-x]']` |
| `privateClassNameBlocklist: ['x']` | Deprecated | `redactSelectors: ['.x']` |
| `_lr-hide` class | Legacy; still hides the element | `hideSelectors` |
