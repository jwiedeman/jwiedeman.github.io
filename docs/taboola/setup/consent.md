---
title: Consent and privacy
summary: Taboola's script reports the visitor's consent choice, but we found nothing in it that waits for one, so hold back the base pixel and every event until the visitor accepts; Taboola is IAB TCF vendor 42.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.taboola.com/policies/cookie-policy
    quotes:
      - "Taboola Advertiser Pixel"
      - "Targeting (Advertising Cookies)"
      - "Image pixel implementation"
      - "for our advertiser Customers to target on our network (i.e. retargeting)"
      - "We ask our Customers to obtain consent on our behalf, where required by applicable data protection laws"
  - url: https://vendor-list.consensu.org/v3/vendor-list.json
    quotes:
      - "\"id\":42,\"name\":\"Taboola Europe Limited\",\"purposes\":[1,2,3,4,5,6,7,8,9,10,11],\"legIntPurposes\":[]"
  - url: https://developers.taboola.com/content.json#pixel/docs/codeless-conversions
    quotes:
      - "Cookie banners can prevent the base pixel from loading, which causes the tool to fail"
  - url: https://developers.taboola.com/content.json#pixel/docs/shopify-cookie-banner-settings
    quotes:
      - "Without an appropriate cookie banner, the <strong>Shopify API</strong> will not pass events to"
      - "then you must enable the cookie banner in checkout"
      - "make sure to install a privacy app with its own banner"
  - url: https://developers.taboola.com/content.json#pixel/docs/submitting-first-party-data
    quotes:
      - "all Email IDs must be converted to lowercase and hashed via SHA256"
      - "Demographic Data (requires user consent)"
      - "do not submit any First Party Data to Taboola"
  - url: https://developers.taboola.com/content.json#pixel/docs/taboola-image-pixel
    quotes:
      - "This flow is fully GDPR and CCPA compliant"
  - url: https://www.taboola.com/policies/privacy-policy
    quotes:
      - "we identify your choice to opt-out based on an opt-out cookie we deliver to you"
      - "to fully opt-out across devices, you will need to do so on each device and browser individually"
  - url: https://cdn.taboola.com/libtrc/unip/1234567/tfa.js
    quotes:
      - '__tcfapi("addEventListener"'
      - 'providerName="OneTrust"'
      - 'providerName="Cookiebot"'
      - 'Shopify.customerPrivacy.marketingAllowed()'
      - '["ad_storage"]'
      - 'tfa:trk:send-tc-string:enabled'
order: 4
---

The Taboola Pixel sets targeting cookies ([names and lifetimes](doc:taboola/reference/click-id-and-cookies#what-the-pixel-stores)) and feeds retargeting.[^1] Where the law asks for [opt-in consent](doc:concepts/consent-and-privacy/cookie-consent), it must wait for that consent.

Taboola's pixel guides describe no consent setting. The script does look for one: the copy of `tfa.js` we read on December 22, 2026 checks for a TCF banner, for consent tools such as OneTrust, Cookiebot and Shopify's own, and for `ad_storage` in Google consent mode, and adds the visitor's choice to its requests.[^8] We found nothing in it that holds a request back after a refusal, and Taboola asks its customers to obtain consent on its behalf.[^1] So treat the pixel as on or off:

1. List Taboola in your consent tool under advertising. In the IAB vendor list it is **Taboola Europe Limited, vendor 42**. It declares consent, not legitimate interest, as its basis for all 11 purposes, so a TCF refusal leaves it no default basis to run on.[^2]
2. Fire the base pixel and every event call only after consent. In Google Tag Manager, put the consent check on each Taboola tag.
3. If the visitor refuses, send nothing. Moving the same data to [server-to-server](doc:taboola/setup/server-side) does not remove the need for a legal basis.

Accept the banner yourself before testing. A banner that holds the base pixel back also stops the codeless conversion tool.[^3]

The image pixel is no way around this. Taboola calls it "fully GDPR and CCPA compliant",[^6] but its cookie policy lists the same targeting cookies for it as for the script.[^1]

## Shopify

The Taboola Pixel app gets its events from Shopify, and Shopify passes none on without a suitable cookie banner. Check **Settings → Customer privacy**: the banner should be on for the countries you sell to, or replaced by a privacy app that has its own. If ads lead straight to checkout, also turn on **Show cookie banner in checkout** there.[^4]

## Personal data you choose to send

A hashed email (`unified_id`) must be lowercased and then hashed with SHA-256. Age and gender (`demo`) need the visitor's consent. Send neither for anyone under 18.[^5] A hashed email is still personal data in most privacy laws, so cover it in your consent text.

## Opt-outs at Taboola

A visitor can opt out on Taboola's own site, but the choice is stored in a cookie and has to be repeated on every device and browser.[^7] Do not offer it as a substitute for your own banner.
