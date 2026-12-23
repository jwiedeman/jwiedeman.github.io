---
title: Audiences
summary: Save a group of users by what they did, then watch them in reports or advertise to them. Audiences fill from the day you create them, so create them early.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/9267572
    quotes:
      - "If the latest data indicate they no longer meet the criteria, they are removed from those audiences."
      - "After you create an audience, it accumulates users who meet the conditions from that point onward."
      - "You must be a Marketer or above at the property level to create audiences."
      - "Click Create a custom audience."
      - "Click Add sequence to include to add users who meet conditions that occur in a specific order"
      - "Click Add group to exclude to create a condition that excludes specific users."
      - "Select Exclude from audience permanently to exclude users from the audience if they've ever met the condition."
      - "Membership duration: Max 540 days/18 months from the time user is added to audience last."
      - "After you create an audience, you can edit only the name and description."
      - "it can take 24-48 hours for the audience to accumulate new users"
      - "Analytics adds any users who have met the audience criteria during the last 30 days. This applies to Google Ads audiences only."
      - "Static evaluation includes users if the condition was ever true for them. Dynamic evaluation includes users when they meet the condition and excludes them when they do not."
      - "If you don't select this option, then user evaluation for an audience is dynamic"
      - "Google Analytics audience size will typically be different from remarketing-list size shown in Google Ads"
      - "up to 100 audiences for each property for Standard properties. For 360 properties, there is a limit of up to 400 audiences per property"
      - "You can set a maximum of 10 conditions."
      - "You can't access or restore archived audiences."
  - url: https://support.google.com/analytics/answer/9846734
    quotes:
      - "In the last 28 days, over a seven-day period, at least 1,000 returning users must have triggered the relevant predictive condition (purchase or churn) and at least 1,000 returning users must not."
      - "You can check the eligibility status of each prediction by going to the predictive section within suggested-audience templates in the audience builder."
      - "will not be active within the next 7 days"
  - url: https://support.google.com/analytics/answer/9379420
    quotes:
      - "For remarketing, at least one of the following must be activated for the property: Google Signals User-provided data collection"
      - "The option to Enable Personalized Advertising is on by default."
  - url: https://support.google.com/analytics/answer/14275483
    quotes:
      - "only end users outside the EEA will be included in audiences used by your linked advertising products"
      - "Analytics expects the ad_user_data consent mode parameter"
      - "Ads personalization consent is sent using the ad_personalization consent mode parameter"
  - url: https://support.google.com/analytics/answer/9213390
    quotes:
      - "Analytics only includes the user identifier and the device identifier for the last device associated with each logged-in user"
  - url: https://support.google.com/analytics/answer/9304353
    quotes:
      - "A segment is a subset of your Analytics data that can be used in Explorations for analysis."
order: 3
---

An audience is a live list: people join when they meet the rules, and by default they leave when they stop.[^1] A segment in Explore is only a lens for analysis[^6] and can look backwards. An audience mostly cannot.

## Create one

You need the Marketer role or higher.[^1]

1. Open [[fact:google-analytics#audiences_path]] and click **New audience**.
2. Start from a suggestion, a template or **Create a custom audience**.
3. Add conditions. Choose whether they must all be true in one event, in one session, or across all sessions.
4. For an order of steps, use **Add sequence to include**. To remove people, use **Add group to exclude**, and choose whether they are excluded temporarily or permanently.
5. Set the **membership duration**, up to 540 days.
6. Save.

Example, people who left a cart: include `add_to_cart`, exclude `purchase`, duration 7 days.

**Get it right first time.** After saving, only the name and description can be edited.[^1] To change a rule, make a new audience.

## How it fills

Google describes three rules that surprise people:[^1]

- People are added from now on. It takes 24 to 48 hours to start.
- Google Ads lists are the exception: they are pre-filled with up to 30 days.
- **Static** conditions ("at any point") keep people who ever matched. **Dynamic** ones, the default, drop them when they no longer match.

## Use it in Google Ads

1. [Link Google Ads](doc:google-analytics/admin/link-products) with personalized advertising on, which is the default.[^3]
2. Turn on Google signals or user-provided data collection. One is required for remarketing.[^3]
3. Collect `ad_user_data` and `ad_personalization` [consent](doc:google-analytics/setup/consent). Without it, visitors from the EEA are left out.[^4]

Expect the list in Ads to be a different size from the audience in GA4.[^1] With User-ID, only the last device of each signed-in person is sent.[^5]

## Predictive audiences

GA4 can predict who will buy or stop visiting in the next 7 days. Within a seven-day period in the last 28 days, it needs at least 1,000 returning users who did the thing and 1,000 who did not. The audience builder shows whether you qualify, in the predictive section of the suggested audiences.[^2]

## Limits

[[fact:google-analytics#audiences_limit]] per property, or 400 in 360. Archiving one frees its place but cannot be undone. Each audience can have 10 conditions.[^1]
