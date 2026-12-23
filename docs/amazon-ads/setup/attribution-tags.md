---
title: Amazon Attribution tags
summary: Amazon Attribution measures how Google, Meta, email and other non-Amazon marketing drives sales on Amazon, using maas parameters added to links that point at your product pages or Store; the last tagged click in 14 days gets the credit.
status: proven
checked: 2026-12-22
sources:
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/amazon-attribution/overview.md
    quotes:
      - "Amazon Attribution is currently available in beta to professional seller brand owners enrolled in Amazon Brand Registry and vendors"
      - "US, Canada, Mexico, UK, Germany, France, Italy, Spain, and Netherlands"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/amazon-attribution/get-started.md
    quotes:
      - "Legacy Amazon Attribution accounts are no longer accessible through a web browser interface but still function as usual through the API."
      - "Advertisers eligible for Amazon Attribution can access it through the advertising console"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/amazon-attribution/how-to.md
    quotes:
      - "Calling a tag-retrieval endpoint is a mandatory step required to enable measurement for each profile"
      - "Do not modify tags created in the Amazon Ads console for use with the API"
      - "Amazon Attribution offers tags that include macros for publishers such as Google Ads, Facebook, Microsoft Ads, and Pinterest."
      - "the same tag cannot be used across more than one landing page URL"
      - "must be no longer than 255 characters (after all macros are expanded) and must not contain the following characters, even if they are URL-escaped"
      - "aa_campaignid values must be unique per account. Do not re-use the same campaign id among multiple advertisers or across multiple markets."
      - "within the URL parameters tracking field"
      - "preceded by the {unescapedlpurl} macro for Google or the {lpurl} macro for Microsoft"
      - "Remove any pre-existing ref_ or tag parameters from the click-through URL"
      - "the last-clicked tag in the 14-day window gets full credit"
      - "Conversions will not be attributed to Amazon ads or any other links not tagged by the given profile."
      - "these products may not be associated to your campaign by Amazon Attribution"
      - "Clicks may take up to 24 hours to appear, and conversions may take up to 48 hours."
      - "performs historical restatements every 1, 7, and 28 days"
      - "limited to the top 100 products per campaign"
      - "masked rows will show metric values as zero"
      - "conversion metrics will reflect conversions on non-promoted products in the same brand"
      - "only the tracking template at the lowest level fires"
      - "for a complete list. | Last 13 months |"
      - "for a complete list. | Last 90 days |"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/amazon-attribution/troubleshooting.md
    quotes:
      - "that means the publisher could not process the macro"
      - "Amazon Attribution API only attributes conversions to clicks, not impressions."
      - "A tag will only measure conversions for products belonging to the selling account associated with the profile of that tag."
order: 7
---

Amazon Attribution works the other way round from the [Ad Tag](doc:amazon-ads/setup/install). The ad runs somewhere else, the click lands on Amazon, and Amazon reports the page views, add-to-carts and purchases that follow. No code goes on any website. The tag is a set of URL parameters.

## Who can use it

It is a beta for professional sellers in Brand Registry and for vendors, in the US, Canada, Mexico, the UK, Germany, France, Italy, Spain and the Netherlands.[^1] You reach it from the same console as sponsored ads. The old standalone Attribution accounts have no web interface any more and work only through the API.[^2]

## What a tag looks like

```text
https://www.amazon.com/dp/B0XXXXXXXX?maas=maas_adg_api_XXXXXXXXX_macro_1_99&ref_=aa_maas&tag=maas&aa_campaignid={campaignid}&aa_adgroupid={adgroupid}&aa_creativeid=ad-{creative}_{targetid}_dev-{device}_ext-{feeditemid}
```

An illustration only. Generate your own in the console or with the API, and do not mix the two: Amazon warns against reusing console tags for API campaigns.[^3] API users must also call a tag endpoint once for each profile, because that call is what turns measurement on.[^3]

Leave `maas`, `ref_` and `tag` as Amazon generates them. Any `ref_` or `tag` already on the link has to go, or the numbers are wrong.[^3] The `aa_` values become the campaign, ad group and creative in your reports.

## Macro and non-macro tags

**Macro tags** exist for publishers such as Google Ads, Microsoft Ads, Facebook and Pinterest. The publisher fills in the `{...}` parts at click time, so one tag serves all your campaigns there.[^3] Put it in a field that processes macros:[^3]

| Publisher | Field |
|---|---|
| Google Ads | Tracking template, after `{unescapedlpurl}` |
| Microsoft Ads | Tracking template, after `{lpurl}` |
| Facebook | URL parameters |

If tracking templates exist at several levels in a search account, only the lowest one fires, so an old ad group template silently replaces the campaign's Amazon tag.[^3]

**Non-macro tags** are for everything else, such as email and influencers. You fill in the IDs. Each tag can point to one landing page only; for a new page, make a new tag with a new creative ID.[^3]

IDs may have at most 255 characters after macros are filled in, and may not contain `/ & = # ? + ' " % $`, even URL-escaped. Use each campaign ID for one account and one marketplace.[^3]

## How credit is given

The last click on one of your tagged links within 14 days gets all the credit. Clicks on Amazon's own ads and on other accounts' links are left out,[^3] and views never count.[^4] The same sale can therefore appear in both your Amazon ad reports and your Attribution reports. Do not add the two together.

Sales of the linked product are **promoted**. Sales of other products of the same brand are **brand halo**.[^3] Products sold by another selling account are not measured at all.[^4]

A Store page made only of dynamic widgets, such as best sellers, may leave its products out of the campaign. Add the products you care about to the page directly.[^3]

## Read the reports

Clicks take up to 24 hours to appear and conversions up to 48. Amazon restates the figures after 1, 7 and 28 days for late orders and returns, so reload the last 30 days each day if you keep a copy.[^3] Performance reports go back 13 months. Product reports go back 90 days and list the top 100 products per campaign.[^3]

**A zero may not be a zero.** Until a row has 10 clicks, Amazon shows its figures as zero to protect privacy.[^3] Tags split too finely never get past that. Request the report at campaign or ad group level instead of adding up the small rows.

If a campaign is called `{campaignid}` in the report, the publisher did not fill in the macro. The tag is in the wrong field or belongs to another publisher.[^4]
