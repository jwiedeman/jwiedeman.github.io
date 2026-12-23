---
title: 'Data retention'
summary: 'Segment keeps its own copy of your events for 180 days on Free, 365 days on Team and up to 3 years on Business, deletes stale user and account records sooner, and erases free workspaces that go unused for 30 days.'
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/privacy/data-retention-policy
    quotes:
      - 'Business 3 years 3 years 180 days 3 years 3 years'
      - 'Team 365 days Not applicable 90 days 365 days Not applicable'
      - 'Free 180 days Not applicable 60 days 180 days Not applicable'
      - 'starting from the date Segment ingests an event, not from the date an event originally occurred'
      - 'Object data retention periods are calculated from the date an object was last updated.'
      - 'Segment no longer supports unlimited data retention'
      - 'If your business requires a longer retention period, please contact your sales team to discuss available options.'
      - 'open Segment and navigate to Privacy > Settings > Data Retention'
      - 'This value applies to all sources in the workspace. 30 days 90 days 180 days 365 days 3 years'
      - 'Segment recommends keeping your data for at least 30 days to enable replays of your data.'
      - 'Data Replays will only be available for data within the retention period.'
      - 'Backfill Data is only available for data within the retention period, when sources are connected to your warehouse.'
      - 'Data residency migrations across regions (US and EU) is only available for data within the retention period.'
      - 'Data in your third party destinations shared by Segment in the course of your implementation remains unaffected.'
      - 'the existing record in the warehouse will be replaced with the new object store record, resulting in possible loss of attribute data'
      - 'always send complete Identify and Group calls, or back up your <source>.users and <source>.accounts tables'
      - 'Segment aggregates data from Identify and Group events into Users and Account objects'
      - 'A workspace on the Free Tier that has not received any Segment event traffic or had any user activity in the last 30 days.'
      - 'Segment unrecoverably deletes the workspace after 30 days of inactivity'
      - 'Their data immediately subject to data retention of an active, Free Tier customer.'
      - 'Their Unify data deleted and unrecoverable 90 days from the date their workspace was downgraded.'
      - 'Customers that have explicitly terminated their Segment contract will have their data unrecoverably deleted within 30 days of contract termination.'
      - 'will have their data unrecoverably deleted after 30 days of full lock out'
      - 'all data in all your Unify Spaces after the retention period is deleted and unrecoverable'
      - 'strives to complete deletions within 7 days of the scheduled date'
  - url: https://www.twilio.com/docs/segment/unify
    quotes:
      - 'Use Profiles Sync to connect identity-resolved customer profiles to a data warehouse of your choice.'
      - 'Unify is an add-on to Segment Connections Business Tier.'
order: 5
---

Retention here means Segment's own archive: the copy it uses to replay events, backfill a new warehouse or move regions. Data already delivered to your tools and warehouse follows their rules, not these.[^1]

## How long Segment keeps data

These are the defaults.[^1]

| Plan | Event archive | User and account records | Audit trail |
|---|---|---|---|
| Free | 180 days | 60 days | 180 days |
| Team | 365 days | 90 days | 365 days |
| Business | 3 years | 180 days | 3 years |

Event periods count from when Segment received the event, not when it happened. Record periods count from the last update. Segment stopped offering unlimited retention; to keep data longer you have to talk to sales.[^1]

The event archive can be set to 30, 90, 180 or 365 days, or 3 years, under [[fact:segment#retention_path]]. The setting covers every source in the workspace. Segment advises keeping at least 30 days so a replay is possible.[^1]

## The record purge that changes your warehouse

Segment builds the `users` and `accounts` [warehouse tables](doc:segment/use/warehouses) from identify and group calls. A user not updated within the record period is deleted from Segment's store. If that person comes back, Segment starts a new record from the new call alone, and the existing warehouse row is **replaced**.[^1] Traits sent only once, long ago, are lost.

To avoid it, send every trait in each identify call or back up those two tables yourself.[^1] Segment also suggests Profiles Sync, which is part of Unify, a paid add-on to Business.[^2]

## When the whole workspace goes

| Situation[^1] | What happens |
|---|---|
| Free workspace with no events and no user activity for 30 days | Workspace deleted |
| Team or Business contract not renewed | Moved to Free; Free retention applies at once; Unify data deleted after 90 days |
| Contract terminated | All data deleted within 30 days |
| Unpaid invoices and fully locked out | All data deleted after 30 days of lockout |
| Business add-on such as Unify dropped | That product's data deleted after up to 90 days |

Segment aims to finish each deletion within seven days of the scheduled date.[^1] Deleted data cannot be recovered, and a replay cannot reach past the retention period.

A test workspace that you set up and then forget is the usual victim of the 30-day rule. Send it an event or log in every few weeks if you want to keep it.

To delete on purpose, see [Delete data](doc:segment/admin/delete-data).
