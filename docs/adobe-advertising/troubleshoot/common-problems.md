---
title: Common problems
summary: The Adobe Advertising tracking faults seen most, from missing view-throughs and lost click IDs to Safari gaps and duplicate conversions, each with cause and fix.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/javascript.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/prerequisites.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/ids.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/data-variances.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-about.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/format-conversion-tag-jsv3.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/feed-efid.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/itp-conversion-mapping-tag.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/user-invite.md
order: 1
---

## No view-through visits in Analytics

| Cause | Fix |
|---|---|
| Last Event Service script missing, or loaded after the Analytics hit | Load it after the ID service and before AppMeasurement or the Web SDK `sendEvent` |
| `sdid` on the Analytics hit does not match `_les_sdid` on the Adobe call | Same fix; with the Web SDK, check `_adcloud.advertisingStitchID` is sent |
| Testing on a second page of a visit | The script only calls Adobe on the first page. Delete the `adcloud` cookie and reload |
| Analytics collected through server-side forwarding | View-through tracking is not supported there |
| App traffic | In-app view-throughs are not supported |

## Clicks arrive but no AMO ID in Analytics

- A redirect (HTTP to HTTPS, locale, login, vanity URL) dropped `s_kwcid` and `ef_id`. Test real ad URLs end to end.
- The landing page has no Analytics, or fires it after the visitor has left.
- Tracking was never added to the URL: server-side insertion or Auto Upload off, and no append parameters set.
- A low "AMO ID Instances to Clicks" ratio shows the size of the gap; see [why numbers differ](doc:adobe-advertising/troubleshoot/why-numbers-differ#check-click-tracking).

## EF IDs do not match in Adobe Advertising

Something lowercased the URL or the stored value. EF IDs are case-sensitive; Analytics reports are unaffected but Adobe Advertising cannot match the conversion for bidding. Feed rows with altered EF IDs come back as orphan transactions.

## Safari conversions are missing

- **Legacy pixel:** Safari blocks it completely. Move to the Analytics integration, an EF ID feed, or the first-party pixel with the conversion mapping tag.
- **First-party methods:** limited to seven days since the last visit in Safari. Longer journeys need an EF ID feed.
- **Conversion mapping tag** not on the landing page, or loaded after the v3 conversion tag. It must be on every possible landing page and load first.

## Conversions counted twice

The tag has no `ev_transid`, or the same order is reported by more than one method. Add your order ID as the transaction ID, and use one source per conversion in portfolio objectives. On the Analytics side, use `purchaseID`.

## Analytics events not used for bidding

Only the standard and custom events your implementation team selected are sent, and segments, calculated metrics and eVars are never sent. Ask the team to add the event. Data goes across hourly, so allow a few hours.

## A DSP invitation does not work

Invitation links expire after 24 hours. Resend from **Settings → Users**.
