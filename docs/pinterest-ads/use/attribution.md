---
title: Attribution windows
summary: Pinterest shows conversions within 30 days of a click and 1 day of a view unless you choose other windows; the engagement window no longer returns new data.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.pinterest.com/en/business/article/conversion-insights
    quotes:
      - 'If you have not selected a conversion window in Ads Manager, we''ll show data for 1-day view and 30-day click.'
      - 'By default, your conversion window is set to the same as your conversion settings reporting preference in Ads Manager.'
      - 'a 60-day reporting window is not available in Conversion insights'
      - 'A longer conversion window setting is ideal for businesses that sell products that customers are not buying impulsively'
      - 'If you click Set as the default conversion window for this advertiser account, your preference is saved to Conversion insights in both Analytics and Ads Manager'
      - 'Conversion insights shows the total checkouts influenced by both your organic Pins and ads at business level, and not ad account level'
      - 'Conversion insights uses a last-touch model and gives insights based on the last Pin a user engaged with before checking out'
      - 'they cannot see people’s activity on Pinterest'
      - 'These platforms also default to a last-click model'
  - url: https://raw.githubusercontent.com/pinterest/api-description/main/v5/openapi.yaml
    quotes:
      - 'This parameter no longer returns new data. However, you can still access historic data through **Sept 30, 2027**.'
      - 'Engagements include saves, closeups, link clicks, and carousel card swipes.'
      - 'enum: - 0 - 1 - 7 - 14 - 30 - 60'
      - 'the date that the user interacted with the ad, and the date that the user completed a conversion event'
      - 'default: TIME_OF_AD_ACTION'
      - 'conversion attribution window for a view action. Applies to Pinterest Tag conversion metrics. Prior conversion tags use their defined attribution windows. If not specified, defaults to `1` day.'
      - 'conversion attribution window for a pin click action. Applies to Pinterest Tag conversion metrics. Prior conversion tags use their defined attribution windows. If not specified, defaults to `30` days.'
  - url: https://docs.supermetrics.com/docs/pinterest-ads-attribution-window-settings-change-april-1-2025
    quotes:
      - 'We’ve updated the labels of the attribution window setting to remove the "Engagements" part, as well as updating the conversion attribution behavior to match Pinterest’s.'
      - '30 d click + 30 d engagement + 1 d view (Default) 30 d click + 1 d view'
  - url: https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
    quotes:
      - 'we cannot split out conversion event types by URL'
order: 1
recheck: 2027-09-30
---

Pinterest credits an ad when someone clicked or viewed it within a set number of days before converting. If you have not chosen windows, it shows [[fact:pinterest-ads#default_windows]].[^1] The reporting API has the same defaults.[^2]

Your choice in Ads Manager's conversion settings also becomes the starting point in **Conversion insights**, where you can pick another and save it as the default for the ad account. Conversion insights has no 60-day window and uses the next closest.[^1] The reporting API accepts 0, 1, 7, 14, 30 or 60 days for clicks and for views.[^2]

Pinterest suggests longer windows for products people take time to decide on.[^1] A longer view window gives ads credit for more purchases by people who never clicked, so keep views at one day unless you have a reason not to. Whatever you choose, use the same windows when you compare periods or accounts.

## The engagement window is gone

Pinterest used to have a third window for engagements: saves, closeups, link clicks and carousel swipes. In the API it returns no new data, and old data can be read only through September 30, 2027.[^2] We found no Pinterest page that dates the change. The reporting tool Supermetrics took engagements out of its window labels on April 1, 2025, to match Pinterest: 30-day click, 30-day engagement and 1-day view became 30-day click and 1-day view.[^3]

Comparisons across that change are unreliable, because conversions once credited to a save or closeup are no longer counted that way. Export any engagement history you need before the cutoff.

## Which day a conversion lands on

The reporting API dates a conversion by the day of the ad click or view, not the day of the purchase, unless you ask for `TIME_OF_CONVERSION`.[^2] With a 30-day window, last week's figures therefore keep rising for weeks. Use `TIME_OF_CONVERSION` to compare with your shop's daily orders.

## Why the numbers differ

- **From Conversion insights to ad reports.** Conversion insights covers organic Pins as well as ads, for the whole business and not one ad account, and credits the last Pin someone engaged with.[^1]
- **From Pinterest to your analytics tool.** Analytics tools cannot see what people viewed on Pinterest, and usually credit the last click.[^1] Both can claim the same order, so do not add them together.
- **By page.** Pinterest cannot split one event type by address. All page visits are one number.[^4]
