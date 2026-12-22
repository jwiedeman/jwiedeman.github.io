---
title: Roles
summary: Self-hosted Umami has three account roles (Admin, User, View only) and every team has four (Team owner, Team manager, Team member, View only). A view-only account stays view-only whatever its team role.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/lib/constants.ts
    quotes:
      - "[ROLES.admin]: [PERMISSIONS.all],"
      - "[ROLES.user]: [ PERMISSIONS.websiteCreate, PERMISSIONS.websiteUpdate, PERMISSIONS.websiteDelete, PERMISSIONS.teamCreate, ],"
      - "[ROLES.viewOnly]: [],"
      - "[ROLES.teamOwner]: [ PERMISSIONS.teamUpdate, PERMISSIONS.teamDelete,"
      - "[ROLES.teamManager]: [ PERMISSIONS.teamUpdate, PERMISSIONS.websiteCreate, PERMISSIONS.websiteUpdate, PERMISSIONS.websiteDelete, PERMISSIONS.websiteTransferToTeam, ],"
      - "[ROLES.teamMember]: [ PERMISSIONS.websiteCreate, PERMISSIONS.websiteUpdate, PERMISSIONS.websiteDelete, ],"
      - "[ROLES.teamViewOnly]: [],"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/permissions/website.ts
    quotes:
      - "A team role or ownership never overrides a globally view-only user."
      - "return !!teamUser && (await hasWebsiteBillingAccess(entity));"
      - "if (user?.isAdmin) { return true; }"
      - "if (entity.userId) { return user.id === entity.userId"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/app/api/teams/%5BteamId%5D/users/%5BuserId%5D/route.ts
    quotes:
      - "You must be the owner/manager of this team."
      - "Server-side rank check: actor must outrank target to modify their role."
      - "if (!auth.user.isAdmin && teamUser.role === ROLES.teamOwner) {"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/lib/schema.ts
    quotes:
      - "export const teamRoleParam = z.enum(['team-member', 'team-view-only', 'team-manager']);"
  - url: https://umami.is/docs/manage-a-team
    quotes:
      - "Edit/remove team member (Team owner only)"
  - url: https://umami.is/docs/cloud/teams
    quotes:
      - "Team Owners and Team Managers can edit or remove team members."
      - "Teams is available starting at the Pro plan."
  - url: https://umami.is/docs/add-a-team
    quotes:
      - "You will automatically be added to the team with the role of Team owner."
  - url: https://umami.is/docs/two-factor-authentication
    quotes:
      - "Requires 2FA for every user on the instance."
      - "Admin > Teams > (a team) > Settings"
      - "Before anyone can enable 2FA, you must set the TWO_FACTOR_ENCRYPTION_KEY environment variable"
  - url: https://umami.is/docs/install
    quotes:
      - "Umami creates a default login account with username admin and password umami the first time it sets up its database."
order: 2
---

A website belongs either to one user or to a team. A user's own website is visible only to that user and to Admins; a team's website is visible to everyone in the team.[^2]

## Account roles (self-hosted)

These apply to the whole instance:[^1]

| Role | Can |
|---|---|
| **Admin** | Everything, on every user, website and team |
| **User** | Create, edit and delete their own websites; create teams |
| **View only** | Nothing but look |

A **View only** account cannot edit anything even if a team makes it owner or manager.[^2] If someone in a team finds the edit buttons missing, check the account role first.

The installer creates one Admin.[^9] Make a second one so that a lost password or authenticator does not lock you out.

## Team roles

| Role | Edit team and members | Delete team | Create, edit, delete websites | Move a website into the team | Move one out to own account |
|---|---|---|---|---|---|
| **Team owner** | Yes | Yes | Yes | Yes | Yes |
| **Team manager** | Yes | No | Yes | Yes | No |
| **Team member** | No | No | Yes | No | No |
| **View only** | No | No | No | No | No |

The table follows the permission list in the v3.5.1 source.[^1] Note what **Team member** includes: deleting a website and its data. Give **View only** to people who read reports.

Managers can change or remove only people ranked below them, so not other managers and not the owner.[^3] Umami's self-hosting docs still say that only the owner can edit members;[^5] the code and the Cloud docs say managers can too.[^3][^6]

## The Team owner cannot be replaced

Whoever creates a team becomes its owner.[^7] Nobody can be promoted to owner later: v3.5.1 accepts only manager, member and view-only as roles to assign.[^4] The owner cannot leave or be removed except by an Admin.[^3] Create teams from an account that will outlive the project, not from a contractor's.

## Things to know

- **There are no per-website roles.** To limit someone to one site, give that site its own team.
- **On Umami Cloud, teams start at Pro.**[^6]
- **Two-factor login can be forced** for everyone, one user or one team, in the Admin area. Set `TWO_FACTOR_ENCRYPTION_KEY` on the server first.[^8]

To give someone a role, [add a user](doc:umami/admin/add-users).
