---
title: Add and remove users
summary: A project Admin or the owner opens Settings, Current Project, Team Sharing, clicks Add a Team member and enters an email; seats are unlimited and each person needs their own GoSquared account.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.gosquared.com/support/articles/2232418-team-sharing
  - https://www.gosquared.com/support/articles/1592001-team-permissions
  - https://www.gosquared.com/support/articles/1647628-what-is-the-gosquared-api
order: 3
---

1. Choose the project in the project picker at the top of the sidebar. Sharing is per project.
2. Open [[fact:gosquared#team_path]].
3. Click **Add a Team member** and enter the email address.
4. Choose **Shared** (User) or **Admin**. See [Roles](doc:gosquared/admin/roles).

The person gets an email invitation, creates their own GoSquared login if they do not have one, and then sees the project's dashboards and email reports. There is no charge per person.

## If it does not work

- **You cannot see Team Sharing.** Only Admins and the owner can add people.
- **"Too many pending invites."** GoSquared stops new invitations while 10 or more are pending. Cancel old ones or ask people to accept.
- **"Something went wrong."** You hit the invitation rate limit. Wait an hour.

## Change a role

Only the owner can. Open **Settings → Current Project → Your Team**, click **Options** next to the person, choose **Edit Team Member**, then the **Permissions** tab.

## Remove someone

An Admin or the owner removes them from the same team list. GoSquared's help describes adding and editing but not the removal screen, so look for the option next to the person's name.

Before you do, check for API keys they created: keys belong to the person, so integrations using them stop when they leave. Create a replacement key from an account that is staying, under **Settings → Your Account → API Access**.

For several client sites, share each client's project separately rather than giving one person every project.
