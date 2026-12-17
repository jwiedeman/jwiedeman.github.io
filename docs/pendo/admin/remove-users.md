---
title: Remove a user
summary: A subscription admin hovers over the user in Settings → Users and teams, clicks the trash icon and Remove User; their guides and public reports stay but cannot be edited by others, and private reports disappear.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.pendo.io/hc/en-us/articles/24952279040027-Manage-internal-users
order: 5
---

1. Open [[fact:pendo#users_path]].
2. Hover over the user and click the trash icon at the end of the row.
3. Click **Remove User**.

For several people, tick them, choose **Delete users**, type `I understand` and click **Delete**. Admins cannot remove themselves.

## What happens to their work

| Their content | After removal |
|---|---|
| Guides, public reports, public segments | Stay; they are still shown as creator |
| Reports and segments visible to "Only Me" | No longer visible to anyone |
| Reports and dashboards they created | Cannot be edited by others; admins can delete reports, and support can delete dashboards |

Before removing someone who owns important reports, have them make the reports public or recreate them.

## Integrations

If the person connected Salesforce or HubSpot under their own account, reconnect the integration under another user, or daily syncs stop.
