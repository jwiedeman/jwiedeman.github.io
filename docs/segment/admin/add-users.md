---
title: Add a user
summary: A Workspace Owner opens Access management, clicks Invite Team Member, enters the email and picks roles; the person must accept the emailed invitation before it expires.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/segment-app/iam/membership
  - https://www.twilio.com/docs/segment/segment-app/iam/roles
  - https://www.twilio.com/docs/segment/segment-app/iam/sso
  - https://www.twilio.com/en-us/products/connections/pricing
order: 3
---

Only a Workspace Owner can do this.

1. Open [[fact:segment#access_path]].
2. Click **Invite Team Member**.
3. Enter the person's email address.
4. Choose a [role](doc:segment/admin/roles), or a user group on Business. For Source Admin, choose all sources or a list.
5. Send the invitation.

The person gets an email and must accept it. Until then the entry shows **Invite Pending**. The link expires after a few days; Segment does not give the exact period.

Free and Team allow [[fact:segment#seats]] in total, so a departed colleague you never removed takes a seat.

## If it does not work

- **You cannot see Access management.** You are not an owner. Members can ask for access from the screen they cannot open, which emails every owner.
- **The invitation expired or went to the wrong address.** Click the pending entry, choose **Edit Invite**, then **Revoke Invite**, and send a new one.
- **They sign in and see nothing.** They used a different email, or have a role on sources that do not include the one they are looking for.

## Change someone's access

1. Open [[fact:segment#access_path]] and click the **Users** tab.
2. Search by name or email and click the person.
3. Tick or untick roles, and change the sources each one covers.

Changes take effect at once. Granting a role "for all current and future" resources also gives admin roles the right to create new ones.

## Groups and single sign-on (Business)

Under the **Groups** tab, **Create User Group** sets roles once for a team; add members there or from each person's page.

With SAML single sign-on, anyone your identity provider lets through can create a Segment login on first sign-in and starts with minimal access. An owner then gives them roles. Turn on **Require SSO** under **Advanced Settings**, or people can still log in with a password.

## Agencies

Invite each agency person by their own address, as Source Admin on the sources they work on. A shared login hides who changed what and cannot be removed for one person.
