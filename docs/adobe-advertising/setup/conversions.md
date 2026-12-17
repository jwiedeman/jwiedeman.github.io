---
title: Conversion tracking
summary: Choose how conversions reach Adobe Advertising, through Analytics events, an EF ID feed from your own systems, or Adobe's conversion tags, and use transaction IDs to stop the same order counting twice.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-about.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-advertising.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-analytics.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/format-conversion-tag-jsv3.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/faqs-conversion-page-view-tracking-tags.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/feed-efid.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/feed-transaction-id.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/tracking-about.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/prerequisites.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/javascript.md
order: 2
---

## The options

| Method | How conversions arrive | Adobe recommends | Main weakness |
|---|---|---|---|
| **Adobe Analytics** | Analytics standard and custom events, sent hourly, keyed by EF ID | Yes | Safari limits the lookback to seven days, reset on each visit |
| **EF ID feed** | You store the `ef_id` from the landing URL with each order and upload a daily file of conversions | Yes | You must capture and send the feed. Conversions up to 180 days after the click |
| **First-party pixel** | ID service plus conversion mapping tag plus JavaScript v3 tag | No | Seven-day Safari lookback |
| **Legacy pixel** | Image or JavaScript tag relying on Adobe's third-party cookie | No | Safari blocks it entirely |
| **Transaction ID feed** | Pixel captures a transaction ID; you send offline outcomes for those IDs | No | Not automated; IDs missed where the pixel is blocked |
| **Google conversions** | Imported from Google Ads with a `GGL_` prefix | | No offline data; Microsoft conversions not included |

Search, Social, & Commerce can also use ChatGPT Ads conversions, through that network's own pixel.

## With Adobe Analytics

Your implementation team chooses which Analytics events Adobe Advertising receives, sets the `ef_id` variable's expiration to your click lookback window, and adds the `ef_id` token to click-tracking URLs. After that, every event the report suite records flows to Adobe Advertising each hour along with page views, visits and time spent. Only events go across: Analytics segments, calculated metrics and eVars are not used for bidding.

## With an EF ID feed

1. Your team turns on **EF Redirect** with redirect type **Token** and **Auto Upload** for the accounts or campaigns. Switching redirect type later means regenerating every tracking URL.
2. Your site reads `ef_id` from the landing URL and stores it unchanged, case included, with the visitor's session and then the order.
3. You upload a file of EF ID, transaction date, metrics and ideally a transaction ID to the location Adobe gives you.
4. Adobe matches each row to the click. Rows that match nothing are reported as orphan transactions.

This needs no tags and is unaffected by browser cookie rules, and it can carry offline sales.

## With Adobe Advertising tags

Generate a tag per set of conversion metrics in Search, Social, & Commerce (or through the Adobe Advertising extension in Tags). JavaScript v3 is the current version; image tags are only for sites that forbid JavaScript. The tag reports properties named `ev_<name>`, for example `ev_registration=1` or `ev_revenue=59.98`, and a transaction ID in `ev_transid`. The tag records a conversion only if the browser still has the Adobe Advertising cookie from the click; the conversion mapping tag on landing pages keeps that link alive in Safari and Firefox.

## Stop duplicate conversions

- **Tags:** include `ev_transid` with your real order ID ("Include unique transaction IDs" when generating the tag). Adobe discards repeats with the same transaction ID and property value.
- **Feeds:** include a transaction ID per row.
- **Analytics:** deduplication happens in Analytics with `purchaseID` and event serialization before events are sent. See [Adobe Analytics ecommerce](doc:adobe-analytics/setup/ecommerce#stop-duplicate-orders).
- **Two methods at once:** Adobe's documentation describes no deduplication between methods. If the same order arrives through Analytics and through a tag, use only one of them as the conversion metric in portfolio objectives.

How credit is split between clicks and impressions is covered in [attribution](doc:adobe-advertising/setup/attribution).
