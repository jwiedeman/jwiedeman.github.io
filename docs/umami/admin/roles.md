---
title: Roles
summary: Self-hosted Umami has three account roles (Admin, User, View only) and every instance has four team roles (Team owner, Team manager, Team member, Team view only); websites belong to a user or a team.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/umami-software/umami/blob/master/src/lib/constants.ts
  - https://umami.is/docs/add-a-team
  - https://umami.is/docs/manage-a-team
  - https://umami.is/docs/join-a-team
  - https://umami.is/docs/cloud
order: 2
---

A website in Umami belongs either to one user or to a team. Access to a team's websites comes from a team role.

## Account roles (self-hosted)

| Role | Can |
|---|---|
| **Admin** | Everything, including the Admin area where users, all websites and all teams are managed |
| **User** | Create, edit and delete their own websites, and create teams |
| **View only** | No create or edit permissions; sees what is shared with them through teams |

The installer creates one Admin (`admin`). Keep a second Admin account so you are not locked out.

## Team roles

| Role | Can |
|---|---|
| **Team owner** | Edit and delete the team; add, edit and delete its websites; move websites between the team and their own account; manage members |
| **Team manager** | Edit the team; add, edit and delete websites; move websites into the team |
| **Team member** | Add, edit and delete the team's websites |
| **Team view only** | View the team's websites |

The creator of a team becomes its Team owner. Umami's docs say only the Team owner can edit or remove members.

On Umami Cloud, teams are available from the Pro plan.

## Things to know

- **There are no per-website roles inside a team.** A team member reaches every website in the team. To limit someone to one site, put it in its own team.
- **Anyone with the access code can join.** Teams are joined by an access code, not an email invitation. Treat the code like a password and regenerate it when someone leaves.
- **Read-only without a login.** A share URL makes one website's dashboard public to anyone with the link.

How to give access is on [Add a user](doc:umami/admin/add-users).
