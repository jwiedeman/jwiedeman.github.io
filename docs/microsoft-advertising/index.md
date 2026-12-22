---
title: Microsoft Advertising
summary: Microsoft's self-serve ad platform for search ads on Bing and its partners and for audience ads on Microsoft sites. You measure results with one site-wide UET tag and conversion goals.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_aboutadvertisingnetwork
    quotes:
      - "These ads can appear with search results on sites like Microsoft Bing, AOL, Yahoo, DuckDuckGo, Ecosia, and other partners."
      - "These ads can appear on sites like MSN, Microsoft Start, Microsoft Edge, Outlook.com, and publisher partners."
      - "Performance Max campaigns"
      - "Shopping Search campaigns"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_howbillingworks
    quotes:
      - "Microsoft Advertising is a pay-per-click (PPC) advertising service, which means we charge you each time your ad is clicked."
  - url: https://en.wikipedia.org/wiki/Microsoft_Advertising
    quotes:
      - "On September 10, 2012, adCenter was renamed to Bing Ads"
      - "On April 30, 2019, Bing Ads was re-branded to Microsoft Advertising."
      - "it has significantly less users"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_microsoftclickid
    quotes:
      - "Microsoft Advertising will automatically add a unique click ID to the landing page URL."
      - "Auto-tagging of MSCLKID is enabled by default."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_faq
    quotes:
      - "UET is a prerequisite for advertisers to track conversions and/or do remarketing."
      - "Advertisers can then create conversion goals to specify which subset of user actions on the website qualify to be counted as conversions."
      - "UET sets a first-party cookie on your site’s domain for this parameter."
      - "UET collects the following data and Microsoft Advertising retains it for 390 days."
      - "UET data can be used to measure ads on Microsoft-owned and affiliated platforms, such as LinkedIn Ads, when you enable measurement for those campaigns."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_aboutaccts
    quotes:
      - "Microsoft Advertising has four levels of organization: manager account, accounts, campaigns, and ad groups."
      - "If so, the organization of your advertising campaign is essentially the same"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_importcampaign
    quotes:
      - "you can import these campaigns into Microsoft Advertising so that you can run the same ads on Bing"
      - "by default, we will raise any bids and budgets that are too low to meet our minimums"
      - "those will be treated as phrase match negative keywords when importing to Microsoft Advertising"
      - "reactivating the campaigns and modifying the settings back to what they are on Google Ads (including the budget)"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uettechnicalsafeguards
    quotes:
      - "Do not place UET tags on pages subject to HIPAA regulations."
      - "Microsoft does not offer Business Associate Agreements (BAAs) for UET"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_consentfaq
    quotes:
      - "then we will stop tracking your UET-based conversions and populating your remarketing lists"
      - "we will be enforcing all clients with end-users in the EEA, UK, and Switzerland to send Consent Mode"
  - url: https://learn.microsoft.com/en-us/advertising/guides/release-notes?view=bingads-13
    quotes:
      - "Microsoft Advertising doesn't allow political advertising on its platform."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_bidstrategy
    quotes:
      - "Manual CPM is only available for Audience campaigns."
      - "you set the actual cost you want to pay per 1,000 viewed impressions"
---

Microsoft Advertising sells search ads on Bing, AOL, Yahoo, DuckDuckGo, Ecosia and other partners, and display, native and video ads on sites such as MSN and Outlook.com. Shopping and Performance Max campaigns run here too.[^1] You normally pay for each click;[^2] audience campaigns can also be bought per 1,000 viewed impressions.[^11] It was called Bing Ads until April 2019, and Microsoft adCenter before September 2012.[^3]

## How measurement works

1. **Auto-tagging** adds a click ID, `msclkid`, to the landing page address. It is on by default.[^4] See [click IDs](doc:microsoft-advertising/reference/click-ids).
2. One **UET tag** (Universal Event Tracking) on every page reports what visitors do, and keeps the click ID in a first-party cookie.[^5]
3. **Conversion goals** pick which of those page loads and events count as conversions.[^5] See [track conversions](doc:microsoft-advertising/setup/track-events).
4. The same tag feeds remarketing lists.[^5]

A goal is a rule applied on Microsoft's side to data the tag already sends, so pointing a URL goal at a new thank-you page needs no change to your site.

## If you come from Google Ads

The [account levels](doc:microsoft-advertising/admin/account-structure) are essentially the same,[^6] and campaigns can be imported from Google Ads directly. Check three things after an import:[^7]

- Bids and budgets below Microsoft's minimums are raised by default.
- Broad match negative keywords become phrase match.
- A scheduled import keeps running. It turns paused campaigns back on and restores Google's budgets until you pause the schedule under **Import → Scheduled**.

## When to look elsewhere

- **You need volume.** Microsoft has far fewer users than Google,[^3] so expect the same keywords to bring fewer clicks.
- **You are covered by HIPAA.** Microsoft tells advertisers not to put UET on pages subject to HIPAA and signs no business associate agreement for it.[^8] Without the tag there is no conversion tracking on those pages.
- **You sell in the EEA, the UK or Switzerland and cannot send consent signals.** Microsoft stops recording UET conversions and filling remarketing lists for sites that do not send them.[^9] See [consent](doc:microsoft-advertising/setup/consent).
- **You run political ads.** They are not allowed.[^10]
- **Your data must stay with you.** UET data is kept by Microsoft for [[fact:microsoft-advertising#uet_data_retention]], and can be used to measure LinkedIn ads if you enable that.[^5]

Start with [install](doc:microsoft-advertising/setup/install).
