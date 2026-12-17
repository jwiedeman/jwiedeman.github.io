---
title: Crazy Egg
summary: Crazy Egg builds heatmap reports, records visitor sessions and runs A/B tests and surveys on marketing sites from one script; plans are priced by pageviews tracked in heatmap reports and recordings per month.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.crazyegg.com/knowledge-base/crazy-egg-overview/
  - https://support.crazyegg.com/knowledge-base/crazy-egg-subscription-plans/
  - https://www.crazyegg.com/pricing
  - https://support.crazyegg.com/knowledge-base/automatically-masked-elements/
  - https://support.crazyegg.com/knowledge-base/crazy-egg-privacy-data-practices/
  - https://support.crazyegg.com/knowledge-base/how-to-customize-your-recordings-sampling-rate/
---

Crazy Egg is aimed at marketers improving landing pages and stores. One script per account feeds heatmap reports, session recordings, A/B tests, surveys and call-to-action pop-ups, plus traffic and error reports.

## Two kinds of capture

| | Heatmap reports ("Snapshots") | Recordings |
|---|---|---|
| What you get | Aggregate views of one page: click heatmap, scroll map, confetti (clicks by source), overlay and list reports | Replays of individual visits across pages |
| How you start one | Create a report for a URL | Turn recordings on per domain and choose which sessions to keep |
| What counts against the plan | Each pageview of a tracked page | Each recording |

Pricing counts pageviews only on pages you track with heatmap reports or A/B tests, not every pageview on the site. Recordings have their own monthly allowance, and you set a [sampling rate](doc:crazy-egg/setup/recordings#sampling) so it is spread over the month.

## Plans

| Plan | Price a month, billed yearly | Tracked pageviews a month | Recordings a month | Heatmap reports | Recording storage |
|---|---|---|---|---|---|
| Starter | $29 | 5,000 | 50 | 5 | [[fact:crazy-egg#starter_storage]] |
| Plus | $99 | 150,000 | 1,000 | 75 | [[fact:crazy-egg#paid_storage]] |
| Pro | $249 | 500,000 | 5,000 | 100 | [[fact:crazy-egg#paid_storage]] |
| Enterprise | $599 | 1,000,000 | 10,000 | 200 | [[fact:crazy-egg#paid_storage]] |

Published list prices as of December 2026. Every plan allows unlimited domains and team members and starts with a free trial whose length the page does not state. There is no free plan.

## Privacy defaults

Crazy Egg does not record keystrokes. Text, email, password, number and phone fields, text areas and editable content are [masked](doc:crazy-egg/setup/masking) in the browser by default; other page content is recorded unless you mask it. Visitors get a random ID, the last part of their IP address is zeroed before storage, and data is held on Amazon Web Services in the United States.

## When to use something else

- **You need many recordings.** Even Enterprise includes 10,000 a month, far fewer than session-priced tools.
- **You need developer detail** such as network requests or console logs for debugging.
- **You need EU data residency.** Crazy Egg stores data in the United States.
- **You need to delete one visitor's data.** Crazy Egg's documentation covers deleting reports, recordings and the whole account, not a person.

Start with [installing the script](doc:crazy-egg/setup/install).
