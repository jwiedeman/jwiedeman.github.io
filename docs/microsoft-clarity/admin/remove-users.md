---
title: Remove a user
summary: An Admin selects the person in Settings → Team and chooses Remove; Admins leave with Leave team, and the last member leaving deletes the project.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/team-management
    quotes:
      - "You can only remove members in your project if you are an Admin."
      - "Choose the member you wish to remove from the list of team members and select Remove."
      - "On the pop-up window, select Yes, remove to confirm the deletion."
      - "Removing a user will deny them access to the project. You can readd the user to your project."
      - "we strongly recommend to remove the Data export tokens, if any, associated with the removed user"
      - "If you are the only Admin, assign a new Admin before removing yourself."
      - "Select Leave team and confirm on the pop-up window."
      - "If you are the only project member and remove yourself, the project will be deleted."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-data-export-api
    quotes:
      - "promptly replace API tokens if a user with access is removed from the project"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/share-clarity
    quotes:
      - "Anyone with this link can view this recording or heatmap."
      - "the link will expire after the selected time frame"
order: 3
---

Only an Admin can remove people.[^1]

1. Open [[fact:microsoft-clarity#team_path]].
2. Select the person, then **Remove**.
3. Confirm with **Yes, remove**.

Their access to the project ends. They can be added again later.[^1]

## What removal leaves behind

- **Export tokens.** Microsoft strongly recommends deleting any data export tokens associated with the person,[^1] and replacing tokens they had access to.[^2] Neither page says that removal revokes them, so assume it does not.
- **Shared links.** A recording or heatmap shared with **Anyone** opens for whoever holds the link until its expiry date.[^3]

## Leave a project yourself

Admins leave with **Leave team** in [[fact:microsoft-clarity#team_path]]. If you are the only Admin, make someone else Admin first. If you are the only person on the project and remove yourself, the project is deleted.[^1]
