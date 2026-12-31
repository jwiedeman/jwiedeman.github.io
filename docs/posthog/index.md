---
title: PostHog
summary: Open-source product analytics bundled with session replay, feature flags, experiments, surveys and a data warehouse, used as a US or EU cloud service or self-hosted.
status: proven
checked: 2026-12-22
sources:
  - url: https://posthog.com/pricing.md
    quotes:
      - "Each allowance resets every month, whether or not you have a card on file, and all of an organization's projects share it."
      - "Feature flags & Experiments | 1,000,000 requests"
      - "An identified event is one that PostHog processes with a person profile. It bills the Product analytics price plus the Identified events add-on."
      - "Web Analytics is included with Product Analytics at no extra cost."
  - url: https://github.com/PostHog/posthog/blob/master/LICENSE
    quotes:
      - 'All content that resides under the "ee/" directory of this repository, if that directory exists, is licensed under the license defined in "ee/LICENSE".'
      - 'Content outside of the above mentioned directories or restrictions above is available under the "MIT Expat" license'
  - url: https://posthog.com/docs/settings/projects
    quotes:
      - "Every project has its own distinct write-only token"
      - "All data belongs to a single project and all queries are project-specific."
  - url: https://posthog.com/docs/product-analytics/capture-events
    quotes:
      - "By default, PostHog automatically captures pageviews and pageleaves as well as clicks, change of inputs, and form submissions"
      - "You can send custom events using capture"
  - url: https://posthog.com/docs/data/anonymous-vs-identified-events
    quotes:
      - "for identified events we create a person profile for the user, whereas for anonymous events we do not"
      - "The JavaScript Web SDK captures anonymous events by default."
      - "anonymous events can be up to 4x cheaper than identified ones"
      - "PostHog's backend SDKs and API capture identified events by default."
  - url: https://posthog.com/docs/data/events
    quotes:
      - "Events starting with $ are PostHog defaults."
      - "A distinct_id which is a unique identifier for person"
      - "properties, which are additional data like color or $current_url"
  - url: https://posthog.com/docs/data/actions
    quotes:
      - "Actions are a way of combining several related events into one"
  - url: https://posthog.com/docs/product-analytics
    quotes:
      - "explore adoption, conversion, and retention with trends, funnels, paths, stickiness, and lifecycle insights"
      - "Run trends, funnels, retention, and SQL queries"
  - url: https://posthog.com/docs/self-host/open-source/disclaimer
    quotes:
      - "Everything runs on a single machine, and thus is unlikely to scale past a couple 100ks events without significant effort in scaling."
      - "Self-hosted customers cannot receive commercial support from PostHog."
  - url: https://posthog.com/docs/self-host
    quotes:
      - "Are you cool with just using the features that are available on the free plan? All paid-plan features are Cloud-only."
  - url: https://posthog.com/docs/data/events-retention
    quotes:
      - "These retention periods apply to organizations that start a paid plan on or after November 5, 2026"
      - "All projects on the Free plan have a 1-year retention period."
      - "we can't restore deleted events"
  - url: https://posthog.com/docs/libraries/js/1.x.x
    quotes:
      - "Configuration defaults for breaking changes. When set to a specific date, enables new default behaviors that were introduced on that date."
      - "Default 'unset'"
      - "'unset': Use legacy default behaviors"
  - url: https://posthog.com/docs/product-analytics/troubleshooting
    quotes:
      - "PostHog can be adblocked, even locally."
      - "Playwright, Puppeteer, and Selenium all match by default."
      - "The bot filter also drops every capture when the browser looks automated."
  - url: https://posthog.com/docs/data-pipelines
    quotes:
      - "Destinations send data out of PostHog"
  - url: https://posthog.com/pricing
    quotes:
      - "US (Virginia)"
      - "EU (Frankfurt)"
---

PostHog is an open-source product analytics platform. It records what people do in a website or app and answers product questions: which features are used, where sign-ups stall, who comes back. Around analytics it adds session replay, feature flags, experiments, surveys, error tracking and a data warehouse. Each is billed by its own usage, and most have a monthly free allowance.[^1] PostHog runs it as a cloud service in the US or the EU.[^15] The code is public and MIT-licensed, except for the `ee/` folder, which has its own license.[^2]

## How it works

1. You create a **project**. Its **project token** can only write data, and it goes in your page.[^3]
2. You add the browser SDK, `posthog-js`, or a mobile or server SDK, pointed at the US or EU host. See [install](doc:posthog/setup/install).
3. The web SDK records page views, page leaves, clicks, input changes and form submissions with no extra code. You add `posthog.capture()` for the events that matter.[^4]
4. Web visitors are anonymous until you call `posthog.identify()`, which creates a **person profile**.[^5] See [identify users](doc:posthog/setup/user-id).
5. You build trends, funnels, retention and paths on those events, or query them with SQL.[^8]

## Words you will meet

| Word | Meaning |
|---|---|
| Event | One action, such as `$pageview` or `plan upgraded`. Names starting with `$` are PostHog's own[^6] |
| Property | A detail on an event, such as `$current_url`[^6] |
| `distinct_id` | The ID that ties an event to a person[^6] |
| Anonymous or identified event | An event without or with a person profile[^5] |
| Action | A saved definition that groups several events, such as every "Sign up" button[^7] |

## Who it suits

It suits engineering-led teams who want analytics, replay, flags and experiments from one SDK and one bill, and who are comfortable with SQL. Data pipelines can also send events on to [other tools](doc:posthog/setup/server-side#other-routes-in).[^14]

Choose something else if you only need traffic numbers: a simple page-view counter has less to configure and explain. Do not choose it for free self-hosting at scale. The self-hosted version runs on one machine, has no commercial support, and PostHog does not expect it to pass a few hundred thousand events without serious work.[^9] It also lacks every paid-plan feature.[^10] See [self-hosting](doc:posthog/setup/self-host).

## What surprises people

- **History is shorter than older guides say.** Events are kept [[fact:posthog#retention_free]] on the Free plan. For organizations that began paying on or after November 5, 2026, they are kept [[fact:posthog#retention_paid]].[^11]
- **Identified events cost more.** PostHog says anonymous ones are up to four times cheaper. Browser events start anonymous, but server events are identified unless you say otherwise.[^5] See [event prices](doc:posthog/admin/plans#what-analytics-events-cost).
- **`defaults` matters.** Leaving that date out of `init` gives you the oldest behavior, not the newest.[^12]
- **Ad blockers and automated browsers send nothing.** PostHog is on block lists, and the SDK itself drops events from Playwright, Puppeteer and Selenium.[^13] See [common problems](doc:posthog/troubleshoot/common-problems).
