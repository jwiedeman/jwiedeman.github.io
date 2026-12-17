---
title: Remove a user
summary: In Members & Groups, tick the person, click Remove, and transfer their charts, dashboards and cohorts to someone else in the same step, because it cannot be done afterwards.
status: reviewed
checked: 2026-12-16
sources:
  - https://amplitude.com/docs/admin/account-management/manage-users
  - https://amplitude.com/docs/admin/account-management/scim-provision
order: 5
---

1. Open [[fact:amplitude#members_path]].
2. Tick the person (or several).
3. Click **Remove**.
4. In the **Remove Members?** dialog, tick the option to transfer their content and choose who receives it.
5. Confirm.

You need the Admin or Manager role at organization level.

## Transfer content first

Removed users' charts, dashboards and cohorts become unassigned. Content can only be transferred before the user is removed, and the person receiving it must have logged in within the last 30 days. Transfers cannot be undone. To move content without removing anyone, use **Bulk Transfer Edit Access** on the same page.

## From one project only

With project-level permissions on (Growth, Enterprise), tick the person, click **Manage Project Access**, and remove the project instead of removing them from the organization.

## Things to check

- You cannot remove or demote the only Admin. Promote someone else first.
- Rotate the project's secret key if the person had it and it is used in your systems.
- If you use SCIM, removing the person in your identity provider removes them here; otherwise remove them in both places.
