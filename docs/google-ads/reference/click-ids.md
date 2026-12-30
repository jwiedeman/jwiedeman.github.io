---
title: Click IDs and cookies
summary: Google Ads adds gclid, gbraid or wbraid to landing page URLs, and the Google tag stores them in _gcl_ cookies for 90 days. Redirects and stripped parameters break conversion tracking.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/google-ads/answer/3095550
    quotes:
      - 'auto-tagging adds a bit of additional information a parameter called GCLID, short for "Google Click Identifier" to the URLs people click through'
      - "Click the Auto-tagging section."
      - "in Google Analytics 4 (GA4), auto-tagging is prioritized over manual tagging"
      - "Sometimes the GCLID is created at the time of an impression, rather than a click."
      - "A small percentage of websites don't allow arbitrary URL parameters and serve an error page when auto-tagging is turned on."
      - "ask your web developer to allow arbitrary URL parameters before turning it back on"
      - "it's also important to make sure the GCLID is passed to the final landing page"
      - "do a test by clicking on your ad"
  - url: https://support.google.com/google-ads/answer/10417364
    quotes:
      - "we no longer send the Google Click Identifier (GCLID) for iOS 14 traffic coming from ads on a handful of Google apps"
      - "Traffic from other Google sources will not be affected and will continue to include GCLIDs."
      - "In March 2021, we introduced a new URL parameter"
      - "In May 2021, Google introduced a new URL parameter"
      - "This new parameter is added to landing page URLs when auto-tagging is enabled for all iOS14.5+ clicks."
      - "gbraid is currently applicable to Search, Shopping, Display, and Performance Max campaigns only"
      - "work with conversion modeling to give you a more accurate measurement on iOS"
  - url: https://developers.google.com/google-ads/api/reference/rpc/v26/ClickConversion
    quotes:
      - "The URL parameter for clicks associated with app conversions."
      - "The URL parameter for clicks associated with web conversions."
  - url: https://ppc.land/gbraid/
    quotes:
      - "A GBRAID value is not unique"
      - "Advertisers routinely see gbraid on ordinary web landing pages from iOS traffic, often together with a gclid."
      - "strips known click identifiers such as gclid from links in Mail, Messages and Private Browsing"
      - "strips the GCLID in about 20% of Safari sessions"
      - "both GBRAID and WBRAID parameters are never removed"
      - "appending the GCLID under a renamed parameter and rebuilding the cookie"
  - url: https://business.safety.google/adscookies/
    quotes:
      - "_gcl_aw Analytics, Advertising, Security Google Ads 90 days Set from partner domain"
      - "_gcl_gs Analytics, Advertising, Security Google Ads 90 days Set from partner domain"
      - "_gcl_ag Analytics, Advertising, Security Google Ads 90 days Set from partner domain"
      - "_gcl_gb Analytics, Advertising, Security Google Ads 90 days Set from partner domain"
      - "_gcl_au Analytics, Advertising, Security Campaign Manager, Display & Video 360, Google Ads, Search Ads 360 90 days Set from partner domain"
      - "_gcl_dc Analytics, Advertising, Security Campaign Manager, Display & Video 360, Search Ads 360 90 days Set from partner domain"
      - "FPGCLAW Analytics, Advertising, Security Google Ads 90 days Set from partner domain"
      - "FPGCLGB Analytics, Advertising, Security Google Ads 90 days Set from partner domain"
      - "GCL_AW_P Analytics, Advertising, Security Campaign Manager, Display & Video 360, Google Ads, Search Ads 360 90 days googleadservices.com, doubleclick.net, google.com"
  - url: https://support.google.com/tagmanager/answer/7549390
    quotes:
      - "stores this information in first-party cookies and browser local storage on your domain"
      - "The conversion linker tag sets ad click information in cookies named _gcl_*, such as _gcl_aw, and _gcl_gs."
      - "These cookies use the top-most domain and root level path."
      - "store ad click information in Browser Local Storage (key: _gcl_ls)"
      - "Select Enable linking across domains."
      - "To link forms, set Decorate Forms to true."
      - "Deploy a conversion linker tag on any page where visitors may land after they click an ad or promotion."
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "ITP detects such link decoration and caps the expiry of cookies created in JavaScript on the landing webpage to 24 hours."
      - "ITP deletes all cookies created in JavaScript and all other script-writeable storage after 7 days of no user interaction with the website."
  - url: https://support.google.com/google-ads/answer/7521212
    quotes:
      - "If you use any click-trackers in your tracking URLs, or server-side redirects on your site, make sure they pass on the GCLID"
      - "If your conversion page is on a different domain than your landing page, use the gtag.js domain linker"
      - "Don't fire your tags from within an iFrame."
  - url: https://developers.google.com/tag-platform/devguides/cross-domain
    quotes:
      - "Cross-domain measurement with Google tags will add a linker parameter to URLs that point to the destination domain."
      - "https://www.example.com/?_gl=1~abcde5~"
      - "Linker parameters expire after two minutes"
      - "you can configure cross-domain linking directly in the settings tab of your Google Tag Manager container"
      - "use the same code snippet on every domain"
      - "To measure form data that is sent between multiple domains, set the decorate_forms property to true."
      - "add the set commands above the js command"
  - url: https://support.google.com/google-ads/answer/13802165
    quotes:
      - "No new cookies pertaining to advertising may be written."
      - "No existing first-party advertising cookies may be read."
  - url: https://support.google.com/google-ads/answer/7012522
    quotes:
      - "The GCLID is case sensitive"
  - url: https://www.simoahava.com/analytics/cookie-access-with-shopify-checkout-sgtm/
    quotes:
      - "we'll use the _gcl_aw and _fbc cookie values for the Google Ads click identifier and the Facebook click identifier, respectively"
  - url: https://developers.google.com/google-ads/api/docs/conversions/upload-offline
    quotes:
      - "A gbraid is a URL parameter that is present when a user clicks on an ad on the web and is directed to your iOS app."
      - "A wbraid is a URL parameter that is present when a user clicks on an ad in an iOS app and is directed to your webpage."
      - "Include every click identifier that you captured for a conversion"
  - url: https://support.google.com/google-ads/answer/16193746
    quotes:
      - "gad_source identifies the source of your ad traffic"
      - "All conversions from the same campaign will have the same gad_campaignid."
      - "enable Google to attribute conversions to the correct campaigns, even without individual click identifiers"
order: 2
---

## URL parameters

With auto-tagging on ([[fact:google-ads#auto_tagging_path]]), Google Ads adds an identifier to the landing page address when someone clicks an ad.[^1]

| Parameter | Used for |
|---|---|
| `gclid` | The Google click identifier.[^1] Usually one per click, but Google sometimes creates it when the ad is shown, so two clicks by one person on that ad can share it[^1] |
| `wbraid` | Clicks on an ad in an iOS app that lead to your website.[^13] Counted as web conversions.[^3] Introduced March 2021[^2] |
| `gbraid` | Clicks on an ad on the web that lead to your iOS app,[^13] to measure conversions there.[^3] Added to all iOS 14.5 and later clicks. Introduced May 2021, for Search, Shopping, Display and Performance Max only[^2] |
| `gad_source`, `gad_campaignid` | The source and campaign of the click. Every click from the same campaign has the same `gad_campaignid`, so it does not identify a click[^14] |

The two iOS parameters exist because of Apple's App Tracking Transparency. Since April 26, 2021, Google sends no `gclid` with iOS clicks from ads in a handful of its own apps. Other iOS clicks still carry one.[^2] Google uses `wbraid` together with modeling.[^2] The trade site PPC Land reports that a `gbraid` value is not unique to a click, and that it also turns up on ordinary web landing pages, often next to a `gclid`.[^4]

Anything that stores click IDs, such as a CRM form field, should therefore store all three; Google wants every one you captured when you upload a sale.[^13] Keep `gad_campaignid` too, because Google can use it to credit the campaign when no click ID survives.[^14] Store the values exactly as received: `gclid` is case-sensitive.[^11]

In GA4, auto-tagging wins over manual `utm_` parameters.[^1] Keep it on and do not rely on UTM tags for Google Ads.

## Cookies on your domain

The Google tag, or Tag Manager's Conversion Linker, reads the parameter and writes first-party cookies named `_gcl_*`, at the top level of your domain. The Conversion Linker also keeps a copy in local storage under `_gcl_ls`.[^6] Google lists each of these cookies with a life of [[fact:google-ads#cookie_lifetime]]:[^5]

| Cookie | Google product it belongs to |
|---|---|
| `_gcl_aw`, `_gcl_gb`, `_gcl_gs`, `_gcl_ag` | Google Ads |
| `_gcl_au` | Google Ads, Display & Video 360, Campaign Manager 360, Search Ads 360 |
| `_gcl_dc` | Campaign Manager 360, Display & Video 360, Search Ads 360. Not Google Ads |
| `FPGCLAW`, `FPGCLGB` | Google Ads |

Analytics specialist Simo Ahava uses `_gcl_aw` as the source of the `gclid`.[^12] We found no Google page that says which cookie holds `wbraid` or `gbraid`.

The 90 days are a maximum. Safari deletes cookies written by JavaScript after 7 days in which the visitor does not interact with the site, and after 24 hours when it detects tracking through a click ID in the link.[^7] A sale two days after the ad click can already be unattributable there.

Google sets cookies on its own domains too, such as `GCL_AW_P` on `googleadservices.com`.[^5] [Many browsers block those](doc:concepts/tracking/cookie-deprecation), which is why the first-party ones matter.

## What loses the click ID

Start with the [mixed-case test URL](doc:google-ads/setup/install#4-check-it). Check the landing address, then the tag, then storage. A redirect can preserve the page content while changing the click ID.[^8]

| Cause | Fix |
|---|---|
| A redirect or click tracker drops the query string | Pass the parameters through to the final page[^8] |
| The site answers unknown parameters with an error page | Turn auto-tagging off, have your developer allow arbitrary parameters, then turn it back on[^1] |
| The landing page has no tag | Put the [base tag](doc:google-ads/setup/install) or a Conversion Linker on every page an ad can lead to[^6] |
| The tag runs inside an iframe | Google advises against it.[^8] Put the tag in the page itself |
| The visitor converts on another domain | [Link the domains](#across-domains) |
| Consent denied | Expected: with `ad_storage` denied, no advertising cookie is written or read.[^10] See [consent](doc:google-ads/setup/consent) |
| Safari removes it | We found no fix documented by Google. [Enhanced conversions](doc:google-ads/setup/enhanced-conversions) give it a second way to match |

On the last one, PPC Land reports that Apple strips `gclid` from links opened in Mail, Messages and Private Browsing, and cites one consultant's April 2026 estimate that about 20% of all Safari sessions lose it. The same consultant says `gbraid` and `wbraid` are never removed that way, and describes a workaround that sends the `gclid` again under another name and rebuilds the cookie.[^4] None of this comes from Google.

To check your own site, click one of your ads and confirm that the page loads[^1] with the parameter still in the address.

## Across domains

If the ad lands on `example.com` and checkout is on `example-shop.net`, the click information has to travel in the link.[^8] Google's linker adds a `_gl` parameter to links that point to the domains you list, and the tag on the second domain reads it.[^9]

| Setup | Where to list the domains |
|---|---|
| Tag Manager with a Google Ads destination tag | The container's **Settings** tab[^9] |
| Tag Manager with a Conversion Linker | **Enable linking across domains**, then **Auto Link Domains**. Set **Decorate Forms** if visitors cross over by submitting a form[^6] |
| Code | `gtag('set', 'linker', {'domains': ['example.com', 'example-shop.net']});` above the `gtag('js', ...)` line, on both domains. Add `'decorate_forms': true` for forms[^9] |

The `_gl` value expires after two minutes and is added at the moment of the click,[^9] so a copied link does not work. Subdomains need nothing, because the cookies are set on the top-level domain.[^6] More causes of failure are in [cross-domain tracking](doc:concepts/tracking/cross-domain-tracking).
