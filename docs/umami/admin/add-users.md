---
title: Add a user
summary: On a self-hosted instance an Admin creates the account under Admin → Users; people then reach shared websites by joining a team with its access code, or by being added as a member, and get a team role.
status: reviewed
checked: 2026-12-16
sources:
  - https://umami.is/docs/add-a-team
  - https://umami.is/docs/join-a-team
  - https://umami.is/docs/manage-a-team
  - https://umami.is/docs/cloud
  - https://github.com/umami-software/umami/tree/master/src/app/(main)/admin
  - https://github.com/umami-software/umami/blob/master/public/intl/messages/en-US.json
  - https://github.com/umami-software/umami/blob/master/src/app/api/teams/join/route.ts
order: 3
---

Access to someone else's websites always goes through a team. Put the websites in a team first: from a website's settings, **Transfer website** moves it from your account into a team you own.

## 1. Give the person an account

**Self-hosted.** An Admin creates accounts: open the **Admin** area, then **Users → Create user**, set a username, password and account [role](doc:umami/admin/roles), and pass the login on. Use **View only** for people who should only read reports.

**Umami Cloud.** People sign up for their own account at cloud.umami.is. Teams need the Pro plan or higher.

## 2. Get them into the team

Either way works:

- **Access code.** Open **Settings → Teams**, click the team, and copy the access code from the first panel. The person goes to **Teams → Join team** and enters it. They join as **Team member**; change the role afterwards if needed.
- **Add member.** In the team's members table, use **Add member** to add an existing user directly.

## 3. Set the role

In the team's members table, click **Edit** next to the person and choose Team owner, Team manager, Team member or Team view only. Umami's docs say only the Team owner can edit or remove members.

## Share without an account

To show one website's dashboard to someone without an account, enable its share URL in the website settings. Anyone with the link can view it, so do not use it for data you would not publish.
