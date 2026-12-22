---
title: Click ID and cookies
summary: Every ad click adds tblci to the landing URL; the pixel keeps it in local storage and sets a one-year user ID cookie, t_gid on taboola.com and t_pt_gid on your domain.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.taboola.com/content.json#pixel/docs/s2s-manual-integration
    quotes:
      - "appends the following to <em>all</em> ad URLs"
      - "tblci={click_id}"
      - "A truncated (or otherwise corrupted) value will be ignored"
  - url: https://developers.taboola.com/content.json#pixel/docs/testing-tool
    quotes:
      - "is not being modified or stripped by your website or any intermediate systems"
      - "If your funnel involves multiple domains, ensure the Click ID parameter is correctly passed between them"
      - "is essential for conversion tracking in cookieless environments (e.g. Safari, iOS)"
      - "Used for retargeting and maximizing conversion match rates"
  - url: https://realize.com/help/en/articles/3878091-creating-and-adding-url-parameters-for-tracking
    quotes:
      - "Realize’s default URL parameter is “utm_source=taboola&utm_medium=referral”"
      - "You should not add a question mark or an ampersand in the beginning of the tracking code"
      - "URL parameters cannot be added at both the individual URL level AND campaign level"
      - "you can edit them without sending your items back to our policy review again"
      - "the item will go into our policy review process"
      - "{site} - The publisher site or application name"
      - "{campaign_item_id} - A unique Realize item ID"
      - "The CPC value is encrypted"
  - url: https://www.taboola.com/policies/cookie-policy
    quotes:
      - "Taboola Advertiser Pixel"
      - "Publisher's Domain"
      - "Holds the last Taboola click id."
      - "taboola global:tblci"
      - "Advertiser Domain 1 year"
      - "Creates a temporary session ID to avoid the display of duplicate recommendations on the page"
      - "Used for attribution purposes to identify the referring website"
  - url: https://www.taboola.com/policies/privacy-policy
    quotes:
      - "for at most thirteen (13) months from the User’s last interaction with our Services"
      - "We keep opt-out information for longer than this period"
---

## `tblci`

Realize appends `tblci={click_id}` to the landing URL of every ad. A shortened or altered value is ignored.[^1] Redirects and link shorteners that drop the query string therefore lose the click, and if the visitor moves to another of your domains you have to pass the parameter on.[^2]

The click ID matters most in Safari and on iOS, where the cookie is often blocked. Retargeting still depends on the cookie.[^2]

`tblci` differs on every click, so exclude it from page URLs in your analytics or one page becomes thousands of rows.

## Your own URL parameters

A new campaign starts with `utm_source=taboola&utm_medium=referral` in its tracking code. Add to it there, without a leading `?` or `&`. Set each parameter on the campaign or on the ad, not both. Changing the campaign's code does not send ads back through policy review; changing an approved ad's URL does.[^3]

Realize fills these macros when the ad is served:[^3]

| Macro | Gives |
|---|---|
| `{site}`, `{site_id}`, `{site_domain}` | Where the ad appeared |
| `{campaign_id}`, `{campaign_name}` | The campaign |
| `{campaign_item_id}`, `{title}`, `{thumbnail}` | The ad |
| `{platform}` | `Desktop`, `Mobile` or `Tablet` |
| `{timestamp}` | When the ad was served |
| `{cpc}` | The bid, encrypted; decrypting it takes a script described in a guide from your account manager |

## What the pixel stores

From the advertiser pixel section of Taboola's cookie policy:[^4]

| Name | Where | Lasts | Holds |
|---|---|---|---|
| `t_gid` | Cookie, taboola.com | 1 year | User ID |
| `t_pt_gid` | Cookie, your domain | 1 year | User ID |
| `taboola_session_id` | Cookie, trc.taboola.com | Session | Session ID |
| `dataDome` | Cookie, trc.taboola.com | 1 year | Bot and invalid traffic check |
| `receive-cookie-deprecation` | Cookie, taboola.com | 1 year | Whether the browser is dropping cookies |
| `taboola global:user-id` | Local storage, your domain | Until cleared | User ID |
| `taboola global:tblci` | Local storage, your domain | Until cleared | The last click ID |
| `taboola global:last-external-referrer` | Local storage, your domain | Until cleared | The site the visitor came from |
| `taboola global:local-storage-keys` | Local storage, your domain | Until cleared | Which entries Taboola wrote |

The same policy lists more names for sites that show Taboola's ads. One of them, `trc_cookie_storage`, is set on the publisher's own domain and is not on the pixel's list.[^4]

Taboola keeps data collected to serve ads for at most 13 months after a person's last interaction, then removes the identifiers or aggregates it. It keeps opt-out records longer.[^5]
