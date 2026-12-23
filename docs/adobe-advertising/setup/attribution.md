---
title: Attribution and lookback windows
summary: "Adobe Advertising credits the last click or impression inside its lookback windows, prefers clicks over views, and counts a view-through at 40% by default."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/prerequisites.md
    quotes:
      - "By default, this value is 60 days; the maximum is 90 days"
      - "By default, this value is 14 days; the maximum is 30 days"
      - "expiration: 60 days by default for AMO IDs"
      - "The persistence setting is configured on the Adobe Advertising back end, and your Adobe Account Team can change it."
      - "then the visitor's click-through ID overrides the view-through ID for site reporting"
      - "conversions are currently tracked and attributed only to a visitor on the same device"
      - "doesn't support in-app view-through conversions"
      - "View-through tracking isn't supported for advertisers using a server-side forwarding implementation"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/data-variances.md
    quotes:
      - "The default view-through weight is 40%"
      - "the attribution model is configurable not only at the advertiser level (for bid optimization) but also within individual data views and reports (for reporting purposes only)"
      - "[!UICONTROL Weight First Event More]"
      - "[!UICONTROL U-Shaped] | [!UICONTROL U-Shaped]"
      - "The best practice is to use the same lookback windows and attribution model in both Adobe Advertising and"
      - "[!DNL Analytics] attributes success events equally across all [!DNL eVar] values within a single visit"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/glossary.md
    quotes:
      - "A specified percentage of a conversion value to attribute to impressions that occur within the client's impression lookback window when the conversion is preceded by both paid clicks and impressions."
      - "When a conversion is preceded only by impressions, the advertiser's view-through weight, rather than the impression override weight, is applied"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/faqs-tracking.md
    quotes:
      - "By default, conversions are attributed to the last (most recent) event"
      - "Changing the attribution rule affects how future bids are calculated."
      - "Advertisers who provide all conversion data in a feed file must attribute the conversion to the related transaction events themselves."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/ids.md
    quotes:
      - "The visitor has no click-throughs for a [!DNL DSP] or [!DNL Search, Social, & Commerce] ad during the"
      - "The last impression is passed as the view-through."
      - "The URL contains no tracking codes, but the Adobe Advertising JavaScript code detects a click within the last two minutes."
order: 3
---

## The windows

| Setting | Value | Where it is set |
|---|---|---|
| Click lookback | [[fact:adobe-advertising#click_lookback]] | Adobe Advertising, per advertiser |
| Impression lookback | [[fact:adobe-advertising#impression_lookback]] | Adobe Advertising, per advertiser |
| AMO ID and EF ID in Analytics | Expire after [[fact:adobe-advertising#analytics_evar_expiration]] by default | On Adobe's side. Ask your account team to change it[^1] |
| View-through weight | [[fact:adobe-advertising#view_through_weight]] of a click conversion by default | Adobe Advertising[^2] |

A separate setting, the **impression override weight**, gives impressions a share of the credit when a conversion had both clicks and impressions. The view-through weight applies only when there were impressions and no click.[^3]

## How credit is assigned

By default the last event before the conversion gets the credit.[^4] The other models are first event, more weight on the first or last event, even distribution and U-shaped.[^2]

The model is set in two places, and they do different things. The advertiser-level model feeds bidding, so changing it changes how future bids are calculated.[^4] The model chosen in a report or data view changes only what that report shows.[^2]

If all your conversions come from a feed, none of this applies. You decide which click gets each sale before you send the file.[^4]

## Clicks and views with Analytics connected

A visit counts as a **click-through** when the landing URL carries the two [tracking codes](doc:adobe-advertising/reference/click-ids). It also counts when they are missing but Adobe's script finds a click in the last two minutes.[^5]

A visit counts as a **view-through** when there was no ad click inside the click window but at least one DSP impression inside the impression window. The last impression gets it.[^5] If a visitor has both, the click wins.[^1]

Some conversions are never credited:[^1]

- Those on a different device from the ad.
- View-throughs inside apps.
- View-throughs on sites that collect Analytics data by server-side forwarding.

## Which settings to choose

Adobe advises the same windows and model in both products.[^2] Avoid linear allocation on the Analytics side: it shares credit only among values seen in a single visit, so ads from earlier visits get nothing.[^2] Even with matching settings the totals differ, and [why numbers differ](doc:adobe-advertising/troubleshoot/why-numbers-differ) explains what is left.
