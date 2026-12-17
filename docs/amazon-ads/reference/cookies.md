---
title: Click ID and cookies
summary: Amazon ads add an aref token to landing page URLs, and the Ad Tag sets first-party cookies for that token, a North American session ID, hashed user data and consent.
status: reviewed
checked: 2026-12-16
sources:
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/validate-and-share
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/events-and-attributes
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/country-code-and-consent
  - https://advertising.amazon.com/API/docs/en-us/guides/amazon-attribution/how-to
  - https://ppc.land/amazon-ads-consent-deadline-is-june-30-your-data-wont-work-after-that/
  - https://ppc.land/amazon-ad-tag-adds-a-30-day-first-party-cookie-to-advertiser-websites/
order: 2
---

## The click ID: `aref`

When someone clicks an Amazon ad that leads to your site, Amazon adds `aref` to the landing URL, for example `https://www.example.com/?aref=AbCdE12345`. The value is a 10-character token that identifies the ad group, creative and ad server, not the person.

The tag reads it on landing and keeps it in a cookie. All later events carry it, and Amazon uses it to tie a conversion to the click without third-party cookies.

For this to work:

- The tag must be on the landing page and send at least one event there. The base code's `PageView` is enough.
- Redirects and link shorteners must keep the query string. If `aref` is dropped before the page loads, the click is lost.
- With a server-side tag or the Events API, forward the token yourself as `AREF_TOKEN`. See [server-side](doc:amazon-ads/setup/server-side#pass-the-ad-click).

Amazon Attribution links to Amazon listings use different parameters (`maas`, `aa_campaignid` and others). They are covered in [attribution tags](doc:amazon-ads/setup/attribution-tags).

## Cookies the tag sets

All are first-party, on your domain.

| Cookie | Holds | Lasts | Set when |
|---|---|---|---|
| `amznAref` | Every `aref` token from the last 30 days, newest first | [[fact:amazon-ads#aref_cookie_days]] | The landing URL has `aref` |
| `aatSession` | A session ID linking one visitor's events | 30 days | Automatically, in North America only, if consent allows |
| `aatToken` | The hashed email or phone from `setUserData` | Up to the `ttl` you set, at most seven days | You call `setUserData` |
| `amzn_consent` | The consent signal | Not stated by Amazon | The consent library builds a signal |

Amazon's guide says `aatSession` expires 30 days after it is created. Trade coverage of the November 2026 release note says 30 days after the last page view. We could not settle which is right.

## Turn off the session cookie

Add this to the base code on every page, before the first event:

```javascript
amzn("disableAATSessionCookie", true);
```

Not run. It deletes any existing `aatSession` cookie, stops new ones and marks events as cookie-disabled. Events and hashed identifiers keep working. It applies only to the page it runs on. Passing `false` later does not undo it; remove the line instead. The GTM template has a checkbox for the same thing.

## Delete the user-data token

`setUserData` stores its token in `aatToken`. Amazon documents a `deleteToken()` call to remove it, for example at sign-out.
