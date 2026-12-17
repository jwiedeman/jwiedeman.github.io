---
title: Data retention and removal
summary: Fathom keeps history while your subscription is active, deletes it within 60 days after the subscription ends or at once if you delete the account, and lets Editors hide unwanted past visits with reversible data removals.
status: reviewed
checked: 2026-12-16
sources:
  - https://usefathom.com/docs/troubleshooting/hashes-salts
  - https://usefathom.com/docs/account/close
  - https://usefathom.com/docs/features/data-removals
  - https://usefathom.com/docs/features/exporting
  - https://usefathom.com/docs/events/overview
order: 5
---

## How long data is kept

Fathom keeps your historical analytics while the subscription is active; it publishes no fixed time limit. The daily salt rotation changes signatures for new visits but does not delete stored records. Retention of personal data is described in Fathom's data processing agreement.

| Event | What happens to the data |
|---|---|
| You cancel | Access to the end of the paid period; then sites and data are queued for deletion, taking [[fact:fathom-analytics#deletion_after_cancel]]. Resubscribe in that window to get them back |
| You delete the account (**Settings → Account → Delete your account**) | Immediate and permanent, with no grace period. Payment history stays with Stripe for tax records |

Export first: **Settings → your site → More → Exports** produces CSVs of page views, events or imported data, grouped by hour, day, week, month or year, for any range up to all time.

## Remove unwanted visits

Test traffic, a staging site that used the live Site ID, or spam can be taken out of past data:

1. **Settings → your site → More → Manage → Data removals → Create data removal.**
2. Choose the date range and filter the dashboard down to the visits to remove. A visitor is removed for the whole day if they match.
3. Review the counts, name the removal, and confirm.

Removed visits disappear from the dashboard, exports, email reports and API, and no longer count toward usage. They are hidden, not deleted, so **Undo** brings them back. Limits: one removal at a time, 30 removals or undos a day per account, and imported Google Analytics data cannot be removed. The Referrer Source and AI Source filters cannot be used. To stop the same traffic in future, add a firewall rule.

## Events

Event deletion is under maintenance at the time of writing. To have historical event data removed, contact Fathom; to stop collecting a name, block it in the site's Firewall Events list.

## Requests from individuals

Fathom does not document a way to look up one visitor. With signatures that change daily and differ per site, and no user ID, there is normally nothing to search by. For access or erasure requests, describe the processing using Fathom's DPA, and ask Fathom support if you need more.
