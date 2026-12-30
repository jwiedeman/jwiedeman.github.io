---
title: Add a user
summary: Invite a teammate to a Hotjar organization by email. The person appears in the team list only after accepting.
status: proven
checked: 2026-12-30
sources:
  - url: https://help.hotjar.com/hc/en-us/articles/36819972987153-How-to-Add-or-Remove-Team-Members
    quotes:
      - "You must have Admin or Account Owner permissions to perform these steps."
      - "If your Organization has SAML SSO enabled, invitations may look different"
      - "Click on your Profile Icon, then Invite Members."
      - "Click the Organization dropdown"
      - "Enter an email address and access level for each member, then click Send Invites."
      - "until they accept the invitation email"
      - "spam or bulk mail folders"
      - "allow any email messages coming from @hotjar.com"
  - url: https://help.hotjar.com/hc/en-us/articles/36820004959889-Team-Member-Permissions
    quotes:
      - "Only the Account Owner or an Admin on the relevant Organization can change team member permissions"
      - "Visit your Team page."
      - "Find the relevant Organization and team member, then click the access dropdown."
      - "Select either Read Only, Read & Write, or Admin permissions."
      - "Changing permissions does not change the Account Owner role"
      - "apply to all the Sites that are part of that Organization"
order: 2
---

Ask an Admin or the Account Owner to send the invitation.[^1] Check [which sites and actions the role covers](doc:hotjar/admin/roles) first.

## Send an invitation

Use the profile menu to invite each person by email.[^1]

1. Select the profile icon and **Invite Members**.
2. Choose the **Organization**.
3. Enter an email address and access level for each person.
4. Click **Send Invites**.

The team list shows the new member only after they accept. If the invitation is missing, ask them to check spam and bulk mail. For a company inbox, ask IT to check whether it accepts messages from `@hotjar.com`. Invitations can look different in an organization that uses SAML single sign-on.[^1]

## Change someone's level

Only an Admin of the organization or the Account Owner can do this. On [[fact:hotjar#team_page]], find the organization and the person. Open the access menu and select **Read Only**, **Read & Write** or **Admin**. This changes access across the organization's sites and leaves account ownership intact.[^2]
