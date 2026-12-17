---
title: Data retention and deletion
summary: Data is kept 1, 2 or 7 years depending on plan; delete one person with the User Privacy API, wrongly sent events with self-service deletion, and stop future data with block filters.
status: reviewed
checked: 2026-12-16
sources:
  - https://amplitude.com/docs/admin/billing-use/plans-and-billing
  - https://amplitude.com/docs/apis/analytics/user-privacy
  - https://amplitude.com/docs/admin/account-management/self-service-data-deletion-in-amplitude
  - https://amplitude.com/docs/data/remove-invalid-data
  - https://amplitude.com/docs/get-started/create-project
order: 6
---

## How long data is kept

[[fact:amplitude#retention_by_plan]]. To keep data longer, export it to your own warehouse with the Export API or a destination before it ages out.

## Delete one person (GDPR, CCPA)

Use the **User Privacy API**, not the in-app tools.

```bash
curl -X POST https://amplitude.com/api/2/deletions/users \
  -u "AMPLITUDE_API_KEY:SECRET_KEY" \
  -H "Content-Type: application/json" \
  -d '{"user_ids":["USER_ID"],"requester":"privacy@example.com"}'
```

Not run; it follows Amplitude's reference, which also accepts `amplitude_ids`. EU organizations use the EU host. Each request takes up to 100 IDs, one request a second, eight running at once per project.

What to expect:

- Requests are grouped into batch jobs and processed within 30 days. You can revoke a request until three days before its job runs.
- The job removes the person's events and profile from all Amplitude systems, including backups.
- Deletion does not stop tracking. If the person comes back, they appear as a new user. Call `setOptOut(true)` in the SDK if they should not be tracked.

## Delete data sent by mistake

| Tool | Effect | Plans |
|---|---|---|
| **Drop filter** | Hides matching events from charts; reversible | All |
| **Block filter**, or **Block** on an event or property | Stops future ingestion; blocked data is lost, not billed | All |
| **Delete** in Amplitude Data | Blocks future ingestion and hides it from menus; old data still shows in existing charts | All |
| **Self-service data deletion** | Permanently erases chosen events or properties in a time range | Growth (1 job), Enterprise (10 jobs) |

Self-service deletion is in Organization settings → **Self Service Data Deletion**. It needs the Admin role, works on raw events only (not custom or transformed events), allows five clauses per task, and cannot be cancelled once submitted.

Without that add-on, data that reached a project stays. That is why Amplitude tells you to test in a separate project.
