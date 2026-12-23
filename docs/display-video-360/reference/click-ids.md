---
title: Click IDs and cookies
summary: DV360 adds a dclid to landing page URLs (gclid for YouTube), and the Google tag stores the click in a first-party cookie for 90 days. Enhanced attribution must be on.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/displayvideo/answer/9188083
    quotes:
      - "When a user clicks on an ad, a DCLID value will automatically be appended to the end of the landing page URL"
      - "Enhanced attribution is enabled by default for new advertisers"
      - "Start by opening an advertiser, then navigate to Resources > Floodlight from the left menu. Click on the Basic Details tab. Enable Enhanced Attribution"
      - "if you manage Floodlight activities from Campaign Manager 360, you will need to enable Enhanced attribution from there"
      - "This parameter is used to identify the source of the ad click and isn't customizable"
      - "For traffic originating from sources other than Google Ads, this parameter will only be appended when enhanced attribution is enabled"
  - url: https://support.google.com/displayvideo/answer/15323539
    quotes:
      - "Enhanced attribution will be automatically enabled for most advertisers from September 30, 2024"
      - "Enhanced attribution appends a DCLID identifier to non-YouTube click events"
      - "YouTube auto-tagging will be automatically enabled for all Display & Video 360 advertisers from September 30, 2024"
      - "YouTube auto-tagging appends a GCLID identifier"
      - "Those that have Floodlight optimization for YouTube enabled will not be able to disable YouTube auto-tagging"
  - url: https://support.google.com/campaignmanager/answer/9182069
    quotes:
      - "In some cases, a DCLID might not be available due to application settings"
      - "DCLID also isn't available on click trackers where the publisher has indicated a lack of consent (ltd=1) and is serving limited ads"
      - "navigate to Floodlight > Configuration. Under Enhanced attribution check the Enable across Google Marketing Platform box"
      - "you can add dclid=%edclid! to individual click tags"
      - "can be used to enable enhanced attribution even if it isn't enabled for a Floodlight configuration"
  - url: https://support.google.com/displayvideo/answer/7562276
    quotes:
      - "The cookies receive the ad click information from a DCLID"
      - "If you don't want the Google tag to set first-party cookies on your site's domain, you can opt out"
      - "gtag('config', 'DC-1234567', {'conversion_linker': false});"
      - "We don't recommend doing this as it will lead to less accurate conversion measurement"
  - url: https://business.safety.google/adscookies/
    quotes:
      - "_gcl_dc Analytics, Advertising, Security Campaign Manager, Display & Video 360, Search Ads 360 90 days Set from partner domain"
      - "_gcl_au Analytics, Advertising, Security Campaign Manager, Display & Video 360, Google Ads, Search Ads 360 90 days Set from partner domain"
      - "_gcl_aw Analytics, Advertising, Security Google Ads 90 days"
      - "FPGCLDC Analytics, Advertising, Security Campaign Manager, Display & Video 360, Search Ads 360 90 days Set from partner domain"
      - "IDE Advertising, Security Campaign Manager, Display & Video 360, Google Ad Manager, Google Analytics, Search Ads 360 13 months EEA UK / 24 months elsewhere doubleclick.net"
  - url: https://support.google.com/google-ads/answer/13802165
    quotes:
      - "No new cookies pertaining to advertising may be written"
      - "first-party conversion cookies (e.g., _gcl_*)"
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "ITP by default blocks all third-party cookies"
  - url: https://developers.google.com/tag-platform/devguides/cross-domain
    quotes:
      - "If the destination domain has been configured to automatically link domains, it will accept linker parameters by default"
      - "For other implementations, create a Conversion Linker tag in Tag Manager"
      - "Google Ads conversion measurement, and Floodlight conversions"
      - "The linker parameter is identified in URL query parameters with the key _gl"
      - "On the destination domain, tags are configured to check for linker parameters in the URL"
      - "Linker parameters expire after two minutes"
      - "you can configure cross-domain linking directly in the settings tab of your Google Tag Manager container"
      - "gtag('set', 'linker', {'domains': ['example.com']});"
  - url: https://support.google.com/campaignmanager/answer/16742554
    quotes:
      - "Snapchat: ScCID Meta: fbclid Reddit: rdt_cid TikTok: ttcid Yahoo!: vmcid"
      - "Scroll down to the Third-party click ID passthrough section"
      - "you allow third-party click IDs from publishers to pass through Campaign Manager 360 redirects"
  - url: https://support.google.com/displayvideo/answer/6296567
    quotes:
      - "click Partner settings > Advertiser configurations"
      - "click Select advertisers to choose which advertisers you want to disable auto-tagging for"
order: 2
---

## URL parameters

| Parameter | Added to | When |
|---|---|---|
| `dclid` | Clicks on ads outside YouTube | Enhanced attribution is on. Google set September 30, 2024, as the date to switch it on for most advertisers[^2] |
| `gclid` | Clicks on YouTube ads | YouTube auto-tagging is on. It was to be switched on for all advertisers from the same date, and cannot be switched off while Floodlight optimization for YouTube is on.[^2] The switch is in the partner, under **Partner settings → Advertiser configurations**[^10] |
| `gad_source` | Clicks through Campaign Manager 360 trackers | Enhanced attribution is on, for traffic that is not from Google Ads. It names the source of the click and is not a click ID[^1] |

New advertisers have enhanced attribution on by default.[^1] The switch is in the Floodlight configuration:

- **Floodlight in DV360:** open the advertiser, then **Resources → Floodlight → Basic Details → Enable Enhanced Attribution**.[^1]
- **Floodlight in Campaign Manager 360:** **Floodlight → Configuration → Enhanced attribution → Enable across Google Marketing Platform**.[^3]

In Campaign Manager 360, adding `dclid=%edclid!` to a single click tag turns it on for that tag, even when the configuration has it off.[^3]

## When there is no dclid

Google names two cases: some app settings, and click trackers where the publisher signals that consent is missing (`ltd=1`) and serves limited ads.[^3] The third is your own site: a redirect that drops unknown parameters loses the ID. Test the final landing page with `?dclid=test` added to the ad's URL and see whether it survives.

## Cookies on your domain

The Google tag on the landing page writes the click into a first-party cookie, unless `conversion_linker` is set to `false`, which Google advises against,[^4] or [`ad_storage` is denied](doc:display-video-360/setup/consent).[^6] Google lists several such cookies. These are the main ones, each lasting [[fact:display-video-360#cookie_lifetime]]:[^5]

| Cookie | Listed for[^5] |
|---|---|
| `_gcl_dc` | DV360, Campaign Manager 360, Search Ads 360 |
| `_gcl_au` | The same three and Google Ads |
| `FPGCLDC` | DV360, Campaign Manager 360, Search Ads 360 |
| `_gcl_aw` | Google Ads only |

Google does not say what each cookie holds. From the names and products, we take `_gcl_dc` to be the one that stores the `dclid`, and `FPGCLDC` to be its counterpart set by a [server container](doc:display-video-360/setup/server-side). YouTube clicks from DV360 carry a `gclid`, so we would look for them in `_gcl_aw`, but Google does not confirm that.

On Google's own `doubleclick.net`, the `IDE` cookie lasts 13 months in the EEA and UK and 24 months elsewhere.[^5] On your site that is a third-party cookie. Safari blocks all of those by default,[^7] so there an ad view, which leaves no click ID on your site, is harder to join to a conversion than a click.

## Across domains

If people land on one domain and convert on another, the click cookie has to be carried across. Google's cross-domain linking covers Floodlight: the tag adds a `_gl` parameter to links to the domains you list, and the tag on the second domain reads it if it is set up to. Listing the domains on both sites does that. The parameter expires after two minutes, so it cannot be put in saved or emailed links.[^8]

In Tag Manager, list the domains on the **Settings** tab if the container uses destination tags, and in a Conversion Linker tag if it does not. In code, put `gtag('set', 'linker', {'domains': ['example.com']})` above the `js` command.[^8]

## Other platforms' click IDs

Campaign Manager 360 can pass on click IDs from Snapchat, Meta, Reddit, TikTok and Yahoo when its **Third-party click ID passthrough** setting is on. Google's list gives TikTok's as `ttcid`.[^9] This belongs to Campaign Manager 360, not DV360.
