---
title: Add a user
summary: Invite people from Organization Settings, Users & Teams, with an organization role, projects and a project role; seats are free on every plan.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.mixpanel.com/docs/orgs-and-projects/roles-and-permissions
    quotes:
      - 'Under "Organization Settings", click Users & Teams and you will land on the Users tab.'
      - 'Enter the email address of the user and select their Organization Role, Projects to add them to, and Project Role.'
      - 'bulk invite users by selecting Bulk invite and uploading a CSV file'
      - 'you will need an admin or owner organization role'
      - 'To invite a user to a project, you need at least an admin or owner role for that project.'
      - 'Under "Project Settings", click Project Users.'
      - 'select existing users in your organization or type an email to invite a new user'
      - 'Next to Organization Role, click the edit (pencil) icon, select the new role from the dropdown, and click Save.'
      - 'Find the user in the list and click the Role dropdown in their row.'
      - 'You can only assign a role at or below your own permission level.'
      - 'about 10 invite emails per hour per email domain'
      - 'copy a link to manually send it to the user'
  - url: https://mixpanel.com/pricing/
    quotes:
      - 'Seats: Free – Unlimited; Growth – Unlimited; Enterprise – Unlimited.'
  - url: https://docs.mixpanel.com/docs/orgs-and-projects/organizations
    quotes:
      - 'A user who signs up for a new Mixpanel account without being invited by an existing Mixpanel user will be prompted to create a new organization.'
  - url: https://docs.mixpanel.com/docs/access-security/single-sign-on
    quotes:
      - 'If this feature is off, users on your claimed domains must be invited to your organization'
      - 'anyone who signs in successfully is added as an organization Member'
      - 'Access to individual projects is still granted per project or through Teams.'
      - 'SCIM provisioning is available on Enterprise plans.'
      - 'external users (with an email of an unclaimed domain) who were invited to projects will not be able to log in if Require SSO is toggled on'
order: 4
---

To add someone to Mixpanel, invite them from the organization's **Users & Teams** page and give them a role in the organization and in each project.[^1]

You need the Owner or Admin role in the organization. Then:[^1]

1. Open [[fact:mixpanel#org_users_path]].
2. Click **Invite Users**.
3. Enter the email address and choose an **Organization Role** (Member, unless they will run the organization), the **Projects**, and a **Project Role**. [Roles](doc:mixpanel/admin/roles) explains the choices.
4. Click **Add another user** for more people, or **Bulk invite** to upload a CSV.
5. Click **Invite**.

Seats are unlimited on every plan,[^2] so there is no reason to share a login.

## Add someone to one project

Open [[fact:mixpanel#project_users_path]] and click **Invite Users**. You can pick a person already in the organization or type a new address. This needs only the Owner or Admin role on that project.[^1]

## Change a role

- **Organization role:** in Users & Teams, click the person's name, then the pencil next to Organization Role. Choose a role and click **Save**.
- **Project role:** in Project Users, use the **Role** dropdown in their row.

You can only give a role at or below your own.[^1]

## If it does not work

- **The invitation never arrives.** Mixpanel sends about 10 invitations an hour to one email domain, so a large team takes a while. In the **Invited Users** tab, click **Resend Invite**, then resend it or copy the link and send it yourself.[^1]
- **They signed up on their own first.** They were asked to create a separate organization.[^3] Invite the same address to yours.
- **You use single sign-on.** SSO alone does not add people; they still need an invitation. Turn on **IdP Managed Access** and anyone on your claimed domain who signs in becomes a Member. With SCIM, on Enterprise, your identity provider creates the users. Either way, you still give project access per project or team.[^4]

## Agencies

Invite each agency person by their own address, as a Member with Analyst or Consumer on the projects they need.

If your organization turns on **Require SSO**, people whose email domain you have not claimed cannot log in, even if invited.[^4] That locks out most agencies, so give them accounts on your domain first.
