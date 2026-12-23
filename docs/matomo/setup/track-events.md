---
title: Track events and goals
summary: Record clicks and other interactions with trackEvent (category, action, name, value), and count conversions with goals, which match a URL, an event or a trackGoal call.
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.matomo.org/guides/tracking-javascript-guide
    quotes:
      - 'By default, the Matomo tracking code enables clicks and download tracking.'
      - 'you must remove the call to the enableLinkTracking() function'
      - 'you would call instead matomoTracker.trackSiteSearch(keyword, category, searchCount) function'
      - 'a visit containing only one page view has a visit duration of 0 seconds'
      - 'It sends heartbeat pings when visitors leave a page or switch focus away'
      - 'only if at least 15 seconds have passed since the previous tracking request'
      - 'The Avg. time on page metric in Behaviour > Pages, by including page-view duration recorded through heartbeat pings.'
      - 'In Matomo 6, the Heartbeat Timer improves both visit duration and time on page accuracy.'
  - url: https://developer.matomo.org/api-reference/tracking-api
    quotes:
      - 'e_c - The event category. Must not be empty.'
      - 'e_a - The event action. Must not be empty.'
      - 'Must be a float or integer value (numeric), not a string.'
      - 'Trailing and leading whitespaces will be trimmed from parameter values for e_c, e_a and e_n.'
      - 'When keywords are tracked with &search_count=0 they will appear in the "No Result Search Keyword" report.'
  - url: https://matomo.org/faq/reports/get-insights-and-improve-your-site-with-events-report/
    quotes:
      - 'The Event Value is the sum of all Event Values of each event type.'
      - 'you will also see an average, minimum and maximum Event Value column'
  - url: https://matomo.org/faq/reports/when-not-to-use-events-and-what-to-use-instead-of-events/
    quotes:
      - 'If you want to track clicks on links to external websites, then you should explore the outlink analytics feature'
      - 'If you want to track file downloads, check out the downloads report'
  - url: https://github.com/matomo-org/tag-manager/blob/537b43a67a796dc52cae60593da585a39c3e18c7/Template/Tag/MatomoTag.php
    quotes:
      - "$this->makeSetting('eventCategory', ''"
      - "$this->makeSetting('eventAction', ''"
      - "$this->makeSetting('goalCustomRevenue', ''"
  - url: https://matomo.org/faq/reports/create-a-goal-in-matomo/
    quotes:
      - 'visit the Goals section in Matomo and open Manage Goals'
      - 'you need to make sure that you have Write permissions'
      - 'Visit a given URL (page or group of pages)'
      - 'Visit a given Page Title'
      - 'Send an event'
      - 'Download a file'
      - 'Click on a Link to an external website'
      - 'Stay for a certain amount of time'
      - 'By default, each Goal can only be counted once per visit.'
      - 'so you can decide if you would like your trigger to be case sensitive'
      - 'This doesn’t have to be an exact value'
  - url: https://matomo.org/faq/reports/manually-trigger-goals-in-matomo/
    quotes:
      - 'You can find your Goal IDs for manual configuration in the first column of the table shown on the Manage Goals section'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/core/Tracker/GoalManager.php
    quotes:
      - 'Look at the URL or Page Title and sees if it matches any existing Goal definition'
      - "array('event_action', 'event_name', 'event_category')"
      - 'public const IDGOAL_ORDER = 0;'
  - url: https://matomo.org/faq/reports/enable-site-search-tracking-for-your-website/
    quotes:
      - 'q, query, s, search, searchword, k, keyword, keywords'
      - 'Navigate to Administration > Websites > Manage.'
      - 'leave the checkbox unticked (disabled)'
      - 'In the Query parameter field, enter the name(s) of the keyword parameters'
      - 'they will override the global defaults for that website'
  - url: https://matomo.org/faq/reports/tracking-site-search-keywords/
    quotes:
      - 'the only way to track the number of search results on the page is to edit the JavaScript code'
      - 'Site Search actions do not count as pageviews'
  - url: https://developer.matomo.org/guides/content-tracking
    quotes:
      - 'You can use either the attribute data-track-content or the CSS class matomoTrackContent.'
      - "_paq.push(['trackVisibleContentImpressions']);"
      - 'data-track-content data-content-name="My Product Name" data-content-piece="Buy now"'
  - url: https://developer.matomo.org/api-reference/tracking-javascript
    quotes:
      - 'It tracks an impression only if a content block is actually visible.'
      - 'trackGoal( idGoal, [customRevenue]); - Log a conversion for the numeric goal ID'
order: 3
---

The standard tracking code records page views and, through its `enableLinkTracking` line, clicks on outbound links and downloads.[^1] Those have their own reports, so do not send them as events too.[^4] Everything else is either an **event** or a **goal**.

## Events

An event has four fields. Category and action are required.[^2]

| Field | Example | Notes |
|---|---|---|
| Category | `Video` | Groups related events |
| Action | `Play` | What happened |
| Name | `Intro tour` | Optional label |
| Value | `42` | Optional number; Matomo shows its sum, average, minimum and maximum[^3] |

```js
_paq.push(['trackEvent', 'Video', 'Play', 'Intro tour']);
_paq.push(['trackEvent', 'Form', 'Submit', 'Newsletter', 1]);
```

Leading and trailing spaces are trimmed, and a category or action that is empty after trimming is invalid. The value must be a number, not a string such as `"42 EUR"`.[^2]

### With Tag Manager

In Matomo Tag Manager, create a **Matomo Analytics** tag, set its tracking type to event, and fill in the category and action.[^5] Then attach a trigger such as **All Elements Click** or **Custom Event**. A Custom Event trigger fires on a data layer push:

```js
window._mtm = window._mtm || [];
_mtm.push({'event': 'newsletter_signup', 'formName': 'footer'});
```

See [Tag Manager and the data layer](doc:matomo/setup/data-layer).

## Goals

A goal is a conversion you define on the website, under **Goals → Manage Goals**. You need the Write role. It can be triggered when:[^6]

| Trigger | Use it for |
|---|---|
| A visited URL contains, equals or matches a pattern | Thank-you pages |
| A page title matches | Sites whose URLs carry no meaning |
| An event is sent, matched on category, action or name[^8] | Clicks and form submissions you already track as events |
| A file is downloaded or an external link is clicked | Brochure downloads, partner links |
| The visitor stays for a certain time | Engagement goals |
| Your code says so | Anything else |

Text matches can be case-sensitive or not. By default a goal converts once per visit; you can allow several. A goal can carry a fixed revenue, which may be an estimate such as the average value of a lead.[^6] To trigger one from code with a revenue that changes:[^12]

```js
_paq.push(['trackGoal', 3, 49.90]);
```

Here `3` is the goal ID, from the first column of the Manage Goals table.[^7]

Matomo compares each hit, as it arrives, with the goals that exist at that moment.[^8] Create a goal before the campaign it should measure, not after.

Goal ID 0 is reserved for ecommerce orders;[^8] see [ecommerce](doc:matomo/setup/ecommerce).

## Site search

If your search results page has the keyword in the URL, Matomo may already be recording searches: it recognizes `q`, `query`, `s`, `search`, `searchword`, `k`, `keyword` and `keywords`. For any other name, edit the website in [[fact:matomo#websites_path]], untick **Use default Site Search parameters** in the Site Search section and enter the name under **Query parameter**. Your list replaces the defaults for that site.[^9]

If the keyword is not in the URL, call this on the results page instead of `trackPageView`:[^1]

```js
_paq.push(['trackSiteSearch', 'blue shoes', 'Products', 12]);
```

The third argument is the number of results. Sending `0` puts the keyword in the "no result" report,[^2] which is often the most useful one. URL detection alone never fills that report, because the count has to come from your code.[^10] Either way, a search does not count as a page view.[^10]

## Content impressions

Content tracking counts how often a banner or teaser was shown and clicked. Mark the element with `data-track-content` and, optionally, `data-content-name` and `data-content-piece`. Then call `trackAllContentImpressions` or `trackVisibleContentImpressions` after `trackPageView`.[^11] The second counts a block only if it is actually visible.[^12]

## Time on page

Without help, a visit with one page view has a recorded duration of zero. `_paq.push(['enableHeartBeatTimer'])` sends a ping when the visitor leaves the page or switches away, if at least 15 seconds have passed since the last request. In Matomo 6 the ping also improves the average time on page.[^1]

## Mistakes that cost data

- **Unique values in the event name.** A user ID or full URL there fills the report with one-row entries until it hits the [row limit](doc:matomo/reference/limits), after which the rest are grouped as "Others".
- **Using events where a goal is needed.** Goals are what Matomo reports as conversions. Create a goal that matches the event.
