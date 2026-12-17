---
title: Audiences
summary: Save a group of users by what they did, then watch them in reports or advertise to them. Audiences fill from the day you create them, so create them early.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9267572
  - https://support.google.com/analytics/answer/9846734
  - https://support.google.com/analytics/answer/9379420
  - https://support.google.com/analytics/answer/14275483
  - https://support.google.com/analytics/answer/9213390
order: 3
---

An audience is a live list: people join when they meet the rules and leave when they stop. A segment in Explore is only a lens for analysis and can look backwards. An audience mostly cannot.

## Create one

You need the Marketer role or higher.

1. Open [[fact:google-analytics#audiences_path]] and click **New audience**.
2. Start from a suggestion, a template or **Create a custom audience**.
3. Add conditions. Choose whether they must all be true in one event, in one session, or at any time.
4. For an order of steps, use **Add sequence**. To remove people, use **Add group to exclude**.
5. Set the **membership duration**, up to 540 days.
6. Save.

Example, people who left a cart: include `add_to_cart`, exclude `purchase`, duration 7 days.

**Get it right first time.** After saving, only the name and description can be edited. To change a rule, make a new audience.

## How it fills

- People are added from now on. It takes 24 to 48 hours to start.
- Google Ads lists are the exception: they are pre-filled with up to 30 days.
- **Static** conditions ("at any point") keep people who ever matched. **Dynamic** ones drop them when they no longer match.

## Use it in Google Ads

1. [Link Google Ads](doc:google-analytics/admin/link-products) with personalized advertising on.
2. Turn on Google signals or user-provided data collection. One is required for remarketing.
3. Collect `ad_user_data` and `ad_personalization` [consent](doc:google-analytics/setup/consent). Without it, visitors from the EEA are left out.

The list in Ads is smaller than the audience in GA4, because Ads can only count people it can recognize. With User-ID, only the last device of each signed-in person is sent.

## Predictive audiences

GA4 can predict who will buy or stop visiting in the next 7 days. It needs at least 1,000 returning users who did the thing and 1,000 who did not, within a week in the last 28 days. Smaller sites will not see the option.

## Limits

[[fact:google-analytics#audiences_limit]] per property, or 400 in 360. Archiving one frees its place but cannot be undone. Each audience can have 10 conditions.
