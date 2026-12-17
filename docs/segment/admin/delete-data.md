---
title: Delete data
summary: Delete or suppress one person by user ID from the Privacy section or the Public API, ask support to delete a source's data, or delete the whole workspace with a five-day grace period.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/privacy/user-deletion-and-suppression
  - https://www.twilio.com/docs/segment/privacy/account-deletion
  - https://www.twilio.com/docs/segment/guides/usage-and-billing/account-management
  - https://www.twilio.com/en-us/products/connections/pricing
order: 6
---

Every plan can delete and suppress people. Requests are processed in the background and are called **regulations**.

## Erase one person

Segment can only find a person by **user ID**. Events sent with an anonymous ID only, such as a visitor who never logged in, cannot be deleted this way.

1. Open [[fact:segment#deletion_path]]. Segment's documentation also calls this **Settings → End User Privacy**; the name depends on your workspace's menu.
2. Create a deletion request and enter the user ID.
3. Choose whether to also forward the request to connected destinations.

| Type | Stops new data | Deletes old data | Tells destinations |
|---|---|---|---|
| `SUPPRESS_WITH_DELETE` | Yes | Yes | Yes |
| `DELETE_ONLY` | No | Yes | Yes |
| `SUPPRESS_WITH_DELETE_INTERNAL` | Yes | Yes | No |
| `DELETE_INTERNAL` | No | Yes | No |
| `SUPPRESS_ONLY` | Yes | No | No |
| `UNSUPPRESS` | Ends a suppression | | |

The Public API takes up to 5,000 user IDs per call. Both kinds together are limited to [[fact:segment#monthly_regulations]].

## What it reaches

- **Segment's own stores:** within 30 days, if you stay under the monthly limit.
- **Warehouses and S3:** Redshift, BigQuery, Postgres, Snowflake and Amazon S3 are cleaned, but Segment does not promise the 30 days there.
- **Destinations:** only those that accept deletion requests, and only if you chose to forward. Check each one; contact the rest yourself.
- **Device-mode destinations:** never. Their scripts received the data directly, and suppression does not stop them either.

A suppressed user ID is refused at the door: its events do not appear in the debugger or any cloud destination. Suppression usually takes effect within 24 hours, but can take up to 30 days. Lifting it does not restore anything, and data sent after an unsuppress is not cleaned by the earlier deletion.

Deleted data cannot be replayed, and Segment will not take new deletion requests while it runs a replay for you.

## Delete a source's data

Email Segment support at friends@segment.com with the workspace slug, the source and the date range. Ranges are whole days. This removes only Segment's archive; your warehouse and tools keep their copies.

## Delete the workspace

1. Open the workspace, click **Settings**, then **General Settings**.
2. Click **Delete Workspace** and confirm.

Segment waits five days, during which **Revoke Workspace Deletion** on the same page cancels it. After that the workspace is gone and all its data is purged within 30 days. Nothing is forwarded to your destinations or warehouse.

Also remove the snippet and server libraries from your code. Deleting your own Segment login is different: it does not delete or stop billing for the workspace.
