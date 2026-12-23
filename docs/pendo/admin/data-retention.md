---
title: Data retention and deletion
summary: Pendo keeps raw events for 7 years unless you ask for less, and replays for 30 or 90 days; delete visitors and accounts through the bulk deletion API or support, allowing up to 21 days.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.pendo.io/hc/en-us/articles/360051268732-Subscription-data-retention
    quotes:
      - "Pendo retains subscription raw event data for a period of 7 years (84 months)"
      - "any Visitor or Account IDs that haven't been used since the data retention date are also automatically removed"
      - "Replays are automatically deleted after 30 days, or 90 days if your subscription includes extended retention"
      - "limited to 1 year (12 months) for Pendo Free and 2 years (24 months) for Pendo Starter"
      - "doesn't impact any content created within your Pendo subscription"
      - "You can choose any duration between 1 and 84 months"
      - "contact Technical Support"
      - "if the change request is received and processed within 28 days of deletion"
      - "any data collected prior to the start date is permanently deleted"
      - "disabled for more than 90 days, Pendo automatically advances the Application Start Date to the date the app was disabled"
  - url: https://support.pendo.io/hc/en-us/articles/20415707164059
    quotes:
      - "Saving a replay clip extends its availability to one year from the time of capture"
      - "If you need to delete replays containing sensitive data before they expire, contact Pendo Support"
  - url: https://support.pendo.io/hc/en-us/articles/13857784403611-Bulk-delete-accounts-and-visitors-through-the-API
    quotes:
      - "You must have API access enabled"
      - "Each batch request can delete up to 500 visitors or accounts"
      - "more than once per second, there's a significant likelihood of returning errors"
      - "The full process, from submission to completed deletion, can take up to 21 days"
      - "From submission until the deletion job starts, we continue to collect data for those visitors and accounts"
      - "All deletions are permanent and can't be undone"
      - "we retain the Visitor IDs and Account IDs so the DNP setting stays in effect"
      - "Deleting an account also deletes the visitors associated with the account if those visitors don't also belong to another account"
      - "if the visitor has events that are associated with no account, they still appear in Pendo"
  - url: https://engageapi.pendo.io/api/collections/16265887/Tzm6jvKG?segregateAuth=true&versionTag=latest
    quotes:
      - "https://app.pendo.io/api/v1/bulkdelete/visitor"
      - "https://app.pendo.io/api/v1/bulkdelete/account"
      - "corresponds to the region and web address that you use when logging into Pendo's UI"
      - "serves as a receipt of the request and a record of its completion"
      - "whose deletion has already been requested, but has not yet started, will fail with a BadRequest response"
  - url: https://support.pendo.io/hc/en-us/articles/360031869612-General-Data-Protection-Regulation-GDPR
    quotes:
      - "Email address isn't always the Visitor ID"
      - "Provide the name of the Pendo subscription to delete or request the data from"
      - "We send you a .zip file with .json file for each access request"
  - url: https://support.pendo.io/hc/en-us/articles/9491198203547
    quotes:
      - "If the key needs to change data in Pendo through the API"
      - "select Allow Write Access. You can't change this setting after you create the key"
order: 6
---

## How long data is kept

| Data | Kept |
|---|---|
| Raw events | [[fact:pendo#raw_retention]], dropping off day by day[^1] |
| Visitor and account IDs | Removed once unused for the whole retention period[^1] |
| Session replays | 30 days, or 90 with extended retention[^1] |
| Clips saved from a replay | One year from capture[^2] |
| Tags, guides, reports, segments | Not affected by event retention[^1] |

Free shows only the last 12 months, and the Starter plan 24. The rest is stored and comes back when you upgrade,[^1] so it still counts as data you hold when someone asks for erasure.

## Keep less

Technical support can set any period from 1 to 84 months. For one app, they can move its **Application Start Date** forward instead, which deletes everything before it. A mistake may be recoverable if the request is handled within 28 days.[^1]

Pendo also moves that date by itself. When an app has been disabled for more than 90 days, the start date jumps to the day it was disabled and the earlier events are queued for deletion.[^1] Do not disable an app whose history you still want.

## Delete a visitor or account

**By API.** You need API access and an [integration key](doc:pendo/setup/server-side#two-kinds-of-secret). Tick **Allow Write Access** when you create the key, because it cannot be added later.[^6]

```bash
curl -X POST https://app.pendo.io/api/v1/bulkdelete/visitor \
  -H "content-type: application/json" \
  -H "x-pendo-integration-key: YOUR_INTEGRATION_KEY" \
  -d '{"visitors": ["visitor-1", "visitor-2"]}'
```

Not run; built from Pendo's API reference. Outside the default US region, use the host you log in to, such as `app.eu.pendo.io`.[^4] For accounts, post `{"accounts": [...]}` to `/bulkdelete/account`. Each request takes up to 500 IDs, at no more than about one request a second.[^3] Keep the request ID that comes back: its status stays available for good and serves as your proof of deletion. Asking again for an ID already in the queue returns a BadRequest error.[^4]

**By support.** Send the visitor IDs, which may not be email addresses, and the subscription name.[^5]

## What to expect

- It can take 21 days, and Pendo keeps collecting until the job starts. To stop at once, set [Do Not Process](doc:pendo/setup/consent#do-not-process-dnp) first.[^3]
- Deletion is permanent.[^3]
- Pendo keeps the deleted IDs so that they stay blocked. If the ID is itself personal data, such as an email address, ask support to remove it too.[^3]
- Deleting an account also deletes its visitors, except those who belong to another account or have events with no account.[^3]

For an access request, support sends a .zip with one JSON file per visitor.[^5]
