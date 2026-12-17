---
title: Remove a user
summary: Remove someone from a team in its members table and regenerate the access code; on a self-hosted instance, deleting the user account also deletes their own websites with all data and any team they own, so transfer those first.
status: reviewed
checked: 2026-12-16
sources:
  - https://umami.is/docs/manage-a-team
  - https://umami.is/docs/join-a-team
  - https://github.com/umami-software/umami/blob/master/src/queries/prisma/user.ts
  - https://github.com/umami-software/umami/blob/master/public/intl/messages/en-US.json
order: 4
---

## Remove someone from a team

1. Open **Settings → Teams** and click the team.
2. In the members table, click **Delete** next to the person (Umami's docs say only the Team owner can).
3. Click **Regenerate** next to the access code and save. Otherwise anyone who still has the old code can rejoin.

A member can also leave with **Leave team**.

## Delete the account (self-hosted Admin)

In the **Admin** area, open **Users** and delete the user. Read this first: according to the Umami source, deleting a user on a self-hosted instance also

- deletes every website the user owns, together with all its sessions, events and event data;
- deletes every team in which they are the Team owner;
- deletes their boards and takes their tracking links and pixels out of use.

There is no undo. Before deleting someone who owns websites or teams, transfer the websites to another account or team (**Transfer website** in each website's settings) and make someone else Team owner.

On Umami Cloud the source takes a gentler path for the user's websites, marking them deleted rather than removing rows at once, but the account is still gone for the user. Each person manages their own Cloud account; remove them from your team instead.

## API keys

API keys belong to the user who created them and do not expire. Revoke keys used by integrations before removing the person who made them, and recreate them under an account that will stay.
