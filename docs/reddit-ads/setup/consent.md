---
title: Consent and opt-outs
summary: Reddit has a Limited Data Use flag for visitors who opted out of data sharing, a switch to stop first-party cookies, and no documented consent hold, so block the pixel yourself where consent is required.
status: proven
checked: 2026-12-22
sources:
  - url: https://business.reddithelp.com/articles/Knowledge/Limited-Data-Use
    quotes:
      - "Advertisers remain responsible for complying with all applicable laws, obtaining all required consents, respecting all user opt-outs"
      - "Advertisers are also responsible for identifying their user’s location."
      - "Reddit will act as a Service Provider under the California Consumer Privacy Act"
      - "every conversion event fired from the page will automatically include these parameters"
      - "We support ISO 3166-2 region codes or region codes without country prefixes."
      - "It must be passed with every conversion event for users who have opted out."
      - "When configuring events, select Add Data Processing Options under Tag Configuration."
      - "it may impact campaign performance and limit the size of targetable audiences"
      - "The Limited Data Use flag is not available for Reddit Custom Audiences."
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/capi/direct-integration
    quotes:
      - "Mode is fixed. Country and region are optional."
      - "We offer the data_processing_options parameter to help your compliance needs"
  - url: https://business.reddithelp.com/articles/Knowledge/Opt-out-of-first-party-cookies
    quotes:
      - "They’re enabled by default once the Reddit Pixel is integrated."
      - "Add rdt('disableFirstPartyCookies') immediately before PageVisit."
      - "Uncheck Enable First Party Cookies."
      - "Opting out may impact conversion tracking and campaign performance measurement."
  - url: https://business.reddithelp.com/articles/Knowledge/automated-advanced-matching
    quotes:
      - "By default, this feature is turned off."
      - "AAM automatically collects email addresses and phone numbers displayed on the webpage and those typed, pasted, autofilled, or otherwise entered by users."
      - "The Pixel must not be placed on a page where any data type you’ve enabled is displayed or entered prior to proper consent or notification being granted."
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/data-deletion/delete-user-data
    quotes:
      - "lets you request deletion of specific customer match keys, including email address, phone number, device IDs, and external IDs"
      - "This API doesn't delete first-party account data, handle direct user-initiated deletion requests"
      - "Create and authorize a developer application with the adsdatadeletion scope."
      - "Requests are completed within 30 days or earlier where required by law."
      - "Deletion is irreversible."
  - url: https://www.redditstatic.com/ads/pixel.js
    quotes:
      - 'a="_rdt_cid",f="_rdt_em",c="_rdt_pn",l="_rdt_uuid"'
  - url: https://business.reddithelp.com/articles/Knowledge/custom-audiences
    quotes:
      - "Before you can create this audience, you'll need to:"
      - "Enable first-party cookies."
order: 4
---

Reddit leaves consent to the advertiser: you must get any consent the law requires, respect opt-outs, and work out where each visitor is.[^1] It gives you a flag and a cookie switch. Neither one waits for a consent banner.

## Where opt-in consent is required

We found no way in Reddit's pixel documentation to hold events until consent, as some other pixels offer, and no consent check in the pixel script when we read it on December 22, 2026. Load the base code only after the visitor accepts advertising cookies, through your consent tool or tag manager, and do not send CAPI events for people who refused. The law behind this is on [cookie consent](doc:concepts/consent-and-privacy/cookie-consent).

## Limited Data Use

The **LDU** flag restricts how Reddit uses a visitor's data. It is meant for people who opted out of the sale or sharing of their data. For flagged data from California, Reddit acts as a service provider under the CCPA. Audiences may shrink and performance may suffer.[^1]

Set it when the pixel starts, and every event from that page carries it.[^1] Not run by us; this follows Reddit's example.

```js
rdt('init', 'a2_XXXXXXXXXXXX', {
  dpm: 'LDU',      // data processing mode
  dpcc: 'US',      // ISO 3166-1 alpha-2 country
  dprc: 'US-CA'    // ISO 3166-2 region, or 'CA'
});
```

- **CAPI:** send `user.data_processing_options` with `modes: ["LDU"]` and, optionally, `country` and `region`.[^2] It has to go with every event for that person; the pixel's flag does not carry over.[^1]
- **Google Tag Manager:** use **Add Data Processing Options** in the Reddit tag.[^1]
- **Custom Audiences:** LDU does not apply to customer lists you upload. Remove people who opted out from the list yourself.[^1]

## First-party cookies

On by default. The script uses `_rdt_uuid` for the visitor, `_rdt_cid` for the click ID, and `_rdt_em` and `_rdt_pn` for email and phone;[^6] list them in your cookie banner. Call `rdt('disableFirstPartyCookies')` immediately before `PageVisit`, or untick **Enable First Party Cookies** in the GTM tag. Reddit warns that conversion tracking may suffer,[^3] and website retargeting audiences need these cookies on.[^7]

## Automated advanced matching

This is off by default. If you turn it on, the pixel collects emails and phone numbers shown on your pages or typed into them. Reddit says the pixel must then stay off any page where that data appears before consent or notice has been given.[^4] A checkout or login page reached before the banner is answered is the usual trap.

## Deleting data

The **Data Deletion API** lets you, the advertiser, remove match keys such as email, phone, device ID and external ID from Reddit's ads data, for example after a customer asks you to erase theirs. It needs a developer application with the `adsdatadeletion` scope, takes up to 30 days, and cannot be undone. It does not touch Reddit account data, and people cannot send Reddit their own requests through it.[^5]
