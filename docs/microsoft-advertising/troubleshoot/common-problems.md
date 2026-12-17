---
title: Common problems
summary: Microsoft Advertising measurement faults with cause and fix. Covers inactive tags, goals with no conversions, lost EU conversions, doubled conversions, missing revenue and silent offline import failures.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_setup_master
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_consent
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2revenuevariables
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2offlineconversion
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_faq
  - https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
order: 1
---

## The tag's status

| Status in [[fact:microsoft-advertising#uet_path]] | Means | Do |
|---|---|---|
| Unverified | Nothing received yet. Can take up to 24 hours | Check the code is on the site and loads; use UET Tag Helper |
| Tag active | At least one event arrived in the last 24 hours, from any page | Nothing, but this does not prove every page or event works |
| Tag inactive | Nothing for 24 hours | The tag was removed, blocked or broken by a site change |

## A goal records no conversions

1. **Is the tag on the conversion page?** "Tag active" can come from one other page.
2. **Does the goal match what is sent?** For URL goals, compare the real thank-you URL with the rule. For event goals, compare the action, category and label in Tag Helper with the goal, letter for letter.
3. **Is consent sent for EEA, UK and Swiss visitors?** Without a `granted` update, UET treats them as denied. Check the **Consent signal** column.
4. **Is auto-tagging on,** and does `msclkid` survive your redirects? See [click IDs](doc:microsoft-advertising/reference/click-ids).
5. **Is Include in "Conversions" off?** Then it shows only in All conversions.
6. **Single-page app?** Old snippets without `enableAutoSpaTracking` never see later "pages". Get a new snippet.

## Conversions dropped in Europe

Microsoft has enforced consent for the EEA, the UK and Switzerland since May 2025. If the banner sends nothing to UET, every visitor there counts as denied. Fix the [consent setup](doc:microsoft-advertising/setup/consent); Microsoft's list of supported consent platforms is the quickest route.

## Conversions counted twice

| Cause | Fix |
|---|---|
| Two UET tags on the site, or the tag in code and in Tag Manager | Keep one |
| A URL goal and an event goal for the same purchase | Exclude one from Conversions |
| Tag and Conversions API both send the purchase | Same `event_id`/`eventId`, event name and tag ID in both |
| Lead form submitted twice | Count: Unique |

## Revenue is missing or wrong

- `revenue_value` sent with a comma decimal (`12,34`). Use a period.
- Currency in lower case. Use capitals, such as `USD`.
- The goal is set to a fixed value, so the tag's value is ignored. Choose **Conversion action value may vary**.
- For a URL goal, revenue was sent in the same push as a custom event. It must be its own push with an empty action.

## Offline uploads "succeed" but nothing appears

Microsoft accepts old or foreign click IDs as valid in format and reports the upload as successful; they are simply never matched. Also check that the goal is more than two hours old, the conversion time is after the click and in the right time zone, the click is less than 90 days old, and that six hours have passed.

## Conversions API returns 401 or 400

401: wrong token, header or tag ID in the path. 400: read `index` and `propertyName` in the response to find the bad event. One invalid event rejects the whole batch unless `continueOnValidationError` is `true`. Warnings with a 200 mean a field was dropped; fix it anyway.

## "TypeError: this.shouldEnforce is not a function"

Microsoft has seen this error from `bat.js` since April 29, 2025, and gives only general advice: check recent site changes, extensions and blocked requests to `bat.bing.com`, then contact support.
