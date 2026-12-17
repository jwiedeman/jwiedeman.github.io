---
title: Delete data
summary: Admins can delete sessions matching a filter, up to 100,000 at a time, or erase one user with the GDPR/CCPA tool or API, which also stops recording them in future.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.logrocket.com/docs/deleting-sessions
  - https://docs.logrocket.com/docs/gdpr
  - https://docs.logrocket.com/docs/extended-session-retention
  - https://docs.logrocket.com/docs/audit-logging
  - https://docs.logrocket.com/docs/legacy-api-key-deprecation
order: 4
---

Both methods are permanent and Admin-only.

## Sessions that captured the wrong thing

Use this when, say, a missing sanitizer let card numbers into network bodies.

1. Fix the cause first. Only sessions recorded in the chosen time range when you click are deleted; anything recorded later is kept.
2. In **Session Replay**, filter the list to the affected sessions and set the date range.
3. Open **⋮** next to **Export** and choose **Delete**.
4. Check the filters and range, then type the project ID (`org-slug/app-slug`) to confirm.

Deletion runs in the background for a few minutes. One request deletes up to 100,000 sessions. Deleted sessions still count against your quota, and each request is written to the audit log.

## One person (GDPR, CCPA)

The GDPR/CCPA page in **Settings** deletes all sessions for a user, by email or user ID, and adds them to a do-not-record list so they are not captured again. The same is available by API:

```bash
curl 'https://api.logrocket.com/v1/orgs/ORG_SLUG/apps/APP_SLUG/gdpr/exclusion/' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Token YOUR_API_KEY' \
  -d '{ "email": "person@example.com" }'
```

Placeholders throughout, and not run. The key must come from **Settings → API Keys**; legacy project keys stopped working on 12 December 2026. Send `"user_id"` instead of `"email"` to match the ID you passed to [`identify`](doc:logrocket/setup/user-id). `.../gdpr/inclusion/` reverses an exclusion so the person can be recorded again. Self-hosted installations use their own API host.

Visitors who were never identified cannot be found by email or ID. Delete their sessions with filters instead.

Sessions kept by Extended Session Retention are deleted the same way.
