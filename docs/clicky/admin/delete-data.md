---
title: Data retention and deletion
summary: Free accounts keep 30 days; paid accounts keep reports indefinitely but visitor sessions and heatmaps only 6 months; a Personal Data tool exports or deletes one visitor, and sites are deleted from their preferences.
status: reviewed
checked: 2026-12-16
sources:
  - https://clicky.com/help/faq/common/storage
  - https://clicky.com/help/faq/privacy/tools
  - https://clicky.com/help/faq/account/sites/delete
  - https://clicky.com/help/pricing
  - https://clicky.com/help/faq/features/export
order: 4
---

## How long data is kept

| Data | Free | Paid |
|---|---|---|
| Everything | [[fact:clicky#free_history]] guaranteed | |
| Individual visitor sessions and actions | | [[fact:clicky#session_history]] guaranteed |
| Heatmaps | | 6 months, a hard limit |
| Daily figures in other reports | | 4 years; after that, monthly figures only |

Clicky purges old data from free and inactive accounts as servers fill, so history is often longer than guaranteed but cannot be relied on. During a purge a "database maintenance" message appears; reports stay visible but new data is not processed for 6 to 24 hours, then the backlog takes 1 to 2 hours. A paid account that is downgraded risks losing everything older than 30 days.

Export what you want to keep: reports download as CSV or XML, 1,000 items at a time, and the API returns more.

## One person

From your user homepage, click **Personal Data**. You can export or delete all data for one visitor, found by IP address, UID cookie (if used), or a custom data value such as a username or email. Verify the person's identity, and that the law applies to them, before acting.

With the default privacy settings Clicky stores no IPs in full and sets no tracking cookies, so you may only be able to find people you labeled with custom data.

## A site

Delete it from that site's preferences. A free account cannot delete a site that Clicky has disabled; contact support for that.
