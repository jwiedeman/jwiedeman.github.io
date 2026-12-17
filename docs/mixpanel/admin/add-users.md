---
title: Add a user
summary: In Organization Settings → Users & Teams, click Invite Users, enter the email, choose an organization role, projects and a project role, and click Invite. You need the Owner or Admin role.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.mixpanel.com/docs/orgs-and-projects/roles-and-permissions
  - https://docs.mixpanel.com/docs/access-security/single-sign-on
order: 4
---

1. Open [[fact:mixpanel#org_users_path]].
2. Click **Invite Users**.
3. Enter the email address and choose an **Organization Role** (usually Member), the **Projects**, and a **Project Role** for them.
4. Click **Add another user** for more, or **Bulk invite** to upload a CSV.
5. Click **Invite**.

The person gets an email and creates or signs in to a Mixpanel account. There is no per-seat charge.

To add someone already in the organization to a project, use [[fact:mixpanel#project_users_path]] → **Invite Users** instead. You need Owner or Admin on that project.

## Change a role

- **Organization role:** in Users & Teams, click the person's name, click the pencil next to Organization Role, choose a role and click **Save**.
- **Project role:** in Project Users, change the **Role** dropdown in their row.

You can only give roles at or below your own.

## If it does not work

- **The invitation never arrives.** Mixpanel sends about 10 invitations per hour per email domain. In **Invited Users**, click **Resend Invite**, or copy the link and send it yourself.
- **They signed up on their own first.** That created a separate, empty organization. Invite the same address to yours.
- **Your company uses SSO.** SSO alone still needs an invitation. With IdP Managed Access, anyone on your claimed domain who signs in through your identity provider is added as a Member automatically; with SCIM (Enterprise), your identity provider creates users and maps groups to Mixpanel teams. Project access is still granted per project or team.

## Agencies

Invite each agency person by their own address, as a Member with Analyst or Consumer on the projects they need. Never share a login: you lose the audit trail and cannot remove one person.
