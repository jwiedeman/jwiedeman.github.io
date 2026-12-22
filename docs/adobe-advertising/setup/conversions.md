---
title: Conversion tracking
summary: "Choose how conversions reach Adobe Advertising, through Analytics, an EF ID feed, Adobe's tags or the ad networks, and send a transaction ID so orders are neither doubled nor dropped."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-about.md
    quotes:
      - "automatically import their [!DNL Analytics] standard and custom events to Adobe Advertising for reporting and optimization"
      - "[!DNL Safari] allows only a seven-day conversion lookback, which is reset on repeat site visits during the lookback window."
      - "[!DNL Safari] blocks all conversion tracking using this method."
      - "Conversions can be tracked for up to 180 days (per Adobe Advertising) or according to the limits of the advertiser's system."
      - "No code changes or tags are required for the site."
      - "Online and offline conversions can be sent in one feed."
      - "The feed isn't automated."
      - "[!DNL Google] typically doesn't track offline data."
      - "creates and implements a [!DNL ChatGPT Ads] pixel"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/microsoft-conversion-data.md
    quotes:
      - "automatically syncs all conversions tracked by your [[!DNL Microsoft Advertising] universal event tracking (UET) tags]"
      - "Adobe Advertising attribution isn't factored in because click event-level data isn't available"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/google-conversion-data.md
    quotes:
      - "Conversion data isn't available for [!DNL Google Display Network], [!DNL Gmail], [!DNL Mobile App], and [!DNL YouTube] ads."
      - "Adobe Advertising attribution isn't factored in because click event-level data isn't available"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-analytics.md
    quotes:
      - "is changed to match the advertiser's click lookback window for Adobe Advertising"
      - "Time zones in the Search, Social, & Commerce advertiser account, the [!DNL Analytics] report suites, and the ad network accounts must match."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/analytics-data-in-advertising.md
    quotes:
      - "[!DNL Analytics] passes conversion metrics to Adobe Advertising daily."
      - "[!DNL Analytics] passes data to Adobe Advertising hourly."
      - "The default integration doesn't support sending calculated metrics or other dimensions"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/conversion-metrics-from-evars.md
    quotes:
      - "by funneling [!DNL eVar]- and [!DNL prop]-level data into an event"
      - "Contact your Adobe Account Team to sync the new metric into Adobe Advertising."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-advertising.md
    quotes:
      - "If the user doesn't have a valid cookie, then Adobe Advertising doesn't report the conversion."
      - "Use image tags only when the company has a policy against using JavaScript tags."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/goals/conversions/conversion-tag-generate.md
    quotes:
      - "In the main menu, click **[!UICONTROL Goals] > [!UICONTROL Conversions]**"
      - "Click the **[!UICONTROL Other Networks]** tab."
      - "*[!UICONTROL v2]* (the default) or *[!UICONTROL v3]*"
      - "each metric is initially excluded from portfolio objectives, reports, and views until you explicitly make them available"
      - "The transaction ID can't contain ampersand symbols"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/faqs-conversion-page-view-tracking-tags.md
    quotes:
      - "All new implementations use JavaScript Version 3."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/format-conversion-tag-jsv3.md
    quotes:
      - "uses the transaction ID to eliminate duplicate transactions with the same transaction ID and property value"
      - "then Search, Social, & Commerce still generates one based on transaction time"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/faqs-tracking.md
    quotes:
      - "Subsequent transactions are considered duplicates of the previous one if they share a tracking ID for the same keyword, ad, or placement; and the same value for a specific conversion metric."
order: 2
---

## The options

| Method | Main weakness | Adobe recommends[^1] |
|---|---|---|
| **Adobe Analytics** events | Safari allows seven days, counted again from each visit | Yes |
| **EF ID feed** from your own systems | You must capture the ID and send a daily file. Covers up to 180 days after the click | Yes |
| **First-party Adobe tag** | The same seven days in Safari | No |
| **Older Adobe pixel** | Safari blocks it completely | No |
| **Transaction ID feed** | Not automated, and needs a pixel to fire first | No |
| **Google conversions** | Usually no offline sales | No |

Microsoft Advertising conversions also sync by themselves, from its UET tag.[^2] Conversions from either ad network arrive with that network's own attribution, so Adobe's windows and models do not apply to them.[^2][^3] Google's exclude Display Network, Gmail, app and YouTube ads.[^3] ChatGPT Ads conversions need a separate ChatGPT Ads pixel.[^1]

## With Adobe Analytics

Adobe's implementation team sets which events are sent, and sets the EF ID variable in Analytics to match your click lookback window. Set the same time zone in Adobe Advertising, the report suite and the ad network accounts, or the numbers will not agree.[^4]

Expect a delay of up to a day. Adobe's help says data passes hourly, but also says that conversion metrics pass daily.[^5]

Calculated metrics and eVars are not sent.[^5] To bid on something held in an eVar, have a processing rule in Analytics turn it into a success event, then ask Adobe to sync that event.[^6]

## With an EF ID feed

This method covers offline sales, needs no tag on your site, and is not affected by limits on third-party cookies.[^1] The steps and the file format are in [conversion feeds](doc:adobe-advertising/setup/server-side).

## With Adobe's tags

The tag records a conversion only if the browser still has the Adobe Advertising cookie from the click.[^7] For Safari and Firefox you also need the [conversion mapping tag](doc:adobe-advertising/setup/install#without-adobe-analytics) on your landing pages.

1. In Search, Social, & Commerce, open **Goals → Conversions → Other Networks** and click **Conversion Tag**.[^8]
2. Choose JavaScript, and change **JS Version** to v3. The form defaults to v2,[^8] although Adobe says all new sites use v3.[^9] Image tags are only for sites that forbid JavaScript.[^7]
3. Leave **Include unique transaction IDs** on, add your metrics and generate the tag.
4. Put it on the page that confirms the conversion, and fill in the real values.
5. Make the new metric available. Until you do, it is left out of reports and portfolio objectives.[^8]

## Stop duplicate and missing orders

Always send your order ID as `ev_transid`. Adobe drops a repeat with the same transaction ID and value, such as a reloaded thank-you page.[^10] The ID cannot contain `&`.[^8]

Leaving it out can lose real orders as well as double them. Adobe's FAQ says that without an ID, two transactions from the same keyword or ad with the same value count as one.[^11] So two customers who came from the same ad and bought the same $20 item could become a single sale. Another page says Adobe makes up an ID from the time instead.[^10] Sending your own avoids the question.

With Analytics, duplicates have to be stopped before the data leaves Analytics: see [stop duplicate orders](doc:adobe-analytics/setup/ecommerce#stop-duplicate-orders).

We found nothing in Adobe's help about removing duplicates between methods. If one order arrives through both Analytics and a tag, use only one of the two metrics in your portfolio objective.
