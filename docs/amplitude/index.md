---
title: "Amplitude"
summary: "Hosted product analytics that ties events to a device ID and a user ID and answers funnel, retention and feature questions, with replay, experiments and guides from the same vendor."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/docs/get-started/what-is-amplitude
    quotes:
      - "Amplitude is an event-based analytics tool."
      - "Event properties are details about an event."
      - "User properties are details about a user."
  - url: https://www.sec.gov/Archives/edgar/data/1866692/000119312526057847/ampl-20251231.htm
    quotes:
      - "The Company delivers its application over the Internet as a subscription"
      - "under the symbol “AMPL” since September 28, 2021"
      - "It unifies Analytics, Session Replay, Feature Experimentation, Web Experimentation, Audience Activation, Guides and Surveys"
  - url: https://amplitude.com/docs/get-started/create-a-new-account
    quotes:
      - "you can choose the region that hosts your data, either United States or European Union"
      - "You can't change this setting after you create your org."
  - url: https://amplitude.com/docs/admin/account-management/manage-your-api-keys-and-secret-keys
    quotes:
      - "An API key identifies your project so Amplitude can route ingested data to it."
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/get-started
    quotes:
      - "install Browser SDK 2 (@amplitude/analytics-browser), call init() with your API key, and call track()"
      - "The default set: page views, sessions, marketing attribution, form interactions, file downloads, and page URL enrichment."
  - url: https://amplitude.com/docs/data/sources/instrument-track-unique-users
    quotes:
      - "Amplitude resolves each device ID and user ID combination to a single Amplitude ID."
      - "Don't assign anonymous users a user ID."
  - url: https://amplitude.com/docs/analytics/debug-analytics
    quotes:
      - "events populate the stream in ten seconds to one minute"
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/verify-events
    quotes:
      - "Amplitude's chart queries can take a few minutes longer to include new events than User Lookup does."
  - url: https://amplitude.com/docs/admin/billing-use/mtu-guide
    quotes:
      - "A monthly tracked user (MTU) is a unique user who triggers at least one event in a calendar month"
  - url: https://amplitude.com/docs/get-started/identify-users
    quotes:
      - "which sets user properties without sending an event"
  - url: https://amplitude.com/docs/data/user-properties-and-events
    quotes:
      - "Amplitude doesn't apply user property updates retroactively"
  - url: https://amplitude.com/docs/admin/billing-use/plans-and-billing
    quotes:
      - "The Free plan includes core analytics, journey analysis, and out-of-the-box behavioral cohorts. Custom behavioral cohorts require Plus or higher."
      - "Free 1 year Plus 2 years Growth 7 years Enterprise 7 years"
  - url: https://amplitude.com/docs/sdks/analytics/browser/cookies-and-consent-management
    quotes:
      - "Amplitude Browser SDK 2 stores user session and marketing campaign data in cookies by default"
  - url: https://amplitude.com/docs/apis/analytics/http-v2
    quotes:
      - "If an event contains a device ID or user ID that's too short, Amplitude removes the ID value from the event."
  - url: https://amplitude.com/docs/data/limits-and-quotas
    quotes:
      - "Event types: 2,000."
      - "You can't query data for any event type or property beyond the limit."
  - url: https://amplitude.com/docs/get-started/create-project
    quotes:
      - "After Amplitude records data to a project, you can't modify or delete it."
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/autocapture
    quotes:
      - "Remote configuration can turn on a feature even when you set autocapture: false."
  - url: https://amplitude.com/docs/data/data-mutability
    quotes:
      - "Data mutability applies INSERT, UPDATE, and DELETE operations from your warehouse to event data already in Amplitude"
      - "Event mutability is available on the Growth and Enterprise plans."
---

Amplitude is a product analytics tool built on events, the actions people take in a site or app.[^1] It answers questions such as which features new users adopt, where they leave a flow and how many come back. Amplitude, Inc. (Nasdaq: AMPL) delivers it over the internet as a subscription.[^2] You choose the US or the EU as the home of your data when you create the organization, and cannot change it later.[^3]

The same platform sells session replay, feature and web experiments, audience activation, and in-app guides and surveys.[^2]

## How it works

1. You create a project. Its [API key](doc:amplitude/admin/account-structure) tells Amplitude where the data belongs.[^4]
2. You [install](doc:amplitude/setup/install) the Browser SDK, call `init()`, and call `track()` for the events that matter. Without more code it records page views, sessions, campaigns, form use and file downloads.[^5]
3. You set a [user ID](doc:amplitude/setup/user-id) when someone logs in. Amplitude resolves each pair of device ID and user ID to one Amplitude ID, which is the person it counts.[^6]
4. Events show in a user's stream within ten seconds to a minute.[^7] Charts can take a few minutes longer.[^8]

## Words you will meet

| Word | Meaning |
|---|---|
| Event, event property | An action, such as `Song Played`, and a detail of it, such as `genre`[^1] |
| User property | A detail of the person, such as `plan`.[^1] A change applies to later events, not to history[^11] |
| Identify | A call that sets user properties without sending an event[^10] |
| MTU | Monthly tracked user: someone who sent at least one event in the calendar month. A billing unit[^9] |

## When to use something else

Amplitude suits product teams that will name their own events and want funnels, retention and cohorts without SQL. Look elsewhere in these cases:

- **You only need traffic numbers.** A page-view counter is simpler.
- **The data must stay on your own servers.** Choose a tool you can host yourself.
- **You need long history on a small budget.** Data is kept for a limited time: [[fact:amplitude#retention_by_plan]].[^12]
- **You want to build your own cohorts for free.** The Free plan has only the ready-made ones.[^12]
- **You cannot get consent for analytics cookies.** The SDK sets them by default.[^13] The [options without cookies](doc:amplitude/setup/consent) give up most of what Amplitude is good at.

## What surprises people

- Data in a project cannot be edited,[^16] unless it is synced from your warehouse on Growth or Enterprise.[^18] The [ways to delete it](doc:amplitude/admin/data-retention) are narrow. Make a test project first.
- IDs shorter than [[fact:amplitude#min_id_length]] are removed from the event.[^14] You will not find a test user called `123`.
- A project holds 2,000 event types by default. Events beyond that cannot be queried.[^15]
- Settings made in Amplitude override the ones in your code. They can turn automatic events on even if you set `autocapture: false`.[^17]

Start with [plans](doc:amplitude/admin/plans), then [install](doc:amplitude/setup/install).
