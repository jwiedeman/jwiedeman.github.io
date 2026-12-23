---
title: Click IDs and tracking parameters
summary: "Adobe Advertising adds s_kwcid (the AMO ID, naming the ad) and ef_id (the EF ID, naming the click or impression) to landing URLs, and both must reach the page unchanged."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/ids.md
    quotes:
      - "these IDs are included in the landing page URL using the `ef_id` and `s_kwcid` (for the AMO ID) query string parameters"
      - "EF IDs act primarily as keys for sending [!DNL Analytics] data and Customer Journey Analytics data to Adobe Advertising"
      - "EF IDs are subject to the 500k unique identifier limit in Analysis Workspace."
      - "the EF IDs are not classified, and you should not use them for segments or reporting"
      - "(Recommended) When the server-side insertion feature is implemented."
      - "ads, manually add the AMO ID parameter to your landing page suffixes"
      - "setting disabled, manually add the parameter to your [account-level append parameters]"
      - "then Adobe Advertising doesn't recognize the EF ID. This impacts Adobe Advertising bidding and reporting but has no impact on Adobe Advertising reporting within"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/dimensions/amo-id.md
    quotes:
      - "Indicates the display channel."
      - "AMO IDs begin with `AL`, followed by the advertiser user ID, the ad network account ID, then network-specific identifiers."
      - "AC!{ad key}!{placement key}"
      - "AL!{user}!3!{creative}!{matchtype}!{placement}!{network}!{product partition}!{keyword}[!{campaign id}!{ad group id}]"
      - "AL!{user}!10!{ad id}!!!!{keyword/order item id}!!{campaign id}!{ad group id}"
      - "which supports campaign- and ad group-level reporting for Performance Max and drafts/experiments campaigns"
      - "**`106`**: Pinterest (deprecated)"
      - "**`45`**: Meta"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/home.md
    quotes:
      - "you must manually update each landing page suffix to include the new AMO ID format"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/dimensions/amo-ef-id.md
    quotes:
      - "{gclid}:G:{s}"
      - "{msclkid}:G:{s}"
      - "{amovid}:{ts}:{channel}"
      - "The Adobe Advertising visitor ID, also known as the surfer ID."
      - "An impression on a DSP display ad (display view-through)."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/manage/accounts/api-accounts/api-account-manage.md
    quotes:
      - "Therefore, if you change this setting from disabled to enabled for an existing advertiser/account/campaign, then tracking URLs aren't updated for existing entities that are already in sync."
      - "contact your Adobe Account Team and request a one-time, manual sync process"
      - "also record the Search, Social, & Commerce ID for the click (`ef_id`) as a query string parameter"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/tracking-about.md
    quotes:
      - "the ad network sends the click to your website first and then to the Adobe Advertising pixel servers"
      - "In all other cases, the ad network sends the click directly to the Adobe Advertising pixel servers."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/data-variances.md
    quotes:
      - "the addition of the anchor tag adds unexpected characters to the AMO ID, resulting in a value that Analytics doesn't recognize"
      - "Is the landing page URL redirected so that the AMO ID and EF ID are lost?"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/marketing-channels/mc-proc-rules.md
    quotes:
      - "Values beginning with \"AL\" are for Search and Social. Values beginning with \"AC\" are for Display."
      - "ends with `:d` for display click throughs, or \"AMO EF ID\" ends with `:i` for display view throughs"
order: 1
---

| Parameter | Also called | Identifies | Used for |
|---|---|---|---|
| `s_kwcid` | AMO ID | The ad: its account, campaign, keyword or placement. Many clicks share one value | Reporting in Analytics |
| `ef_id` | EF ID | One click or ad view | Sending conversions back to Adobe Advertising for bidding[^1] |

## AMO ID formats

The first part is the channel: `AC` for DSP, `AL` for Search, Social, & Commerce. After `AL` come your user ID and the network number. These are the DSP, Google Ads and Microsoft Advertising formats:[^2]

```text
AC!{ad key}!{placement key}
AL!{user}!3!{creative}!{matchtype}!{placement}!{network}!{product partition}!{keyword}!{campaign id}!{ad group id}
AL!{user}!10!{ad id}!!!!{keyword id}!!{campaign id}!{ad group id}
```

Older Google Ads accounts lack the last two fields, and without them Performance Max and experiment campaigns cannot be reported by campaign or ad group.[^2] Microsoft accounts without Auto Upload that were never migrated need the new format added to each landing page suffix by hand.[^3]

| Number | Network[^2] |
|---|---|
| 3 | Google Ads |
| 10 | Microsoft Advertising |
| 45 | Meta |
| 86 | Yahoo! Display Network |
| 87 | Naver |
| 88 | Baidu |
| 90 | Yandex |
| 94 | Yahoo! Japan Ads |
| 105, 106 | Yahoo Native, Pinterest (both deprecated) |

## EF ID formats

Adobe documents these patterns:[^4]

```text
{gclid}:G:s                 Google Ads search click
{msclkid}:G:s               Microsoft Advertising search click
{visitor id}:{timestamp}:s  Search click on another network
{visitor id}:{timestamp}:d  Click on a DSP display ad
{visitor id}:{timestamp}:i  View of a DSP display ad, no click
```

The visitor ID is Adobe Advertising's own. Its help also calls it the surfer ID.

## How the parameters get onto URLs

For search accounts, `ef_id` is added when the account's redirect type is **Token**.[^5]

For `s_kwcid`, Adobe recommends **server-side insertion**, which your account team sets up. Its servers then add the code for DSP ads, and for Google Ads and Microsoft Advertising accounts with **Auto Upload** on. For other networks, or with Auto Upload off, you add it yourself to the account's append parameters. Without server-side insertion, add it by hand to the landing page suffixes in Google Ads and Microsoft Advertising. DSP visits are then recorded by the [Last Event Service script](doc:adobe-advertising/setup/install#last-event-service-script).[^1]

Turning the upload setting on later does not fix what is already there. Ads and keywords already in sync keep their old URLs until you ask Adobe for a one-time manual sync.[^5] The account settings page calls this option **Auto Update**.

On Google Ads and Microsoft Advertising, in browsers that support parallel tracking, the visitor goes straight to your site and Adobe is told in the background. On other networks the click passes through Adobe's server first.[^6]

## Rules for your site

- **Keep both parameters through redirects.** HTTPS, country, login and vanity-URL redirects are the usual places they get lost.
- **Do not lowercase URLs.** Adobe Advertising cannot recognize a lowercased EF ID, so bidding loses the conversion. Analytics reports still look normal, which hides the fault.[^1]
- **Watch for redirects that add a `#fragment`.** It can end up stuck to the end of the AMO ID, and Analytics then files the visit under "unspecified".[^7]
- **Do not report on EF IDs in Analytics.** They are almost unique, so they run into Workspace's limit of 500,000 values, and Adobe does not classify them. Use the AMO ID.[^1]

In [Adobe Analytics marketing channels](doc:adobe-analytics/setup/marketing-channels), rules can test the AMO ID for `AC` or `AL`. To separate display clicks from views, test whether the AMO EF ID ends in `:d` or `:i`.[^8]
