---
title: Add a user
summary: In Account → Manage → Teammates, click Add Teammates, enter emails, pick a role and a starting environment, and click Send Invites; with SCIM, add people in your identity provider instead.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.heap.io/hc/en-us/articles/37271998011665-Teammates-Permissions
  - https://help.heap.io/hc/en-us/articles/37271982769425-Teams-Overview
  - https://www.heap.io/pricing
order: 4
---

1. Open [[fact:heap#teammates_path]].
2. Click **Add Teammates**.
3. Enter the email addresses, choose a [role](doc:heap/admin/roles) and an initial environment.
4. With SSO on, tick **Bypass SSO** only for people outside your identity provider, such as an agency; they will set a password.
5. Click **Send Invites**.

The invitation is valid for a month. To resend it, open the person on the Teammates page and click the envelope icon. Heap's pricing page lists unlimited users on paid plans and states no seat limit on Free.

Any role from Consumer up can invite, but only to roles whose permissions the inviter has.

## Change a role

In Teammates, click the person and choose a new role or adjust permissions in the panel.

## With SCIM

SCIM is included only in Premier, according to the [pricing table](doc:heap/admin/plans). If SSO with SCIM is on, the **Add Teammates** button is gone. Add and remove people in your identity provider (Okta, OneLogin and others).

## Give access to projects

Add the person to a **team** in Account → Manage → Teams so they see that team's projects.
