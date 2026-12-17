---
title: Default channels
summary: The rules GA4 uses to sort visits into channels such as Paid Social and Email, written for people tagging their own links.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9756891
  - https://support.google.com/analytics/answer/13051316
  - https://support.google.com/analytics/answer/9164320
order: 4
---

GA4 reads the source and medium of a visit and takes the first rule that fits. These are the rules for links you [tag yourself](doc:google-analytics/use/campaign-links). Traffic from linked Google advertising products is sorted by campaign type instead.

"Paid medium" below means one that contains `cp` (as in `cpc`), begins with `paid`, or is `ppc` or `retargeting`.

| Channel | Rule |
|---|---|
| Direct | Source is `(direct)` and there is no medium |
| Cross-network | Campaign name contains `cross-network` |
| Paid Shopping | Shopping site, or `shop` in the campaign name, with a paid medium |
| Paid Search | Search engine with a paid medium |
| Paid Social | Social site with a paid medium |
| Paid Video | Video site with a paid medium |
| Display | Medium is `display`, `banner`, `expandable`, `interstitial` or `cpm` |
| Paid Other | Any other paid medium |
| Organic Shopping | Shopping site, or `shop` in the campaign name |
| Organic Social | Social site, or medium is `social`, `social-network`, `social-media`, `sm`, `social network` or `social media` |
| Organic Video | Video site, or medium contains `video` |
| Organic Search | Search engine, or medium is `organic` |
| AI Assistant | Medium is `ai-assistant`, which GA4 sets when the visit comes from ChatGPT, Gemini, Copilot and similar |
| Referral | Medium is `referral`, `app` or `link` |
| Email | Source or medium is `email`, `e-mail`, `e_mail` or `e mail` |
| Affiliates | Medium is `affiliate` |
| Audio | Medium is `audio` |
| SMS | Source or medium is `sms` |
| Mobile Push Notifications | Medium ends with `push` or contains `mobile` or `notification`, or source is `firebase` |
| Unassigned | Nothing matched |

Google publishes its list of search, social, shopping and video sites in a spreadsheet linked from its [help page](https://support.google.com/analytics/answer/9756891).

## Traps

- `affiliates`, with an s, is Unassigned. The rule wants `affiliate`.
- `paid` with a source Google does not know becomes Paid Other, not Paid Social.
- Visits from Google's AI Overviews and AI Mode count as **Organic Search**, not AI Assistant.
- Many AI apps send no referrer, so their visits are counted as Direct.

## Change the rules

The default group cannot be edited. Copy it instead:

1. Go to **Admin → Data display → Channel groups** and click **Create new channel group**.
2. Add or edit channels, and put the most specific first.
3. Save, then make it the **primary channel group** if you want it in standard reports.

Custom groups also apply to past data. The free version allows 2 of them, with 50 channels each.
