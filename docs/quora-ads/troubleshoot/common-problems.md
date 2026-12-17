---
title: Common problems
summary: The Quora Pixel and Conversion API faults people meet most, from Inactive pixels to conversions that never reach Ads Manager, with cause and fix.
status: reviewed
checked: 2026-12-16
sources:
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/115010511748-Why-are-my-conversions-not-being-recorded-in-the-Quora-Ads-Manager
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/115010302987-Is-it-necessary-to-install-the-Base-Pixel-on-every-page-of-my-website
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/115010466208-How-do-I-install-the-Quora-pixel
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360021253692-Why-can-t-I-use-the-Optimize-for-X-conversions-bidding-option-with-my-Custom-Event
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/115010302627-Why-am-I-getting-a-Permission-Denied-error-when-trying-to-access-the-Ads-Manager
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360025398191-What-are-Quora-s-Content-Security-Policy-CSP-details
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/23065751885069-Conversion-API-Overview
order: 1
---

## The pixel shows Inactive

| Cause | Fix |
|---|---|
| Nothing fired in the last 15 minutes | Load the page or perform the action, wait two minutes, check again |
| Base Pixel missing from some pages | It must be in the head of every page; events and Custom Events depend on it |
| Code was edited | Copy it again from the Pixels & Events tab and paste it unchanged |
| Content Security Policy blocks Quora | Allow `https://*.quora.com`; see [install](doc:quora-ads/setup/install#content-security-policy) |
| Consent tool or ad blocker | Accept cookies and test in a clean profile |

## Conversions do not appear

- **Too soon.** Pixel conversions take up to an hour, API conversions up to three hours or a day.
- **Wrong tab.** The Pixels & Events tab counts fires; credited conversions are on **Manage Ads**.
- **Custom Event URL never loads**, or loads without the Base Pixel.
- **Column not added.** Custom Event metrics must be added to the performance table.
- **No `qclid` in API events.** Without it Quora cannot attribute them to ads.

## Conversions are counted twice

The pixel and the API both send the conversion without the same `event_id`. Add it to both; see [deduplication](doc:quora-ads/setup/server-side#deduplication).

## Optimize for conversions is unavailable or ads stop delivering

The campaign must use the Conversions objective, with an active Base Pixel and an active event. Ad sets need about 20 conversions a week; below that, delivery nearly stops. Bid for clicks or impressions until you get there.

## Permission Denied when opening Ads Manager

You are signed in with a non-English Quora profile, a Business Profile, or a different personal profile than the one added to the account; or another user removed you. Switch profiles, or ask a remaining user to add you back. Quora support will not.

## Conversion value missing

Use the Event Pixel code for "events with conversion value" and replace the sample value with the real one. In the browser's network tab, requests to `q.quora.com` should show `&v=` with your amount.
