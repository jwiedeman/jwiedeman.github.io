---
title: Click ID and cookies
summary: Outbrain adds its click ID to your landing URL as dicbo; the pixel keeps it for 30 days in a first-party cookie, dicbo_id, and the ob_click_id macro passes it under a name you choose.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.outbrain.com/help/advertisers/offline-conversions/
    quotes:
      - "This field is added to the landing page URL that you set up when you add content on Amplify."
      - "as the value of the following query string parameter: dicbo"
      - "dicbo=v4-kvdfrbn-1131211135"
  - url: https://www.outbrain.com/help/advertisers/server2server-integrations/
    quotes:
      - "OutbrainClickId={{ob_click_id}}"
      - "On every click on your content, we will append a unique click ID to the Ad URL as a query string parameter."
  - url: https://amplify.outbrain.com/cp/obtp.js
    quotes:
      - "startsWith(\"dicbo_id=\")"
      - "clickIdSource"
      - "?teads_setOutbrainCookieOnTeads("
      - ":document.cookie="
  - url: https://www.outbrain.com/privacy/cookies/
    quotes:
      - "Outbrain dicbo_id Used for conversion attribution 30 days"
      - "Outbrain obuid Holds the Outbrain UUID."
      - "Holds the advertising ID of the User on mobile devices."
      - "Used for conversion attribution when a browser does not allow third party cookies 1 day"
      - "Used to retrieve a click id in case of missing zpb cookie 1 day"
      - "Zemanta zuid Holds the Zemanta UUID."
  - url: https://www.outbrain.com/help/advertisers/how-does-outbrains-pixel-track-conversions/
    quotes:
      - "For certain internet browsers, Outbrain will drop a first-party cookie on your site to track conversion events."
      - "Outbrain's pixel allows you to match users to conversions for up to 24 hours."
      - "an opt-out is clearly visible on any screen where the Outbrain conversion pixel can be used or edited"
      - "may result in a reduced ability to effectively track conversions"
  - url: https://www.outbrain.com/help/advertisers/onboarding-an-iab-compliant-cmp-for-advertisers/
    quotes:
      - "Confirm that your cookie table includes the dicbo_id cookie, which may be set by the Outbrain pixel."
  - url: https://www.outbrain.com/privacy/
    quotes:
      - "is retained in the User Profile for no more than 90 days from the date of last interaction"
  - url: https://www.outbrain.com/help/advertisers/utm-tracking/
    quotes:
      - "do NOT add the UTM parameters there"
      - "Server-to-server multiple conversion ID"
  - url: https://www.outbrain.com/help/advertisers/outbrain-tracking/
    quotes:
      - "Outbrain DSP (Formerly known as Zemanta)"
---

## The click ID in your URL

A visitor from an Outbrain ad lands with a `dicbo` parameter, for example `dicbo=v4-kvdfrbn-1131211135`. You do not have to set this up. [Imported conversions](doc:outbrain/setup/server-side#import-a-file-instead) need the full value.[^1]

For [server-to-server conversions](doc:outbrain/setup/server-side), Outbrain asks for the click ID through a macro in the campaign's tracking settings: [[fact:outbrain#click_macro]].[^2] This lets you choose the parameter's name. Put it there with your UTM tags, not in the ad's own URL.[^8]

Both arrive in the query string, so a redirect that drops parameters loses the click.

## Cookies on your site

The pixel reads `dicbo` from the address and stores the ID in a cookie on your own domain.[^3] Outbrain says it does this in certain browsers.[^5] List this one in your cookie notice, as Outbrain asks.[^6]

| Name | Lasts | Purpose |
|---|---|---|
| `dicbo_id` | 30 days | Ties a later conversion to the click[^4] |

You can turn the first-party cookie off on any Amplify screen where the pixel is shown. Outbrain warns that you may then track fewer conversions.[^5]

Outbrain's help also says the pixel can match people to conversions "for up to 24 hours".[^5] It does not explain how that fits with a 30-day cookie, or with a longer [conversion window](doc:outbrain/use/attribution).

## Outbrain's other cookies

| Name | Lasts | Purpose[^4] |
|---|---|---|
| `obuid` | 90 days | Outbrain's ID for the browser, used for tracking and personalized ads |
| `auid` | 90 days | The advertising ID on mobile devices |
| `zuid` | 1 year | The same job as `obuid`, for Outbrain's separate demand-side platform (formerly Zemanta)[^9] |
| `zpb`, `zpbid` | 1 day | Conversion attribution for that platform |

Outbrain keeps a person's profile for at most 90 days after their last interaction.[^7]
