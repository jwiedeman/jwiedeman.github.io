---
title: "Data retention and deletion"
summary: "Data is kept 1, 2 or 7 years by plan, or less if you set a Time to Live. Delete a person with the User Privacy API and check its scope: version 1 clears one project unless told otherwise, version 2 all of them."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/docs/admin/billing-use/plans-and-billing
    quotes:
      - "Free 1 year Plus 2 years Growth 7 years Enterprise 7 years"
  - url: https://amplitude.com/docs/data/time-to-live
    quotes:
      - "Data Retention is available on all plans."
      - "To enable TTL controls for your organization, contact your Account Manager at Amplitude or fill out a support request."
      - "Amplitude uses the date the event data reaches the Amplitude server when determining the retention period."
      - "an admin can rescind the request in the 24-hour period before data deletion begins"
      - "Amplitude zeros out charts that query data outside the set retention period"
      - "Click Add Project TTL Override."
  - url: https://amplitude.com/docs/apis/analytics/user-privacy
    quotes:
      - "By default, deletion requests create jobs for the project that the request's API key identifies."
      - "For new integrations, we recommend User Privacy API v2."
      - "The endpoint /api/2/deletions/users has a rate limit of 1 HTTP request per second. Each HTTP request can contain up to 100 amplitude_ids or user_ids."
      - "Amplitude processes deletion requests within 30 days after receiving the request"
      - "You can revoke requests in the batch until three (3) days before the job's scheduled run date."
      - "When false, if any users in the request aren't found in the project, the API returns a 400 error and doesn't mark any users for deletion."
      - "If delete_from_org is true, the API sets this field to true"
      - "including associated recovery and back-up systems"
      - "https://analytics.eu.amplitude.com"
      - "Amplitude may reingest it during the next sync"
      - "Amplitude counts the deleted user as a new user"
  - url: https://amplitude.com/docs/apis/analytics/user-privacy-v2
    quotes:
      - "This feature is in Early Access."
      - "v2 always deletes across your entire organization."
      - "Bearer token authentication with your org-level secret key."
      - "Specify up to 100,000 users at a time."
      - "v2 does not yet support deleting a request or removing a user from a staging job."
      - "A NOT_FOUND entry is the only way to tell that an ID matched nothing."
      - "https://privacy.eu.amplitude.com"
  - url: https://amplitude.com/docs/admin/account-management/self-service-data-deletion-in-amplitude
    quotes:
      - "It's not designed for privacy law compliance."
      - "Self-service Data Deletion is available on the Growth and Enterprise plans."
      - "You can only delete raw events ingested directly into Amplitude."
      - "Self-service data deletion requires Administrator privileges. After you submit a deletion request, you can't cancel it."
      - "Add up to five clauses to each deletion task."
      - "Organization settings > Self Service Data Deletion"
  - url: https://amplitude.com/docs/data/remove-invalid-data
    quotes:
      - "Amplitude doesn't delete these events, and you can restore them to your charts by editing or deleting the drop filter."
      - "Drop filters don't apply to data exports."
      - "you can't recover information about blocked data at a later time, because Amplitude never ingests it"
      - "Deleting an event or property doesn't remove historical data."
      - "Amplitude Data immediately stops processing data for that event or property"
      - "You can undelete a deleted event or property."
      - "allow up to 10 minutes for the change to take effect"
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/reference
    quotes:
      - "While opt-out is true, the SDK drops every event."
  - url: https://amplitude.com/docs/data/data-mutability
    quotes:
      - "Data mutability applies INSERT, UPDATE, and DELETE operations from your warehouse to event data already in Amplitude"
      - "Mirror Sync delivers these operations"
      - "Event mutability is available on the Growth and Enterprise plans."
  - url: https://amplitude.com/docs/data/user-properties-and-events
    quotes:
      - "Amplitude automatically deletes user properties for users with no event data in the last 14 months."
order: 6
---

Amplitude keeps data for 1 year on the Free plan, 2 years on Plus and 7 years on Growth and Enterprise.[^1] If you need it longer, export it before it ages out.

User properties have a clock of their own. Amplitude deletes them for anyone who has sent no event for 14 months.[^9]

## Keep data for less time

**Time to Live** (TTL) deletes event data after a period you choose. It is available on every plan, but Amplitude has to switch it on for you first. Then an Admin sets the days or months in Organization settings → **Time to Live (TTL)**, and can add an override for a single project.[^2]

Deletion starts 24 hours after you confirm, and until then you can cancel. After that it is final, and charts show zero for the deleted period. Age is counted from the day the event reached Amplitude, not the day it happened,[^2] so backfilled history stays longer than its dates suggest.

## Delete one person

Use the **User Privacy API** for requests under [GDPR](doc:concepts/compliance/gdpr) or similar laws. The in-app deletion tool is not meant for them.[^5] There are two versions, and the difference in scope matters most:

| | Version 1[^3] | Version 2 (Early Access)[^4] |
|---|---|---|
| Deletes from | The project whose key you use, unless you set `delete_from_org` | Every project in the organization, always |
| Sign in with | Project API key and secret key | Organization secret key |
| IDs in one request | 100, one request a second | 100,000 |
| An ID it does not know | The whole request fails, unless you set `ignore_invalid_id` or `delete_from_org` | Skipped, and marked `NOT_FOUND` |
| Cancel | Until three days before the job runs | Not possible yet |
| EU host | `analytics.eu.amplitude.com` | `privacy.eu.amplitude.com` |

Amplitude recommends version 2 for new work.[^3] If you use version 1 with several projects, set the organization flag, or the person stays in the others:

```bash
curl -X POST https://amplitude.com/api/2/deletions/users \
  -u "AMPLITUDE_API_KEY:SECRET_KEY" \
  -H "Content-Type: application/json" \
  -d '{"user_ids":["USER_ID"],"delete_from_org":true,"requester":"privacy@example.com"}'
```

Not run; it follows Amplitude's reference.

Requests are processed within 30 days, backups included.[^3] Two things can bring the person back:

- **They visit again.** Deletion does not stop tracking, and they return as a new user.[^3] Call `setOptOut(true)` in their browser, which drops every event.[^7]
- **Your warehouse sends them again.** If a synced source still holds the data, the next sync can load it back.[^3] Delete there too.

## Data sent by mistake

| Tool | What it does | Can you undo it |
|---|---|---|
| **Drop filter**[^6] | Hides matching events from charts. They stay in exports | Yes |
| **Block**, or a **block filter**[^6] | Refuses new data. A filter can take 10 minutes to start | Yes, but what was refused is lost |
| **Delete** in Amplitude Data[^6] | Refuses new data and removes the name from menus. History stays | Yes, with **Restore** |
| **Self Service Data Deletion**[^5] | Erases chosen events or properties in a time range | No, not even before it runs |

The last one needs Growth or Enterprise and the Admin role. It is under Organization settings, takes up to five clauses in a task, and works on raw events, not on custom or transformed ones.[^5]

Events that come from a warehouse can be corrected or deleted there: with Mirror Sync, on Growth and Enterprise, Amplitude follows the change.[^8]

On Free and Plus, then, a bad event can be hidden but not erased. Test in a [separate project](doc:amplitude/admin/account-structure).
