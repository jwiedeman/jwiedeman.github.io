---
title: Common problems
summary: "The Meta Pixel and Conversions API faults people meet most, with the cause and fix for each: no events, double counting, low match quality, rejected server events and numbers that do not match."
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.facebook.com/docs/meta-pixel/get-started/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/server-event/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/verifying-setup/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/get-started/
order: 1
---

Start with Meta Ads Data Advisor in Chrome for browser events and **Test events** ([[fact:meta-ads#test_events_path]]) for both sources.

## No pixel events

| Cause | Check |
|---|---|
| Code not on the page, or blocked | View source for `fbevents.js`; test with ad blockers off |
| Wrong dataset ID | Compare the ID in `fbq('init')` with Events Manager |
| Consent never granted | Look for `fbq('consent', 'revoke')` with no `grant` after acceptance |
| Content Security Policy | The console shows blocked requests to `connect.facebook.net` or `www.facebook.com` |
| Waiting | Meta says to wait a few minutes and refresh |

## Events counted twice

1. **Two installs.** A platform integration plus pasted code, or a tag manager plus a theme setting. Data Advisor shows the pixel loading twice. Remove one.
2. **Browser and server without matching IDs.** See [deduplication](doc:meta-ads/setup/deduplication). The event IDs must be identical strings and the event names identical.
3. **Thank-you page reloaded.** Fire `Purchase` once per order, keyed on the order number.
4. **Two pixels initialized**, each receiving every `track` call. Use `trackSingle` if only one should get it.

## Conversions API request rejected

| Symptom | Cause | Fix |
|---|---|---|
| Whole batch fails | One `event_time` older than [[fact:meta-ads#capi_max_age]] | Send promptly. `event_time` is Unix time in seconds, not milliseconds |
| Website event rejected | Missing `event_source_url`, `client_user_agent` or `action_source` | Add them |
| Contact details refused | Sent unhashed, or hashed before normalizing | Lowercase and trim, then SHA-256 |
| Authentication error | Token revoked, or from another business | Generate a new one at [[fact:meta-ads#capi_token_path]] |
| Events arrive but nothing is attributed | Only IP and user agent sent | Add `fbp`, `fbc`, email or phone; see [match quality](doc:meta-ads/setup/match-quality) |

Remove `test_event_code` before going live. Test events still count in reports, so a forgotten code does not lose data, but it keeps sending to the test window.

## Low Event Match Quality

The server sends too few identifiers, or the wrong ones. Common faults: your server's IP sent instead of the visitor's; `fbc` missing because a redirect dropped `fbclid`; phone numbers without country code. Events Manager lists the missing fields under the score.

## Meta reports more or fewer sales than your shop

- Meta counts view-through conversions and its own [attribution windows](doc:meta-ads/use/attribution); your shop counts orders.
- Some results for iOS and privacy-limited traffic are modeled.
- Events blocked by ad blockers or refused consent never arrive. The Conversions API recovers some of them.
- Unmatched events count in Events Manager but cannot be credited to ads.

## Ranking eight events, verifying for AEM

Old guides ask for this. It has not been needed since 2023; see [domain verification](doc:meta-ads/setup/domain-verification).
