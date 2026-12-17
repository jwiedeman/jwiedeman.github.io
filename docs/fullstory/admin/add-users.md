---
title: Add a user
summary: An Admin opens Settings → Account Management → Users, clicks Invite Users, and enters each email with a role; up to 30 can be invited at once.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.fullstory.com/hc/en-us/articles/4420350193687
  - https://help.fullstory.com/hc/en-us/articles/360020624774
order: 3
---

1. Open [[fact:fullstory#users_path]]. You must be an Admin.
2. Click **Invite Users**.
3. Enter the email address and choose a [role](doc:fullstory/admin/roles). The bulk upload takes up to 30 people at once.
4. Send the invitation.

To resend or withdraw an invitation, click **⋮** on the person's row and choose **Resend Invite** or **Revoke Invite**.

With single sign-on, people can instead be created on first sign-in (just-in-time) or by SCIM from your identity provider. Admins can also allow people to request a seat themselves.

Each Standard, Explorer, Architect or Admin uses a seat; Guests do not. If you run out of seats, moving someone to Guest frees one.

## Change a role

In [[fact:fullstory#users_path]], click **⋮** on the row and **Edit user**, or tick several people and click **Edit user** above the table. If your identity provider manages roles through SCIM, change them there instead.
