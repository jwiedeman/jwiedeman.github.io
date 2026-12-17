---
title: Consent and opt-outs
summary: Reddit has a Limited Data Use flag for visitors who opted out of data sharing, a switch to stop first-party cookies, and no built-in consent hold, so block the pixel yourself where consent is required.
status: reviewed
checked: 2026-12-16
sources:
  - https://business.reddithelp.com/articles/Knowledge/Limited-Data-Use
  - https://business.reddithelp.com/articles/Knowledge/Opt-out-of-first-party-cookies
  - https://business.reddithelp.com/articles/Knowledge/automated-advanced-matching
  - https://ads-api.reddit.com/docs/v3/guides/programs/capi/direct-integration
  - https://ads-api.reddit.com/docs/v3/guides/programs/data-deletion
order: 4
---

Reddit leaves consent to the advertiser: you must get any consent the law requires, respect opt-outs, and work out where each visitor is. Reddit gives you two tools, neither of which is a consent banner integration.

## Limited Data Use

The **LDU** flag tells Reddit to restrict how it uses a visitor's data. Use it for people who opted out of the sale or sharing of their data; for flagged data from California, Reddit acts as a service provider under the CCPA. It may shrink audiences and hurt performance.

Set it when the pixel starts, and every event from that page carries it. Not run by us; this follows Reddit's example.

```js
rdt('init', 'a2_XXXXXXXXXXXX', {
  dpm: 'LDU',      // data processing mode
  dpcc: 'US',      // ISO 3166-1 alpha-2 country
  dprc: 'US-CA'    // ISO 3166-2 region, or 'CA'
});
```

In CAPI, send `user.data_processing_options: { modes: ['LDU'], country, region }` with every event for that person. In Google Tag Manager, use **Add Data Processing Options** in the Reddit tag. LDU does not apply to customer lists uploaded as Custom Audiences.

## Where opt-in consent is required

There is no documented way to hold the pixel's events until consent, as some other pixels offer. Load the base code only after the visitor accepts advertising cookies, through your consent tool or tag manager, and do not send CAPI events for people who refused.

## First-party cookies

On by default. Call `rdt('disableFirstPartyCookies')` before `PageVisit`, or untick the option in the GTM template, to stop them. Reddit warns that conversion tracking and measurement suffer.

## Automated advanced matching

If you turn it on, the pixel reads emails and phone numbers from your pages and forms. Reddit says the pixel must not then run on any page where that data is shown or typed before consent or notice has been given.

## Deleting data

Reddit's Ads API has a **Data Deletion** endpoint to request deletion of match-key data sent with conversions, for example after a deletion request from a customer.
