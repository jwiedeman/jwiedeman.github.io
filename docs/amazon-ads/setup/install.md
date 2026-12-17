---
title: Install the Amazon Ad Tag
summary: Create the account's one Amazon Ad Tag in Ads data manager, put its base code in the head of every page or deploy Amazon's Google Tag Manager template, and check it with the Ad Tag Helper extension.
status: reviewed
checked: 2026-12-16
sources:
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/how-amazon-ad-tag-works
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/set-up-the-tag
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/validate-and-share
  - https://github.com/amzn/ads-pao-amznjs-gtm-template
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/faq
  - https://ppc.land/north-america-no-longer-has-amazon-ad-tag-setup-to-itself/
order: 1
---

The Amazon Ad Tag (AAT) is a JavaScript library, `amzn.js`, that sends events from your site to Amazon. Each account gets [[fact:amazon-ads#tags_per_account]] tag. Creating it also creates an event dataset in Ads data manager to receive the data.

## Before you start

- **Decide where the tag lives.** A tag in a standalone advertiser account is usable only there. If the data must reach several advertiser accounts, create it in a manager account, because only manager accounts can share datasets.
- **Accept the data terms.** Each user accepts them separately; a colleague's acceptance does not cover you.
- **Check the account's default country.** It decides which regional consent rules apply to incoming events.

Since November 2026 Ads data manager creates tags for accounts in all three regions (NA, EU, FE). Before that, EU and FE advertisers used Events Manager in the old campaign manager.

## 1. Create the tag

1. In the side menu, open [[fact:amazon-ads#tag_path]].
2. Name the tag and add a description if you want one.
3. Leave **Include base code** selected, pick the events the page captures, and copy the generated code.
4. Click **Create ad tag**. The tag ID appears, and the dataset shows in the **Datasets** list straight away with no events. An empty dataset is normal at this point.

## 2. Add the base code

Use one of these, not both.

### A. Code on the page

Put the base code as high in `<head>` as you can, on every page where an event can happen. It loads `amzn.js`, queues calls made before the library arrives, registers your tag ID and sends a `PageView`. Do not add it twice to the same page.

This is the shape Amazon publishes. Copy yours from the console rather than this one; we have not run it.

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

`setRegion` takes `NA` or `EU`. Amazon's GTM template maps NA to North America, South America, Japan and Australia; we could not confirm a separate value for other Far East accounts.

For EEA and UK visitors, the consent library must load first. See [consent](doc:amazon-ads/setup/consent).

### B. Google Tag Manager

Amazon publishes two templates in the Community Template Gallery:

| Template | Runs |
|---|---|
| **Amazon Advertising Tag** | In the browser |
| **Amazon Advertising Tag - Server Side** | In a server container, which forwards events to Amazon |

1. In GTM, open **Templates → Tag Templates → Search Gallery**, find **Amazon Advertising Tag** by amzn, and add it.
2. Create a tag from it. Enter the tag ID and the region.
3. Choose **Manual** mode to map each field yourself, or **Automatic (GA4)** to read the event name, value, currency, items and `transaction_id` from a GA4 ecommerce data layer.
4. Trigger it on All Pages for `PageView`, and on your own triggers for other events. Preview, then publish.

The template respects GTM consent mode: if `ad_storage` or `ad_user_data` is denied, it does not fire. With no consent mode set up in the container, it fires as normal.

Amazon also lists Tealium and Tag Commander templates, and says the tag works in Ensighten and Adobe's tag manager through those vendors' support teams.

## 3. Check it

1. Install the **Amazon Ad Tag Helper** Chrome extension and pin it. It is off in incognito windows unless you enable it in `chrome://extensions`.
2. Browse your site. The icon counts events; click it to see each event, its attributes, warnings and errors. It also flags pages still running the old Simple Pixel.
3. In the browser's Network tab, filter by your tag ID and confirm a 200 response from `s.amazon-adsystem.com`.

Events can take up to 24 hours to appear in the dataset. If the Helper shows them and the dataset stays empty, the usual cause is a missing country code. See [common problems](doc:amazon-ads/troubleshoot/common-problems).

## Next

The tag now sends page views. To count anything as a conversion, [send events and create conversion definitions](doc:amazon-ads/setup/track-events).
