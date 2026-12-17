---
title: Data retention and deletion
summary: Events are deleted after 2 years (5 for older projects), replays after 30 days, and profiles live as long as the subscription; delete one person's data through Data & Privacy or the GDPR API.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.mixpanel.com/docs/privacy/gdpr-compliance
  - https://docs.mixpanel.com/docs/privacy/end-user-data-management
  - https://docs.mixpanel.com/docs/session-replay
  - https://docs.mixpanel.com/docs/export-methods/export-all-data
  - https://docs.mixpanel.com/docs/orgs-and-projects/managing-projects
  - https://docs.mixpanel.com/changelogs
  - https://docs.mixpanel.com/docs/data-governance/data-clean-up
order: 6
---

## How long data is kept

| Data | Kept for |
|---|---|
| Events | [[fact:mixpanel#event_retention]], counted from the event's own date |
| User profiles | As long as the subscription is active |
| Session replays | [[fact:mixpanel#replay_retention]] from ingestion; Enterprise with the replay add-on can set 7 to 360 days |
| Deleted projects | 60 to 90 days, then gone |
| Group profiles, if Group Analytics is removed | 45 days |

The two-year rule started on September 1, 2025. Projects created before then keep five years until the plan changes, including a move to Free. Enterprise customers can ask for a custom period.

Mixpanel documents no setting that shortens event retention. To keep more, [export](https://docs.mixpanel.com/docs/export-methods) to your own storage, or buy the Data Pipelines add-on, before events age out.

## Delete one person's data

Use this for GDPR or CCPA requests. Only organization Owners and Admins can submit them.

1. Generate a GDPR OAuth token in your personal settings (Data & Privacy). The form and the API both need it.
2. Go to Organization Settings → **Data & Privacy** → **Request Deletion**.
3. Choose GDPR or CCPA and the project, then enter one `distinct_id` or upload a CSV of up to 2,000.
4. Submit. Requests can take several weeks.

Deletion goes by `distinct_id`, so you need the ID you actually sent. The same screen handles **Request Export**, which for GDPR returns all data for that ID going back 10 years.

The same requests can be made through the GDPR API, which also reports status.

## Delete other data

- **One user's profile** without their events: the Engage API's delete call, or the Users report. Needs project Owner or Admin.
- **Unwanted events going forward:** drop them in Lexicon. Already stored events stay.
- **Bad events already stored** (bot spam, duplicates, personal data sent by mistake): Lexicon → Data Governance → Data Drop and Deletion → **Data Deletion**. You pick an event, a time range and property filters. It only reaches back 180 days by event time, allows 10 deletions a month per project, and is not available above 5 billion events a month. You can undo it for 7 days; after that it is permanent. Owner or Admin only.
- **Everything in a project:** reset or delete the project; see [organizations and projects](doc:mixpanel/admin/account-structure#reset-delete-move-or-merge).

Opting a person out of tracking stops new data but deletes nothing.
