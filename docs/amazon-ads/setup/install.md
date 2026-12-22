---
title: Install the Amazon Ad Tag
summary: Create the account's one Amazon Ad Tag in Ads data manager, put its base code in the head of every page or deploy Amazon's Google Tag Manager template, and check it with the Ad Tag Helper extension.
status: proven
checked: 2026-12-22
sources:
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/how-amazon-ad-tag-works.md
    quotes:
      - "is a JavaScript pixel that captures website events and streams them to Amazon Ads Data Manager"
      - "Terms are accepted per user, so a colleague's acceptance on the same account does not cover you."
      - "create the tag at the manager account, because data sharing is only available there"
      - "Your default country setting, which determines the regional consent rules applied to incoming records."
      - "You can create ad tags through Ads data manager for advertising accounts in NA, EU and FE."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/set-up-the-tag.md
    quotes:
      - "In the navigation side menu select Data and events > Data manager, select Sources, and on the Amazon Ad Tag card select Create Ad Tag. You can create one tag per account"
      - "Leave Include base code selected."
      - "If a page already has the base code for this tag, do not add it twice"
      - "an empty dataset with zero destinations is the expected state immediately after setup"
      - "as high in the <head> as possible so it loads before any user interaction"
      - "Creates a placeholder function that queues calls made before the library finishes loading"
      - "Fires the initial PageView event on every page load"
      - "go to Templates > Tag Templates > Search gallery"
      - "Search for Amazon Advertising Tag for a client-side install, or Amazon Advertising Tag - Server Side for a server-side install"
      - "Use the Amazon Ad tag template in the Tealium library."
      - "Contact your Ensighten or Adobe tag manager representative to implement it"
  - url: https://raw.githubusercontent.com/amzn/ads-pao-amznjs-gtm-template/main/README.md
    quotes:
      - "NA — North America, South America, Japan, and Australia"
      - "If ad_storage or ad_user_data consent is denied, the tag will not fire."
      - "If no consent mode is configured in the container, the tag fires as usual with no behavior change."
      - "automatically reads event name and attributes (value, currency, brand, category, productId, user data) from the"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/validate-and-share.md
    quotes:
      - "The extension is disabled in incognito mode by default."
      - "flags any site still running the deprecated Simple Pixel"
      - "that you receive a 200 response from https://s.amazon-adsystem.com"
      - "A number on the icon shows how many ad tag events have fired."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/faq.md
    quotes:
      - "Events without a country code are rejected server-side."
      - "Allow up to 24 hours for events to appear in the dashboard."
  - url: https://ppc.land/north-america-no-longer-has-amazon-ad-tag-setup-to-itself/
    quotes:
      - "European and Far East accounts built theirs in Events Manager, a separate area of the campaign console."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/country-code-and-consent.md
    quotes:
      - "Load the Amazon Consent library (amzn-consent.js) before the AAT script (amzn.js)"
  - url: https://c.amazon-adsystem.com/aat/amzn.js
    quotes:
      - "MEASUREMENT_TOKEN_FULLY_ENABLED_REGIONS:[NA,FE]"
      - "MEASUREMENT_TOKEN_FETCH_COUNTRY_HEADER:https://c.amazon-adsystem.com/aat/amzn.js"
      - "NA:https://s.amazon-adsystem.com/iu3,EU:https://aax-eu.amazon-adsystem.com/s/iu3,FE:https://aax-fe.amazon-adsystem.com/s/iu3"
      - "CSP blocked fetch → setting region to UNKNOWN for GDPR safety"
order: 1
---

The Amazon Ad Tag (AAT) is a script, `amzn.js`, that sends events from your site to Amazon Ads data manager.[^1] Each account gets [[fact:amazon-ads#tags_per_account]] tag.[^2] Creating it also creates the dataset that receives its events.

## Before you start

- **Decide which account owns it.** If several advertiser accounts need the data, create the tag in the manager account. Only that kind can share.[^1] See [account structure](doc:amazon-ads/admin/account-structure).
- **Accept the data terms yourself.** Acceptance is per user, so a colleague's does not cover you.[^1]
- **Check the account's default country.** It sets which regional consent rules apply to incoming records.[^1]

## 1. Create the tag

1. In the side menu, open [[fact:amazon-ads#tag_path]].[^2]
2. Name it, leave **Include base code** selected, and pick the events the page captures.[^2]
3. Copy the generated code and select **Create ad tag**.

The new dataset is empty until events arrive. That is normal.[^2]

All three regions (NA, EU and FE) can now do this.[^1] Until November 2026, accounts in Europe and the Far East used Events Manager instead, according to PPC Land, so older instructions may send you there.[^6]

## 2. Add the base code

Use one of these, not both.

### A. Code on the page

Put the base code as high in `<head>` as you can, on every page where an event can happen, and only once per page.[^2] It queues events until `amzn.js` has loaded, and sends a `PageView` on every load.[^2]

This is the shape Amazon publishes. Copy yours from the console rather than this one, which we have not run.

```html
<script>
!function(w,d,s,t,a){if(w.amzn)return;w.amzn=a=function(){
w.amzn.q.push([arguments,(new Date).getTime()])};a.q=[];
a.version="0.0";s=d.createElement("script");
s.src="https://c.amazon-adsystem.com/aat/amzn.js";
s.id="amzn-pixel";s.async=true;
t=d.getElementsByTagName("script")[0];
t.parentNode.insertBefore(s,t)}(window,document);
amzn("setRegion", "NA");
amzn("addTag", "YOUR_TAG_ID");
amzn("trackEvent", "PageView");
</script>
```

Three things around it matter:

- **Consent and country.** Amazon's consent library has to load before this code.[^7] Without a country code Amazon throws the events away.[^5] Set up [consent and country code](doc:amazon-ads/setup/consent) in the same release.
- **Region.** Keep the `setRegion` value from your own code. Amazon's sample shows only `NA`; the script also accepts `EU` and `FE`.[^8]
- **Content Security Policy.** Allow `c.amazon-adsystem.com` for connections as well as scripts. The tag fetches from it to learn the visitor's country, and if that is blocked it treats the visitor as European to be safe.[^8] Events go to a host for the region: `s.amazon-adsystem.com` (NA), `aax-eu.amazon-adsystem.com` (EU) or `aax-fe.amazon-adsystem.com` (FE).[^8] Visitors the tag places in Europe use the EU host even if your code says `NA`, so allow both.

### B. Google Tag Manager

1. Open **Templates → Tag Templates → Search Gallery**, find **Amazon Advertising Tag** by amzn and add it.[^2]
2. Create a tag from it and enter the tag ID and region. `NA` there covers the Americas, Japan and Australia; the other choice is `EU`.[^3]
3. Choose **Manual** to map fields yourself, or **Automatic (GA4)** to read the event name, value, currency and product from a GA4 ecommerce data layer.[^3]
4. Fill in the **Amazon Consent** section. See [consent in Google Tag Manager](doc:amazon-ads/setup/consent#in-google-tag-manager).
5. Trigger it on All Pages for `PageView` and on your own triggers for the rest.

The template does not fire while GTM consent mode denies `ad_storage` or `ad_user_data`. If the container has no consent mode at all, it fires for everyone.[^3]

There is also a [server-side template](doc:amazon-ads/setup/server-side#server-side-gtm). Tealium has its own template. For Ensighten and Adobe, Amazon sends you to your representative there.[^2]

## 3. Check it

1. Install the **Amazon Ad Tag Helper** extension for Chrome. It is off in incognito windows until you allow it.[^4]
2. Browse the site. The number on the icon counts events, and the panel shows each one's attributes and errors. It also flags pages that still carry the retired Simple Pixel.[^4]
3. In the browser's Network tab, filter by your tag ID and look for a 200 response from `s.amazon-adsystem.com`,[^4] or from the EU or FE host above.

Allow up to 24 hours for events to appear in Amazon.[^5] If the Helper sees them and the dataset stays empty, go to [common problems](doc:amazon-ads/troubleshoot/common-problems#events-fire-but-the-dataset-is-empty).

The tag now records page views. Nothing counts as a conversion until you [create conversion definitions](doc:amazon-ads/setup/track-events#turn-events-into-conversions).
