---
title: Add a user
summary: Invite a teammate by email and choose their starting environment. If SSO with SCIM is enabled, manage the invitation through your identity provider.
status: proven
checked: 2026-12-30
sources:
  - url: https://help.heap.io/hc/en-us/articles/37271998011665-Teammates-Permissions
    quotes:
      - "navigate to Account > Manage > Teammates and click the Add Teammates button"
      - "provide your new teammates' email addresses, assign them a role, choose an initial environment, then click Send Invites"
      - "Can manage charts and dashboards, personal definitions, and invite new teammates"
      - "contractors or an agency that you work with that does not exist in your SSO provider"
      - "If you have SSO enabled, you will see the Bypass SSO option"
      - "set a password for logging in"
      - "clicking the envelope icon in the top navigation on the teammate details pane"
      - "this email invite expires a month from when it's sent"
      - "Unless your role has the Change User Permissions setting enabled, you cannot invite someone to a role that has permissions that you do not have."
      - "click the team member whose role you'd like to update, then adjust the permissions"
      - "If you have SSO with SCIM enabled, you won't see an Add Teammates button"
      - "directly manage teammates in your account from your IDP/SSO provider"
  - url: https://help.heap.io/hc/en-us/articles/37271982769425-Teams-Overview
    quotes:
      - "have access to the same set of projects"
      - "navigate to Account > Manage > Teams"
      - "clicking on the team and clicking the Add Teammate button"
order: 4
---

To add someone to Heap, open [[fact:heap#teammates_path]], click **Add Teammates**, enter their email address and choose a role. If your account uses SCIM, add them in your identity provider instead.[^1]

Every default [role](doc:heap/admin/roles) except Read-Only can invite teammates.[^1] Check the role you intend to grant. Unless you have **Change User Permissions**, you cannot invite someone to a role that includes a permission you lack.[^1]

## Send an invitation

For accounts without SCIM provisioning, invite the person in Heap.[^1]

1. Open [[fact:heap#teammates_path]] and click **Add Teammates**.
2. Enter the email addresses, choose a role and select an initial environment.
3. If single sign-on is enabled, leave **Bypass SSO** unchecked unless the person is missing from your identity provider, such as a contractor. It lets them sign in with a password.
4. Click **Send Invites**.

The link expires one month after sending. To resend it, select the teammate and click the envelope at the top of the details pane.[^1]

## Change a role

Open [[fact:heap#teammates_path]] and select the teammate. Adjust their permissions in the panel.[^1]

## With SCIM

If **Add Teammates** is missing, check whether the account uses SSO with SCIM. Heap hides that button in this configuration. Manage teammates through your identity provider instead.[^1]

## Give access to projects

A team groups people who need the same projects. Open **Account → Manage → Teams**, select the team and choose **Add Teammate**.[^2]
