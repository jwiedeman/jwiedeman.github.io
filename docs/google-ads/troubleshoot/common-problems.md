---
title: Common problems
summary: The Google Ads measurement faults people meet most, with cause and fix. Covers unverified or inactive tags, missing and doubled conversions, GA4 mismatches and failed imports.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/google-ads/answer/12674892
  - https://support.google.com/google-ads/answer/10989978
  - https://support.google.com/google-ads/answer/3095550
  - https://support.google.com/google-ads/answer/6386790
  - https://support.google.com/google-ads/answer/6270625
  - https://support.google.com/google-ads/answer/7012522
  - https://support.google.com/google-ads/answer/7014069
  - https://support.google.com/google-ads/answer/7548399
order: 1
---

## The conversion action's status is not "Active"

Google shows a tracking status on each conversion action under **Goals → Summary**. The names have changed over time; these are the ones in current help.

| Status | Usually means | Do |
|---|---|---|
| Unverified | Google has not yet seen the tag fire. Every new action starts here | Complete a test conversion with [Tag Assistant](https://tagassistant.google.com) open. Status can take up to 48 hours to change |
| No recent conversions | The tag is seen but nothing was recorded lately | Often just low traffic. Check that the action is still on the right page |
| Inactive or Needs attention | The tag is no longer found, or something in the setup, such as enhanced conversions, is wrong | Look for a site change that removed the tag or the snippet |
| Misconfigured | A Tag Manager tag points at an action Google created automatically | Create a manual conversion action to get a real ID and label, and use those |

## Conversions are missing

Check in this order:

1. **Is auto-tagging on?** [[fact:google-ads#auto_tagging_path]].
2. **Does the click ID survive?** Click your own ad and look for `gclid` in the landing page address and a `_gcl_aw` cookie. Redirects often drop it. See [click IDs](doc:google-ads/reference/click-ids#what-loses-the-click-id).
3. **Is the base tag on every page,** including the landing page, not only the thank-you page?
4. **Does the conversion fire for every path?** Wallet payments and hosted checkouts often skip your own thank-you page.
5. **Is consent being granted** when the visitor accepts, with an `update` command? See [consent](doc:google-ads/setup/consent).
6. **Is the action primary,** and in a goal the campaign uses? Otherwise it appears only under All conversions.
7. **Is it just too soon?** Conversions are added to the click date and reports lag up to 48 hours.

## Conversions are counted twice

| Cause | Fix |
|---|---|
| Two copies of the tag, such as a plugin and Tag Manager | Keep one. Tag Assistant shows both |
| The thank-you page reloads or is bookmarked | Send a unique [transaction ID](doc:google-ads/setup/track-events#stop-duplicate-conversions) |
| A Google tag action and a GA4 import both record the sale, both primary | Make one secondary |
| A lead form submitted twice | Set Count to One |
| Tag and offline import both report the same sale | Use the same transaction ID in both |

A constant transaction ID, such as an empty template variable rendered as text, does the opposite: Google keeps the first conversion and drops the rest.

## Google Ads and GA4 disagree

That is expected. Ads reports on the click date, credits only ad interactions under its own model and windows, and includes modeled and cross-device conversions. GA4 reports on the event date with its own attribution. Google says gaps of up to 20% against other tools are normal. More on the GA4 side in [Google Analytics: why numbers differ](doc:google-analytics/troubleshoot/why-numbers-differ#ga4-against-google-ads).

## Your own ads land on an error page

The site rejects the unknown `gclid` parameter. Turn auto-tagging off while your developer allows arbitrary parameters, then turn it back on.

## Offline imports fail or match nothing

| Error or symptom | Cause |
|---|---|
| Upload accepted, nothing in reports | Uploaded within [[fact:google-ads#upload_wait]] of creating the action (can take 2 days), or reports not processed yet |
| Click not found | The GCLID was changed: it is case-sensitive and must be stored exactly |
| Too old | The click is older than the action's window or the source's look-back |
| Not authorized to upload | The account is not under the manager account doing the upload |
| `CUSTOMER_NOT_ALLOWLISTED_FOR_THIS_FEATURE` from the Google Ads API | New API integrations must use the Data Manager API since [[fact:google-ads#oci_api_cutoff]]. See [server-side](doc:google-ads/setup/server-side#ways-to-send) |
