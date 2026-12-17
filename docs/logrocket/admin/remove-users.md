---
title: Remove a user
summary: An Admin clicks the red X next to the person in Settings → Team Members; their seat is freed at once, and with Google single sign-on you must also stop them signing in through your domain.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.logrocket.com/docs/user-management
  - https://docs.logrocket.com/docs/single-sign-on-section
  - https://docs.logrocket.com/docs/audit-logging
order: 3
---

1. Open [[fact:logrocket#team_path]].
2. Click the red **X** to the right of the person.

They disappear from the list and stop counting against your seat limit.

## Before you are done

- **Single sign-on.** With **Require SSO**, anyone with a verified Google account on your domain can join by opening a link to your organization. Removing someone who still has a company Google account does not stop them coming back that way; remove their account in Google Workspace as well.
- **API keys.** Review keys and service accounts they created under **Settings → API Keys**.
- **Audit log.** On Pro, the removal is logged with who did it and when.

This removes a teammate. To erase a visitor's recorded data, see [Delete data](doc:logrocket/admin/delete-data).
