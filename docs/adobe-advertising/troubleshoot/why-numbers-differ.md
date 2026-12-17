---
title: Why numbers differ from Analytics
summary: Adobe Advertising and Adobe Analytics count the same ads differently because of lookback windows, view-through weighting, report dates and channel scope.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/data-variances.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/prerequisites.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/ids.md
order: 2
---

The two systems rarely match. Adobe documents these causes:

| Cause | Effect |
|---|---|
| Different lookback windows | Analytics uses one window (the AMO ID and EF ID variables, 60 days by default) for click-throughs and view-throughs. Adobe Advertising has separate click (60 days) and impression (14 days) windows. Late view-through conversions show only in Analytics |
| View-through weight | Adobe Advertising counts a view-through conversion at 40% of a click conversion by default; Analytics counts it whole |
| Attribution model | Adobe Advertising can use different models for bidding and for each report; Analytics uses the eVar allocation or the Workspace model you pick |
| Click date versus transaction date | Adobe Advertising can report conversions on the date of the click or impression. Analytics always uses the conversion date |
| Channel scope | Adobe Advertising sees only its own paid media. Analytics marketing channels see email, natural search and everything else, so last-touch credit often goes elsewhere |
| Paid Search Detection | The legacy Analytics paid search rules classify traffic separately from AMO IDs |

## Check click tracking

Compare clicks with landings. In Analytics build a calculated metric:

```
AMO ID Instances to Clicks = AMO ID Instances / Adobe Advertising Clicks
```

Filter to click-through AMO IDs. Adobe says it typically sees about 85% for Search, Social, & Commerce and about 30% for DSP; display clicks more often never reach a loaded page. In Adobe Advertising, the matching check is EF ID Instances divided by clicks. A ratio well below those levels usually means landing pages without Analytics, redirects that strip `s_kwcid`, or slow pages that visitors leave before the tag fires.

## Keep them close

Use the same lookback windows and attribution model in both where possible, and agree with your Adobe team which system is the record for which question: Adobe Advertising for bidding and media cost, Analytics for on-site behavior.
