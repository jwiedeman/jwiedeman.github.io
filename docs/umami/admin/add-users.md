---
title: Add a user
summary: On a self-hosted instance an Admin creates the account, then the person joins a team with its access code. On Umami Cloud you can email an invitation from the team's Members page.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/app/(main)/admin/users/UserAddForm.tsx
    quotes:
      - "minLength: { value: 8, message: t(messages.minPasswordLength, { n: '8' }) },"
      - "<ListItem id={ROLES.viewOnly} data-test=\"dropdown-item-viewOnly\">"
      - "label={t(labels.username)}"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/permissions/user.ts
    quotes:
      - "export async function canCreateUser({ user }: Auth) { return user?.isAdmin ?? false; }"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/public/intl/messages/en-US.json
    quotes:
      - '"create-user": "Create user"'
      - '"add-member": "Add member"'
  - url: https://umami.is/docs/join-a-team
    quotes:
      - "The first panel will show the team's access code."
      - "Navigate to Teams and click on the Join team button."
      - "Enter the Access code you received from the team owner and click the Join button."
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/app/api/teams/join/route.ts
    quotes:
      - "const user = await createTeamUser(auth.user.id, team.id, ROLES.teamMember);"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/app/(main)/teams/%5BteamId%5D/TeamSettings.tsx
    quotes:
      - "{isAdmin && <TeamsMemberAddButton teamId={teamId} />}"
      - "const isAdmin = pathname.includes('/admin');"
  - url: https://umami.is/docs/cloud/teams
    quotes:
      - "From the team, navigate to Members and click on the Invite user button."
      - "The user will receive an email with a link and instructions to join the team."
      - "Teams is available starting at the Pro plan."
      - "On the Pro plan, each team can have up to 10 members, including the owner."
  - url: https://umami.is/docs/manage-a-team
    quotes:
      - "Umami allows you to transfer a website between your account and a team that you own."
      - "Navigate to the Transfer website section and click the Transfer button."
      - "click on the Edit button to update the member's role"
  - url: https://umami.is/docs/enable-share-url
    quotes:
      - "By default your website's metrics are private. When you want to share insights, you can generate a public Share URL for specific views."
      - "Navigate to the Share section and click on the Add button."
      - "When you create a Share URL, you can choose exactly which views are visible."
  - url: https://umami.is/docs/two-factor-authentication
    quotes:
      - "Admin > Users > (a user)"
      - "Admin > Teams > (a team) > Settings"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/app/(main)/teams/TeamMemberAddForm.tsx
    quotes:
      - "const roles = [ROLES.teamManager, ROLES.teamMember, ROLES.teamViewOnly];"
order: 3
---

To add a user to a self-hosted Umami, an Admin clicks **Create user** under **Admin → Users**.[^3][^10] On Umami Cloud, which has teams from the Pro plan up, open the team, go to **Members** and click **Invite user**.[^7] Creating the account is not enough on its own: people see someone else's websites through a team, so the website has to be in one. To move it, click **Edit** on the website and use **Transfer website**.[^8]

## Self-hosted

1. As an Admin, open **Admin → Users**[^10] and click **Create user**.[^3] Only Admins can.[^2]
2. Set a username, a password of at least eight characters and the account [role](doc:umami/admin/roles).[^1] Pass the login on yourself. **View only** suits people who read reports; it also overrides any higher team role.
3. Open the team and copy the access code from the first panel. The person goes to **Teams → Join team** and enters it.[^4]
4. They arrive as **Team member**,[^5] which lets them edit and delete the team's websites. Lower that with **Edit** in the members table if they should only look.[^8]

An Admin can skip the code: open the team under **Admin → Teams**[^10] and click **Add member**,[^3] where you also pick the team role.[^11] The button appears only there, not in the team's normal settings.[^6]

## Umami Cloud

Teams start at the Pro plan, with up to 10 members per team including the owner.[^7] Open the team, go to **Members** and click **Invite user**. The person gets an email with a link. The access code works too.[^7]

## Share without an account

For someone who only needs to look at one site, open the website's settings, go to **Share** and click **Add**. You choose which views the link shows.[^9] Anyone who has the link can open it, so leave out views such as Revenue or Sessions unless you would publish them.
