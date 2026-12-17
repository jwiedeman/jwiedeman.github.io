---
title: Click IDs and cookies
summary: Google Ads adds gclid, gbraid or wbraid to landing page URLs, and the Google tag stores them in _gcl_ cookies for 90 days. Redirects and stripped parameters break conversion tracking.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/google-ads/answer/3095550
  - https://support.google.com/google-ads/answer/10417364
  - https://business.safety.google/adscookies/
  - https://support.google.com/google-ads/answer/7521212
  - https://support.google.com/google-ads/answer/7012522
  - https://webkit.org/tracking-prevention/
order: 2
---

## URL parameters

With auto-tagging on ([[fact:google-ads#auto_tagging_path]]), Google Ads appends one of these to the landing page URL of each click.

| Parameter | Used for |
|---|---|
| `gclid` | The Google click identifier. Ties one click to one conversion |
| `wbraid` | App-to-web clicks on iOS where Apple's App Tracking Transparency rules apply, such as ads in some Google apps. Introduced March 2021 |
| `gbraid` | Web-to-app clicks on iOS 14.5 and later that open your app through a deep link. Introduced May 2021. Search, Shopping, Display and Performance Max only |

`wbraid` and `gbraid` do not identify a single click or person. Conversions measured through them are aggregated and partly modeled. Since Apple's rules took effect on April 26, 2021, those iOS clicks carry no `gclid`, so anything that stores click IDs, such as a CRM form field, should store all three.

In GA4, auto-tagging wins over manual `utm_` parameters on the same link. Keep auto-tagging on and do not rely on UTM tags for Google Ads.

## Cookies on your domain

The Google tag, or Tag Manager's Conversion Linker, reads the parameter and writes a first-party cookie. All of these last [[fact:google-ads#cookie_lifetime]].

| Cookie | Holds |
|---|---|
| `_gcl_aw` | Google Ads click information (`gclid`) |
| `_gcl_gb` | Google Ads click information for `gbraid`/`wbraid` traffic |
| `_gcl_gs`, `_gcl_ag` | Further Google Ads click data; Google does not describe them separately |
| `_gcl_au` | A first-party identifier shared by Google Ads, Display & Video 360, Campaign Manager 360 and Search Ads 360 |
| `_gcl_dc` | Click information for Campaign Manager 360, DV360 and Search Ads 360, not Google Ads |
| `FPGCLAW`, `FPGCLGB` and similar | Copies set by a server-side tagging container on your domain |

Google lists the purpose of every one of these as analytics, advertising and security, without more detail; the "Holds" column is inferred from the names and products. With `ad_storage` denied, none is written or read. A 90-day cookie also means the longest useful click-through window from the browser is 90 days, and less in browsers that shorten cookies set by scripts. Safari's tracking prevention, for example, caps them at 7 days.

Google also sets cookies on its own domains, such as `IDE` on `doubleclick.net` and `GCL_AW_P` on `googleadservices.com`. Many browsers block those as third-party cookies, which is why the first-party ones matter.

## What loses the click ID

| Cause | Result | Fix |
|---|---|---|
| A redirect drops the query string | No cookie, conversion unattributed | Keep all parameters through every redirect to the final page |
| The site rejects unknown parameters | Error page from your own ads | Allow arbitrary parameters, then turn auto-tagging back on |
| Landing page has no tag or Conversion Linker | Nothing stores the ID | Put the [base tag](doc:google-ads/setup/install) on every page |
| Visitor moves to another domain before converting | The cookie stays on the first domain | Cross-domain linking, below |
| Consent denied | No cookie | Expected; see [consent](doc:google-ads/setup/consent) |

Check with a real ad click: Google suggests clicking your own ad and confirming the landing page loads normally.

## Across domains

If the ad lands on `example.com` and checkout is on `shop.example.net`, the click ID must travel with the visitor. Add both domains to the tag's cross-domain list in its settings, or the Conversion Linker's linker settings in Tag Manager. The tag then decorates links between the domains with a `_gl` parameter, and the second domain's tag writes its own cookies from it. Subdomains of one domain share cookies and need nothing. Both domains need the tag. The `_gl` parameter is Google's general linker mechanism, described in its gtag.js documentation; Google's Ads help shows the setting without naming it.
