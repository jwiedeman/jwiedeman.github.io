---
title: Timeline
summary: Amplitude grew out of a 2012 voice-texting app, became a company in 2014, listed on Nasdaq in 2021, and has since added replay, experiments, guides and Statsig's platform.
status: reviewed
checked: 2026-12-16
sources:
  - https://en.wikipedia.org/wiki/Amplitude_(company)
  - https://amplitude.com/blog/amplitude-and-statsig-partnership
  - https://martech.org/amplitude-and-statsig-deal-raises-questions-for-customers/
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/get-started
  - https://amplitude.com/docs/get-started/cookies-and-consent-management
---

Amplitude, Inc. is a public company, listed on Nasdaq as AMPL.

| Date | What happened |
|---|---|
| 2012 | Spenser Skates and Curtis Liu build Sonalight, a voice-texting app; its in-house analytics becomes the product |
| 2014 | Amplitude, Inc. founded |
| March 2020 | Buys ClearBrain (predictive analytics) |
| May 2021 | Buys Iteratively, a data pipeline and tracking-plan company |
| June 2021 | $150 million round led by Sequoia at a $4 billion valuation |
| September 28, 2021 | Direct listing on Nasdaq |
| August 2023 | AI features Data Assistant and Ask Amplitude |
| October 2024 | Buys Command AI for about $45 million |
| May 5, 2026 | Takes over Statsig's brand, customers and platform from OpenAI, which had bought Statsig in 2025; the Statsig engineers stayed at OpenAI |

## Old names in older guides

| In an older guide | Today |
|---|---|
| `amplitude-js`, `amplitude.getInstance().logEvent()` | Browser SDK 2, `amplitude.track()`; the old SDK is in maintenance |
| `defaultTracking` | `autocapture` |
| `cookieName` option, `amp_` cookies (legacy SDK) | `AMP_` plus the first 10 characters of the API key |
