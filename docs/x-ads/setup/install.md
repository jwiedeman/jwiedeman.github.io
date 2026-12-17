---
title: Install the pixel
summary: Add an X Pixel event source in Events Manager, put its base code on every page, then create an event for each conversion and check it with X Pixel Helper.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.x.com/x-ads-api/measurement/web-conversions
  - https://docs.x.com/x-ads-api/measurement/gtm-server-side
  - https://help.x.com/en/business-and-advertising/conversion-tracking-for-websites
  - https://business.x.com/en/help/troubleshooting/faqs-about-pixels
  - https://docs.tealium.com/client-side-tags/x-pixel-tag/
order: 1
---

## 1. Create the pixel

1. Sign in at ads.x.com and open [[fact:x-ads#events_manager_path]].
2. If **X Pixel** is not in the left menu, click **Add event source**. The new source's ID is your **pixel ID**.

## 2. Add the base code

Use one of these, not both.

- **Google Tag Manager or another tag manager:** use the X Pixel template with your pixel ID, firing on all pages.
- **Code:** copy the base code from Events Manager and paste it into the `<head>` of every page.

The base code defines a `twq` function, loads `https://static.ads-twitter.com/uwt.js`, and ends with a config call carrying your ID:

```js
twq('config', 'PIXEL_ID');
```

Copy X's own snippet rather than retyping one. Event code cannot work unless the base code has run first on the same page.

## 3. Create events

The base code on its own records page visits. For each conversion:

1. In the X Pixel source, click **Add events**.
2. Choose the event type, name it, and set its [attribution windows](doc:x-ads/use/attribution).
3. Choose how to install it: with the pixel, or with the Conversion API.
4. Save. The event gets an **event ID** like `tw-xxxxx-yyyyy`.

Then fire it from the page; see [track events](doc:x-ads/setup/track-events). An event that both the pixel and the Conversion API will send must be one event, used by both, or deduplication cannot work.

## 4. Check it

Install the **X Pixel Helper** extension for Chrome, open your site and confirm the base code and events fire. Warnings in the helper point to X's advanced troubleshooting steps. In Events Manager, an event's status updates after it receives activity.

## Cookies

The pixel can set a first-party `_twpid` cookie, and stores the click ID in `_twclid` when first-party cookies are on. See [attribution](doc:x-ads/use/attribution#the-click-id).
