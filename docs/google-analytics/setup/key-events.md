---
title: Key events and conversions
summary: Mark an event as a key event to count it as a result in reports. Turn it into a conversion only if you want Google Ads to bid on it.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/13128484
  - https://support.google.com/analytics/answer/13965727
  - https://support.google.com/analytics/answer/13366706
  - https://support.google.com/analytics/answer/10632359
  - https://support.google.com/analytics/answer/9267744
  - https://support.google.com/analytics/answer/13420269
order: 4
---

| | Key event | Conversion |
|---|---|---|
| What it is | An event you marked as important | A key event shared with a linked Google Ads account |
| Where it shows | Reports, Explore and Advertising | Advertising section and Google Ads only |
| Use it for | Understanding behavior and channels | Ad performance and bidding |
| Limit | [[fact:google-analytics#key_events_limit]] per property (50 in 360) | Google Ads limits apply |

GA4 called key events "conversions" until March 2024. Older guides use the old word.

## Mark a key event

You need the Marketer role or higher.

1. Open [[fact:google-analytics#events_path]].
2. If the event has already arrived, find it and click the star.
3. If it has not, click **Create event**, type the exact name, switch on **Mark as key event** and save.

It counts from that moment. Earlier events do not become key events. Allow up to 24 hours for standard reports.

`purchase` is always a key event. In apps, so are `first_open`, `in_app_purchase` and the store subscription events. Linking Google Ads with personalized advertising on also marks `add_to_cart`, `add_to_wishlist`, `begin_checkout`, `session_start`, `view_item`, `view_item_list` and `view_search_results`. This can inflate your total key events overnight, so filter reports to the event you mean.

## Choose how it is counted

In the **Key events** tab, open the menu at the end of the row and click **Change counting method**.

- **Once per event**: every occurrence counts. Right for purchases. This is the default.
- **Once per session**: at most one per visit. Right for leads, where a second submission is not a second customer. Properties migrated from Universal Analytics goals start here.

Changes affect future data only.

## Give it a value

Send `value` and `currency` with the event. For leads, use an average such as 50. If the event has no value you can set a default one when you create the key event.

## Create a Google Ads conversion

1. [Link Google Ads](doc:google-analytics/admin/link-products) and turn on auto-tagging there.
2. In GA4, go to **Advertising → Conversion management → New conversion**.
3. Pick the Ads account and the events, then save. You need the Editor role.

Do not count the same action twice in Google Ads. If Ads already has its own tag for purchases, make one of the two conversions secondary.

Conversion numbers will not equal key event numbers. They use different attribution, windows and time zones. Use conversions to judge ads, and key events to judge the site.

## Choose few

Mark results, not activity. If scrolling is a key event, every engaged visit looks like a success and the rate tells you nothing. A key event also makes its session "engaged", which changes [engagement rate](doc:google-analytics/reference/metrics).
