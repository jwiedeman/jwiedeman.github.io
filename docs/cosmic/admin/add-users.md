---
title: Add and remove users
summary: Add people on the project's or workspace's Team page. When someone leaves, remove them there and rotate the bucket keys they could copy.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.cosmicjs.com/docs/dashboard/projects
    quotes:
      - "Go to Project > Team to add, edit, and remove team members from your project."
  - url: https://www.cosmicjs.com/docs/dashboard/roles
    quotes:
      - "Add the person to the Workspace as Admin, Manager, or User."
      - "If they are a User, add them to each Project they should reach, as Admin, Manager, or User."
      - "If they are a Project User, set a Bucket role on each Bucket, and Object types if the role is Contributor."
      - "Admins and Managers at a higher layer skip the steps below them."
  - url: https://www.cosmicjs.com/pricing.md
    quotes:
      - "Each plan includes a set number of team members: 2 on Free, 3 on Builder, 5 on Team and 10 on Business, with custom counts on Enterprise."
      - "Additional members beyond that are $29 each per month, and you can add or remove them at any time."
      - "Workspace plans pool team members across every Project, with 10 included on Small and 30 on Large."
  - url: https://www.cosmicjs.com/docs/dashboard/sso
    quotes:
      - "It is included on Large Workspace and Enterprise. SCIM directory sync is not available yet."
      - "Cosmic creates their account if needed and adds them to the workspace as a Workspace User."
      - "An existing email match keeps the role they already have."
      - "members of that workspace cannot use password, Google, GitHub, or forgot password."
      - "They still need a Project and Bucket role to work on content."
      - "Removing them only in the identity provider does not remove the Cosmic team row. Removing them only in Cosmic does not stop a later SSO login from adding them back as a Workspace User. Do both."
      - "can still use password login so you are not locked out if the identity provider is down"
      - "The workspace creator, and the admin who enabled SSO"
  - url: https://www.cosmicjs.com/docs/api/authentication
    quotes:
      - "They belong to the project, not to a person, so they keep working when the teammate who created them leaves."
      - "You can get your API access keys by going to Bucket Settings > API Access in the Cosmic dashboard."
      - "Create a token at Account Settings > API Tokens."
  - url: https://www.cosmicjs.com/docs/dashboard/audit-log
    quotes:
      - "Invitations sent, accepted and revoked, members added and removed, and role changes at Workspace, Project and Bucket level."
      - "API key creation, rotation and revocation, and access token lifecycle."
order: 2
---

## Add someone

For a project that is not in a workspace:

1. Open **Project → Team** and add the person.[^1]
2. Give them a project role: Admin, Manager or User.
3. If they are a User, set a [bucket role](doc:cosmic/admin/roles) on each bucket they need. A Contributor also needs object types.[^2]

In a workspace, start at **Workspace → Team** instead. A workspace User then has to be added to each project, and after that to each bucket. Workspace Admins and Managers skip those steps.[^2]

If a new person signs in and sees nothing, one of the lower steps was probably missed.

## What a seat costs

| Plan | Members included |
|---|---|
| Free | 2 |
| Builder | 3 |
| Team | 5 |
| Business | 10 |
| Small Workspace | 10 across all projects |
| Large Workspace | 30 across all projects |

Each extra member is [[fact:cosmic#extra_member_price]].[^3]

## Remove someone

1. Remove them on the same Team page.
2. Replace the read and write keys of every bucket they could open the settings of, at [[fact:cosmic#keys_path]], and update your site with the new ones. The keys belong to the bucket, not to a person,[^5] so do not count on a removal to change them. Cosmic documents where the keys are shown but not the steps to replace them; if you find no control there, ask its support.
3. Review the project's API tokens. These belong to the project and keep working after the person who made them has gone.[^5]
4. Look for scripts that ran on their personal access token, which is made in their own account settings,[^5] and move those to a project token or someone else's.

The audit log records member removals and key changes, so you can confirm both afterwards.[^6]

## With single sign-on

SAML sign-on comes with the Large Workspace and Enterprise plans.[^4] It changes three things:

- **First sign-in creates the member, with almost no access.** Someone new joins as a workspace User and still needs a project and bucket role. Invite them first if they should start with another role: an account that already matches by email keeps the one it has.[^4]
- **You have to remove people twice.** Removing them only in Cosmic lets the next sign-in add them back. Removing them only in your identity provider leaves them on Cosmic's team list. There is no automatic sync (SCIM) yet.[^4]
- **Password, Google and GitHub sign-in stop, with two exceptions.** The workspace creator and the admin who switched on single sign-on keep password sign-in, as a way back in if the provider is down.[^4] If either of them leaves, disabling them at your provider is not enough.
