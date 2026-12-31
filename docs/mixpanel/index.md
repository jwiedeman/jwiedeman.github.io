---
title: Mixpanel
summary: Hosted product analytics that records named events against a user ID and answers funnel, retention and feature-use questions from them.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.mixpanel.com/docs/what-is-mixpanel
    quotes:
      - 'events sent from your web, mobile, or server code by the Mixpanel SDKs'
      - 'measure usage in Insights, conversion in Funnels, paths in Flows, and return visits in Retention'
  - url: https://docs.mixpanel.com/docs/privacy/eu-residency
    quotes:
      - 'By default, Mixpanel stores user data on its US Servers via the Google Cloud Platform.'
      - 'No data will be ingested into your EU Data Residency project unless your implementation sends data to the EU Ingestion URL.'
  - url: https://docs.mixpanel.com/docs/privacy/in-residency
    quotes:
      - 'option to process and store your customers'' personal data in India'
      - 'No data will be ingested to your India data residency project unless your SDK is sending data to the India URL endpoint.'
  - url: https://docs.mixpanel.com/docs/pricing
    quotes:
      - 'calculates the amount you are charged based on the number of events across all projects in your organization'
      - 'There are three event-based billing plans to choose from: Free, Growth, and Enterprise.'
  - url: https://docs.mixpanel.com/docs/data-structure/events-and-properties
    quotes:
      - 'All events should have an Event Name, a Timestamp of when that event has occurred, and a Distinct ID'
      - 'Mixpanel strings are case-sensitive; sign_up_completed and Sign_Up_Completed are considered two separate events.'
      - 'we will automatically include them with all events sent'
  - url: https://docs.mixpanel.com/docs/features/sessions
    quotes:
      - 'ends when the user is inactive for some period of time (default: 30 minutes)'
      - 'Since Mixpanel computes sessions dynamically at query, you can change this definition at any time and it will apply historically.'
  - url: https://docs.mixpanel.com/docs/tracking-methods/id-management/identifying-users-simplified
    quotes:
      - 'Mixpanel will retroactively set the $user_id on any prior events with the user''s $device_id so that both event streams are joined.'
  - url: https://docs.mixpanel.com/docs/data-governance/lexicon
    quotes:
      - 'Lexicon is a data dictionary that stores descriptions of events and their properties.'
      - 'Cohorts are groups of users that share a certain set of properties or who perform a similar sequence of events.'
  - url: https://docs.mixpanel.com/docs/cohort-sync/integrations/google-ads
    quotes:
      - 'Mixpanel sends Google Ads a static export of users who currently qualify for the cohort'
  - url: https://docs.mixpanel.com/docs/privacy/gdpr-compliance
    quotes:
      - 'Events are automatically deleted after 2* years on an ongoing basis from all projects.'
      - 'If your project was created prior to September 1, 2025 the retention period is 5 years'
  - url: https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
    quotes:
      - 'Events older than 5 days will not be ingested.'
      - 'the Javascript SDK can autocapture events when you enable it'
  - url: https://docs.mixpanel.com/docs/data-structure/group-analytics
    quotes:
      - 'Customers on an Enterprise or Growth plan can access Group Analytics as an add-on package.'
      - 'Group Analytics allows you to uniquely count events by an alternative identifier, such as company ID'
  - url: https://docs.mixpanel.com/docs/tracking-methods/choosing-the-right-method
    quotes:
      - 'We recommend tracking everything you possibly can via your servers, and only supplementing that with client-side tracking when necessary.'
---

Mixpanel is a hosted product analytics tool. It answers questions about what people do inside a product: which features they use, where they drop out of a sign-up flow, and whether they come back next week. Mixpanel hosts it, in the US, the EU or India.[^2][^3] There is a free plan, and the paid plans are priced by the number of events.[^4]

## How it works

1. You create a **project** and copy its **project token**.
2. You add an SDK to your site, app or server, which sends events.[^1] The web SDK can also capture page views and clicks on its own, if you turn on [Autocapture](doc:mixpanel/setup/track-events#autocapture).[^11]
3. Each **event** has a name, a time and a `distinct_id` for the person,[^5] plus **properties** such as `plan` or `price`.
4. When someone logs in you call `identify()`, and Mixpanel joins their anonymous events on that device to the user, including the earlier ones.[^7]
5. You build reports: Insights for usage, Funnels for conversion, Flows for paths and Retention for return visits.[^1]

Sessions are not something you send. Mixpanel works them out when a report runs, by default ending one after 30 minutes without an event. Changing the definition therefore changes past numbers too.[^6]

## Words you will meet

| Word | Meaning |
|---|---|
| Event | One thing a person did, such as `Sign Up` |
| Property | A detail on an event (event property) or on a person (user property) |
| Super property | A property you register once, which the SDK then adds to every event[^5] |
| `distinct_id` | The ID Mixpanel counts as one person |
| Lexicon | The project's dictionary of events and properties, where you describe, hide or block them[^8] |
| Cohort | A saved group of users defined by what they did or who they are[^8] |

## Who it suits

- Software and app teams who want to know which features keep users, not which ads bring visitors.
- Teams that will name and send their own events, preferably from a server. Mixpanel itself advises tracking everything you can from your servers and using the browser only to fill gaps.[^13]
- B2B products. The paid Group Analytics add-on counts by company as well as by person.[^12]

## When to use something else

- **You mainly need to feed conversions back to ad platforms.** The Google Ads integration sends cohorts, which arrive as audiences.[^9] That is not a replacement for the ad platform's own conversion tag.
- **Data must stay on your own servers.** Projects live in one of Mixpanel's three regions.[^2][^3]
- **You need a long event history.** Events are kept for [[fact:mixpanel#event_retention]], counted from the event's date.[^10] Older ones are gone unless you [exported them](doc:mixpanel/admin/data-retention).
- **You will not plan events.** Autocapture gives page views and clicks, but funnels built on raw clicks are hard to read and add to the event bill.

## What surprises people

- The bill counts events across all projects in the organization, including development projects.[^4]
- Events older than [[fact:mixpanel#track_window]] are refused when sent through the browser SDK.[^11] History must go through the [import API](doc:mixpanel/setup/server-side).
- EU and India projects only accept data sent to their own host.[^2][^3]
- Names are case sensitive. `Sign Up` and `sign up` are two events.[^5]

Start with [what it costs](doc:mixpanel/admin/plans), then [install the SDK](doc:mixpanel/setup/install).
