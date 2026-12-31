---
title: "Add a user"
summary: "In Settings → Organization settings → Members & Groups, click Invite New Users, enter the email, choose projects and a role, and click Send. Members and Viewers cannot invite."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/docs/admin/account-management/manage-users
    quotes:
      - "From the Members page, click Invite New Users."
      - "Press the Enter key after each email address you type."
      - "For each email you entered, select the appropriate team. Then click Next."
      - "If you are an Enterprise customer with Groups enabled, choose the group or groups this user belongs to"
      - "For each project, choose the appropriate role from the drop-down menu on the right."
      - "Specify the user's default project and select the appropriate team spaces for them."
      - "If it’s ready to go, click Send."
      - "Members can't add users to the organization."
      - "An admin or manager can adjust any user's organization role or permissions with the dropdown menu in the Role column."
      - "Granting organization admin access still requires an organization-level Admin."
      - "navigate to Advanced Settings and switch the Allow Team Members to Request Access toggle to Enabled"
      - "Neither users nor administrators can change a user account's email address."
      - "To request an email domain change, submit a ticket"
      - "An admin must request email domain changes."
      - "project-level Admins and Managers can also invite new users when their roles include the right permissions"
  - url: https://amplitude.com/pricing
    quotes:
      - "Every plan includes the full platform and unlimited seats."
  - url: https://amplitude.com/docs/admin/account-management/user-roles-permissions
    quotes:
      - "Amplitude assigns the viewer role by default"
  - url: https://amplitude.com/docs/admin/account-management/manage-permission-groups
    quotes:
      - "When you assign a user to a group, they inherit its project permissions."
      - "User Management can't remove, downgrade, or limit those permissions"
  - url: https://amplitude.com/docs/admin/account-management/scim-provision
    quotes:
      - "Amplitude invites users to your organization and sends an invitation email to complete sign-up"
      - "Amplitude removes the users from your Amplitude organization"
      - "Configure a SCIM application with Okta"
  - url: https://amplitude.com/docs/admin/billing-use/plans-and-billing
    quotes:
      - "Enterprise adds unlimited Portfolio projects, advanced permissions, SCIM provisioning"
order: 4
---

To add someone to Amplitude, a Manager or Admin sends an invitation from **Members & Groups** in the organization settings.[^1]

1. Open [[fact:amplitude#members_path]].
2. Click **Invite New Users**.[^1]
3. Type the email address and press Enter. Repeat for more people.
4. Choose a team for each person.
5. On Enterprise with groups turned on, choose their groups.
6. Choose the projects, and a [role](doc:amplitude/admin/roles) in each.
7. Choose a default project and team spaces.
8. Review and click **Send**.

Someone you invite is a Viewer unless you choose otherwise.[^3] Seats are unlimited on every plan,[^2] so an extra person costs nothing and there is no reason to share a login.

## Who can invite

Organization Admins and Managers can. A Manager of a single project can too, if the role includes that permission. Members cannot.[^1]

## Change a role

Use the dropdown in the **Role** column of the same page. If your organization uses project-level permissions, tick the person and click **Manage Project Access** instead. Only an Admin can make someone else an Admin.[^1]

If the person has access through a group, change the group. You cannot lower a role that a group gives.[^4]

## Let people ask

Under **Advanced Settings**, turn on **Allow Team Members to Request Access**. People can then ask from the login page, and an Admin approves.[^1]

## Awkward cases

- **A new email address.** Nobody can change the address on an account. Invite the new one, transfer the content to it, then [remove the old one](doc:amplitude/admin/remove-users). If the whole company moves to a new domain, an Admin can ask support to migrate the accounts.[^1]
- **Many people.** SCIM, on Enterprise,[^6] lets your identity provider invite and remove them. Amplitude's guide has the steps for Okta.[^5]
