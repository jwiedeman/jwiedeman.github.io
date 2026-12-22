---
title: Remove a user
summary: An Admin clicks the red X next to the person in Settings → Team Members, which frees their seat; with Google single sign-on you must also stop them signing in through your domain.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.logrocket.com/docs/user-management
    quotes:
      - 'User seats are managed on the "Team Members" page in Settings. Only Admins can add, remove, or invite new team members.'
      - 'To remove a user, Admins can click the red "X" to the right of the user.'
      - 'their email will no longer display on the Team Members page and no longer count against the organization''s seat limit'
  - url: https://docs.logrocket.com/docs/single-sign-on-section
    quotes:
      - 'anyone who signs in with Google with a verified email under that domain will have access to the organization'
  - url: https://docs.logrocket.com/docs/legacy-api-key-deprecation
    quotes:
      - 'We recommend service accounts over personal API keys for builds and integrations, because they don''t depend on an individual team member''s account.'
      - 'API keys created under Settings > API Keys'
      - 'can be revoked at any time'
  - url: https://docs.logrocket.com/docs/audit-logging
    quotes:
      - 'Team members and roles: adding, updating, and removing team members'
      - 'Each entry records who did something'
      - 'The audit log is available on the Professional plan under Settings > Audit Log.'
order: 3
---

1. Open [[fact:logrocket#team_path]] as an Admin.[^1]
2. Click the red **X** to the right of the person.[^1]

They disappear from the list and stop counting against your seat limit.[^1]

## Before you are done

- **Single sign-on.** Once your domain is set up, anyone with a verified Google account on it can get into the organization.[^2] Removing someone in LogRocket does not close that door while they still have a company Google account, so suspend that account as well.
- **API keys.** Look through **Settings → API Keys** and revoke keys the person could have copied. LogRocket recommends service accounts for builds because they do not depend on one person's account.[^3] If a build uses the leaver's personal key, replace it first.
- **Audit log.** On the Professional plan, the removal is logged with who did it and when.[^4]

This removes a teammate. To erase a visitor's recorded data, see [Delete data](doc:logrocket/admin/delete-data).
