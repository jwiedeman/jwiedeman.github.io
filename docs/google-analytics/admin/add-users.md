---
title: Add a user
summary: In Admin, open Access management, click +, choose Add users, enter a Google account email, pick a role and click Add. You must be an Administrator.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9305788
  - https://support.google.com/analytics/answer/9305587
order: 3
---

1. Open [[fact:google-analytics#access_path]]. Choose **Property** unless the person needs every property in the account.
2. Click **+**, then **Add users**.
3. Enter the email address. It must belong to a Google Account.
4. Tick **Notify new users by email**.
5. Choose a [role](doc:google-analytics/admin/roles). Viewer is enough for reading reports.
6. Click **Add**.

Access starts at once. The person signs in at [analytics.google.com](https://analytics.google.com) with that address. There is no invitation to accept and no charge per user.

## If it does not work

- **There is no + button.** You are not an Administrator at that level. Someone who is must do it.
- **The address is refused.** It has no Google Account. A work address can get one free at [accounts.google.com/signup](https://accounts.google.com/signup) by choosing to use an existing email.
- **They see nothing.** They are signed in with a different Google Account, or have the wrong property selected.
- **Nobody is an Administrator.** If the only one has left, recover that person's Google Account through your company's Workspace administrator.

## Change a role

Open the same screen, click the person's name, change the role and click **Save**. You cannot lower a role on a property if it comes from the account; change it there.

## Agencies and teams

Add an agency by its own email addresses, on the property only, as Marketer or Editor. Never share a login: you cannot then tell who changed what, or remove one person.

For larger teams, choose **+ → Add user groups**. Groups need a Google Marketing Platform organization, which GA4 offers to create. Membership is then managed in one place.
