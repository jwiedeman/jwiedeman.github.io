---
title: Consent and restricted data
summary: Hold the pixel with fbq('consent', 'revoke') until a visitor agrees, flag US state privacy requests with Limited Data Use, and expect Meta to block some events from health and finance advertisers.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.facebook.com/docs/meta-pixel/implementation/gdpr/
  - https://developers.facebook.com/docs/meta-pixel/implementation/data-processing-options/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/server-event/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api/
  - https://developers.facebook.com/docs/meta-pixel/implementation/conversion-tracking/
  - https://marketingbrew.com/stories/2024/12/09/meta-plans-crackdown-on-health-related-user-data
order: 8
---

Meta's tools do not show a consent banner, do not read one by themselves, and leave compliance to the advertiser. You supply the banner and tell the pixel and your server what the visitor chose.

## Hold the pixel until consent

```js
fbq('consent', 'revoke');   // before init, on every page
fbq('init', 'PIXEL_ID');
fbq('track', 'PageView');

// later, when the visitor accepts:
fbq('consent', 'grant');
```

While revoked, the pixel sends nothing to Meta. Meta says to call revoke on every page, before `init`; on later pages, call `grant` straight after it if the visitor has already agreed. Meta does not say whether events called while revoked are sent once `grant` runs, so decide that by testing. This follows Meta's documented API and was not tested against a live dataset; check in Test events that nothing is sent before acceptance.

A consent tool with a Meta template, or a tag manager rule that loads the pixel only after consent, does the same job. Pick one method.

The Conversions API has no consent flag for this. If the visitor refused, do not send their events from the server.

## What the pixel sends

Meta lists: HTTP headers (including IP address, browser and page address), the pixel ID and Facebook cookies, button click data and labels, field names from forms (not values, unless you send them through advanced matching), and any parameters you add. Your privacy notice should cover these.

## Limited Data Use (US states)

Limited Data Use tells Meta to process an event as a service provider under its state-specific terms. It applies to people in certain US states, and Meta warns it reduces retargeting and measurement. The pixel call goes before `init`:

```js
fbq('dataProcessingOptions', ['LDU'], 0, 0);      // Meta geolocates the visitor
fbq('dataProcessingOptions', ['LDU'], 1, 1000);   // United States, California
fbq('dataProcessingOptions', []);                 // explicitly off
```

On the Conversions API, send `data_processing_options`, `data_processing_options_country` and `data_processing_options_state` with each event, using the same values. Meta's documentation of which states qualify dates from 2023; check it before relying on a particular state.

## Restricted categories

- **Custom conversions** whose names or rules suggest a health condition or financial status have been flagged and blocked from new campaigns since September 2025.
- **Health and wellness advertisers** have faced restrictions since early 2025 that can stop lower-funnel events such as purchases from being received or optimized. Meta assigns these restrictions per dataset. The dataset's **Settings** tab in Events Manager shows whether yours is restricted. These details come from press coverage and partner documentation, not from a Meta developer page we could read.

Meta restricts sensitive information in anything you send, and names health conditions and financial status as examples. Page addresses such as `/conditions/diabetes/book-appointment` are sent automatically with every event, so check what your URLs reveal.
