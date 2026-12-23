---
title: Data retention and deletion
summary: "Free accounts keep 30 days; paid accounts keep reports indefinitely but guarantee visitor sessions and heatmaps for only 6 months; a Personal Data tool exports or deletes one visitor, and sites are deleted from their preferences."
status: proven
checked: 2026-12-22
sources:
  - url: https://clicky.com/help/faq/common/storage
    quotes:
      - "Free/basic accounts have access to 30 days of history, and likewise are only guaranteed those 30 days of history."
      - "Heatmaps and visitor sessions - These take up an enormous amount of space, so are only guaranteed for 6 months."
      - "Daily data is guaranteed for 4 years. Beyond that, you can only view reports on a monthly basis."
      - "with the exception of heatmaps which are hard-limited to 6 months"
      - "Old data from inactive and free accounts is purged on an as-needed basis"
      - "this process takes between 6 and 24 hours"
      - "which typically takes another 1-2 hours"
      - "your history beyond the last 30 days is at risk of being purged"
  - url: https://clicky.com/help/faq/features/export/how
    quotes:
      - "To export any report, click the \"Export\" link in the bottom right corner. Most reports can be exported to CSV, XML, JSON, serialized PHP, and PDF."
  - url: https://clicky.com/help/faq/features/export/limit
    quotes:
      - "are limited to the top 1,000 items for the date range being viewed"
      - "can be fully exported, but only in batches of 1,000 at a time"
  - url: https://clicky.com/help/pricing
    quotes:
      - "except heatmaps and uptime monitoring require a Pro Plus or higher account"
      - "Export your data to CSV or XML to save permanently on your computer."
  - url: https://clicky.com/help/faq/privacy/tools
    quotes:
      - "From your user homepage, click the \"Personal Data\" link near the top."
      - "as defined by their IP address, UID (if applicable), or custom data tag"
      - "Privacy laws require that you verify a person's identity before sharing or modifying any Personal Data."
  - url: https://clicky.com/blog/personal-data-management-tools-for-gdpr-requests
    quotes:
      - "it will export all the data from every matched session (visitor info and all actions) in a plain HTML table"
      - "The search form has no max date range"
  - url: https://clicky.com/help/faq/account/sites/delete
    quotes:
      - "You can delete a site from that site's preferences area"
      - "If you are on the free plan and your site is currently disabled, you can't delete it"
  - url: https://clicky.com/terms/privacy
    quotes:
      - "delete their account using the link at the top of the user preferences page"
      - "data will remain in our backup systems for up to 1 year before it is fully deleted"
      - "The Terms of Service require you to remove the tracking code from all websites upon termination of your account."
order: 4
---

## How long data is kept

These are the periods Clicky guarantees:[^1]

| Data | Free | Paid |
|---|---|---|
| Individual sessions and actions | [[fact:clicky#free_history]] | [[fact:clicky#session_history]] |
| Heatmaps, on Pro Plus and up[^4] | None | 6 months, a hard limit |
| All other reports | 30 days | Daily figures for 4 years, monthly figures after that |

Clicky purges free and inactive accounts only when servers fill up, so other data often lasts longer than promised, but do not plan on it. During a purge the dashboard shows a "database maintenance" message. Reports stay visible, but nothing new is processed for 6 to 24 hours, and the backlog then takes another hour or two. A paid account that drops to Free, for example after a failed payment, risks losing everything older than 30 days.[^1]

## Export before it goes

Data export is a paid feature.[^4] Click **Export** at the bottom right of a report; most offer CSV, XML, JSON, serialized PHP and PDF.[^2] Ranked reports such as top pages stop at the first 1,000 items, and the [API](doc:clicky/reference/limits#api) is the way past that. Visitor and action logs export in full, in batches of 1,000.[^3]

Session logs are the ones to save on a schedule, because Clicky stops guaranteeing them after six months.

## One person

1. On your user homepage, click **Personal Data** near the top.
2. Search by IP address, UID cookie or a custom data value such as a username or email.
3. Export or delete what it finds, after verifying who is asking.[^5]

The search covers all dates, so it can be slow on a busy site. The export is an HTML table on screen that you save from the browser.[^6] With default privacy there is no UID cookie and no full IP address, so in practice you can find only people you labeled with [custom data](doc:clicky/setup/identify-users).

## A site or the whole account

Delete a site in that site's preferences. On the free plan you cannot delete a site that is currently disabled; contact support instead.[^7]

The link to delete the account is at the top of the user preferences page. Deleted data stays in Clicky's backups for up to a year. Take the tracking code off your sites as well, which the terms require.[^8]
