---
title: Amplitude
summary: Hosted product analytics that ties events to a device ID and a user ID and answers funnel, retention and feature questions, with replay, experiments and guides as add-on products.
status: reviewed
checked: 2026-12-16
sources:
  - https://amplitude.com/docs/get-started/what-is-amplitude
  - https://amplitude.com/docs/admin/billing-use/plans-and-billing
  - https://amplitude.com/pricing
  - https://amplitude.com/docs/data/sources/instrument-track-unique-users
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/get-started
  - https://amplitude.com/docs/data/limits-and-quotas
---

Amplitude records what people do inside a website or app and answers questions such as which features new users adopt, where they abandon a flow and how many return. Amplitude, Inc. (Nasdaq: AMPL) hosts it in the US or the EU; it cannot be self-hosted. Around the core analytics it sells Session Replay, Heatmaps, Feature Experiment and Web Experiment, Guides and Surveys, and a customer data platform.

## How it works

1. You create a **project**; each has its own **API key**, which is public and goes in your page.
2. You install the Browser SDK (or a mobile or server SDK) and call `init()`. By default it records page views, sessions, form starts and submits, file downloads and campaign data without more code.
3. You call `track()` for the events that matter and `setUserId()` when someone logs in.
4. Amplitude joins each device ID and user ID into one **Amplitude ID** and builds users and sessions from them.
5. Charts are built from the raw events, usually within a minute of arrival.

## Words you will meet

| Word | Meaning |
|---|---|
| Event | One action, such as `Song Played` |
| Event property | A detail of that event, such as `genre` |
| User property | A detail of the person, such as `plan`; Amplitude remembers the value at the time of each event |
| Device ID, user ID, Amplitude ID | Anonymous browser ID, your own login ID, and Amplitude's merged ID |
| Identify | A call that sets user properties without sending a countable event |
| MTU | Monthly tracked user, the billing unit on some plans |
| Amplitude Data | The tracking plan and governance area, where events are planned, blocked or deleted |

## Who it suits

- Product teams who want funnels, retention and cohorts without writing SQL.
- Companies that want analytics, replay, experiments and in-app guides from one vendor.
- Teams that will name their events. Autocapture covers the basics, but questions about specific features need specific events.

## When to use something else

- **You only need traffic numbers.** A page-view counter is simpler and cheaper.
- **Data must stay on your own servers.** Amplitude is hosted only.
- **You need long history on a free or small plan.** Data is kept for [[fact:amplitude#retention_by_plan]].
- **You cannot get consent for analytics cookies.** Amplitude sets a first-party cookie by default; without consent you are limited to [storage-free tracking or none](doc:amplitude/setup/consent).

## What surprises people

- User IDs and device IDs shorter than [[fact:amplitude#min_id_length]] are rejected, so test IDs like `1` or `abc` never arrive.
- A project holds 2,000 event types by default. Beyond that, new events are stored but cannot be queried.
- Data sent to a project cannot be edited or deleted except through specific [deletion tools](doc:amplitude/admin/data-retention). Use a test project.
- Amplitude ignores the browser's Do Not Track setting unless you code for it.

Start with [plans](doc:amplitude/admin/plans), then [install](doc:amplitude/setup/install).
