---
title: Data retention
summary: Segment keeps its own copy of your events for 180 days on Free, 365 days on Team and up to 3 years on Business, deletes stale user and account records sooner, and erases whole workspaces 30 days after they go unused or unpaid.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/privacy/data-retention-policy
  - https://www.twilio.com/docs/segment/guides/what-is-replay
  - https://www.twilio.com/docs/segment/privacy/account-deletion
order: 5
---

Retention here means Segment's own archive: the copy it keeps to replay events, backfill a new warehouse or move regions. Data already delivered to your tools and warehouse follows their rules, not these.

## How long Segment keeps data

| Plan | Event archive | User and account records | Audit trail |
|---|---|---|---|
| Free | 180 days | 60 days | 180 days |
| Team | 365 days | 90 days | 365 days |
| Business | 3 years | 180 days | 3 years |

Event periods count from when Segment received the event, not when it happened. Record periods count from the last update. Segment stopped offering unlimited retention; a longer period must be negotiated.

You can shorten the event archive to 30, 90, 180 or 365 days, or 3 years, under [[fact:segment#retention_path]]. The setting covers every source in the workspace. Segment advises keeping at least 30 days so a replay is possible.

## The record purge that changes your warehouse

Segment builds the `users` and `accounts` [warehouse tables](doc:segment/use/warehouses) from identify and group calls. A user not updated within the record period is deleted from Segment's store. If that person comes back, Segment starts a new record from the new call alone, and the next warehouse load **replaces** the old row. Traits sent only once, years ago, are lost.

To avoid it, send every trait in each identify call, back up those two tables yourself, or use the paid Profiles Sync.

## When the whole workspace goes

| Situation | What happens |
|---|---|
| Free workspace with no events and no logins for 30 days | Workspace deleted |
| Team or Business contract not renewed | Moved to Free; Free retention applies at once; Unify data deleted after 90 days |
| Contract ended, or unpaid and locked | All data deleted within 30 days |
| Business add-on such as Unify or Engage dropped | That product's data deleted after 90 days |

Deletion can lag up to seven days behind the scheduled date. Deleted data cannot be recovered, and a replay cannot reach past the retention period.

A test workspace that you set up and then forget is the usual victim of the 30-day rule. Send it an event or log in once a month if you want to keep it.

To delete on purpose, see [Delete data](doc:segment/admin/delete-data).
