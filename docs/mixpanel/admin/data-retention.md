---
title: Data retention and deletion
summary: Mixpanel keeps events for two years from the event date (five on projects from before September 2025) and offers separate tools to delete one person, bad events or a whole project.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.mixpanel.com/docs/privacy/gdpr-compliance
    quotes:
      - 'As of September 1, 2025, Mixpanel''s event retention period is 2 years.'
      - 'If your project was created prior to September 1, 2025 the retention period is 5 years'
      - 'your project retention period will be reduced to 2 years in the event that you modify your plan'
      - 'The start of the retention period is the date that is transferred to Mixpanel with an Event'
      - 'User data is retained for the duration of an active Subscription Plan.'
      - 'The data in the deleted or reset project will remain stored in Mixpanel for 60-90 days'
  - url: https://docs.mixpanel.com/docs/session-replay
    quotes:
      - 'By default, replays are stored for 30 days after the time of ingestion.'
      - 'can customize this retention period between 7 days and 360 days'
  - url: https://docs.mixpanel.com/docs/data-structure/group-analytics
    quotes:
      - 'your group data is permanently deleted after 45 days'
  - url: https://mixpanel.com/pricing/
    quotes:
      - 'Customizable data retention policy (Automatic delayed deletion of data after ingestion. Default 2 years for Free, Growth, and Enterprise plans.): Free – Not available; Growth – Not available; Enterprise – Available.'
      - 'Data Pipelines add-on is available for an extra fee with paid plans.'
  - url: https://docs.mixpanel.com/docs/privacy/end-user-data-management
    quotes:
      - 'Only organization owners and admins can access or submit end user export or deletion requests.'
      - 'you must first generate a GDPR OAuth token from your Personal Settings'
      - 'The OAuth token has a one-year expiry.'
      - 'In the "Data and Privacy" section, click Request Deletion.'
      - 'There is a limit of 2000 users per request, which may be lower if your project uses Group Analytics.'
      - 'requests can take up to several weeks to process'
      - 'A GDPR export contains all data connected to the requested distinct_id, reaching back 10 years.'
      - 'A CCPA export contains all data from the previous 366 days'
      - 'it will not prevent the data from being collected moving forward'
  - url: https://docs.mixpanel.com/docs/data-structure/user-profiles
    quotes:
      - 'Deleting a user profile removes only the user property data. It does not delete the user''s tracked events'
  - url: https://docs.mixpanel.com/docs/data-governance/data-clean-up
    quotes:
      - 'Your Mixpanel role is Owner or Admin'
      - 'Your data does not extend beyond the past 180 days (event time, not ingestion time)'
      - 'Your event volumes are below 5 billion events per month'
      - 'Your project has not had more than 10 deletes over the past calendar month'
      - 'Navigate to Lexicon > Data Governance > Data Drop and Deletion, then open the Data Deletion tab'
      - 'Data Deletion will be permanent and irreversible in 7 days after submitting.'
      - 'might appear in raw exports while it''s being fully removed'
      - 'Data Deletion does not support Distinct ID as a filtering criteria'
  - url: https://docs.mixpanel.com/docs/export-methods/export-all-data
    quotes:
      - 'Take a full copy of your Mixpanel events and profiles at any time.'
      - 'A few projects on older Free plans don''t include the Raw Event Export API.'
order: 6
---

Mixpanel keeps events for 2 years, counted from the event's own date. Projects created before September 1, 2025 keep them for 5 years, until you change the plan.[^1] User profiles last as long as the subscription.[^1]

## How long data is kept

| Data | Kept for |
|---|---|
| Events | [[fact:mixpanel#event_retention]], counted from the event's own date[^1] |
| User profiles | As long as the subscription is active[^1] |
| Session replays | [[fact:mixpanel#replay_retention]] from the day they arrive. Enterprise with the replay add-on can choose 7 to 360 days[^2] |
| Deleted or reset projects | 60 to 90 days[^1] |
| Group data, if the Group Analytics add-on is removed | 45 days[^3] |

Because the clock runs from the event date, history you import can already be close to deletion when it arrives.

Only Enterprise can customize event retention.[^4] To keep events longer, export them before they age out. The Raw Event Export API works on all but a few older Free projects;[^8] the Data Pipelines add-on does it on a schedule and costs extra.[^4]

## Delete one person's data

For a deletion request under the GDPR or the CCPA. Only organization Owners and Admins can do this.[^5]

1. Create a GDPR OAuth token under **Personal Settings → Data & Privacy**. The form needs it too, not only the API. It expires after a year.
2. Go to **Organization Settings → Data & Privacy** and click **Request Deletion**.
3. Choose GDPR or CCPA and the project. Enter one `distinct_id`, or upload a CSV of up to 2,000.
4. Submit. Mixpanel says requests can take several weeks, so do not wait until your own deadline is near.

The request deletes what is stored but does not stop collection.[^5] Opt the person out, or stop sending their events, first.

**Request Export** on the same screen returns a person's data: up to 10 years back for GDPR, 366 days for CCPA.[^5]

## Delete other data

| What | How |
|---|---|
| One profile, keeping the events | Delete it on the Users page or through the Engage API. The events stay, without a profile[^6] |
| Future events you do not want | [Block them in Lexicon](doc:mixpanel/setup/track-events#hiding-or-blocking-an-event-later), or stop sending them |
| Bad events already stored | Data Deletion, below |
| A whole project | [Reset or delete it](doc:mixpanel/admin/account-structure#reset-delete-move-or-merge) |

## Data Deletion

Use this for bot traffic, duplicates, or personal data sent by mistake. Open **Lexicon → Data Governance → Data Drop and Deletion → Data Deletion**, then choose an event, a time range and property filters. The limits are:[^7]

- Owners and Admins only.
- Events dated within the last 180 days.
- 10 deletions a month per project.
- Not available if the project had 5 billion events or more in any of the last three months.
- No filter by `distinct_id`. For a person, use the request above.

Reports stop showing the data at once. You can undo the deletion for 7 days. After that it is permanent, although raw exports may still contain the events until the cleanup finishes, up to 30 days in total.[^7]
