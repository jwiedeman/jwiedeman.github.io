---
title: Remove a user
summary: Remove someone from the team and regenerate its access code. Deleting the account of a self-hosted user also deletes their websites and every team they own, so move those first.
status: proven
checked: 2026-12-22
sources:
  - url: https://umami.is/docs/manage-a-team
    quotes:
      - "click on the Delete button to remove the member from the team"
      - "Umami allows you to transfer a website between your account and a team that you own."
  - url: https://umami.is/docs/join-a-team
    quotes:
      - "You can generate a new access code by clicking the Regenerate button and saving."
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/queries/prisma/user.ts
    quotes:
      - "const websites = await client.website.findMany({ where: { userId }, });"
      - "client.websiteEvent.deleteMany({ where: { websiteId: { in: websiteIds } }, }),"
      - "client.team.deleteMany({ where: { id: { in: teamIds, }, }, }),"
      - "client.website.deleteMany({ where: { id: { in: websiteIds } }, }),"
      - "const ownedFilter = cloudMode ? { userId } : { OR: [{ userId }, { teamId: { in: teamIds } }] };"
      - "client.link.deleteMany({ where: ownedFilter }),"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/app/api/users/%5BuserId%5D/route.ts
    quotes:
      - "return badRequest({ message: 'You cannot delete yourself.' });"
      - "if (password && auth.user.isAdmin) { data.password = hashPassword(password); }"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/prisma/schema.prisma
    quotes:
      - "user User @relation(fields: [userId], references: [id], onDelete: Cascade)"
      - "@@map(\"api_key\")"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/lib/schema.ts
    quotes:
      - "export const teamRoleParam = z.enum(['team-member', 'team-view-only', 'team-manager']);"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/app/(main)/websites/%5BwebsiteId%5D/settings/WebsiteTransferForm.tsx
    quotes:
      - "[ROLES.teamOwner, ROLES.teamManager].includes(role) && userId === user.id,"
  - url: https://umami.is/docs/cloud/delete-account
    quotes:
      - "All your data, websites, teams, and analytics history will be permanently removed and cannot be recovered."
      - "Navigate to Account and click the Delete account button."
  - url: https://umami.is/docs/api/authentication
    quotes:
      - "They don't expire and can be revoked individually."
  - url: https://umami.is/docs/two-factor-authentication
    quotes:
      - "Admin > Users > (a user)"
      - "an admin can reset their 2FA from Admin > Users > (a user)"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/lib/auth.ts
    quotes:
      - "// Reject tokens issued before the current password."
      - "const apiKey = await getApiKeyByHash(hashApiKey(token));"
order: 4
---

## Remove someone from a team

1. Open the team and click **Delete** next to the person in the members table.[^1]
2. Click **Regenerate** next to the access code and save.[^2] Skip this and anyone who kept the old code can walk back in.

They may also know the [share links](doc:umami/admin/add-users#share-without-an-account) of your sites, which need no login. Delete and recreate the ones that matter.

## Delete the account (self-hosted)

An Admin deletes accounts under **Admin → Users**.[^10] You cannot delete your own.[^4] In v3.5.1, deleting a user also deletes:[^3]

- every website the user owns, with its sessions and events;
- every team the user owns, with that team's links, pixels and boards;
- the user's API keys, which stops any integration using them.[^5]

There is no undo. The websites inside a deleted team are not on that list: the code removes the team and leaves them without an owner. We read this in the source and did not run it. Do not rely on finding them afterwards.

## Save the data first

Ownership of a team cannot be handed over, because owner is not a role that can be assigned.[^6] The websites have to move instead:

1. Make the leaver a **Team manager** in a team that someone else owns. Only teams where you are owner or manager are offered as a destination.[^7]
2. Signed in as the leaver, transfer each of their own websites into that team.
3. For websites in a team they own, transfer each one back to their account first,[^1] then into the new team.
4. Recreate their API keys under an account that will stay. Keys do not expire,[^9] so an old integration may still be running on one.

If the person has already gone, an Admin can set a new password for the account,[^4] reset its two-factor login if it has one,[^10] and do this in their place.

A new password alone does not lock someone out. In v3.5.1 it ends their open sessions, but an API key is checked without the password,[^11] so it keeps working. To keep the account but close it, sign in as them and delete the keys under **Settings → API keys** as well.

## Umami Cloud

Remove the person from your team; their account is theirs. A Cloud user who deletes their own account, under **Settings → Account**, permanently removes their websites, teams and history.[^8] Before a colleague does that, make sure your company's sites are not in a team they own.
