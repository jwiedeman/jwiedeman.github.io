---
title: 'Delete data'
summary: 'Delete or suppress one person by user ID from the app or the Public API, ask support to delete a source''s data, or delete the whole workspace with a five-day grace period.'
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/privacy/user-deletion-and-suppression
    quotes:
      - 'when they''re identifiable by a userId'
      - 'All deletion and suppression actions in Segment are asynchronous and categorized as regulations'
      - 'Your Segment Workspace (Settings > End User Privacy)'
      - 'go to Privacy > Deletion and Suppression > Deletion'
      - 'If you created a User Deletion request using the UI, you will need to check the Deletion Requests tab, as those are SUPPRESS_WITH_DELETE regulation types.'
      - 'click Suppress New User, and enter the userId in the field that appears. Then click Request Suppression.'
      - 'You can delete up to 5000 userIds per call using the Public API.'
      - 'While both regulation types are limited to 110,000 users every calendar month, you can temporarily increase your rate limit for Segment-only regulations.'
      - 'SUPPRESS_WITH_DELETE_INTERNAL: Suppress new data and delete from Segment internal systems only'
      - 'DELETE_INTERNAL: Delete data from Segment internal systems only'
      - 'SUPPRESS_ONLY: Suppress new data without deleting existing data'
      - 'UNSUPPRESS: Stop an ongoing suppression'
      - 'SUPPRESS_WITH_DELETE: Suppress new data and delete existing data'
      - 'DELETE_ONLY: Delete existing data without suppressing any new data'
      - 'forward a deletion request to any connected destinations that support programmatic deletion'
      - 'Segment has a 30-day SLA for completing deletion requests in Segment''s internal stores for deletion requests of fewer than 110,000 users made over a calendar month.'
      - 'Segment can''t guarantee that deletions in your Amazon S3 instance, your connected data warehouse, or other third-party destinations will be completed during that 30-day period.'
      - 'Redshift BigQuery Postgres Snowflake Amazon S3'
      - 'You will also need to contact any unsupported destinations separately to manage user data deletion.'
      - 'Data sent to device-mode destinations cannot be suppressed'
      - 'These messages do not appear in the debugger, are not saved in archives and systems, and are not sent to any downstream server-side destinations.'
      - 'mostly processed within 24 hours. In some cases, the suppression request can take up to 30 days to process'
      - 'Segment''s deletion functionality does not clean up data sent after removing the user from the suppression list'
      - 'you can not Replay the deleted data'
      - 'you cannot submit new deletion requests for the period of time that Segment replays data for you'
  - url: https://www.twilio.com/docs/segment/privacy/account-deletion
    quotes:
      - 'To delete the data for an entire source, email the Customer Success team (friends@segment.com) to create a support ticket.'
      - 'Your workplace slug'
      - 'source-level deletions can only be scoped to one day in granularity'
      - 'your data is only removed from Segment''s S3 archive buckets'
      - 'On the General Settings page, click the Delete Workspace button.'
      - 'Segment will irrevocably delete your workspace 5 days after you initiate your deletion request.'
      - 'select the General Settings tab and click Revoke Workspace Deletion'
      - 'Segment removes all data associated with each workspace within 30 days'
      - 'Deletions related to data purges will not be forwarded to your connected third-party destinations or raw data destinations.'
      - 'To delete data from all workspaces in which you have workspace admin permissions'
  - url: https://www.twilio.com/docs/segment/guides/usage-and-billing/account-management
    quotes:
      - 'You should also change your write keys for each source and remove all Segment snippets from your codebase.'
      - 'you will still be charged if you delete your account but don''t delete your workspace'
  - url: https://www.twilio.com/docs/segment/connections/destinations
    quotes:
      - 'If you submitted suppress_only requests, Segment still retains historical events for those users, which can be replayed.'
order: 6
---

Requests to delete or suppress a person are processed in the background and are called **regulations**.[^1]

## Erase one person

Segment finds a person by **user ID**.[^1] Events sent with an anonymous ID only, such as those of a visitor who never logged in, cannot be deleted this way.

In the app, open [[fact:segment#deletion_path]]. Segment's documentation also calls this area **Settings → End User Privacy**.[^1] A deletion request made in the app is a `SUPPRESS_WITH_DELETE`: it erases the person, blocks new data about them, and asks destinations to delete too.[^1] If the person may come back as a customer, use the Public API and pick `DELETE_ONLY` instead.

To block without deleting, open the **Suppressed Users** tab, click **Suppress New User**, enter the user ID and click **Request Suppression**.[^1]

| Type[^1] | Stops new data | Deletes old data | Tells destinations |
|---|---|---|---|
| `SUPPRESS_WITH_DELETE` | Yes | Yes | Yes |
| `DELETE_ONLY` | No | Yes | Yes |
| `SUPPRESS_WITH_DELETE_INTERNAL` | Yes | Yes | No |
| `DELETE_INTERNAL` | No | Yes | No |
| `SUPPRESS_ONLY` | Yes | No | No |
| `UNSUPPRESS` | Ends a suppression | | |

The Public API, which the Free plan [does not have](doc:segment/admin/plans), takes up to 5,000 user IDs per call. The limit is [[fact:segment#monthly_regulations]]; support can raise it for a while for the types that stay inside Segment.[^1]

## What it reaches

- **Segment's own stores:** within 30 days, if you stay under the monthly limit.[^1]
- **Warehouses and S3:** Redshift, BigQuery, Postgres, Snowflake and Amazon S3 are cleaned, but Segment does not promise the 30 days there.[^1]
- **Destinations:** only those that accept deletion requests. Check that each one acted, and contact the rest yourself.[^1]
- **Device-mode destinations:** suppression does not stop them, because their data goes straight from the browser or phone.[^1]

A suppressed user ID is refused at the door: its events do not appear in the debugger, the archive or any cloud destination. Suppression usually takes effect within 24 hours, but can take up to 30 days. Data sent after you lift it is not cleaned by the earlier deletion.[^1]

Deleted data cannot be replayed, and Segment will not take new deletion requests while it runs a replay for you.[^1] With `SUPPRESS_ONLY` the old events stay in the archive and a replay can send them out again.[^4]

## Delete a source's data

Email Segment at friends@segment.com with the workspace slug, the source and the date range. Ranges are whole days. This removes only Segment's archive; your warehouse and tools keep their copies.[^2]

## Delete the workspace

1. Open the workspace, click **Settings**, then **General Settings**.
2. Click **Delete Workspace** and follow the prompts.[^2]

Segment waits five days, during which **Revoke Workspace Deletion** on the same page cancels it. After that the workspace is gone, and its data is purged within 30 days. Nothing is forwarded to your destinations or warehouse.[^2]

Also remove the snippet and server libraries from your code.[^3]

Be careful with **Delete Account** in your user settings. One Segment page says it leaves the workspace and its bill running;[^3] another lists it as the way to delete the data of every workspace you administer.[^2] Delete workspaces one by one instead.
