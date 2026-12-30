---
title: Deactivate or delete a user
summary: Deactivate a Chartbeat user to pause access. Deletion permanently removes their alerts, report subscriptions and Slack integrations.
status: proven
checked: 2026-12-30
sources:
  - url: https://help.chartbeat.com/hc/en-us/articles/360018521914-Deactivate-a-user-s-account
    quotes:
      - "automatically signed out of Chartbeat on all of their devices and no longer able to sign-in"
      - "suspend all of that user’s alerts and subscriptions"
      - "Hover over your avatar"
      - "Click Settings in the menu, then Users"
      - "Click Profile"
      - "Change the Account Status to Inactive and click Save Changes"
  - url: https://help.chartbeat.com/hc/en-us/articles/360019947673-Delete-a-user-s-account
    quotes:
      - "Deleting a user’s account is an irrecoverable action"
      - "all of their alerts, report subscriptions, and Slack integrations"
      - "Click Settings in the menu, then Users"
      - "Select the ⋯ three dots icon"
      - "Select Delete from the menu and approve the changes"
      - "An organization owner’s account cannot be deleted through the user directory"
      - "please reach out to support@chartbeat.com to let us know which user should become the new organization owner"
      - "we remove all records of the user from Chartbeat"
  - url: https://help.chartbeat.com/hc/en-us/articles/360018521934-Reactivate-a-user-s-account
    quotes:
      - "Select the Show Inactive Users checkbox"
      - "Change the Account Status to Active and click Save Changes"
      - "we automatically restore all of their suspended alerts and subscriptions"
order: 4
---

Deactivate someone on leave. Chartbeat signs them out on every device, blocks sign-in and pauses their alerts and subscriptions.[^1] Deleting the account permanently removes their alerts, report subscriptions and Slack integrations.[^2]

Before either change, check which reports and alerts the newsroom relies on. Recreate those under a continuing team member and confirm delivery. Deletion removes all records of the user,[^2] so assume their personal [API keys](doc:chartbeat/admin/roles#api-keys) stop working too, and move any integration to another key first.

## Deactivate

To suspend access temporarily, change the account status.[^1]

1. Open [[fact:chartbeat#users_path]] and select the person.
2. Open **Profile**.
3. Set **Account Status** to **Inactive** and click **Save Changes**.

To bring someone back, tick **Show Inactive Users** in the user list, open their **Profile** and set **Account Status** to **Active**. Their suspended alerts and subscriptions return.[^3]

## Delete

If the person owns the organization, contact support@chartbeat.com with the new owner's name. The directory blocks deletion until ownership transfers.[^2]

For a departing user who no longer owns the organization, remove the account from the directory.[^2]

1. Open [[fact:chartbeat#users_path]] and search for the person.
2. Open **⋯** beside their name.
3. Select **Delete** and confirm.
