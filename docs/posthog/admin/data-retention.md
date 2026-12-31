---
title: Data retention and deletion
summary: "PostHog keeps events 1 year on Free and 2 years by default on paid plans, up to 7 with Enterprise. Shortening the window also deletes old events. For a privacy request, delete the person and check the copies that stay."
status: proven
checked: 2026-12-22
sources:
  - url: https://posthog.com/docs/data/events-retention
    quotes:
      - "Pay-as-you-go with Boost 2 years 3 years Pay-as-you-go with Scale 2 years 5 years Pay-as-you-go with Enterprise 2 years 7 years"
      - "it keeps its 7-year retention period while it stays on its current plan and platform package, or moves to a higher platform package"
      - "events you bring in through a migration with a timestamp that is already older than your retention period expire as soon as they arrive"
      - "If you shorten your retention period, it applies to all of your historical events"
      - "Adding a package doesn't change your retention period automatically."
      - "Go to Settings > Organization > General > Events retention."
      - "Go to Settings > Project > Product analytics > Events retention."
      - "Only organization admins and owners can change your retention period."
      - "Self-hosted instances are not subject to events retention and keep events until you delete them."
      - "Batch exports can only export events PostHog still has, so set one up before your events expire."
      - "PostHog lowers it to your new package's maximum"
  - url: https://posthog.com/docs/privacy/data-storage
    quotes:
      - "chats that quote the person's data stay until the chat's user, project, or organization is deleted"
      - "Search for the person via their distinct_id or a property like email."
      - "A cleanup runs once a month and deletes a whole calendar month of events at a time"
      - "an event can stay for up to about two months past your retention period"
      - "Event data: about two weeks"
      - "App data stored in Postgres, such as your account, project settings, and support tickets: about 12 months"
      - "Until you delete them. Events retention doesn't apply to them."
      - "90 days for the logs of destinations and transformations."
      - "14 days by default. See logs retention."
      - "Click Delete person to remove them and all their associated data from the PostHog instance."
      - "add the delete_events=true parameter. To also delete their session recordings, add delete_recordings=true"
      - "Event deletions run asynchronously during non-peak hours."
      - "We recommend that you avoid reusing a deleted distinct_id value for a new user"
      - "Events captured without a person profile, such as anonymous events, have no person to delete"
      - "That copy is deleted after 30 days."
      - "Heatmaps: heatmap data can't be deleted per person. It expires after 90 days."
      - "data that batch exports or destinations already sent to other tools stays there"
      - "Neither removes events that arrive later"
      - "Go to Settings > Project > Danger zone > Deletion requests and click New deletion request."
      - "PostHog reviews each request before deleting anything."
      - "deletes them in a weekly batch, which usually runs over the weekend"
      - "Organization admins and owners can submit deletion requests."
      - "To answer a right to be forgotten request, delete the person instead."
      - "There's no tool to remove a single property from events that are already stored."
  - url: https://posthog.com/docs/session-replay/data-retention
    quotes:
      - "Free Up to 30 days Pay-as-you-go Up to 90 days Boost Up to 1 year Scale Up to 1 year Enterprise Up to 5 years"
      - "The new retention period only affects recordings captured from that point forward"
order: 6
---

PostHog keeps events for 1 year on the Free plan and 2 years on pay-as-you-go. The Boost, Scale and Enterprise packages let you raise that to 3, 5 and 7 years. Organizations that were already paying before November 5, 2026 keep events for 7 years while they stay on their plan.[^1]

## How long data is kept

| Plan | Events by default | Events at most[^1] | Recordings at most[^3] |
|---|---|---|---|
| Free | 1 year | 1 year | 30 days |
| Pay-as-you-go | 2 years | 2 years | 90 days |
| With Boost | 2 years | 3 years | 1 year |
| With Scale | 2 years | 5 years | 1 year |
| With Enterprise | 2 years | 7 years | 5 years |

The event periods apply to organizations that started paying on or after November 5, 2026. One that was paying before then keeps seven years, and loses it by moving to Free or to a lower package.[^1]

Person profiles stay until you delete them. Heatmaps and the logs of destinations and transformations last 90 days, and application logs 14 days unless you pay for more.[^2] Self-hosted instances keep events until you delete them.[^1]

## Change the period

Only Admins and Owners can. Set it in **Settings → Organization → General → Events retention**, or for one project in **Settings → Project → Product analytics → Events retention**.[^1]

- **Buying a package does not lengthen the window.** You have to raise the setting afterwards.[^1]
- **Shortening it reaches back.** Old events outside the new window are deleted too, and cannot be restored. Moving to a lower package shortens it for you.[^1]
- **Migrated history can vanish.** Age is judged by the event's `timestamp`, so imported events older than the window expire on arrival.[^1]
- **Recordings behave the other way.** A new period applies only to recordings made after the change.[^3]

Cleanup runs once a month on whole calendar months, so an event can outlive the window by about two months.[^2] To keep history for longer, set up a batch export before it expires.[^1]

## Delete one person

For an erasure request, delete the person. Shortening the retention window is not an answer, because it waits for the monthly cleanup.[^2]

1. Open **Persons** and search by distinct ID or email.[^2]
2. Open the person and click **Delete person**, then confirm.[^2]

With the API, a `DELETE` on the person leaves events and recordings behind unless you add `delete_events=true` and `delete_recordings=true`.[^2] The events go later, in off-peak batches. Do not give the deleted `distinct_id` to someone else.[^2]

PostHog lists what this does **not** remove:[^2]

- Anonymous events. They have no person attached. Either create a profile for that distinct ID with a `$set` event and delete it, or [request deletion of the events](#delete-events-not-people).
- The full copy of AI events with prompts and outputs, which lasts 30 days.
- PostHog AI chats that quote the person's data.
- Heatmap data, which cannot be deleted per person and lasts 90 days.
- Backups: about two weeks for events, about 12 months for account and project data.
- Anything already sent to other tools by exports or destinations. Delete it there.
- Events that arrive afterwards. Stop the sending first.

## Delete events, not people

Admins and Owners can submit a SQL query of event IDs in **Settings → Project → Danger zone → Deletion requests**. PostHog reviews each request, then deletes in a weekly batch.[^2] Use it when a token or an email address leaked into page URLs. You cannot strip one property from stored events, only delete the events.[^2] To stop it happening again, edit events in [`before_send`](doc:posthog/setup/track-events#change-or-drop-events-before-sending).
