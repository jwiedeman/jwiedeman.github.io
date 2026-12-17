---
title: Mixpanel
summary: Hosted product analytics that records named events against a user ID and answers funnel, retention and feature-use questions from them.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.mixpanel.com/docs/what-is-mixpanel
  - https://docs.mixpanel.com/docs/pricing
  - https://mixpanel.com/pricing/
  - https://docs.mixpanel.com/docs/tracking-methods/autocapture
  - https://docs.mixpanel.com/docs/privacy/gdpr-compliance
  - https://docs.mixpanel.com/docs/features/sessions
  - https://docs.mixpanel.com/docs/cohort-sync/integrations/google-ads
---

Mixpanel answers questions about what people do inside a product: which features they use, where they drop out of a sign-up flow, and whether they come back next week. It is hosted only, by Mixpanel, Inc., in the US, the EU or India. There is a free plan; paid plans are priced by events per month.

## How it works

1. You create a **project** and copy its **project token**.
2. You add an SDK (web, iOS, Android, React Native, Flutter, or a server library) or send events to the HTTP API.
3. Each **event** has a name, a time, a `distinct_id` for the person, and **properties** such as `plan` or `price`. The web SDK can also capture page views and clicks on its own, if you turn on [Autocapture](doc:mixpanel/setup/track-events#autocapture).
4. When someone logs in you call `identify()`, and Mixpanel joins their anonymous and logged-in activity into one user.
5. Reports (Insights, Funnels, Retention, Flows) are calculated when you run them, from the raw events.

Sessions are not stored. Mixpanel works them out at query time, by default ending a session after 30 minutes without an event.

## Words you will meet

| Word | Meaning |
|---|---|
| Event | One thing a person did, such as `Sign Up` |
| Property | A detail on an event (event property) or on a person (user property) |
| Super property | A property the SDK adds to every event from that browser or device |
| `distinct_id` | The ID Mixpanel counts as one person |
| User profile | Stored, current properties for one person, such as email or plan |
| Lexicon | The project's dictionary of events and properties, where you describe, hide or drop them |
| Cohort | A saved group of users defined by what they did or who they are |

## Who it suits

- Software and app teams who want to know which features keep users, not which ads bring visitors.
- Teams that will name and send their own events. Mixpanel is most useful when tracking was planned.
- B2B products, with the paid Group Analytics add-on, which reports by company as well as by person.

## When to use something else

- **You mainly need ad reporting that feeds bidding.** Mixpanel records UTM tags and click IDs and can send cohorts to Google Ads or Meta as audiences, but its documentation describes no conversion upload for bidding. Google Analytics or the ad platform's own pixel does that.
- **Data must stay on your own servers.** Mixpanel cannot be self-hosted.
- **You need more than two years of event history.** Events older than [[fact:mixpanel#event_retention]] are deleted unless you agree a custom period or [export them](doc:mixpanel/admin/data-retention).
- **You will not plan events.** Autocapture gives page views and clicks, but funnels on raw clicks are hard to read and add to the event bill.

## What surprises people

- The bill counts events across all projects in the organization, including development projects.
- Events sent through the browser SDK older than [[fact:mixpanel#track_window]] are refused. History must go through the [import API](doc:mixpanel/setup/server-side).
- EU and India projects only accept data sent to their own host. Data sent to the default US host is dropped.
- Names are case sensitive. `Sign Up` and `sign up` are two events.

Start with [what it costs](doc:mixpanel/admin/plans), then [install the SDK](doc:mixpanel/setup/install).
