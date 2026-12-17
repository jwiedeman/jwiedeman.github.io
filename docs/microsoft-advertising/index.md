---
title: Microsoft Advertising
summary: Microsoft's self-serve ad platform for search ads on Bing and its partners and for the Microsoft Audience Network. You measure results with one site-wide UET tag and conversion goals.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_faq
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2ctgoaltype
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_microsoftclickid
  - https://learn.microsoft.com/en-us/advertising/guides/account-hierarchy-permissions?view=bingads-13
  - https://about.ads.microsoft.com/en-us/blog/post/april-2019/bing-ads-is-now-microsoft-advertising
---

Microsoft Advertising sells search ads on Bing and partner search sites, Shopping and Performance Max campaigns, and display and native ads on the Microsoft Audience Network. Like Google Ads, it is a self-serve auction: you set budgets and bids and pay for clicks. It was called Bing Ads until April 2019, and Microsoft adCenter before 2012.

## How measurement works

1. **Auto-tagging** adds `msclkid` to the landing page URL of every ad click. It is on by default. See [click IDs](doc:microsoft-advertising/reference/click-ids).
2. One **UET tag** (Universal Event Tracking) on every page reports page loads, and any custom events you send, to Microsoft. It also stores the click ID in a first-party cookie.
3. **Conversion goals** decide which of those page loads and events count as conversions: a URL, a custom event, time on site, pages per visit, an app install or an offline import. See [track conversions](doc:microsoft-advertising/setup/track-events).
4. The same tag feeds remarketing lists.

The key difference from Google Ads: the tag sends everything, and the goals are rules applied on Microsoft's side. Changing a destination URL goal needs no change to your site.

## How accounts fit together

| Level | Is |
|---|---|
| Customer (manager account) | Users, billing, shared UET tags and audiences |
| Account | One advertiser's campaigns and payment method |
| Campaign | Budget, targeting, bid strategy |
| Ad group | Keywords or audiences, and ads |

Agencies link client accounts into a [hierarchy](doc:microsoft-advertising/admin/account-structure).

## Who it suits

- Advertisers already on Google Ads, who can import campaigns and reach Bing's search audience with little extra work.
- Advertisers who have run out of affordable volume on Google and want more search traffic at the same intent.

## When to look elsewhere

- **Search volume is the constraint.** Bing and its partners handle a much smaller share of searches than Google in most countries, so the same keywords bring fewer clicks.
- **You need EU or UK conversions and cannot send consent signals.** Microsoft enforces [consent mode](doc:microsoft-advertising/setup/consent) there; without it, conversions are lost.
- **You need data to stay with you.** UET sends every page load to Microsoft, which keeps it for [[fact:microsoft-advertising#uet_data_retention]]. Microsoft also says UET data can be used to measure campaigns on LinkedIn when you enable that.

There is no license fee or minimum spend that we found documented. Start with [install](doc:microsoft-advertising/setup/install).
