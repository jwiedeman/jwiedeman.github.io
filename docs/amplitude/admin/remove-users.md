---
title: "Remove a user"
summary: "In Members & Groups, tick the person, click Remove, and transfer their charts, dashboards and cohorts in the same dialog. Do it then, because Amplitude's docs disagree on whether you can later."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/docs/admin/account-management/manage-users
    quotes:
      - "To remove a user from the organization, click Remove."
      - "Removing a user from the organization requires an organization-level Admin or Manager role."
      - "Check the box on the Remove Members? modal, and Amplitude provides the option to transfer each removed user's content to another existing user."
      - "You can only transfer a user's content before they're deleted from the organization."
      - "Admins can transfer ownership of unassigned content to other users."
      - "must have logged into Amplitude at least one time in the previous 30 days"
      - "Admins can avoid this by using the bulk transfer ownership feature"
      - "then click Bulk Transfer Edit Access"
      - "This process can't be reversed, so use it with care."
      - "you can use Manage Project Access to grant, remove, or modify an existing organization member's access for projects you manage"
      - "You can't change the role for the only Admin in an organization."
  - url: https://amplitude.com/docs/admin/account-management/user-roles-permissions
    quotes:
      - "each organization must have at least one admin"
      - "Can't remove themselves from the organization"
  - url: https://amplitude.com/docs/admin/account-management/scim-provision
    quotes:
      - "On removal of a user assignment from the Okta application, Amplitude removes the users from your Amplitude organization."
  - url: https://amplitude.com/docs/admin/account-management/manage-your-api-keys-and-secret-keys
    quotes:
      - "To delete a secret key, select the secret key you want to delete"
      - "A user who is a Manager in one project and a Viewer in another can manage keys only in the first project."
order: 5
---

To remove someone from Amplitude, select them in **Members & Groups** and click **Remove**, and transfer their content in the same dialog.[^1]

You need to be an Admin or Manager of the organization.[^1]

1. Open [[fact:amplitude#members_path]].
2. Tick the person.
3. Click **Remove**.
4. In the **Remove Members?** dialog, tick the box to transfer their content and choose who gets it.[^1]
5. Confirm.

## Transfer the content now

A removed person's charts, dashboards and cohorts become unassigned. Amplitude's own page says both that Admins can give unassigned content to someone later and that content can only be transferred before the person is deleted.[^1] Act as if the second is true.

Whoever receives the content must have logged in during the last 30 days. A transfer cannot be undone. To move content without removing anyone, an Admin can use **Bulk Transfer Edit Access** on the same page.[^1]

## Take away one project only

With project-level permissions, tick the person, click **Manage Project Access** and remove the project. A Manager can do this for the projects they manage.[^1]

## Check afterwards

- **Secret keys.** They belong to the project, not the person, so they survive the removal. If the person was a Manager or Admin, they could create and copy them. Create a new key, switch your systems to it, then [delete the old one](doc:amplitude/admin/account-structure#keys).[^4]
- **Your identity provider.** With SCIM through Okta, unassigning the person there removes them here.[^3] Without it, do both.

You cannot remove yourself, and the organization must keep at least one Admin.[^2]
