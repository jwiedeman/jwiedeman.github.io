---
title: Default channels
summary: The rules GA4 uses to sort visits into channels such as Paid Social and Email, written for people tagging their own links.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/9756891
    quotes:
      - "Channels for manual traffic"
      - "Channel definitions aren't case sensitive and can't be edited."
      - "The channels for Google Ads traffic are determined using source platform, ad network type, and campaign type."
      - "Medium matches regex ^(.*cp.*|ppc|retargeting|paid.*)$"
      - "Campaign Name matches regex ^(.*(([^a-df-z]|^)shop|shopping).*)$"
      - "Medium is one of (display, banner, expandable, interstitial, cpm)"
      - "Medium is one of (social, social-network, social-media, sm, social network, social media)"
      - "if the referrer matches a list of AI Assistants"
      - "Medium is one of (referral, app, or link)"
      - "Medium contains mobile or notification"
      - "Medium = affiliate"
      - "Source matches a regex list of social sites"
      - "categorizes the traffic under the Unassigned channel when there are no other channel rules that match the event data"
      - "Download a spreadsheet of GA4 default-channel-group sources and categories"
      - "via non-ad links in organic-search results, including Google's AI Overviews and AI Mode"
      - "It's not possible to edit the Google Analytics default channel group"
  - url: https://support.google.com/analytics/answer/13051316
    quotes:
      - "In Admin, under Data display, click Channel groups."
      - "Click Create new channel group to start with a copy of the default group."
      - "Traffic is included in the first channel whose definition it matches given the current order of channels in the group."
      - "Enter a new group name and optionally a new description."
      - "Click Reorder and drag to reorder the list"
      - "Custom channel groups can be applied to your reports retroactively."
      - "Data will populate using the new criteria from that point forward."
      - "You must be an Editor or above"
      - "(in addition to the pre-defined channel group)"
      - "Number of channels within each group 50 50"
      - "Custom Channel Groups aren't available in the BigQuery Export Schema."
order: 4
---

GA4 sorts each visit by its source, medium and campaign name. These are the rules for links you [tag yourself](doc:google-analytics/use/campaign-links), in Google's order.[^1] In a channel group, a visit goes to the first channel that fits.[^2] Upper and lower case do not matter. Traffic from Google Ads and other linked Google advertising products has rules of its own, based on things like ad network, campaign type and ad format.[^1]

"Paid medium" below means one that contains `cp` (as in `cpc`), begins with `paid`, or is `ppc` or `retargeting`. "Shop campaign" means a campaign name with `shopping` anywhere in it, or `shop` at the start of a word or after an `e`, as in `eshop`.[^1]

| Channel | Rule[^1] |
|---|---|
| Direct | Source is `(direct)` and medium is `(none)` or `(not set)` |
| Cross-network | Campaign name contains `cross-network` |
| Paid Shopping | Shopping site or shop campaign, with a paid medium |
| Paid Search | Search engine with a paid medium |
| Paid Social | Social site with a paid medium |
| Paid Video | Video site with a paid medium |
| Display | Medium is `display`, `banner`, `expandable`, `interstitial` or `cpm` |
| Paid Other | Any other paid medium |
| Organic Shopping | Shopping site or shop campaign |
| Organic Social | Social site, or medium is `social`, `social-network`, `social-media`, `sm`, `social network` or `social media` |
| Organic Video | Video site, or medium contains `video` |
| Organic Search | Search engine, or medium is `organic` |
| AI Assistant | Medium is `ai-assistant`, which GA4 sets when the referrer is on its list of assistants |
| Referral | Medium is `referral`, `app` or `link` |
| Email | Source or medium is `email`, `e-mail`, `e_mail` or `e mail` |
| Affiliates | Medium is `affiliate` |
| Audio | Medium is `audio` |
| SMS | Source or medium is `sms` |
| Mobile Push Notifications | Medium ends with `push` or contains `mobile` or `notification`, or source is `firebase` |
| Unassigned | Nothing matched |

Google publishes its list of search, social, shopping and video sites in a spreadsheet linked from its [help page](https://support.google.com/analytics/answer/9756891).

## Test a naming change

Suppose you plan to rename the medium on a partner newsletter. Hold the source constant at `partner_newsletter` and assume that it is on none of Google's source lists and that the campaign name matches no rule. These examples apply the default rules above. They have not been tested in a live property.[^1]

| Medium | Expected channel | Reason |
|---|---|---|
| `email` | Email | Recognized email medium |
| `affiliate` | Affiliates | Exact match for the affiliate rule |
| `paid-newsletter` | Paid Other | Paid medium without a more specific paid source match |
| `newsletter` | Unassigned | No matching rule under these assumptions |

If the delivery method stays the same and only the creative changes, keep the medium stable. Use [campaign content](doc:google-analytics/use/campaign-links#two-links-in-one-email) to distinguish the versions.

## Traps

The first four follow from the rules above. We have not tested them in a live property.

- The medium `affiliates`, with an s, is Unassigned unless another rule fits. The rule wants `affiliate`.
- `paid` with a source that is on none of Google's lists becomes Paid Other, not Paid Social.
- `cpm` contains `cp`, so it is also a paid medium. A banner on a social site tagged `cpm` is Paid Social, not Display.
- An AI app that sends no referrer cannot match the AI Assistant rule. Tag the links you control.
- Visits from Google's AI Overviews and AI Mode count as **Organic Search**, not AI Assistant.[^1]

## Change the rules

The default group cannot be edited.[^1] Copy it instead. You need the Editor role.[^2]

1. Go to **Admin → Data display → Channel groups** and click **Create new channel group**. Give it a name.
2. Add or edit channels. Click **Reorder** and put the most specific first.
3. Click **Save group**.

You can now pick the group as a dimension in reports, and it also applies to past data. To make it the property's standard, set it as the **primary channel group** on the same page. The primary group uses the new rules only from then on.[^2]

The free version allows 2 groups besides the default, and 360 allows 5, with 50 channels each. They are not in the BigQuery export.[^2]
