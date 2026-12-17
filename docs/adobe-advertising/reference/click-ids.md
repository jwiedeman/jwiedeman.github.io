---
title: Click IDs and tracking parameters
summary: Adobe Advertising adds s_kwcid (the AMO ID, naming the ad) and ef_id (the EF ID, naming the click or impression) to landing URLs, and both must survive redirects unchanged.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/ids.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/_includes/amo-id.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/_includes/ef-id.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/dimensions/amo-id.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/dimensions/amo-ef-id.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/marketing-channels/mc-proc-rules.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/tracking-about.md
order: 1
---

| Parameter | Name | Identifies | Used for |
|---|---|---|---|
| `s_kwcid` | AMO ID | The ad combination: channel, account, campaign, ad, keyword or placement. Many clicks share one value | Classifying ads in Analytics and joining Adobe Advertising impressions, clicks and cost to it |
| `ef_id` | EF ID | One click or ad exposure, at browser or device level | The key for sending Analytics conversions back to Adobe Advertising for reporting and bidding |

Adobe sometimes calls the AMO ID "squid", from `s_kwcid`.

## AMO ID formats

The first segment is the channel: `AC` for DSP, `AL` for Search, Social, & Commerce.

```text
AC!{ad key}!{placement key}
AL!{user}!3!{creative}!{matchtype}!{placement}!{network}!{product partition}!{keyword}!{campaign id}!{ad group id}
AL!{user}!10!{ad id}!!!!{order item id}!!{campaign id}!{ad group id}
```

The second line is Google Ads (the last two fields appear in the newer format, which supports Performance Max and experiment campaigns). The third is Microsoft Advertising. The number after the user ID is the network:

| ID | Network |
|---|---|
| 3 | Google Ads |
| 10 | Microsoft Advertising |
| 45 | Meta |
| 86 | Yahoo DSP (formerly Yahoo! Display Network) |
| 87 | Naver |
| 88 | Baidu |
| 90 | Yandex |
| 94 | LY Ads (formerly Yahoo! Japan Ads) |
| 105, 106 | Yahoo Native, Pinterest (both deprecated) |

## EF ID formats

```text
{gclid}:G:s                 Google Ads search click
{msclkid}:G:s               Microsoft Advertising search click
{visitor id}:{timestamp}:d  DSP display click-through
{visitor id}:{timestamp}:i  DSP display impression (view-through)
{visitor id}:{timestamp}:s  Search click on other networks
```

The visitor ID is Adobe Advertising's own ID, also called the surfer ID.

## How the parameters get onto URLs

Adobe's recommended method is **server-side insertion**, set up by your Adobe team: the pixel server appends `s_kwcid` to landing page suffixes for DSP views and for Google Ads and Microsoft Advertising clicks with **Auto Upload** on. Otherwise, add the parameter to the account-level append parameters or landing page suffixes yourself.

For Google Ads and Microsoft Advertising, which support parallel tracking, the click goes to your site first and to Adobe's pixel server in the background. Other networks send the click through Adobe's redirect, which sets a cookie on `everesttech.net` and forwards the visitor.

## Rules for your site

- **Keep both parameters through redirects**, including HTTPS, country, login and vanity-URL redirects. Analytics reads them from the landing page URL.
- **Do not lowercase URLs.** EF IDs are case-sensitive; a lowercased EF ID breaks reporting and bidding in Adobe Advertising, though not Analytics reports.
- **Do not report on EF IDs** in Analytics. They are nearly unique per click, hit the Low-Traffic limit quickly and are not classified. Use the AMO ID.
- **Do not reuse the names** for anything else.

In Analytics marketing channel rules, the **AMO ID** condition matches `s_kwcid` (values starting `AC` or `AL`) and **AMO EF ID** matches `ef_id`; ending in `:d` or `:i` separates display clicks from view-throughs. See [Adobe Analytics marketing channels](doc:adobe-analytics/setup/marketing-channels).
