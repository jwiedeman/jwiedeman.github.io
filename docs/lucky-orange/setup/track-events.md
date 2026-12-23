---
title: Track events
summary: Lucky Orange records rage clicks, U-turns, form submissions and other events by itself; add your own in Analytics → Events → Manager by page or element, or send them with LO.events.track(name, metadata).
status: proven
checked: 2026-12-22
sources:
  - url: https://help-preview.luckyorange.com/article/319-how-to-set-up-events-and-key-events
    quotes:
      - "If you set an event as a Primary or Secondary Conversion, you can also add a monetary value to the event."
      - "Quickly view and filter Dynamic Heatmaps, Form Analytics and Session Recordings Trigger Surveys, Chat Invites and Announcements"
      - "A Rage Click occurs when a user makes three or more clicks on the same element or within a 50-pixel radius within one second."
      - "goes to a different page and then return to the original page within 10 seconds"
      - "A visitor started to interact with a form on your website and left before submitting"
      - "Navigate to Analytics from the left navigation Click on Events and select Manager Click on the purple Add New Event button"
      - "Anyone who is an Account Owner or has Admin or Creator permissions can create them using our Event Manager."
      - "Contains: Paste part of a link into the field"
      - "Click on the element or group of elements of your choice."
      - "We automatically mark the following events as Key Events and they cannot be turned off: Rage clicks Form submitted"
      - "Key Events will also display in the Key Events column in the list of Session Recordings"
      - "You are only allowed to have one Primary Conversion Event but you can designate multiple events as Secondary Conversion Events."
      - "This allows Discovery to provide analysis on how your conversions are trending. It also populates the Visit Value column"
      - "It will ONLY show events that have triggered before."
      - "Create Funnels based on those events"
      - "Visitor clicked on any element on your page."
      - "Visitor landed on a webpage"
  - url: https://developers.luckyorange.com/libraries/browser
    quotes:
      - "LO.$internal.ready('events').then(function() {"
      - "If you are using GTM to place the code you will need use ES5 syntax"
      - "you are likely to see errors such as \"LO is not defined\""
      - "Events require a name and, optionally, can take in any arbitrary metadata"
      - "LO.events.track('Account Created', { acceptedTerms: true })"
  - url: https://help-preview.luckyorange.com/article/540-2026-product-updates
    quotes:
      - "NEW: U-Turn event - 9/9/26"
      - "Shopify merchants will also see the ordered, cart item added and checkout started events"
      - "Repeated clicks on image carousels and incrementer buttons are now excluded."
order: 5
---

Events let you filter recordings, heatmaps and form reports, trigger surveys, chat invites and announcements, and build funnels.[^1] There are three kinds.

## Recorded automatically

These include page views, clicks, rage clicks, form submissions and abandoned forms. Two have exact definitions worth knowing when you read a report:[^1]

- **Rage click:** three or more clicks on one element, or within 50 pixels, in one second. Carousels and quantity buttons have been left out since May 2026,[^3] so counts from before then run higher.
- **U-turn:** the visitor goes to another page and comes back within 10 seconds. It was added in September 2026,[^3] so it has no earlier history.

## Set up without code

An Account Owner, Admin or Creator can do this:[^1]

1. Open **Analytics → Events → Manager** and click **Add New Event**.
2. Choose **Page Visit** for a URL, or **Element Interaction** for a click on something.
3. Name the event. For a page, use **Contains** to match part of the address, such as `utm_source=facebook`. For an element, click it in the preview of your site.
4. Save.

The manager lists only events that have fired at least once.[^1] If a new event is missing, trigger it yourself before you look for a fault.

## Send from code

```js
window.LOQ = window.LOQ || [];
window.LOQ.push(['ready', function (LO) {
  LO.$internal.ready('events').then(function () {
    LO.events.track('Account Created', { acceptedTerms: true });
  });
}]);
```

The name is required; the metadata object is optional and can hold anything. Keep both `ready` steps. Without them you are likely to get "LO is not defined", because your code ran before the script. The developer guide shows this form for Google Tag Manager, which needs ES5 syntax.[^2] We have not run it against a live site.

To send events from your own server, see [Identify visitors](doc:lucky-orange/setup/user-id#from-your-server).

## Key and conversion events

A **Key Event** appears in its own column in the list of recordings. Rage clicks and form submissions always do, and you cannot turn them off.[^1] Shopify stores also get orders, items added to the cart and checkouts started.[^3]

You can mark one **Primary Conversion Event** and any number of **Secondary Conversion Events**, and give each a money value if you want one. The primary one feeds Discovery's conversion analysis and the Visit Value column.[^1]

Old `_loq` tags may not carry over; see [Moving old code](doc:lucky-orange/history/timeline#moving-old-code).
