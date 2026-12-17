---
title: PostHog
summary: Open-source product analytics bundled with session replay, feature flags, experiments, surveys and a data warehouse, used as a US or EU cloud service or self-hosted.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/docs/libraries/js
  - https://posthog.com/pricing
  - https://posthog.com/docs/data/anonymous-vs-identified-events
  - https://posthog.com/docs/data/events-retention
  - https://posthog.com/docs/self-host
  - https://github.com/PostHog/posthog/blob/master/LICENSE
  - https://posthog.com/docs/data-pipelines/destinations/google-ads
---

PostHog records what people do in a website or app and answers product questions: which features are used, where sign-ups stall, who comes back. Around analytics it adds session replay, feature flags, A/B tests, surveys, error tracking, a data warehouse and AI tooling, all billed separately by usage with a free monthly allowance for each. PostHog, Inc. runs it as PostHog Cloud in the US or the EU; most of the code is MIT-licensed and can be self-hosted.

## How it works

1. You create a **project**; its **project token** is public and goes in your page.
2. You add `posthog-js` (or a mobile or server SDK) pointed at the US or EU ingestion host.
3. By default the web SDK records page views, page leaves, clicks, form changes and submissions, and rage clicks with no extra code. You add `posthog.capture()` for the events that matter.
4. Visitors are anonymous until you call `posthog.identify()`. Only then does PostHog create a **person profile**, and anonymous events become cheaper to store.
5. Insights (trends, funnels, retention, paths) and SQL queries run over the raw events.

## Words you will meet

| Word | Meaning |
|---|---|
| Event | One action, such as `$pageview` or `plan upgraded`. Names starting `$` are PostHog's own |
| Property | A detail on an event, such as `$current_url` |
| `distinct_id` | The ID an event belongs to |
| Person | A profile that joins one or more distinct IDs, with person properties |
| Anonymous / identified event | An event without or with person processing; identified events cost more |
| Action | A saved definition that groups events, such as "clicked any Sign up button" |
| Insight | A saved chart or query |

## Who it suits

- Engineering-led teams who want analytics, replay, flags and experiments from one SDK and one bill.
- Teams that want SQL access to raw events without a separate warehouse, and to send conversions onward to Google Ads, Meta or Reddit through data pipeline destinations.
- Anyone who needs to self-host for control, accepting that self-hosting is unsupported.

## When to use something else

- **You only need traffic numbers.** PostHog's setup, event pricing and many products are more than a simple page-view counter needs.
- **You need guaranteed self-hosting at scale.** The free self-hosted version runs on one machine, has no support, and PostHog says it is unlikely to scale past a few hundred thousand events without significant work.
- **You want long history on the free plan.** Events are kept [[fact:posthog#retention_free]] on Free, [[fact:posthog#retention_paid]].

## What surprises people

- Identified events are billed at a higher rate than anonymous ones; calling `identify()` on every page load with properties can raise the bill.
- The `defaults` date in `init` changes default behavior; copy the current snippet rather than an old one.
- Ad blockers often block `*.posthog.com`. A [reverse proxy](doc:posthog/setup/server-side#reverse-proxy) is the usual fix.
- Deleted events and persons cannot be restored.

Start with [plans](doc:posthog/admin/plans), then [install](doc:posthog/setup/install).
