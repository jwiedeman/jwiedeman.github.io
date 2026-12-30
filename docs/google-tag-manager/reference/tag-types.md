---
title: "Tag types"
summary: "Every tag type built in to web containers, and which ones work in AMP, app and server containers."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/17326492
    quotes:
      - "Select Tag Configuration Google Ads Google Ads"
      - "Select Tag Configuration Floodlight Floodlight"
      - "To find your Conversion Source ID, follow the steps described here. It would be the ID starting with MC-."
  - url: https://support.google.com/tagmanager/answer/9442095
    quotes:
      - "Click Tag Configuration > Google Analytics > Google Analytics"
  - url: https://support.google.com/tagmanager/answer/12324388
    quotes:
      - "Destination tags allow you to connect a Google destination to your Google Tag Manager container and send data directly"
      - "Floodlight configuration (used in Campaign Manager 360, Display & Video 360)"
      - "Merchant Center conversion source"
  - url: https://support.google.com/tagmanager/answer/13034206
    quotes:
      - "you will configure a Google Analytics: GA4 Event tag and then create a trigger that specifies when you want to send the event"
  - url: https://developers.google.com/tag-platform/tag-manager/restrict
    quotes:
      - "Google Ads Conversion Tracking Tag"
      - "Google Ads Remarketing Tag"
      - "Floodlight Counter Tag"
      - "Floodlight Sales Tag"
      - "Google tag (formerly Google Analytics Configuration)"
      - "Google Analytics Tag (legacy)"
      - "Bing Ads Universal Event Tracking"
      - "Affiliate Window Conversion Tag"
      - "Rawsoft FoxMetrics"
      - "LinkedIn Tag"
      - "Hotjar Tracking Code"
      - "Twitter Universal Website Tag"
  - url: https://support.google.com/tagmanager/answer/7549390
    quotes:
      - "The conversion linker tag automatically detects the ad click information in your landing page URLs, and stores this information in first-party cookies and browser local storage"
      - "If a container loads a Google tag or a Destination tag for your destination in Google Tag Manager on every page, it does not also need a conversion linker tag."
  - url: https://support.google.com/analytics/answer/11583528
    quotes:
      - "Starting July 1, 2023: Standard Universal Analytics properties stopped processing hits"
      - "received a one-time processing extension ending on July 1, 2024"
  - url: https://support.google.com/tagmanager/answer/6107167
    quotes:
      - "The Custom Image tag is used to deploy a pixel tag."
      - "The Custom HTML Tag type allows you to deploy a tag that isn't yet supported via Tag Manager."
      - "In mobile app containers, the Function Call tag allows you to execute pre-registered functions."
  - url: https://support.google.com/tagmanager/answer/6106924
    quotes:
      - "This page lists the tag template types that are natively supported by Google Tag Manager."
      - "AdAdvisor (now Neustar)"
      - "Personali (now Namogoo)"
      - "Perfect Audience Pixel (now SharpSpring Ads)"
      - "Turn (now Amobee)"
      - "ClickTale (OBSOLETE)"
      - "Google Consumer Surveys"
      - "Microsoft Bing Ads"
      - "The indicated tags have vendor requirements for Android & iOS that include installation of their SDK alongside Tag Manager."
      - "AppsFlyer* ✓ AT Internet"
      - "Kochava ✓ Salesforce DMP (Krux)"
      - "Singular ✓ Snowplow"
      - "Firebase Analytics"
  - url: https://support.google.com/tagmanager/answer/4620708
    quotes:
      - "Launched tag templates for Quora Pixel and Pinterest Tag."
      - "April 25, 2019"
      - "Launched Google Ads Conversion Tracking tag for server-side containers."
      - "Launched Google Ads Remarketing tag for server-side containers."
      - "Launched Floodlight Sales & Counter tags for server-side containers."
      - "The Google Analytics: GA4 tag in server containers now sends data to regional data centers"
      - "Custom templates for server-side Tag Manager are now available."
  - url: https://support.google.com/tagmanager/answer/9205783
    quotes:
      - "AMP tags with Tag Manager Support"
      - "Adobe Analytics AT Internet Burt Chartbeat Clicky comScore Custom image Cxense Floodlight Google Ads Google Analytics"
      - "Parse.ly Piano Quantcast Segment SimpleReach Snowplow Webtrekk"
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/consent-mode
    quotes:
      - "In order for this tag to work, you need to install the Conversion Linker tag in the server container."
      - "In order for these tags to work, you need to install the Conversion Linker tag in the server container."
  - url: https://www.analyticsmania.com/post/optimized-tagging-experience-in-gtm/
    quotes:
      - "The old Google Tag is still available under Other Google. Conversion Linker is also there, and it's marked as Legacy in the tag picker."
  - url: https://support.google.com/google-ads/answer/6095883?hl=en
    quotes:
      - "Scroll down and select Google Ads Calls from Website Conversion."
      - "The phone snippet replaces a phone number on your website with a Google forwarding number."
  - url: https://support.google.com/google-ads/answer/13262500?hl=en
    quotes:
      - "Select Google Ads User-Provided Data Event."
      - "isn't available on the conversion event page, but is available on a previous page"
  - url: https://www.simoahava.com/analytics/server-side-tagging-google-tag-manager/
    quotes:
      - "The HTTP Request tag lets you create an outgoing HTTP request to any destination."
order: 1
---

## Google

| Tag | Use |
|---|---|
| Google Analytics | [Destination tag](doc:google-tag-manager/setup/google-tag) for GA4[^2] |
| Google Analytics: GA4 Event | [Sends one event](doc:google-tag-manager/setup/track-events)[^4] |
| Google Ads | Destination tag for an Ads account[^1] |
| Google Ads Conversion Tracking | Records a conversion[^5] |
| Google Ads Remarketing | Feeds remarketing audiences[^5] |
| Google Ads Calls from Website Conversion | Swaps the phone number on the page for a Google forwarding number, so that calls can be counted[^14] |
| Google Ads User-Provided Data Event | Collects an email, phone number or address for [enhanced conversions](doc:concepts/tracking/enhanced-conversions) when the visitor enters it on a page before the conversion page[^15] |
| Floodlight | Destination tag for Campaign Manager 360 and Display & Video 360[^3] |
| Floodlight Counter, Floodlight Sales | Floodlight activities[^5] |
| Merchant Center | Destination tag for a conversion source, whose ID starts with `MC-`[^1] |
| Conversion Linker | Stores ad click details in first-party cookies and local storage. Not needed when a Google or destination tag for that product runs on every page[^6] |
| Google Tag | The older base tag, formerly GA4 Configuration[^5] |

In the tag picker, Google Tag and Conversion Linker now sit under **Other Google**, and Conversion Linker is marked Legacy, as Analytics Mania found in November 2026.[^13]

Universal Analytics tags (Google calls the type "legacy"[^5]) do nothing useful. Standard properties stopped taking data in July 2023, and 360 properties a year later.[^7] Delete any that remain.

### Which tag records a completed order?

Start with the destination. The store can announce a [single purchase](doc:google-tag-manager/setup/ecommerce) and let each intended destination use its own tag.

| Goal | Tag to inspect | Value to compare |
|---|---|---|
| Report purchases in GA4 | Google Analytics: GA4 Event[^4] | Event name and ecommerce transaction ID |
| Record a website conversion directly in Ads | Google Ads Conversion Tracking[^5] | Conversion action and order ID |
| Count calls from a website number | Google Ads Calls from Website Conversion[^14] | Number shown to the visitor |

If the Ads account also imports the GA4 purchase, review [which conversion action drives bidding](doc:google-ads/setup/track-events#primary-or-secondary) before adding another sender.

## Custom

| Tag | Use |
|---|---|
| [Custom HTML](doc:google-tag-manager/use/custom-html) | Any script or markup[^8] |
| Custom Image | A pixel[^8] |
| [Templates](doc:google-tag-manager/use/templates) | Anything added from the gallery or built by you |

## Vendor tags built in to web containers

This list comes from Google's page of supported tags,[^9] matched with its table of web tag IDs:[^5]

AB Tasty, AdAdvisor (now Neustar), AdRoll, AWIN, Bizrate Insights, comScore, Conversant, Crazy Egg, Criteo, DistroScale, dstillery, Eulerian, FoxMetrics (Rawsoft), Hotjar, Infinity, K50, LeadLab, LinkedIn, Lytics, Marin, Microsoft Advertising (listed as Bing Ads), Mouseflow, Nielsen, Nudge, Oktopost, Optimise Media, OwnerListens, Perfect Audience (now SharpSpring Ads), Personali (now Namogoo), Pinterest, Placed, Pulse Insights, Quantcast, Quora, SaleCycle, Shareaholic, Survicate, Tradedoubler, Turn (now Amobee), Twitter, UpSellIt, Ve Interactive, VisualDNA, Xtremepush, Yieldify. Google also still lists ClickTale, marked obsolete, and Google Consumer Surveys.[^9]

Meta and TikTok are not on it. Neither is anything recent: the last new web vendor tags we found in Google's release notes are Quora and Pinterest, in April 2019.[^10] So compare a built-in tag with the vendor's current instructions before you use it, and check whether the vendor offers a gallery template.

## Other containers

| Container | Available |
|---|---|
| AMP | Google Ads, Google Analytics, Floodlight, Custom Image, LinkedIn, and analytics tools such as Adobe Analytics, Chartbeat, comScore, Parse.ly, Piano, Quantcast, Segment and Snowplow. Custom HTML is not on the list[^11] |
| iOS, Android | Google Analytics (Firebase), Google Ads, Floodlight, Custom Image, adjust, AppsFlyer, Kochava, Singular and Tune.[^9] Function Call runs a function in the app.[^8] adjust, AppsFlyer and Tune also need the vendor's SDK in the app[^9] |
| Server | Google Analytics: GA4, Google Ads Conversion Tracking, Google Ads Remarketing, Floodlight Counter and Sales, custom templates,[^10] HTTP Request, which calls any address,[^16] and Conversion Linker, which the Ads and Floodlight tags depend on[^12] |
