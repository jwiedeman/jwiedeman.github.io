---
title: Remove a user
summary: An Admin selects the person in Settings → Team and chooses Remove; Admins leave with Leave team, and the last member leaving deletes the project.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/team-management
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-data-export-api
order: 3
---

1. Open [[fact:microsoft-clarity#team_path]].
2. Select the person, then **Remove**.
3. Confirm with **Yes, remove**.

Their access to the project ends. They can be invited again later.

## Before and after

- **Export tokens.** Delete any Data Export API tokens linked to the person. Microsoft recommends this; it does not say removal revokes them.
- **Leaving yourself.** Admins leave with **Leave team**. If you are the only Admin, make someone else Admin first.
- **The last member.** If you are the only person on the project and remove yourself, the project and all its data are deleted.
