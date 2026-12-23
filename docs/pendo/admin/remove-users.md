---
title: Remove a user
summary: A subscription admin hovers over the user in Settings → Users and teams, selects the trash can and Remove User; public guides and reports stay but nobody else can edit the reports, and private ones disappear.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.pendo.io/hc/en-us/articles/24952279040027-Manage-internal-users
    quotes:
      - "Go to Settings > Users and teams"
      - "Select the delete (trash can) icon at the end of the row"
      - "Select Remove User"
      - "Admins can remove users from the subscription, but can't remove themselves"
      - "Select Delete users from the action links that appear at the top of the table"
      - "Enter I understand in the confirmation field"
      - "including your own account and users who haven't accepted their invitation yet"
      - "Any guides, public reports, and public segments created by the removed user remain in Pendo"
      - "Segments and reports that were set to a visibility of Only Me by the removed user are no longer visible"
      - "Reports and dashboards created by a removed user can't be edited by other users"
      - "Admin users can delete reports created by other users"
      - "request the deletion of a dashboard for a removed user"
      - "we recommend reconnecting the integration under a different user account to avoid interruptions to your daily syncs"
  - url: https://support.pendo.io/hc/en-us/articles/9491198203547
    quotes:
      - "A key isn't tied to a specific user account or permission level"
      - "a key grants programmatic access to all applications in your subscription"
order: 5
---

1. Open [[fact:pendo#users_path]].
2. Hover over the person and select the trash can at the end of the row.
3. Select **Remove User**.[^1]

For several people, tick them, select **Delete users**, type `I understand` and select **Delete**. The checkboxes do not work for yourself or for people who have not accepted their invitation.[^1]

## What happens to their work

| Their content | After removal[^1] |
|---|---|
| Guides, public reports, public segments | Stay, still showing them as creator |
| Reports and segments set to **Only Me** | No longer visible |
| Reports and dashboards they made | Stay, but nobody else can edit them |

An admin can delete a leaver's report. Deleting their dashboard takes a support ticket.[^1] So before you remove someone who owns the dashboards people rely on, have a colleague rebuild them.

## Two things removal does not cover

- **Integrations.** If the person connected Salesforce or HubSpot with their own account, reconnect it under someone else or the daily sync may stop.[^1]
- **Integration keys.** An API key is not tied to a user, and it opens every app in the subscription.[^2] If the leaver knew a key, replace it: create a new one, switch your scripts over, and delete the old.
