---
title: Common problems
summary: Microsoft Advertising faults with cause and fix. Covers inactive tags, goals with no conversions, lost EU conversions, doubled conversions, wrong revenue, failed uploads and campaigns that restart themselves.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_setup_master
    quotes:
      - "Microsoft Advertising hasn’t received any user activity data from the UET tag on your website. It can take up to 24 hours for Microsoft Advertising to verify."
      - "has not received any user activity data from the UET tag in the last 24 hours"
      - "as long as at least one UET event was logged (from any part of your website)"
      - "If your tag snippet does not contain the above parameter and you want to make use of auto-SPA tracking"
      - "can only have revenue_value and currency parameters in the event"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_taghelper
    quotes:
      - "Microsoft Advertising has seen your UET tag, but haven't recorded any conversions in the last 7 days."
      - "Microsoft Advertising has seen your UET tag and has recorded conversions within the last 7 days."
      - "conversions are reported at the time of the select"
      - "confirm that the Microsoft Click ID (MSCLKID) parameter is being passing through to your landing page"
      - "We recommend that you place your UET tag outside of an iFrame"
      - "it's likely that you're using an outdated version"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_troubleshootct
    quotes:
      - "It can take up to 24 hours for Microsoft Advertising to receive data from a new UET tag or conversion goal."
      - "verify that this conversion goal is scoped to the account in which you're expecting to see conversions"
      - "If its status is Paused, change it to Enabled."
      - "If it doesn't match the UET tag ID you're expecting"
      - "UET Tag Helper doesn't capture custom events for code-free conversions."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_baawdiscrepancy
    quotes:
      - "Microsoft Advertising does not count a conversion unless a user clicks on an advertiser ad before converting on the advertiser's website"
      - "If you have installed the same UET tag twice on the conversion pages, conversions will be double counted."
      - "It's also possible that multiple goals match with the one user event thus increasing the number of conversions."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_consent
    quotes:
      - "This will lead to conversion loss if the granted signal is not passed to UET when a user accepts consent."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2revenuevariables
    quotes:
      - "it must use a period for decimals (as in 12.34), not a comma (as in 12,34)"
      - "You must pass the currency value in capital letters."
      - "If not, the value is treated as being in the account currency, which can lead to inflated or incorrect revenue reporting."
      - "to be used when no value is received for a conversion"
      - "select Conversion action value may vary"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2offlineconversion
    quotes:
      - "Click IDs that are too old or not associated with your account will still appear as having been uploaded successfully because the format is valid."
      - "It can take up to six hours to view uploaded conversion data."
      - "OutsideGoalLookbackWindow"
      - "AccountMismatch"
      - "GoalNotFoundOrInactive"
      - "ClickTimestampAfterConversion"
      - "Use Offline Conversions Error Reporting to identify errors in offline conversion data submitted through the API."
  - url: https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
    quotes:
      - "The token is missing, incorrect, expired, or not authorized for the tag."
      - "use index and propertyName to identify the exact event and field that failed"
      - "Treat true as partial data loss even when the response status is HTTP 200."
      - "use the same UET tagId, eventId, and eventName to support deduplication"
      - "ID Sync missing or identifiers not aligned."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_importcampaign
    quotes:
      - "Automated imports keep importing your Google Ads campaigns at the frequency you set, reactivating the campaigns and modifying the settings back to what they are on Google Ads (including the budget)."
      - "hover over Import and select Scheduled"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_faq
    quotes:
      - "appearing since April 29, 2025"
      - "If the error persists after trying these steps, contact support for further assistance."
order: 1
---

## What the status means

| Status | Means | Do |
|---|---|---|
| Unverified | Nothing received yet. Allow 24 hours[^1] | Check that the code is on the site and loads |
| Tag active | At least one event arrived, from any page[^1] | Nothing. It does not prove that every page works |
| Tag inactive | Nothing for 24 hours[^1] | See what changed on the site; the tag was removed or blocked |
| No recent conversions (goals) | The tag works, but the goal matched nothing in seven days[^2] | Work through the next list |
| Recording conversions (goals) | The goal matched in the last seven days[^2] | Nothing. The sale may be listed under an earlier day, the day of the click |

## A goal records no conversions

1. **Is it too early?** A new tag or goal can take 24 hours.[^3]
2. **Did anyone click an ad first?** Apart from view-through conversions, Microsoft counts only visitors who did. Buying from your own site as a test records nothing.[^4]
3. **Is the goal's tag ID the one on the page?** A green badge in UET Tag Helper means a tag works, not that it is the right one.[^3]
4. **Does the goal match what is sent?** Compare the real thank-you address, or the event's action, category and label, with the goal. Case does not matter; spelling does.
5. **Is the goal paused, or set to another account?** Check **Status** and **Scope**.[^3]
6. **Does `msclkid` survive your redirects?** If not, have the server pass it on.[^2] There is [a quick test](doc:microsoft-advertising/reference/click-ids#test-that-it-survives).
7. **Is it a single-page app?** Snippets without `enableAutoSpaTracking` see only the first page. Get a new one.[^1]
8. **Is the tag inside an iframe?** Move it to the page itself.[^2]
9. **Is Include in "Conversions" off?** Then look under All conversions.

UET Tag Helper does not show events from code-free goals, so their absence there is not a fault.[^3]

## European conversions are missing

A banner that never tells UET the visitor accepted loses conversions from the EEA, the UK and Switzerland.[^5] Check the **Consent signal** column, then fix the [consent setup](doc:microsoft-advertising/setup/consent). In Tag Manager, the usual cause is a UET tag that loads after the visitor's answer.

## Conversions count twice

| Cause | Fix |
|---|---|
| The same tag twice on a page, often once in the code and once in Tag Manager[^4] | Keep one |
| Two goals that match the same purchase[^4] | Exclude one from Conversions |
| The tag and the Conversions API both send it | Same tag ID, event name and event ID in both[^8] |
| A lead form sent twice | Count: Unique |

## Revenue is missing or wrong

- **Every sale has the same value.** No value reached the goal, so its default was used.[^6]
- **The tag's value is ignored.** The goal has a fixed value. Choose **Conversion action value may vary**.[^6]
- **Amounts are far too high.** The currency was not sent, so a yen or peso amount was read as your account's currency.[^6]
- **The format is wrong.** Use a period for decimals (`12.34`) and capitals for the currency (`USD`).[^6]
- **A URL goal gets no revenue.** The amount was sent together with a custom event. It needs its own push with an empty action.[^1]

## An offline upload succeeds but nothing appears

Old click IDs, and those from another account, are reported as uploaded because their format is valid. Allow six hours, then compare counts.[^7]

If you upload through the API, ask for the offline conversion error report. Its reason codes tell you what to change:[^7]

| Code | Fix |
|---|---|
| `GoalNotFoundOrInactive` | Goal name, status or account. Wait two hours after creating a goal |
| `ClickTimestampAfterConversion` | The time zone of your sale time |
| `OutsideGoalLookbackWindow` | Lengthen the goal's conversion window |
| `AccountMismatch` | Upload from the account that had the click |

## The Conversions API rejects or drops data

A 401 is a wrong token or tag ID. For a 400, `index` and `propertyName` in the response name the bad event and field. A 200 with `isWarning: true` means a field was thrown away.[^8] If conversions arrive but audiences do not grow, [ID Sync](doc:microsoft-advertising/setup/server-side#conversions-api) is missing.[^8]

## Paused campaigns start again

A scheduled Google Ads import is still running. Each run turns campaigns back on and restores the budgets from Google. Pause or delete it under **Import → Scheduled**.[^9]

## "this.shouldEnforce is not a function"

This error from `bat.js` has been reported since April 29, 2025. Microsoft gives no cause, only general steps: undo recent site changes, try without extensions, check that requests to `bat.bing.com` are not blocked, then contact support.[^10]

## "UET tag extension is no longer available"

You have an old copy of UET Tag Helper in Chrome. Remove it and install the current one.[^2]
