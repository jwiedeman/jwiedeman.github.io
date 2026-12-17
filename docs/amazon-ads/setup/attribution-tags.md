---
title: Amazon Attribution tags
summary: Amazon Attribution measures how Google, Meta, email and other non-Amazon marketing drives sales on Amazon, using maas parameters added to links that point at your product pages or Store; the last tagged click in 14 days gets the credit.
status: reviewed
checked: 2026-12-16
sources:
  - https://advertising.amazon.com/API/docs/en-us/guides/amazon-attribution/overview
  - https://advertising.amazon.com/API/docs/en-us/guides/amazon-attribution/get-started
  - https://advertising.amazon.com/API/docs/en-us/guides/amazon-attribution/how-to
  - https://advertising.amazon.com/API/docs/en-us/guides/amazon-attribution/troubleshooting
  - https://advertising.amazon.com/API/docs/en-us/guides/conversions/05-attribution-tags
order: 7
---

Amazon Attribution works the other way round from the [Ad Tag](doc:amazon-ads/setup/install). The ad runs somewhere else, the click lands on Amazon, and Amazon reports what that click led to: product page views, add-to-carts and purchases. No code goes on any website. The tag is a set of URL parameters.

## Who can use it

Amazon lists it as a beta for professional sellers enrolled in Brand Registry and for vendors, in the US, Canada, Mexico, UK, Germany, France, Italy, Spain and the Netherlands. It is used from the same console as sponsored ads. Old standalone Amazon Attribution accounts no longer have a web interface but still work through the API.

## What a tag looks like

A link to an Amazon product detail page or Store page, with parameters such as these added:

```text
https://www.amazon.com/dp/B0XXXXXXXX?maas=maas_adg_api_XXXXXXXXX_macro_1_99&ref_=aa_maas&tag=maas&aa_campaignid={campaignid}&aa_adgroupid={adgroupid}&aa_creativeid=ad-{creative}_{targetid}_dev-{device}_ext-{feeditemid}
```

An illustration only. Generate your own tag in the console or with the Attribution API; the `maas` value is specific to your account and publisher.

| Parameter | Holds |
|---|---|
| `maas` | Identifies your Attribution account and publisher |
| `ref_`, `tag` | Fixed values the tag needs. Remove any `ref_` or `tag` already on the link, or measurement breaks |
| `aa_campaignid`, `aa_adgroupid`, `aa_creativeid` | Your campaign structure. Amazon creates matching campaigns, ad groups and creatives from them |

## Macro and non-macro tags

- **Macro tags** exist for publishers such as Google Ads, Microsoft Advertising, Meta and Pinterest. The publisher fills the `{...}` placeholders at click time, so one tag serves every campaign on that publisher. Put it in a field that processes macros: the tracking template after `{unescapedlpurl}` in Google Ads or `{lpurl}` in Microsoft Advertising, and **URL parameters** in Meta.
- **Non-macro tags** are for everything else: email, influencers, affiliates. You fill the IDs yourself, and one tag can point to only one landing page. To change the page, make a new tag with a new creative ID.

ID values must be 255 characters or fewer after expansion and must not contain `/ & = # ? + ' " % $`, even URL-escaped. Use each `aa_campaignid` for one account and one marketplace only.

## How credit is given

The last click on one of your tagged links within 14 days gets all the credit. Clicks on Amazon's own ads and on links from other Attribution accounts are not counted. Sales of the linked product are reported as **promoted**; sales of other products from the same brand appear as **brand halo**.

Store pages with dynamic widgets, such as best sellers or recommendations, may not associate those products with the campaign. Add the ASINs to the Store page directly if you need them measured.

## Reports

Clicks appear within 24 hours, conversions within 48. Figures are restated after 1, 7 and 28 days for late orders and returns, so refresh the last 30 days daily if you copy the data elsewhere. Performance reports go back 13 months; product reports 90 days and only the top 100 products per campaign. Any row with fewer than 10 clicks is hidden, so do not add so many macros that each tag gets a handful of clicks.

If campaign IDs show up in reports as literal `{campaignid}`, the publisher did not expand the macro: the tag is in a field that does not process macros, or it was escaped wrongly inside a wrapped link. With non-macro tags, your own system must fill the IDs.
