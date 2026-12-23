---
title: Delete data
summary: Admins can delete sessions matching a filter, up to 100,000 at a time, or erase one user with the GDPR/CCPA tool or API, which also stops recording them in future.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.logrocket.com/docs/deleting-sessions
    quotes:
      - 'Deletion cannot be undone.'
      - 'Only Admin users can delete sessions.'
      - 'Only sessions recorded within the selected time range at the time of the request are deleted.'
      - 'Navigate to the session list in the Session Replay tab.'
      - 'Open the ⋮ menu (next to the Export button) and select Delete.'
      - 'then type your project ID (e.g., your_org_id/your_project_id) to confirm'
      - 'Deletion runs in the background and may take several minutes to complete.'
      - 'A single request can delete up to 100,000 sessions.'
      - 'Deleted sessions continue to count towards your session usage.'
      - 'Each deletion request is recorded in the Audit Log'
  - url: https://docs.logrocket.com/docs/gdpr
    quotes:
      - 'delete all data from a specific user and automatically add the user to a do-not-record list so that no future sessions from them are recorded'
      - 'You can find this page in the "Settings" tab.'
      - 'POST /v1/orgs/<orgSlug>/apps/<appSlug>/gdpr/exclusion/'
      - 'The user can be identified by either email or user ID.'
      - 'You can use this endpoint to request reversal of an exclusion from a previous deletion request.'
      - 'The on-premise hostname is determined by the domains.api field'
      - 'Create an API key under Settings > API Keys.'
  - url: https://docs.logrocket.com/docs/role-based-access
    quotes:
      - 'This is also the only role with access to specific product features, such as Audit Logging, GDPR/CCPA deletion, and deleting sessions.'
  - url: https://docs.logrocket.com/docs/legacy-api-key-deprecation
    quotes:
      - 'As of December 12, 2026, LogRocket no longer accepts legacy project API keys on LogRocket Cloud.'
      - 'submitting GDPR/CCPA requests count as managing a project''s configuration, so they are covered by General settings'
      - 'calls to the GDPR/CCPA API should be made from your own server, not from your users'' browsers'
      - 'cannot view sessions, issues, metrics, or dashboards'
  - url: https://docs.logrocket.com/docs/extended-session-retention
    quotes:
      - 'Admins can remove them by deleting sessions from the session list.'
  - url: https://docs.logrocket.com/reference/identify
    quotes:
      - 'If you do not provide a UID, the user will be assigned a random one and shown as "Anonymous" in the UI.'
order: 4
---

In the dashboard, both methods are for Admins only.[^3]

## Sessions that captured the wrong thing

Use this when, say, a missing sanitizer let card numbers into network bodies. Deletion cannot be undone.[^1]

1. Fix the cause first. Sessions recorded after the request are not deleted.[^1]
2. In **Session Replay**, filter the list to the affected sessions and set the date range.
3. Open **⋮** next to **Export** and choose **Delete**.
4. Check the filters and range, then type the project ID (`org-slug/app-slug`) to confirm.[^1]

Deletion runs in the background and can take several minutes. One request deletes up to 100,000 sessions. Deleted sessions still count against your quota, and each request is written to the audit log.[^1] Watched sessions kept by Extended Session Retention are removed the same way.[^5]

## One person (GDPR, CCPA)

The GDPR/CCPA page in **Settings** deletes all of a user's data, found by email or user ID, and adds them to a do-not-record list. The same is available by API:[^2]

```bash
curl 'https://api.logrocket.com/v1/orgs/ORG_SLUG/apps/APP_SLUG/gdpr/exclusion/' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Token YOUR_API_KEY' \
  -d '{ "email": "person@example.com" }'
```

Placeholders throughout, and not run. Send `"user_id"` instead of `"email"` to match the ID you passed to [`identify`](doc:logrocket/setup/user-id). The same call to `.../gdpr/inclusion/` reverses an exclusion. Self-hosted installations use their own API host.[^2]

Create the key under **Settings → API Keys**. Legacy project keys stopped working on LogRocket Cloud on 12 December 2026. The key's role needs only the **General settings** permission, which cannot view sessions; making such a role needs [the Professional plan](doc:logrocket/admin/roles#custom-roles). Call the API from your server, never from a browser.[^4]

Visitors you never identified get a random ID and show as "Anonymous",[^6] so an email or user ID will not find them. Delete their sessions with filters instead.
