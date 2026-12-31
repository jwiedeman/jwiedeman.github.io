---
title: "History and timeline"
summary: "Amplitude began inside Sonalight, a voice-app company from 2011, took its present name in 2014, listed on Nasdaq in 2021, and has since bought Command AI and taken over Statsig's platform."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.sec.gov/Archives/edgar/data/1866692/000119312526057847/ampl-20251231.htm
    quotes:
      - "We were incorporated in the State of Delaware in November 2011 as Sonalight, Inc. and founded our Amplitude business in 2012. In December 2014, we changed our name to Amplitude, Inc."
      - "under the symbol “AMPL” since September 28, 2021"
      - "On October 15, 2024, the Company completed the acquisition of Command AI, a privately-held company, for an aggregate of $33.6 million"
      - "Launched in February 2025 just four months after our acquisition of Command AI"
      - "Formerly known as the Amplitude Customer Data Platform"
      - "In June 2025, we completed an asset acquisition of Inari"
      - "In July 2025, we completed a talent acquisition of June.io"
      - "In July 2025, we completed the acquisition of Kraftful"
      - "On January 14, 2026 (the \"Acquisition Date\"), the Company acquired all the capital stock of InfiniGrow Ltd"
  - url: https://amplitude.com/blog/amplitude-and-statsig-partnership
    quotes:
      - "He experienced the need for a better product analytics solution firsthand while developing Sonalight, a text-to-voice app"
      - "Amplitude will take on Statsig’s brand and customers. Amplitude will maintain and develop the current Statsig platform"
  - url: https://amplitude.com/press/amplitude-acquires-clearbrain
    quotes:
      - "(March 10, 2020) — Amplitude, the leader in product intelligence, announced today that it has acquired ClearBrain"
  - url: https://amplitude.com/blog/amplitude-acquires-iteratively
    quotes:
      - "we’ve completed the acquisition of Iteratively, an innovative data planning company"
  - url: https://techcrunch.com/2024/10/15/amplitude-buys-command-ai-to-bolster-its-app-engagement-offerings/
    quotes:
      - "in 2021, it purchased data pipeline firm Iteratively"
  - url: https://amplitude.com/press/amplitude-announces-150-million-round
    quotes:
      - "led by Sequoia Capital with participation from other existing investors"
      - "increases its pre-money valuation to $4 billion"
  - url: https://martech.org/amplitude-and-statsig-deal-raises-questions-for-customers/
    quotes:
      - "Under a partnership announced in May 2026"
      - "the original Statsig team will continue at OpenAI following OpenAI’s $1.1 billion acquisition of the company last year"
  - url: https://amplitude.com/docs/sdks/analytics/browser/javascript-sdk
    quotes:
      - "which receives only bug fixes until deprecation"
  - url: https://amplitude.com/docs/sdks/analytics/browser/migrate-from-javascript-sdk-to-browser-sdk-2-0
    quotes:
      - "The logEvent() API maps to track()."
      - "Browser SDK 2.0 removes getInstance()."
      - "New cookie name AMP_{first 10 digit of api key} from Browser SDK 2."
      - "Browser SDK 2.0 automatically migrates cookies from the JavaScript SDK, version 6.0.0 or above"
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/autocapture
    quotes:
      - "autocapture replaces the deprecated defaultTracking option. If you set both, autocapture wins."
  - url: https://amplitude.com/docs/apis/analytics/user-privacy
    quotes:
      - "This User Privacy API only deletes data from the Amplitude platform."
  - url: https://amplitude.com/docs/apis/analytics/http-v2
    quotes:
      - "The HTTP V2 API replaces the deprecated HTTP API."
---

Amplitude was incorporated in November 2011 as Sonalight, took its present name in December 2014, and has been listed on Nasdaq as AMPL since September 28, 2021.[^1]

| Date | What happened |
|---|---|
| November 2011 | Incorporated as Sonalight, Inc.[^1] Building its text-to-voice app shows the founders that they need better product analytics[^2] |
| 2012 | The Amplitude business starts[^1] |
| December 2014 | The company renames itself Amplitude, Inc.[^1] |
| March 2020 | Buys ClearBrain, a predictive analytics startup[^3] |
| 2021 | Buys Iteratively,[^5] a tracking-plan company[^4] |
| June 2021 | Raises $150 million led by Sequoia, at $4 billion before the new money[^6] |
| September 28, 2021 | Shares start trading on Nasdaq as AMPL[^1] |
| October 2024 | Buys Command AI for $33.6 million[^1] |
| February 2025 | Launches Guides and Surveys, built from Command AI[^1] |
| June and July 2025 | Buys the assets of Inari, hires the team of June.io, and buys Kraftful, which analyzes customer feedback[^1] |
| January 14, 2026 | Buys InfiniGrow, a marketing analytics company[^1] |
| May 2026 | Takes over the Statsig brand, customers and platform.[^2] OpenAI, which had bought Statsig the year before, keeps the team that built it[^7] |

Amplitude and Statsig both sell experiments, and their data is still separate. A deletion request sent to Amplitude does not reach data held in Statsig.[^11] See [data retention and deletion](doc:amplitude/admin/data-retention).

## Old names in older guides

| In an older guide | Today |
|---|---|
| `amplitude-js` | Browser SDK 2. The old SDK gets bug fixes only, until it is deprecated[^8] |
| `amplitude.getInstance().logEvent()` | `amplitude.track()`; `getInstance()` is gone[^9] |
| Cookie ending in the first 6 characters of the API key | Cookie ending in the first 10.[^9] The new SDK reads the old cookie from version 6.0.0 on, so returning visitors stay the same people[^9] |
| `defaultTracking` | `autocapture`[^10] |
| HTTP API | [HTTP V2 API](doc:amplitude/setup/server-side)[^12] |
| Customer Data Platform (CDP) | Amplitude Activation[^1] |
