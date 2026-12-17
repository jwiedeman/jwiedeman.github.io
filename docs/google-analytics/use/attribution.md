---
title: Attribution
summary: Which channel gets credit depends on the dimension you pick. Session and first-user dimensions always use last click; only event dimensions follow the model you choose.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/10596866
  - https://support.google.com/analytics/answer/10597962
  - https://support.google.com/analytics/answer/11080067
  - https://support.google.com/analytics/answer/9191807
  - https://support.google.com/analytics/answer/10710245
  - https://support.google.com/analytics/answer/13965727
order: 5
---

Someone clicks an advert, returns from a search, then buys from an email. Who gets the sale? GA4 has three answers, and the column name tells you which one you are reading.

| Dimension starts with | Question | Model |
|---|---|---|
| **First user** source | How did this person first find us? | Last click of the first visit, never changes |
| **Session** source | How did this visit begin? | Last click that was not direct |
| Source, with no prefix | What gets credit for this key event? | The model set for the property |

## Models

- **Data-driven** (default). Splits credit between clicks by how much each appears to change the chance of a key event. Explains fractions such as 0.43 key events. You cannot inspect how it decided.
- **Paid and organic last click.** All credit to the last channel that was not direct.
- **Google paid channels last click.** All credit to the last Google Ads click if there was one. Flattering to Google Ads; use it only to compare with Ads.

First click, linear, time decay and position-based models were removed in November 2023.

Every model ignores direct visits unless there was nothing else. So direct looks smaller than it is, and the channel before it looks larger.

## Change the settings

**Admin → Data display → Events → Attribution settings**. You need the Marketer role or higher.

- **Reporting attribution model.** Changes past and future reports. Session and first-user columns do not move.
- **Key event lookback window.** 30 days for first visits, or 7. 90 days for everything else, or 30 or 60. Changes apply from now on, and also set how long a session keeps its earlier source.
- **Channels that can receive credit.** Decides what Google Ads sees for web conversions, so agree it with whoever runs the adverts.

Compare models in **Advertising → Attribution models**, and see the steps before a result in **Attribution paths**. This section needs a linked Google advertising product.

## Why last week changed

Credit is recalculated for up to 12 days after a key event as models improve. Report on periods that ended two weeks ago if the numbers must not move.

## What attribution cannot do

It sees clicks by people it can recognize. It does not see adverts viewed but not clicked (apart from some YouTube views), word of mouth, or the same person on another device without a sign-in. It shares credit; it does not prove the advert caused the sale. For that, turn the advert off in some regions and compare.

GA4 and each ad platform will all claim the same sale. Added together, they exceed your real orders.
