---
title: Limits and retention
summary: Lucky Orange plans cap sessions per 30-day cycle and pause tracking, chat and surveys when the cap is hit unless Keep Me Tracking upgrades you; data is kept 60 days by default and sessions end after 15 minutes idle.
status: reviewed
checked: 2026-12-16
sources:
  - https://help-preview.luckyorange.com/article/364-how-much-does-lucky-orange-cost
  - https://help-preview.luckyorange.com/article/470-faq-when-do-account-sessions-reset
  - https://help-preview.luckyorange.com/article/295-how-to-use-keep-me-tracking
  - https://help-preview.luckyorange.com/article/296-how-does-the-free-plan-work
  - https://help-preview.luckyorange.com/article/437-data-storage-retention-faq
  - https://www.luckyorange.com/pricing
order: 1
---

## Sessions

A session is one visitor's journey and ends when they close the browser, leave the site, clear their cache, or stay idle for [[fact:lucky-orange#session_timeout]]. That timeout is shorter than most tools use, so Lucky Orange counts more sessions for the same traffic than tools that wait 30 minutes.

Every plan has a session allowance for a 30-day cycle that starts on the day you upgraded, not on the first of the month. [[fact:lucky-orange#billing_path]] (Account Owner only) shows sessions used, the percentage left and days to reset. All sites on an account share the allowance.

## When the allowance runs out

Account operators get emails as you approach the limit. At the limit:

- **Without Keep Me Tracking**, tracking stops, and so do chat, surveys and announcements, until you upgrade or the cycle resets.
- **With Keep Me Tracking** (on by default for new paid accounts, in [[fact:lucky-orange#billing_path]]), the plan is upgraded to the next tier at a prorated charge, and the Account Owner is emailed. It stops at the Enterprise tier of 700,000 sessions.
- **The free plan** stops at 100 sessions until the cycle resets, tracks one site, and cannot buy add-ons.

There is no sampling. To make the allowance last, block internal and unwanted traffic by IP address or source in **Settings → Blocked Visitors**.

## Retention

| Plan | Data kept |
|---|---|
| Free, Launch (Shopify only) | 30 days |
| Build, Grow, Expand, Scale | 60 days |
| Paid add-on | 90, 180 or 365 days |

This covers recordings, dynamic heatmaps and event data such as survey results, chat logs and visitor profiles. Older data is deleted. The visitors table's filters can show which sessions are about to expire, so you can extend storage first. Classic accounts have different tiers.
