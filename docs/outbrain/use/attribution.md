---
title: Attribution
summary: Amplify credits conversions after a click within each conversion's window and after a viewable impression within 24 hours, and files them under the day of the click or view unless you change the columns.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.outbrain.com/help/advertisers/track-conversions-using-the-outbrain-pixel/
    quotes:
      - "(but does not click) and later converts within the next 24 hours"
      - "If a user views at least 50% of your ad for at least one second"
      - "View-through conversions are not able to include views from MSN, SDK, or programmatic traffic."
      - "the Conversion columns will be labeled with (Click) or (View). If the columns include both, they'll be labeled with (View & Click)"
      - "with the default being \"view/click time\""
      - "we will only track conversions coming from an Outbrain source"
  - url: https://www.outbrain.com/help/advertisers/how-do-i-use-account-settings-in-the-dashboard/
    quotes:
      - "Conversion Attribution Window: The maximum number of days between click and conversion"
      - "Once you set these preferences, they will be applied across all new campaigns"
  - url: https://www.outbrain.com/help/advertisers/create-conversions-using-the-outbrain-pixel/
    quotes:
      - "Set the time it usually takes for a prospect to make the conversion you're optimizing for"
  - url: https://www.outbrain.com/help/advertisers/conversions/
    quotes:
      - "Conversions will be attributed to the day that the click took place, rather than when the conversion actually occurred."
      - "There, you can select the attribution model for your conversions."
  - url: https://www.outbrain.com/help/advertisers/dynamic-values/
    quotes:
      - "coming from the same user that happen within a short amount of time in order to not deduplicate them"
  - url: https://www.outbrain.com/help/advertisers/discrepancies/
    quotes:
      - "Outbrain reporting is currently still based on US Eastern Time (UTC -5 hours) for all global markets."
      - "Google Analytics records a single Session/Visit for all user interactions within a given time frame"
      - "a click will still be counted towards your Outbrain traffic"
      - "Our campaigns that have no UTM parameters will show up in your Google Analytics dashboard as paid.outbrain."
      - "Dynamic parameters are not supported by the URL level."
      - "at this time, only Google Analytics is considered an Outbrain compatible click tracker"
  - url: https://www.outbrain.com/help/advertisers/utm-tracking/
    quotes:
      - "utm_source=Outbrain&utm_medium=Discovery&utm_campaign=your_campaign_name&utm_content={{ad_title}}&utm_term={{publisher_name}}_{{section_name}}&utm_id={{section_id}}"
---

## Windows

| Type | Window |
|---|---|
| After a click | Set per conversion in **Window**,[^3] with a default for new campaigns in **Account Settings**[^2] |
| After a view | [[fact:outbrain#view_window]] from an impression with at least half the ad on screen for a second[^1] |

The Outbrain articles we read do not give the longest click window allowed, or the one you start with, so look at yours before comparing numbers.

View-through conversions leave out ads on MSN, in apps that use Outbrain's SDK, and in programmatic traffic. Columns are labeled **(Click)**, **(View)** or **(View & Click)**.[^1] Judge campaigns on the click columns first, because a view only shows that the ad was on screen.

## Which day a conversion lands on

By default a conversion counts on the day of the click or view, not the day it happened.[^1] To change this, open **Columns**, expand **Conversions** and pick the other model.[^4]

With the default, recent days look worse than they are, and their numbers rise until the window closes. Wait that long before you judge a day.

## Repeat purchases

Outbrain merges conversions from one person that arrive close together. It does not say how close. Send an [`orderId`](doc:outbrain/setup/track-events#send-an-event) so that two real orders both count.[^5]

## Why Amplify and Google Analytics differ

- **Time zone.** Amplify reports in US Eastern time for every market.[^6] Daily totals never line up with a property set to European time.
- **Clicks are not sessions.** Two clicks within 30 minutes are two clicks in Amplify but can be one session in Analytics. A visitor who leaves before the page loads still counts as a click.[^6]
- **Views.** Amplify can count a conversion with no click at all.[^1] Analytics sees only the visit.
- **Missing tags.** Campaigns without UTM parameters appear in Analytics as `paid.outbrain`.[^6]

Outbrain recommends this tracking code:[^7]

```text
utm_source=Outbrain&utm_medium=Discovery&utm_campaign=your_campaign_name&utm_content={{ad_title}}&utm_term={{publisher_name}}_{{section_name}}&utm_id={{section_id}}
```

Add it to the campaign, not to the ad's own URL, where the macros do not work.[^6] `Discovery` is Outbrain's word, not one from [the list GA4 sorts by](doc:google-analytics/use/campaign-links#rules), so consider changing it to one that is.

Outbrain looks into differences only with Google Analytics, not with other click trackers.[^6]
