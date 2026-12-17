---
title: Attribution and lookback windows
summary: Adobe Advertising credits the last click or impression inside its lookback windows and weights view-throughs, so its settings must match Analytics for reports to agree.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/prerequisites.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/ids.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/data-variances.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/tracking-about.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-advertising.md
order: 3
---

## The windows

| Setting | Value | Where |
|---|---|---|
| Click lookback | [[fact:adobe-advertising#click_lookback]] | Adobe Advertising, per advertiser |
| Impression lookback | [[fact:adobe-advertising#impression_lookback]] | Adobe Advertising, per advertiser |
| Analytics AMO ID and EF ID variables | Expire after [[fact:adobe-advertising#analytics_evar_expiration]] | Analytics report suite, set by Adobe |
| View-through weight | [[fact:adobe-advertising#view_through_weight]] of a click conversion | Adobe Advertising |

The lookback windows are advertiser settings in Adobe Advertising; the Analytics variable expiration is set on Adobe's side and changed by your Adobe account team. Ask for the current values before comparing reports.

## How credit is assigned

Unless you choose another model, Adobe Advertising credits a conversion to the last ad click, or for display and video the last impression, inside the windows. Models such as weighting events evenly are available for bidding at advertiser level and, separately, in individual reports and data views. Conversions can be reported by **click or event date** (when the ad was clicked or seen) or by **transaction date**; Analytics only has the latter.

When Analytics is connected, a site entry counts as:

- **Click-through** when the landing URL carries an AMO ID and EF ID, or when the Last Event Service sees an ad click in the previous two minutes even without the parameters.
- **View-through** when there was no click inside the click window but at least one DSP impression inside the impression window; the last impression is used. Adobe assigns the IDs on its side with a supplemental ID.

A click within the window beats an impression. Conversions are tied to the same device only, in-app view-throughs are not supported, and view-through tracking does not work with server-side forwarding of Analytics.

## Why Analytics and Adobe Advertising disagree

- Analytics uses one window for click-throughs and view-throughs (the eVar expiration); Adobe Advertising uses separate click and impression windows. A view-through visit on day 2 followed by an order on day 45 is credited in Analytics (60 days) but not in Adobe Advertising (14-day impression window).
- Adobe Advertising weights view-throughs; Analytics does not.
- Analytics marketing channels see every channel, so an order after an email click goes to email there and to the ad in Adobe Advertising.

Adobe's advice is to keep windows and models the same in both. Linear allocation on the Analytics side splits credit only within a visit, which gives misleading advertising results. More reasons are in [why numbers differ](doc:adobe-advertising/troubleshoot/why-numbers-differ).
