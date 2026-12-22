---
title: Track events
summary: Record actions with _gs('event', name, data); each project allows 1,000 event names, every event counts toward the pageview quota, and the data inside an event is not searchable.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.gosquared.com/docs/javascript-tracking-code/track-events/
    quotes:
      - "Popular events are aggregated by name in the Trends dashboard."
      - "Top level event names are searchable/filterable in People."
      - "Custom data to store with the event (can be viewed in People but is not filterable or searchable)"
      - "Each GoSquared project can track up to 1000 custom events. Above this limit, events with new names will be ignored."
      - "_gs('event', 'Event without properties');"
  - url: https://www.gosquared.com/plans/
    quotes:
      - "or triggers an event (e.g. clicks a button you're tracking with event tracking) that'll count towards your monthly pageview quota"
  - url: https://www.gosquared.com/support/articles/609683-event-tracking
    quotes:
      - "Since a direct link would cause your site to unload from the user's browser before triggering the event, we recommend always including the target=\"_blank\" attribute for these links."
      - "<button onclick=\"_gs('event', 'Clicked like button')\">Like</button>"
      - "gs('event', 'Event name', {"
  - url: https://www.gosquared.com/support/articles/1193828-set-up-campaign-tracking-utm
    quotes:
      - "GoSquared automatically tracks the UTM information"
      - "They are grouped by the Campaign Name (utm_campaign)."
      - "Make sure you fill in the Campaign Name and Campaign Source fields for GoSquared tracking to work properly."
      - "This is the utm_campaign that the user clicked on when they viewed your site for the very first time."
  - url: https://www.gosquared.com/support/articles/1647661-can-i-see-my-adwords-data-in-gosquared-
    quotes:
      - "Unfortunately you cannot currently track Adword data in GoSquared."
  - url: https://www.gosquared.com/docs/javascript-tracking-code/track-transactions/
    quotes:
      - "Each transaction requires an ID, which must be unique to that transaction."
      - "it is not possible to remove test transactions from your Ecommerce dashboard"
      - "By default, GoSquared calculates the total revenue and quantity amount from the items in the transaction."
  - url: https://www.gosquared.com/support/articles/1647685-manually-install-ecommerce-transaction-tracking
    quotes:
      - "The Ecommerce dashboard is now only included with our Enterprise Plans. Current Ecommerce customers can continue to use their dashboards with their existing plans."
order: 2
---

```js
_gs('event', 'Upgraded Plan', { plan: 'pro', seats: 5 });
_gs('event', 'Clicked Like');
```

The **name** is what GoSquared reports on. Trends counts events by name, and in Contacts you can filter people by it. The **data** is stored and shown on a person's profile, but cannot be searched or filtered.[^1] Put anything you need to filter by into the name or into a [person property](doc:gosquared/setup/identify-users).

## Limits and cost

- Each project accepts **[[fact:gosquared#name_limit]] event names**. Events with new names after that are ignored,[^1] so never build IDs or values into names.
- Every event uses up the monthly pageview quota, the same as a page view.[^2] A scroll or video event that fires ten times a visit can cost more than the visit.

## Clicks and links

An inline handler is the simplest way:[^3]

```html
<button onclick="_gs('event', 'Clicked Signup Button')">Sign up</button>
```

A link that leaves the page can unload it before the event is sent. GoSquared's answer is to open such links in a new tab:[^3]

```html
<a href="/guide.pdf" target="_blank" onclick="_gs('event', 'Downloaded Guide')">Download</a>
```

If you copy from GoSquared's event article, check the function name: one of its samples calls `gs(` without the underscore.[^3]

## Campaigns

UTM tags on landing page addresses are read without any setup. Now and Trends group visits by `utm_campaign`, so always set it. GoSquared asks for at least the campaign name and source. In Contacts, a profile keeps the campaign from the person's first visit.[^4]

Google Ads data is not available,[^5] so add UTM tags to your ads.

## Transactions

```js
_gs('transaction', 'order-1001', { track: true }, [
  { name: 'Blue shirt', price: 20, quantity: 2 }
]);
```

The ID must be unique to the order. Revenue is added up from the items; to account for a discount, pass `revenue` in the options.[^6]

Check that you can see the result before you build this: the ecommerce dashboard is limited to Enterprise plans and customers who already had it.[^7] Test in a separate project, because test transactions cannot be removed.[^6]

Samples follow GoSquared's documentation; we have not run them.
