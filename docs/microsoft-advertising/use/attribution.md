---
title: Attribution and windows
summary: Goals use last-click attribution by default, with data-driven as the alternative. Conversions are reported on the day of the click, inside a window of 30 days unless you change it.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/advertising/campaign-management-service/attributionmodeltype?view=bingads-13
    quotes:
      - "Conversions are attributed across all ad interactions that lead to a conversion."
      - "This is the default attribution model type."
      - "View-through conversions are excluded from the"
      - "The LastTouch attribution model is only available for Audience Workflow (AWF) campaigns."
  - url: https://learn.microsoft.com/en-us/advertising/campaign-management-service/conversiongoal?view=bingads-13
    quotes:
      - "The maximum value supported is 129600 minutes (90 days)."
      - "The maximum value supported is 43200 minutes (30 days)."
      - "Past conversions aren't affected."
      - "This element is not applicable for the AppInstallGoal, InStoreTransactionGoal, and OfflineConversionGoal."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2howctworks
    quotes:
      - "the last (most recent) click before the conversion gets credit for the conversion"
      - "each keyword is partly credited with the conversion based on the amount that it contributed to the conversion"
      - "The default is 30 days."
      - "if someone clicks on an ad using their laptop but converts on their phone, we'll now credit that conversion to the initial ad click on the laptop"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_viewthroughconv
    quotes:
      - "By default, all UET-based conversion goals are set with a view-through conversion window of 1 day."
      - "are therefore included in the figure you see in the All conv. column"
      - "View-through conversions are attributed to the last impression and are reported at the time of the impression."
      - "they'll automatically be excluded from your view-through conversion metric"
      - "select or unselect the checkbox next to Include view-through conversion from Audience"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_convsvsallconvs
    quotes:
      - "will result in these conversions no longer factoring into automated bidding calculations"
      - "View-through conversions appear in both columns by default."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_campaignlevelconv
    quotes:
      - "These consist of campaign-level conversion goals and account-level conversion goals with the"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_baawdiscrepancy
    quotes:
      - "Microsoft Advertising reports conversions on the date of the ad click, whereas some other reporting tools attribute them to the date of the conversion."
      - "Google Analytics does cross-channel attribution"
      - "Microsoft Advertising includes any cross-device conversions that it can identify as part of the conversion count"
      - "Microsoft Advertising currently does not filter those out."
      - "The time zone for reporting is the same."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_conversiondelay
    quotes:
      - "Conversions are reported based on the click date rather than the conversion date"
      - "The Conversion delay column shows how many days it typically takes to collect 90% of conversions"
      - "This can temporarily inflate your cost per acquisition (CPA) or deflate your return on ad spend (ROAS)."
      - "Not everyone has this feature yet."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_modeledconversionsfaq
    quotes:
      - "Modeled conversions are fractional conversions"
      - "The Conversions column will show the total of observed and modeled conversions."
      - "This feature is generally available (GA) in the European Economic Area (EEA), Switzerland, and Great Britain for eligible advertisers."
      - "Not all accounts that meet these criteria will necessarily receive modeled conversions."
      - "The account meets a minimum weekly click threshold of 700 ad clicks in the targeted market."
      - "Modeling uplift numbers will be shown for 60 days after the modeling start date."
      - "This feature is currently in pilot in the US."
order: 1
---

Attribution is set on each conversion goal.

| Model[^1] | Credit | Available |
|---|---|---|
| **Last click** (default) | All to the last Microsoft ad clicked[^3] | Every goal that has the setting |
| **Data-driven** | Shared between the ads that led to the conversion | The same |
| **Last touch** | Counts views as well as clicks in Conversions | Audience campaigns only |

Offline, app install and in-store goals have no such setting.[^2] A click on a laptop followed by a purchase on a phone is credited to the click, when Microsoft can connect the two.[^3]

## Windows

| Window | Range | Default |
|---|---|---|
| Conversion window, after a click | 1 minute to [[fact:microsoft-advertising#click_window_max]][^2] | 30 days[^3] |
| View-through window, after an ad was seen | 1 minute to [[fact:microsoft-advertising#view_window_max]][^2] | 1 day[^4] |

A change applies to later conversions only.[^2] See [attribution windows](doc:concepts/tracking/attribution-windows) for how other platforms compare.

## Reports use the day of the click

A sale today from a click last Tuesday appears under last Tuesday.[^8] Two things follow. Recent days always look worse than they will in the end, so do not judge last week's cost per sale yet. And totals by day will not match a shop or an analytics tool that uses the day of the sale.[^7]

The **Conversion delay** column shows how many days a campaign needs to collect 90% of its conversions. Not every account has it.[^8]

## Conversions and All conversions

A goal with **Include in "Conversions"** switched off shows only under All conversions, and automated bidding ignores it.[^5] Use that for steps you only want to watch, such as add to cart. A campaign can also have its own list of goals to optimize for, which then count in its Conversions column.[^6]

View-through conversions are in **All conv.** by default. People who clicked any of your ads are left out of them, and they are dated by the view. To remove them from All conv., clear **Include view-through conversion from Audience** under [[fact:microsoft-advertising#auto_tagging_path]].[^4]

Microsoft contradicts itself on whether they are also in the Conversions column: the API reference says last click leaves them out,[^1] a help article says they appear in both.[^5] Look at the separate View-through conversions column to see what is included in yours.

## Modeled conversions

Conversions can be fractions, because Microsoft adds estimated sales it could not observe, for example after a refused cookie banner. They are part of the Conversions column, not listed apart. This is live in the EEA, Switzerland and Great Britain and a pilot in the US. An account needs working [consent signals](doc:microsoft-advertising/setup/consent) in Europe and at least 700 ad clicks a week in the market, and even then Microsoft does not promise them. The **Modeled Conversions** report under **Conversions** shows how much was added, but only for the first 60 days.[^9]

## Why other tools disagree

Beyond the date, check these:[^7]

- Google Analytics divides credit between all channels. Microsoft looks only at its own ads.
- Microsoft counts the cross-device sales it can identify.
- Test and duplicate conversions are not filtered out.
- The window, the count setting (All or Unique) and the report's time zone must be the same on both sides.
