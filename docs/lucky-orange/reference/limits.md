---
title: Limits and retention
summary: Lucky Orange plans cap sessions per 30-day cycle and pause tracking, chat and surveys at the cap unless Keep Me Tracking upgrades you; data is kept 60 days by default (30 on Free and Launch) and a session ends after 15 idle minutes.
status: proven
checked: 2026-12-22
sources:
  - url: https://help-preview.luckyorange.com/article/364-how-much-does-lucky-orange-cost
    quotes:
      - "Closes their browser Navigates away from the website Remains inactive on the website for 15 minutes Clears their cache"
      - "All sites on your plan will share the sessions associated with your plan."
      - "account operators will receive email notifications from Lucky Orange that you're approaching the plan limit"
      - "you will stop tracking visitors and will be unable to display surveys and announcements or use live chat"
      - "Free: 30 days Launch (Shopify only plan): 30 days Build: 60 days Grow: 60 days Expand: 60 days Scale: 60 days"
      - "Free plans are the only plan that can’t extend their data storage."
  - url: https://help-preview.luckyorange.com/article/470-faq-when-do-account-sessions-reset
    quotes:
      - "Your account sessions reset at the end of your unique 30 day cycle. This is based on when you upgraded from a trial to a paid or free plan."
      - "It won’t reset on the first day of a month and is tied to your unique upgrade date."
      - "Only Account Owners can access Plan & Billing information."
      - "Percentage of remaining sessions Number of sessions used Days left until your sessions reset"
      - "In the filters drawer within the Visitors table, you can see which sessions will be deleted soon based on your plan's current data retention."
      - "sessions that were recorded more than 60 days from today won't be saved in your account"
  - url: https://help-preview.luckyorange.com/article/295-how-to-use-keep-me-tracking
    quotes:
      - "By default, Keep Me Tracking is enabled when you create a new paid account."
      - "Keep Me Tracking automatically upgrades your current plan to the next plan at a prorated amount."
      - "The Account Owner will receive an email as soon as the upgrade is complete."
      - "Keep Me Tracking isn’t available for our Enterprise plan once you reach 700,000 sessions per month."
      - "The new downgraded cost will begin when your next payment is due."
      - "Toggle the switch by Keep Me Tracking, located the bottom right of the Plan & Billing page"
  - url: https://help-preview.luckyorange.com/article/296-how-does-the-free-plan-work
    quotes:
      - "Once your site surpasses 100 sessions, the tracking will be disabled until you upgrade your plan or the billing cycle resets."
      - "You’re limited to one tracked site."
      - "You can't have additional add-ons."
  - url: https://help-preview.luckyorange.com/article/437-data-storage-retention-faq
    quotes:
      - "Events (i.e., Survey results, Chat logs, Events and Visitor profile information) Session Recordings Dynamic Heatmaps"
      - "You would be able to see a Session Recording captured 4 weeks ago but not 12 weeks ago."
      - "Lucky Orange Classic plans have different storage tiers"
  - url: https://www.luckyorange.com/pricing
    quotes:
      - "90, 180 or 365 days available"
  - url: https://help-preview.luckyorange.com/article/492-website-bots-what-can-you-do-in-lucky-orange
    quotes:
      - "you can still block the bot from taking up any more of your Lucky Orange’s plan’s allotted sessions"
  - url: https://help-preview.luckyorange.com/article/320-how-to-increase-your-data-storage
    quotes:
      - "Lucky Orange offers 60, 90, 180 and 365 day extended storage options."
      - "Enterprise: 60 day"
  - url: https://help-preview.luckyorange.com/article/264-how-to-block-an-ip-address-including-your-own-from-being-tracked
    quotes:
      - "by a specific IP address or by source"
      - "Click the purple Add Block Rule button"
  - url: https://help-preview.luckyorange.com/article/540-2026-product-updates
    quotes:
      - "NEW: Plan Overview - 5/20/26"
      - "Clicking your Lucky Orange avatar will now open a drawer that shows your current data retention plan, the number of sessions remaining"
order: 1
---

Lucky Orange limits each plan by sessions in a 30-day cycle, from [[fact:lucky-orange#free_sessions]] on Free,[^4] and keeps data for 60 days, or 30 on Free and Launch. Every plan except Free can buy longer storage.[^1]

## Sessions

A session is one visitor's journey. It ends when they close the browser, leave the site, clear their cache or stay idle for [[fact:lucky-orange#session_timeout]].[^1] A tool with a longer timeout will count fewer sessions for the same traffic.

The allowance covers a 30-day cycle that starts on the day you chose your plan, not on the first of the month.[^2] All sites on the account share it.[^1] The Account Owner can see the sessions used, the percentage left and the days to the reset in [[fact:lucky-orange#billing_path]].[^2] Since May 2026, clicking your avatar in the app also shows the sessions remaining.[^10]

The monthly allowance for each plan is in the [price table](doc:lucky-orange#what-it-costs).

## When the allowance runs out

Lucky Orange emails account operators as you approach the limit.[^1] What happens next depends on Keep Me Tracking, a switch in [[fact:lucky-orange#billing_path]].

- **Off:** tracking stops, and so do chat, surveys and announcements, until you upgrade or the cycle resets.[^1]
- **On:** the plan moves up one step at a prorated charge, and the Account Owner gets an email afterwards. It is on by default for new paid accounts and stops at 700,000 sessions a month.[^3]
- **Free plan:** tracking stops at 100 sessions until you upgrade or the cycle resets. The plan also allows only one site and no add-ons.[^4]

The default can surprise you. One burst of traffic moves you to a more expensive plan, and you stay there until you downgrade; the lower price starts with the next payment.[^3] Turn it off if a gap in recordings costs you less than an upgrade.

To save sessions, block your own staff and known bots, which stops them using the allowance.[^7] Go to **Settings → Blocked Visitors → Rules → Add Block Rule** and block by IP address or traffic source.[^9]

## Retention

| Plan | Data kept |
|---|---|
| Free, Launch (Shopify only) | 30 days[^1] |
| Build, Grow, Expand, Scale | 60 days[^1] |
| Enterprise | 60 days[^8] |
| Storage add-on | 90, 180 or 365 days;[^6] the help center also lists 60[^8] |

The free plan cannot buy more storage.[^1] The period covers recordings, heatmaps, survey results, chat logs, events and visitor profiles.[^5] Older data is not kept, and a filter in the **Visitors** table shows which sessions are about to go, so you can extend storage in time.[^2]

Classic accounts have other storage tiers.[^5] If you cancel, [a 30-day limit applies](doc:lucky-orange/admin/delete-data#when-you-cancel) whatever storage you bought.
