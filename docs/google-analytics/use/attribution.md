---
title: Attribution
summary: Which channel gets credit depends on the dimension you pick. Session and first-user dimensions always use last click; only event dimensions follow the model you choose.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/10596866
    quotes:
      - "Paid and organic last click: Ignores direct traffic and attributes 100% of the key event value to the last channel that the customer clicked through (or engaged view through for YouTube)"
      - "If there is no Google Ads click in the path, as in Example 6, the attribution model falls back to Paid and organic last click."
      - "The first click, linear, time decay, and position-based attribution models are no longer available as of November 2023."
      - "All attribution models exclude direct visits from receiving attribution credit, unless the path to key event consists entirely of direct visits."
      - "assigns credit based on how the addition of each ad interaction to the path changes the estimated key event probability"
      - "You must be a Marketer or above at the property level to select the attribution settings."
      - "Under Attribution, click Attribution models or Attribution paths."
  - url: https://support.google.com/analytics/answer/10597962
    quotes:
      - "In Admin, under \"Data display\", select Events."
      - "Changing the reporting attribution model applies to historical and future data."
      - "are unaffected by changes to the reporting attribution model"
      - "Changes to the lookback window apply going forward"
      - "the default lookback window is 30 days. You can switch to 7 days"
      - "the default lookback window is 90 days. You can also choose 30 days or 60 days."
      - "The key event lookback window you choose also applies to session attribution."
      - "Choosing the Google paid channels attribution setting lets you see conversions from Google Ads"
      - "you can report on conversions from both paid and organic sources"
      - "Changing this setting applies going forward and to all linked Google Ads accounts. It may impact the conversions you create bidding and reporting in Google Ads."
      - "Paid and organic channels only applies to web conversions; app conversions always use Google paid channels."
      - "Key events, Total revenue, Purchase revenue, and Total ad revenue"
  - url: https://support.google.com/analytics/answer/11080067
    quotes:
      - "For user-scoped and session-scoped dimensions, Analytics uses the paid and organic channels last click attribution model."
      - "The value assigned to each user-scoped dimension remains the same as users return to your website or app."
      - "by default, Analytics uses the data-driven attribution model"
      - "The source and medium for non-key events are \"(not set)\"."
  - url: https://support.google.com/analytics/answer/9191807
    quotes:
      - "Day 68: The user comes back to the website directly => session is also attributed to \"google / organic\""
  - url: https://support.google.com/analytics/answer/10710245
    quotes:
      - "attributed conversion data for each channel can still be updated for up to 12 days after the conversion is recorded"
      - "When the ad interaction and the key event happen on different devices, key events may be modeled."
      - "are attributed to the \"Direct\" channel"
  - url: https://support.google.com/analytics/answer/13965727
    quotes:
      - "You can find the attribution settings for conversions on the Conversion attributions settings in Advertising > Conversion management."
  - url: https://support.google.com/analytics/answer/11198161
    quotes:
      - "the Paid and organic last click attribution model is used by default until the daily data is available"
order: 5
---

Someone clicks an advert, returns from a search, then buys from an email. Who gets the sale? GA4 has three answers, and the column name tells you which one you are reading.[^3]

| Dimension starts with | Question | Model |
|---|---|---|
| **First user** source | How did this person first find us? | Last click of the first visit, never changes |
| **Session** source | How did this visit begin? | Last click that was not direct |
| Source, with no prefix | What gets credit for this key event? | The model set for the property |

Because "Session source" looks back past direct visits, someone who came from Google and returns by typing the address 68 days later is still counted as Google.[^4] The unprefixed dimensions work only with key events; for any other event they show `(not set)`.[^3]

## Models

- **Data-driven** (default).[^3] Splits credit between clicks by how much each appears to change the chance of a key event.[^1] It explains decimals such as 0.43 key events, and it splits revenue in the same way.[^2]
- **Paid and organic last click.** All credit to the last channel that was not direct.[^1]
- **Google paid channels last click.** All credit to the last Google Ads click, or to the last channel that was not direct if there was no such click.[^1] It flatters Google Ads, so use it only to compare with Ads.

First click, linear, time decay and position-based models were removed in November 2023.[^1]

Every model ignores direct visits unless there was nothing else.[^1] So direct looks smaller than it is, and the channel before it looks larger.

## Change the settings

**Admin → Data display → Events → Attribution settings**. You need the Marketer role or higher.[^1]

- **Reporting attribution model.** Changes past and future reports. Session and first-user columns do not move.
- **Key event lookback window.** 30 days for first visits, or 7. 90 days for everything else, or 30 or 60. Changes apply from now on, and also set how long a session keeps its earlier source.
- **Channels that can receive credit.** Google paid channels only, or paid and organic together. The second choice covers web conversions only. A change applies from now on to every linked Google Ads account and can affect bidding. Agree it with whoever runs the adverts.

These details come from Google's settings page.[^2] Google Ads *conversions* have settings of their own, under **Advertising → Conversion management**.[^6]

Compare models in **Advertising → Attribution models**, and see the steps before a result in **Attribution paths**.[^1]

## Why last week changed

Credit is recalculated for up to 12 days after a key event.[^5] The newest day is less settled still: until its daily data is ready, reports use last click instead of your chosen model.[^7] Report on periods that ended two weeks ago if the numbers must not move.

## What attribution cannot do

It works from clicks, plus some YouTube views.[^1] It does not see other adverts that were viewed but not clicked, or word of mouth. When an advert is seen on one device and the purchase happens on another, the link may be modeled, not observed.[^5] Where Google has too little data to model, the credit goes to Direct.[^5]

It shares credit; it does not prove the advert caused the sale. For that, turn the advert off in some regions and compare.

Each ad platform credits sales by its own rules, so two can claim the same order. Do not add their totals together. See [GA4 against Google Ads](doc:google-analytics/troubleshoot/why-numbers-differ#ga4-against-google-ads).
