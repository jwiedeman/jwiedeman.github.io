---
title: "Track custom events"
summary: "Send events with track(), describe people with identify(), record money with the Revenue class, and tie users to companies with setGroup(). Covers campaigns and page views in single-page apps."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/track-events
    quotes:
      - "amplitude.track(\"Song Played\", {"
      - "This form accepts every field the HTTP V2 API accepts, such as groups, time, app_version, and insert_id."
      - "User properties describe the user and stay attached to every later event until they change."
      - "The SDK silently ignores a second operation on the same key"
      - "Sets the value only if the property has no value yet."
      - "The SDK sends a revenue_amount event"
      - "Amplitude computes revenue as price * quantity unless you call setRevenue()"
      - "Amplitude converts revenue to your project's currency only when you set currency."
      - "setPrice() accepts negative values, for example for a refund."
      - "Group analytics requires the Accounts add-on."
      - "The assignment persists on the user like a user property."
      - "Passing user_id or device_id to identify() also calls setUserId() or setDeviceId()"
      - "wait for the promise first"
  - url: https://amplitude.com/docs/data/limits-and-quotas
    quotes:
      - "Event types: 2,000. Event properties: 2,000."
  - url: https://amplitude.com/docs/data/user-properties-and-events
    quotes:
      - "Amplitude doesn't apply user property updates retroactively, and older values remain in your historical data."
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/autocapture
    quotes:
      - "The SDK reads these parameters: utm_source, utm_medium, utm_campaign, utm_term, utm_content, utm_id, referrer, referring_domain, dclid, fbclid, gbraid, gclid"
      - "The identify also unsets campaign fields that the new campaign doesn't have"
      - "the default changed to both methods in 2.45.0"
      - "Adds the current page's campaign parameters to the event properties of every event."
      - "Setting it replaces the default, so include your own domain."
      - "userProperty tracking reads the campaign only during init()."
      - "later events have no utm_source, but they keep the original referrer"
      - "Initialize the SDK before your router rewrites the URL"
      - "The default sends a page view on any change to the URL, including the query string and hash."
      - "starting in version 2.49.0, history.replaceState()"
      - "so the page view records the previous page's title"
      - "Page views you track yourself don't include [Amplitude] Page Counter or [Amplitude] Page View ID."
      - "A multi-step form that updates in place without changing the URL produces one page view."
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/reference
    quotes:
      - "Before and enrichment plugins return the event, possibly changed, or null to drop it."
      - "Plugins added before init() install before the built-in autocapture plugins, so they run first."
order: 3
---

To send a custom event to Amplitude, call `amplitude.track()` with an event name and an object of properties.[^1]

## Send an event

```javascript
amplitude.track("Song Played", { genre: "jazz", source: "playlist" });
```

Keep event names few and put the variations in properties. A project holds [2,000 of each](doc:amplitude/reference/limits) by default,[^2] and a name built from an ID, such as `Viewed Product 1842`, uses them up.

To set the time, an `insert_id` or another field, pass an object: `amplitude.track({ event_type: "Song Played", event_properties: { genre: "jazz" }, insert_id: "play-8f2c" })`.[^1]

If your code leaves the page right after an important event, wait for it: `await amplitude.track("Checkout Started").promise`.[^1]

## Describe the person

```javascript
const id = new amplitude.Identify()
  .set("plan", "pro")
  .setOnce("first_plan", "free")
  .add("logins", 1);
amplitude.identify(id);
```

User properties go on every later event until they change.[^1] They are never applied to past events,[^3] so set the property before you send the event that needs it.

Use each property once per `Identify` object. A second operation on the same one is ignored without a message. Passing a `user_id` to `identify()` also changes the user for everything that follows.[^1]

## Revenue

```javascript
const purchase = new amplitude.Revenue()
  .setProductId("pro-annual")
  .setPrice(120)
  .setQuantity(1)
  .setRevenueType("subscription")
  .setCurrency("USD");
amplitude.revenue(purchase);
```

This sends one `revenue_amount` event. Revenue is price times quantity, unless you give a total with `setRevenue()`. Without `setCurrency()` nothing is converted, so always set it if you sell in more than one currency. For a refund, use a negative price.[^1]

These samples follow Amplitude's reference and were not run.

## Companies

`amplitude.setGroup("company", "Acme Inc")` ties the user to a group, and later events carry it. Reports by group need the paid Accounts add-on.[^1]

## Campaigns and click IDs

The SDK reads the five usual `utm_` parameters, `utm_id`, the referrer, and the click IDs of the large ad platforms, among them `gclid`, `gbraid`, `fbclid` and `msclkid`. Since version 2.45.0 it records them in two ways at once:[^4]

| | On the user | On each event |
|---|---|---|
| Holds | The latest campaign, and the first in `initial_*` properties | The campaign of the current page |
| Good for | First-touch and last-touch reports | Multi-touch reports |
| In a single-page app | Read once, at `init()` | Replaced at each navigation |

A new campaign clears the fields it does not have. After an email visit with only `utm_source`, the old `utm_campaign` is gone, not left over.[^4]

Your own domain does not count as a referrer. If you set `excludeReferrers`, for example to leave out a payment provider, you replace that default, so list your own domain as well.[^4]

In a single-page app, call `init()` before the router changes the address. After the visitor moves to a page without the parameters, later events have no `utm_source` but still show the first referrer.[^4] Use the user properties for "where did this person come from".

## Page views in single-page apps

The SDK sends `[Amplitude] Page Viewed` on load and whenever the address changes. Three things go wrong:[^4]

- **Too many views.** Any change counts, even to a filter in the query string. Set `pageViews: { trackHistoryChanges: "pathOnly" }`. From version 2.49.0, `replaceState()` counts as well, so an SDK update alone can raise the number.
- **The wrong title.** Many routers set the title after the address, so the view carries the title of the page before. Set `pageViews: false` and send the view from your router. You lose the page counter and the page view ID.
- **Too few views.** A form with several steps on one address is one view. Track the steps as events.

## Change or drop an event

A plugin sees each event before it is sent. Return the event to keep it, or `null` to drop it.[^5]

```javascript
amplitude.add({
  name: "remove-email",
  execute: async (event) => {
    if (event.event_properties) delete event.event_properties.email;
    return event;
  },
});
```

Use one to keep personal data in the browser. A plugin added before `init()` runs before the automatic ones,[^5] so it does not see the page address they add to your events. To strip an address, add the plugin after `init()`, and check the result in the Network tab. The automatic events are in the [event reference](doc:amplitude/reference/events).
