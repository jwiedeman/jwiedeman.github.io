---
title: Consent and Limited Data Use
summary: Hold the Meta Pixel with fbq('consent', 'revoke') until a visitor agrees. How to set Meta's LDU (Limited Data Use) flag, with codes for 14 US states, and the limits on health and finance data.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/gdpr/
    quotes:
      - "Each company is responsible for ensuring their own compliance with the GDPR"
      - "Use the following API to pause sending Pixel fires to Facebook, and once cookie consent is granted, send Pixel fires to Facebook. You need to call revoke on every page."
      - "// Revoke consent before"
      - "This information may  include data like IP addresses, information about the web browser, page location, document, referrer"
      - "Includes Pixel ID and the Facebook Cookie."
      - "Includes any buttons clicked by site visitors, the labels of those buttons"
      - "capture field values unless you include them as part of [Advanced Matching]"
      - "Businesses may want to implement code that creates a banner"
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/guides/end-to-end-implementation
    quotes:
      - "If you have logic for controlling consent with respect to sharing Pixel data, use the same logic with respect to sharing data via Conversions API."
  - url: https://developers.facebook.com/documentation/ads-commerce/marketing-api/overview/data-processing-options
    quotes:
      - "Limited Data Use is available only for people in California, Colorado, Connecticut, Delaware, Florida, Montana, Nebraska, New Hampshire, New Jersey, Oregon, Texas, Minnesota, Maryland, or Rhode Island."
      - "we will process data in accordance with our role as a service provider or processor"
      - "retargeting and measurement capabilities will be limited when Limited Data Use is enabled"
      - "`1000` for California, `1001` for Colorado, `1002` for Connecticut, `1003` for Florida, `1004` for Oregon, `1005` for Texas"
      - "`1006` for Montana, `1007` for Delaware, `1008` for Nebraska, `1009` for New Hampshire, `1010` for New Jersey, `1011` for Minnesota, `1012` for Maryland, `1013` for Rhode Island"
      - "If you set a country, you must also set a state. Otherwise, we will perform geolocation."
      - "to specify the `dataProcessingOptions` method before you call"
      - "you must proactively enable Limited Data Use"
      - "inside each event within the [data parameter]"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/server-event/
    quotes:
      - "**Required**, if you send `LDU` under `data_processing_options`."
      - "This field is required if you send `LDU` under `data_processing_options` and do not provide an IP address."
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/conversion-tracking/
    quotes:
      - "Beginning September 2, 2025, we will start to roll out more proactive restrictions on custom conversions that may suggest information not permitted under"
      - "will be flagged and prevented from being used to run ad campaigns"
      - "you can request a review via Ads Manager under the campaigns table, or in Events Manager under the custom conversions page"
  - url: https://marketingbrew.com/stories/2024/12/09/meta-plans-crackdown-on-health-related-user-data
    quotes:
      - "may restrict the sharing of specific mid- and lower-funnel events"
      - "The new policy is scheduled to go into effect in January"
      - "review the categories assigned to their data sources in Meta Events Manager to confirm they are appropriately categorized"
      - "advertisers can ask for a review"
  - url: https://github.com/facebookincubator/Facebook-Pixel-for-Wordpress/blob/main/docs/hold-release-signals-complianz.md
    quotes:
      - "The Meta Pixel library itself may still load while signals are held; distinguish loading the library from sending events."
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/data-processing-options/
    quotes:
      - "Limited Data Use is available only for people in California, Colorado or Connecticut."
order: 8
---

The Meta Pixel does not ask for consent. You supply the banner, call `fbq('consent', 'revoke')` on every page until the visitor accepts, and then call `grant`.[^1] For US state privacy laws there is a separate flag, [Limited Data Use](#limited-data-use-us-states). Compliance stays your responsibility.[^1]

## Hold the pixel until consent

```js
fbq('consent', 'revoke');   // before init, on every page
fbq('init', 'PIXEL_ID');
fbq('track', 'PageView');

// later, when the visitor accepts:
fbq('consent', 'grant');
```

While revoked, the pixel pauses its events. Meta says to call `revoke` on every page, and its example does so before `init`.[^1] On later pages, call `grant` straight after it if the visitor has already agreed.

Two things to check on your own site. Meta does not say plainly whether events called while revoked are sent once `grant` runs, so test it. And the hold stops events, not the script: the base code still fetches `fbevents.js` from Meta's server, and Meta's WordPress guide warns not to confuse the two.[^7] If your rules forbid any contact before consent, load the base code only after acceptance, through a consent tool or tag manager. Pick one method. The sample follows Meta's documented API and was not run against a live dataset.

On the server, Meta's advice is to apply the same consent logic to the Conversions API as to the pixel.[^2] We found no consent field among its parameters, so if the visitor refused, do not send their events.

## What the pixel sends

Meta lists HTTP headers (which can include IP address, browser, page address and referrer), the pixel ID and Facebook cookie, button clicks and labels, names of form fields, and any parameters you add. It says it does not capture what people type unless you send it through [advanced matching](doc:meta-ads/setup/match-quality#in-the-browser-advanced-matching) or an event.[^1] Your privacy notice should cover these, and the [on-device matching](doc:meta-ads/setup/install#settings-that-change-what-the-pixel-sends) that is on by default for some pixels.

## Limited Data Use (US states)

Limited Data Use (LDU) tells Meta to act as a service provider or processor for an event. It is off unless you turn it on, and it limits retargeting and measurement. It works for people in 14 states:[^3]

| State | Code | State | Code |
|---|---|---|---|
| California | 1000 | Delaware | 1007 |
| Colorado | 1001 | Nebraska | 1008 |
| Connecticut | 1002 | New Hampshire | 1009 |
| Florida | 1003 | New Jersey | 1010 |
| Oregon | 1004 | Minnesota | 1011 |
| Texas | 1005 | Maryland | 1012 |
| Montana | 1006 | Rhode Island | 1013 |

Meta's older pixel page still names only California, Colorado and Connecticut.[^8] The list above comes from the Marketing API page. Other states with privacy laws are not on it, so the flag does nothing there.

The pixel call goes before `init`:[^3]

```js
fbq('dataProcessingOptions', ['LDU'], 0, 0);      // Meta geolocates the visitor
fbq('dataProcessingOptions', ['LDU'], 1, 1000);   // United States, California
fbq('dataProcessingOptions', []);                 // explicitly off
```

Avoid two mistakes. If you set LDU for every visitor, retargeting and measurement are limited for everyone in the 14 states,[^3] including people who never opted out. If you set it only in the browser, the server copy of the same event goes without the flag.

If you send a country without a state, Meta geolocates the visitor anyway.[^3]

On the Conversions API, put `data_processing_options`, `data_processing_options_country` and `data_processing_options_state` inside each event,[^3] with the same values. The country is required whenever you send `LDU`, and the state too if you send no IP address.[^4]

## Restricted categories

- **Custom conversions** that suggest a health condition or financial status can be flagged and kept out of campaigns, since September 2025. You can ask for a review in Ads Manager or Events Manager.[^5]
- **Health, finance and similar advertisers** can lose mid- and lower-funnel events such as purchases, under a policy that was due to start in January 2025. Meta assigns a category to each data source. It told advertisers to check theirs in Events Manager and ask for a review if it is wrong. This comes from Marketing Brew's reporting,[^6] not from a Meta page we could read.

Page addresses reach Meta with every event. One such as `/conditions/diabetes/book-appointment` says a great deal, so check what your URLs reveal.
