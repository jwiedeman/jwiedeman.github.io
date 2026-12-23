---
title: Consent
summary: MediaMath is not on the current IAB vendor list, so a TCF banner cannot pass it consent. Hold its pixels back yourself until the visitor agrees.
status: proven
checked: 2026-12-22
sources:
  - url: https://vendor-list.consensu.org/v2/vendor-list.json
    quotes:
      - '"79":{"id":79,"name":"MediaMath, Inc."'
      - '"lastUpdated":"2023-11-16T16:05:29Z"'
      - '"policyUrl":"https://www.mediamath.com/privacy-policy/","cookieMaxAgeSeconds":33955200'
  - url: https://vendor-list.consensu.org/v3/archives/vendor-list-v190.json
    quotes:
      - '"vendorListVersion": 190, "tcfPolicyVersion": 5, "lastUpdated": "2026-12-17T16:00:19Z"'
      - '"deviceStorageDisclosureUrl": "https://cdn.flashtalking.com/tcf/deviceStorage.json"}, "80": {"id": 80, "name": "Sharethrough, Inc"'
  - url: https://raw.githubusercontent.com/InteractiveAdvertisingBureau/GDPR-Transparency-and-Consent-Framework/master/TCFv2/IAB%20Tech%20Lab%20-%20Consent%20string%20and%20vendor%20list%20formats%20v2.md
    quotes:
      - 'Numeric ID which is incrementally assigned and never re-used – deleted Vendors are just marked as deleted.'
  - url: https://iabeurope.eu/iab-europe-transparency-consent-framework-policies/
    quotes:
      - 'the CMP must make it possible for users to distinguish between those Vendors who are participating in the Framework, on the one hand, and those who are not, on the other'
      - 'A Publisher may work with Vendors that are not in the GVL'
  - url: https://apidocs.mediamath.com/guides/syncing
    quotes:
      - 'as MediaMath’s TCF vendor ID is 79'
      - 'include appropriate gdpr and gdpr_consent URL parameters'
      - 'MediaMath’s sync tags are configured to receive the us_privacy URL parameter'
      - 'Last updated 2 years ago'
  - url: https://apidocs.mediamath.com/guides/mobile-pixel-sdk
    quotes:
      - "Mediamath's privacy policy requires honoring the Limit Ad Tracking settings of a device by using a random UUID in place of the identifier."
      - 'my_AAID = UUID.randomUUID().toString(); } // use the AAID . my_AAID = adInfo.getId();'
  - url: https://apidocs.mediamath.com/guides/audience-onboarding
    quotes:
      - 'Only include salted & hashed values when passing email addresses or customer IDs'
      - 'we recommend only passing one of the hashed values'
order: 4
---

## Your TCF banner does not cover MediaMath

MediaMath was vendor 79 on the vendor list for version 2 of IAB Europe's consent framework, which stopped being updated in November 2023.[^1] It is not on the current list. We read version 190, dated December 17, 2026: the entries go from 78 to 80.[^2] Vendors that leave normally stay on the list, marked as deleted,[^3] so number 79 appears never to have moved to this version. Neither Infillion nor MediaMath is there under another number.

MediaMath's guide to sync tags still tells partners to pass a consent string for vendor 79.[^5] A banner that follows the current list has no vendor 79 to ask about, so that string cannot carry a yes.

What to do instead:

1. Add MediaMath to your banner as a vendor outside the framework. This is allowed, but visitors must be able to tell such vendors apart from the registered ones.[^4]
2. Block the pixel in your tag manager until the visitor agrees to advertising cookies.
3. Test it in a fresh browser: before you answer the banner, no request to `mathtag.com` should appear.

[Cookie consent](doc:concepts/consent-and-privacy/cookie-consent) covers when the law asks for consent at all.

## The pixel server does not wait for you

We requested `https://pixel.mathtag.com/event/img` on December 22, 2026, from an address in the United States, without a pixel ID. The answer set a cookie called `uuid` on `.mathtag.com` that lasts about 13 months. Adding `gdpr=1` with an empty consent string made no difference. We had no live pixel ID to repeat this with, so it is a warning and not proof of what your own pixel does. The old vendor entry declared the same cookie lifetime.[^1]

Do not count on a parameter in the URL to stop the cookie. Not loading the pixel is what works.

## United States

The sync tag accepts a `us_privacy` value.[^5] The guide is about two years old and does not mention the newer Global Privacy Platform string. If you have to honor opt-outs, hold the pixel back for people who opted out, as above.

## Apps

MediaMath requires apps to send a random ID when the user has limited ad tracking.[^6] The Android sample in its guide does not do that. It creates the random ID and then overwrites it with the real advertising ID on the next line.[^6] If your app was built from the sample, put the last assignment in an `else` branch.

## Server events and hashed emails

Events sent [from your server](doc:mediamath/setup/server-side) never pass through the banner, so your server has to check the visitor's choice before it sends anything.

MediaMath wants email addresses and customer IDs hashed, and prefers that you send only one of them.[^7] Hashing does not remove the need for consent: the point of the hash is to recognize the same person again.
