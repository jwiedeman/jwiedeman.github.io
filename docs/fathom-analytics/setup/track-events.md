---
title: Track events
summary: Call fathom.trackEvent('name') for a conversion, optionally with _value in cents; events appear without setup, take their currency from the dashboard, and cannot be renamed or, for now, deleted.
status: proven
checked: 2026-12-22
sources:
  - url: https://usefathom.com/docs/events/overview
    quotes:
      - "Events currently include one required variable (the event name) and supports one optional parameter"
      - "Always make sure that you add the event code after your Fathom script"
      - "You also cannot rename an event once it's been created and fired off to your dashboard"
      - "avoid special characters and emojis"
      - "Event deletion is under maintenance. You cannot delete an event or its data from the dashboard right now."
      - "If you need historical event data removed, contact us."
  - url: https://usefathom.com/changelog/oct2026-goodbye-goal-codes
    quotes:
      - "There's nothing to create first. The event appears on your dashboard as soon as it arrives."
      - "trackGoal keeps working. An old goal code is still recorded under its event name, and from today, any other value you pass to trackGoal is recorded as an event with that name instead of being dropped."
      - "that you had to create in your dashboard before you could track a conversion. We moved away from them in October 2023"
      - "Those eight-character IDs"
  - url: https://usefathom.com/docs/events/link-clicks
    quotes:
      - "The first is to add an onclick to the ahref tag"
      - "document.getElementById('about-us-link').addEventListener('click', () => {"
  - url: https://usefathom.com/docs/events/ecommerce-conversions
    quotes:
      - "That value is in cents, so $1.23 would be 123."
      - "The site default is None until you change it."
  - url: https://usefathom.com/docs/events/overview
    quotes:
      - "At the top of the modal, set Default currency for this site."
      - "Under Individual event currencies, click Add."
      - "Purchase: * matches Purchase: Shirt and Purchase: Hat. It does not match Purchase."
      - "click the currency icon next to expand and search on the Events box"
  - url: https://usefathom.com/docs/events/overview
    quotes:
      - "Go to: Settings > Click on your site name > Locate Event Conversion Formula setting"
      - "By default, the conversion rate is based on Page views: Event completions / total Page views"
      - "If you switch the setting to Site visitors, the formula changes to: Event completions / total People"
  - url: https://usefathom.com/docs/script/firewall
    quotes:
      - "Open Settings, then your site, then Firewall, then Events."
      - "Block drops those names and still collects every other event. Allow collects only the names (and wildcard patterns) on the list."
      - "A tight allow list of exact names will drop those dynamic events."
  - url: https://usefathom.com/docs/events/overview
    quotes:
      - "As of Oct 25, 2023, we no longer support trackGoal for new goals/events."
  - url: https://usefathom.com/pricing
    quotes:
      - "Each custom event counts towards your monthly pageview allowance"
  - url: https://usefathom.com/docs/start/measurement
    quotes:
      - "If they complete an event on the third page, that event is also attributed to Google."
      - "Referrer attribution uses a session-level first-touch model."
  - url: https://cdn.usefathom.com/script.js
    quotes:
      - 'trackEvent:function(name,payload={}){var location=getLocation({})'
  - url: https://usefathom.com/changelog/sep2026-event-api-by-name
    quotes:
      - "It doesn't convert the values you've collected."
  - url: https://usefathom.com/docs/script/script-advanced
    quotes:
      - "Optional: Value (integer), the value is in cents."
order: 2
---

An event is a name and, if you like, a value. There are no properties.[^1] You do not create it in the dashboard first; it appears there when the first one arrives.[^2]

```js
fathom.trackEvent('newsletter signup');
fathom.trackEvent('purchase', { _value: 4990 });   // $49.90, in cents
```

The code has to run after the Fathom script.[^1] Each event uses up one page view of your [monthly allowance](doc:fathom-analytics/admin/plans#what-counts).[^9]

The samples here follow Fathom's documentation and were not run against a live account.

## On clicks

Either put the call in the link's `onclick` or attach a listener once the page has loaded.[^3] The `if` avoids an error for visitors whose blocker removed Fathom, which would stop any later code in the same listener:

```js
window.addEventListener('load', () => {
  document.getElementById('signup-button').addEventListener('click', () => {
    if (window.fathom) fathom.trackEvent('signup click');
  });
});
```

An event takes its page address from the canonical tag, like a page view does, and `data-canonical="false"` changes both.[^11] It is credited to the source that brought the visitor in that day, even if it happens several pages later.[^10]

## Values and currency

`_value` is a whole number of cents.[^13] The code does not send a currency; you choose it in the dashboard, and a site has none until you do.[^4] Click the currency icon on the **Events** box and set **Default currency for this site**. Under **Individual event currencies** you can set one for a single name, or for a family with `*`. `Purchase: *` matches `Purchase: Shirt` but not `Purchase`.[^5]

Changing the currency does not convert the values already collected,[^12] so a shop that sells in two currencies needs an event name for each.

There is no field for an order number either. A reloaded thank-you page records the sale twice, and you have to [prevent that in your own code](doc:concepts/tracking/duplicate-events#send-each-order-once).

## Choose names carefully

You cannot rename an event, and deleting one is "under maintenance" with no date given.[^1] A typo sent once stays in the reports unless you ask support to remove it.[^1] Test on a separate Fathom site, avoid special characters and emoji,[^1] and agree on the names first.

Since there are no properties, details have to go in the name, as in `added to cart: Blue shoe`. Each different name is a separate row, so keep that for lists that stay short.

To stop collecting a name, open the site in Settings, then **Firewall → Events**. **Block** drops the names you list. **Allow** keeps only those you list, which stops bots from inventing events, but it also drops names built from product titles unless you add a wildcard.[^7]

## Conversion rate

The rate is completions divided by page views, which makes it look low on a site where people read many pages. To divide by people instead, open the site in Settings and change **Event Conversion Formula** to **Site visitors**.[^6]

## Old trackGoal calls

Until October 25, 2023, conversions used `fathom.trackGoal()` with an eight-character code made in the dashboard.[^2][^8] Those calls still work, and an old code is recorded under its event's name. Since October 2026 any other value passed to `trackGoal` is recorded as an event with that name, where it used to be dropped.[^2] If strange codes show up as events, look for a forgotten `trackGoal` call.
