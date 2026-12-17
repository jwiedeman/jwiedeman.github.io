---
title: Track events and goals
summary: Record clicks and other interactions with trackEvent (category, action, name, value), and count conversions with goals, which match a URL, an event or a trackGoal call.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.matomo.org/guides/tracking-javascript-guide
  - https://developer.matomo.org/api-reference/tracking-api
  - https://matomo.org/guide/reports/event-tracking/
  - https://matomo.org/faq/reports/create-a-goal-in-matomo/
  - https://github.com/matomo-org/matomo/blob/6.x-dev/js/piwik.js
  - https://github.com/matomo-org/matomo/blob/6.x-dev/core/Tracker/GoalManager.php
order: 3
---

Out of the box, the tracking code records page views, and with `enableLinkTracking` also clicks on outbound links and on links to files (downloads). Everything else is either an **event** or a **goal**.

## Events

An event has four fields. Category and action are required.

| Field | Example | Notes |
|---|---|---|
| Category | `Video` | Groups related events |
| Action | `Play` | What happened |
| Name | `Intro tour` | Optional label |
| Value | `42` | Optional number; Matomo sums and averages it |

```js
_paq.push(['trackEvent', 'Video', 'Play', 'Intro tour']);
_paq.push(['trackEvent', 'Form', 'Submit', 'Newsletter', 1]);
```

Leading and trailing spaces are trimmed, and a category or action that is empty after trimming is rejected. The value must be a number, not a string such as `"42 EUR"`.

Events appear under **Behaviour → Events**, where you can switch between category, action and name as the main view. Events do not count as page views, but each one is an action in the visit.

### With Tag Manager

In Matomo Tag Manager, create a **Matomo Analytics** tag with **Tracking type: Event**, fill the fields from variables, and attach a trigger such as **All Elements Click** or **Custom Event**. A Custom Event trigger fires on a data layer push:

```js
window._mtm = window._mtm || [];
_mtm.push({'event': 'newsletter_signup', 'formName': 'footer'});
```

See [Tag Manager and the data layer](doc:matomo/setup/data-layer).

## Goals

A goal is a conversion you define on the website: **Goals → Manage Goals → Add a new goal**. It can be triggered when:

| Trigger | Use it for |
|---|---|
| A visited URL matches (contains, exact, or regular expression) | Thank-you pages |
| A page title matches | Sites whose URLs carry no meaning |
| An event matches its category, action or name | Button clicks and form submissions you already track as events |
| A file is downloaded or an external link is clicked | Brochure downloads, partner links |
| Time spent on the site passes a threshold | Engagement goals |
| Manually, from code | Anything else |

Each match can be case-sensitive or not. By default a goal converts once per visit; you can allow several. A goal can carry a fixed revenue, which is optional and can be an estimate such as the average value of a lead. You need the Write role to create goals. To trigger one from code with a revenue that changes:

```js
_paq.push(['trackGoal', 3, 49.90]);
```

Here `3` is the goal ID from the Manage Goals list. The tracker records conversions as hits arrive, so a goal counts only from the moment it is created. A new goal does not convert past visits.

Goal ID 0 is reserved for ecommerce orders and carts; see [ecommerce](doc:matomo/setup/ecommerce).

## Site search

If your search results page has the keyword in the URL (`?q=` or similar), list the parameter in the website settings under **Site search** and Matomo reports searches with no code. Otherwise call it yourself on the results page instead of `trackPageView`:

```js
_paq.push(['trackSiteSearch', 'blue shoes', 'Products', 12]);
```

The third argument is the number of results. Sending `0` puts the keyword in the "no result" report, which is often the most useful one.

## Content impressions

Content tracking counts how often a banner or teaser was shown and clicked. Mark the element with `data-track-content` and optional `data-content-name` and `data-content-piece` attributes, then call `trackAllContentImpressions` or `trackVisibleContentImpressions`. The second counts only blocks that were actually scrolled into view.

## Time on page

`_paq.push(['enableHeartBeatTimer'])` sends a short ping when a visitor leaves or switches away from the page after being active, so the last page of a visit gets a duration. Without it, a one-page visit has a recorded time of zero. In Matomo 6 the ping also improves the per-page time-on-page figure. The default minimum is 15 seconds between requests.

## Mistakes that cost data

- **Calling events before the tracker is configured.** Push events after `setSiteId` and `setTrackerUrl`, which the standard snippet already does.
- **High-cardinality names.** Putting a user ID or full URL in the event name fills the report with one-row entries and triggers the [row limit](doc:matomo/reference/limits), after which entries are grouped as "Others".
- **Using events where a goal is needed.** Events show counts but not conversion rates or attribution. Create a goal that matches the event.
