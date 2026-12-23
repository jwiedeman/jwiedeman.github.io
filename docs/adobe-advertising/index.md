---
title: Adobe Advertising
summary: "Adobe's ad-buying suite, made up of Advertising DSP for display, video and connected TV, Search, Social, & Commerce for managing search campaigns, and Creative for building and personalizing display ads."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/introduction/about.md
    quotes:
      - "Adobe Advertising consists of three sub-solutions"
      - "Using a portfolio theory approach, the optimization capability compares all possible allocations of your budget across an entire portfolio of campaigns"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/introduction/dsp-about.md
    quotes:
      - "paid search, display, video, connected TV (CTV), audio, and native"
      - "the only platform with the ability to sync with [!DNL Roku] IDs"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/creative/introduction/creative-about.md
    quotes:
      - "a self-service platform for automating real-time, personalized ad experiences"
      - "You can implement the ad experiences as ads in any DSP, including Adobe Advertising DSP."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/manage/accounts/ad-network-account-about.md
    quotes:
      - "[!DNL Google Ads], [!DNL Microsoft Advertising], [!DNL LY Ads], [!DNL Yahoo DSP], [!DNL Yandex], and existing [!DNL Baidu] accounts"
      - "nor provide any type of optimization, but it allows you to streamline cross-channel insights"
      - "[!DNL Yahoo DSP] campaigns are read-only."
      - "you can upload campaign content and offline cost, click, and conversion data for an account for reporting and performance simulations"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/manage/campaigns/campaign-settings-meta.md
    quotes:
      - "You can't create [!DNL Meta Ads] campaigns in Search, Social, & Commerce. You can edit minimal campaign settings."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/home.md
    quotes:
      - "| 5 October 2026 | [!UICONTROL Campaigns], [!UICONTROL Reports] | (Beta feature)"
      - "Advertisers with [!DNL OpenAI ChatGPT Ads] advertising accounts can now manage and report on their campaigns"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-about.md
    quotes:
      - "The advertiser uses Adobe Analytics tracking for all conversions. This option requires an Adobe Advertising-Adobe Analytics integration."
      - "Advertisers add legacy Adobe Advertising image or JavaScript pixels to their conversion pages."
      - "This method uses first-party conversion data, so it's not affected by third-party cookie limitations."
      - "[!DNL Safari] blocks all conversion tracking using this method."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/home.md
    quotes:
      - "| 9 June 2026 | Integration with Adobe Customer Journey Analytics |"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/customer-journey-analytics/overview.md
    quotes:
      - "Advertisers with Customer Journey Analytics but not [!DNL Analytics for Advertising] can natively exchange data"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/prerequisites.md
    quotes:
      - "The Adobe Advertising implementation team sets up the integration."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/tracking-about.md
    quotes:
      - "implementation team sets up click tracking by updating the tracking templates and destination URLs"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/introduction/billing/account-funding.md
    quotes:
      - "Clients submit a pre-paid amount, from which funds are used for services and media until a zero balance is reached."
      - "All clients are evaluated and assigned credit at contract execution by the Adobe Credit Team."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/manage/accounts/api-accounts/api-account-manage.md
    quotes:
      - "manage ad network accounts that Search, Social, & Commerce syncs via API"
      - "For [!DNL Meta Ads] accounts, Search, Social, & Commerce automatically attempts to extend the authentication token 14 days before it expires."
---

Adobe Advertising is three products:[^1]

| Product | Does |
|---|---|
| **Advertising DSP** | Buys display, video, connected TV, audio and native ads programmatically[^2] |
| **Advertising Search, Social, & Commerce** | Sets bids and budgets across a portfolio of campaigns that you run on Google Ads, Microsoft Advertising and other networks[^1][^4] |
| **Advertising Creative** | Builds personalized display ads. They can run through Adobe's DSP or anyone else's[^3] |

It is for buying ads, not for selling space on your own site.

## The "Social" part is thin

Search, Social, & Commerce is mostly a search tool. Its main API connections are Google Ads, Microsoft Advertising, LY Ads, Yahoo DSP (read-only), Yandex and existing Baidu accounts. For networks with no connection you upload campaign, cost and conversion data yourself, which gives you reporting but no bidding.[^4] Meta accounts can be connected too,[^13] but you cannot create Meta Ads campaigns there, and only a few campaign settings can be edited.[^5] ChatGPT Ads support arrived as a beta in October 2026.[^6] If paid social is most of your spend, use the social networks' own tools.

## How measurement works

Conversions reach Adobe Advertising in three main ways:[^7]

1. **From Adobe Analytics**, through the Analytics for Advertising integration. Landing URLs carry two [tracking codes](doc:adobe-advertising/reference/click-ids) that tie a visit to an ad.
2. **From a feed** of your own online and offline sales, matched on the click's EF ID. Limits on third-party cookies do not affect it.
3. **From Adobe's own conversion tags.** Safari blocks the older version of these completely.

Since June 2026,[^8] companies on Customer Journey Analytics can exchange data with Adobe Advertising directly, without the Analytics integration.[^9] That route has [its own setup](doc:adobe-advertising/setup/install#with-customer-journey-analytics-only). [Conversion tracking](doc:adobe-advertising/setup/conversions) compares the methods.

## Who it suits

- Large advertisers already on Adobe Analytics or Experience Platform, who want media bought against the same data and segments.
- Teams with big search accounts on several networks that want one bidding system over them.
- Connected TV buyers who want Roku. Adobe can match your audiences to Roku IDs.[^2]

## When to use something else

- **You buy on one network.** Its own bidding tools are enough.
- **You have no Adobe analytics product.** Much of the value is that link. Without it you depend on conversion tags or on building a feed.
- **You want to set it up alone.** Adobe's team configures the Analytics integration[^10] and the click tracking.[^11]
- **You want to start with a credit card.** Adobe's credit team assigns a DSP client credit when the contract is signed, or the client pays in advance.[^12]
