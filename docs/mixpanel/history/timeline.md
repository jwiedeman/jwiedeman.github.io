---
title: "History and timeline"
summary: Mixpanel was founded in 2009 and changed how it joins users in 2020 and 2023, and how it bills and how long it keeps events in 2025; project API secrets stop working in March 2027.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.ycombinator.com/companies/mixpanel
    quotes:
      - 'Batch:Summer 2009'
      - 'Location:San Francisco'
  - url: https://en.wikipedia.org/wiki/Mixpanel
    quotes:
      - 'Mixpanel was founded in 2009 by Suhail Doshi and Tim Trefren.'
      - 'In September 2025, Jen Taylor was appointed CEO, succeeding Amir Movafaghi.'
  - url: https://techcrunch.com/2012/05/10/mixpanel-andreessen-horowitz/
    quotes:
      - 'Andreessen Horowitz has led a $10.25 million Series A'
  - url: https://techcrunch.com/2014/12/18/mixpanel-raises-65-million/
    quotes:
      - 'That round comes entirely from previous investor Andreessen Horowitz'
      - 'values Mixpanel at $865 million'
      - 'raised $65 million in new funding'
  - url: https://www.cnbc.com/2018/04/23/mixpanel-amir-movafaghi-ex-twitter-replaces-suhail-doshi-as-ceo.html
    quotes:
      - 'he''s handing over the CEO role to Amir Movafaghi'
  - url: https://docs.mixpanel.com/docs/tracking-methods/id-management/migrating-to-simplified-id-merge-system
    quotes:
      - 'In March 2020, we released Original ID Merge'
      - 'In March 2023, we released Simplified ID Merge'
  - url: https://techcrunch.com/2021/11/15/seven-years-after-last-venture-investment-mixpanel-scores-200m-series-c/
    quotes:
      - 'a $200 million investment on a $1.05 billion valuation from Bain Capital Tech Opportunities'
  - url: https://docs.mixpanel.com/docs/orgs-and-projects/managing-projects
    quotes:
      - 'For projects created before January 1st, 2023, Mixpanel converts event timestamps to your project timezone before writing the event'
      - 'The project API secret is deprecated and will be retired on March 3, 2027.'
      - 'For new projects or integrations, use Service Accounts instead.'
  - url: https://docs.mixpanel.com/changelogs
    quotes:
      - 'Introducing Warehouse Connectors: Sync event data from Snowflake & BigQuery'
      - 'Mixpanel Session Replay is officially out of beta!'
      - 'India Data Residency for Mixpanel'
      - 'Introducing Autocapture from Mixpanel!'
      - 'Updated Billing & Data Retention: Simpler Pricing, Enhanced Privacy'
      - 'transitioning to ingestion-time based billing'
      - 'These changes take effect on September 1, 2025.'
      - 'Custom Roles: Granular project-level permissions'
      - 'US-to-EU Data Forwarding has officially ended (standard timeline)'
      - 'events your EU projects send to US endpoints are no longer accepted as of August 1, 2026'
      - 'February 2027: Your extension ends.'
      - 'was fully decommissioned in August 2026'
      - 'Experiments and Feature Flags: Now on Free and Growth plans'
      - 'Starting December 14, 2026, the Ingestion API /import endpoint will return a 403 response code'
  - url: https://docs.mixpanel.com/docs/tracking-methods/id-management
    quotes:
      - 'Simplified ID Merge API is the default for new organizations created from April 2024.'
      - 'both APIs will remain supported'
  - url: https://docs.mixpanel.com/docs/privacy/gdpr-compliance
    quotes:
      - 'As of September 1, 2025, Mixpanel''s event retention period is 2 years. If your project was created prior to September 1, 2025 the retention period is 5 years'
  - url: https://mixpanel.com/blog/sms-security-incident/
    quotes:
      - 'On November 8th, 2025, Mixpanel detected a smishing campaign'
  - url: https://openai.com/index/mixpanel-incident/
    quotes:
      - 'attacker that gained unauthorized access to part of their systems and exported a dataset'
      - 'we removed Mixpanel from our production services'
  - url: https://github.com/mixpanel/mixpanel-js/blob/master/CHANGELOG.md
    quotes:
      - '2.85.0** (5 Nov 2026)'
      - 'Adds a `consent_mode` config.'
  - url: https://docs.mixpanel.com/docs/tracking-methods/id-management/identifying-users-simplified
    quotes:
      - 'Prior to March 2020, the only way to connect users together was the .alias() method.'
  - url: https://docs.mixpanel.com/docs/data-governance/lexicon
    quotes:
      - 'Previously, Block was called "Drop" in Lexicon.'
  - url: https://docs.mixpanel.com/docs/tracking-best-practices/debugging
    quotes:
      - 'Use the Events view (formerly called "Live View")'
  - url: https://docs.mixpanel.com/docs/tracking-methods/data-inspector
    quotes:
      - 'The Mixpanel browser extension, formerly called the Mixpanel Data Inspector'
  - url: https://docs.mixpanel.com/docs/reports/apps/jql
    quotes:
      - 'JQL is currently in maintenance mode.'
  - url: https://docs.mixpanel.com/docs/pricing
    quotes:
      - 'Mixpanel''s default pricing option is based on events'
      - 'Mixpanel also offers an MTU-based Enterprise plan.'
recheck: 2027-03-03
---

Mixpanel was founded in 2009 by Suhail Doshi and Tim Trefren.[^2] It is based in San Francisco.[^1]

## The company

| Date | What happened |
|---|---|
| 2009 | Suhail Doshi and Tim Trefren found the company,[^2] which joins Y Combinator's summer 2009 batch[^1] |
| May 2012 | $10.25 million Series A led by Andreessen Horowitz[^3] |
| December 2014 | $65 million more from Andreessen Horowitz, at a valuation of $865 million[^4] |
| April 2018 | Doshi hands the CEO role to Amir Movafaghi[^5] |
| November 2021 | $200 million from Bain Capital Tech Opportunities, at a valuation of $1.05 billion[^7] |
| September 2025 | Jen Taylor becomes CEO, according to Wikipedia[^2] |
| November 2025 | Mixpanel detects an SMS phishing attack on November 8.[^12] OpenAI, a customer, reports that the attacker exported a dataset with some of its users' details, and stops using Mixpanel in production[^13] |

## The product

| Date | What changed |
|---|---|
| March 2020 | Original ID Merge can join a user's devices after the fact[^6] |
| January 2023 | New projects store events in UTC instead of the project's time zone[^8] |
| March 2023 | Simplified ID Merge is released[^6] |
| August 2023 | Warehouse Connectors import from Snowflake and BigQuery[^9] |
| April 2024 | Simplified ID Merge becomes the default for new organizations[^10] |
| September 2024 | Session Replay leaves beta[^9] |
| October 2024 | India data residency[^9] |
| February 2025 | Autocapture[^9] |
| September 1, 2025 | Event retention falls from five years to two for new projects.[^11] Billing starts to move from the event's date to the date it arrives[^9] |
| April 2026 | Custom Roles[^9] |
| July 2026 | Automatic forwarding from US to EU servers ends. From August 1, EU projects no longer accept events sent to US hosts. Projects that Mixpanel notified have until February 2027[^9] |
| August 2026 | The old `/decide` endpoint is shut down. Experiments and Feature Flags reach the Free and Growth plans[^9] |
| November 2026 | The JavaScript SDK gains `consent_mode`[^14] |
| December 14, 2026 | `/import` answers 403 when data is sent to the wrong region[^9] |
| March 3, 2027 | Project API secrets stop working (announced)[^8] |

## Old names in older guides

| In an older guide | Today |
|---|---|
| `mixpanel.alias()` | The only way to join users before March 2020;[^15] now [`identify()`](doc:mixpanel/setup/user-id) |
| Original ID Merge | Still supported on projects that use it[^10] |
| Drop, in Lexicon | Block[^16] |
| Live View | Events, under Data[^17] |
| Data Inspector | Mixpanel browser extension[^18] |
| API secret | Service accounts[^8] |
| JQL | In maintenance mode; do not build on it.[^19] See [JQL and what replaces it](doc:mixpanel/reference/jql) |
| MTU pricing | Priced by events; an MTU plan is still sold to Enterprise customers[^20] |
