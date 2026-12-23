---
title: Add and remove users
summary: "Invite people by email from Settings → Roles & Permissions; the invitation expires if they ignore it, and removing someone takes away every role they had on the site."
status: proven
checked: 2026-12-22
sources:
  - url: https://dev.wix.com/docs/go-headless/project-management/invite-collaborators
    quotes:
      - "Go to Settings > Roles & Permissions."
      - "Click Invite People."
      - "Enter the email addresses of the people you want to invite."
      - "Select a role to assign them."
      - "Click Send Invite."
      - "Once they accept, they appear in your Roles & Permissions list."
  - url: https://dev.wix.com/docs/api-reference/account-level/studio-workspace/skills/hand-over-a-site-to-a-client
    quotes:
      - "go to Roles & Permissions, click Invite People, enter the client's email, choose the role, and send"
      - "The client accepts the invite by email and needs a Wix account with that email; they can create one when they accept."
      - "Only the site owner can transfer a site. A Co-Owner can't."
      - "The client gets an email invite and must accept it within 3 days, or the transfer expires."
      - "Some Premium subscriptions can't be transferred with the site. The transfer form says so"
      - "The partner's payment method doesn't transfer; the client pays future renewals."
      - "choose whether the site's plan and domain move with the site"
      - "Keep my role as Co-Owner of this site after the transfer"
      - "With it checked the partner remains a collaborator the client can remove at any time; unchecked, they lose all access."
      - "https://manage.wix.com/dashboard/{siteId}/home?alwaysfs=TRUE&action=transfer"
      - "There is no public API to transfer a site"
  - url: https://github.com/wix/skills/blob/main/skills/wix-manage/references/collaborators/manage-site-collaborators.md
    quotes:
      - "Removal clears all of the collaborator's role assignments on the site, so they lose access."
      - "an owner can leave only after transferring ownership to another user"
      - "removal cannot be undone"
      - "Removal works only on existing collaborators; revoke and resend work only on pending invites."
      - "Collaborators are identified by account ID, not email."
      - "There is no endpoint to list a site's pending invites."
  - url: https://dev.wix.com/docs/api-reference/account-level/user-management/sites/site-invites/introduction
    quotes:
      - "provided the invite is still valid (i.e., it is not expired or previously been used)"
      - "Ignore the invite until it expires."
  - url: https://dev.wix.com/docs/overview/site-features-tools/secrets-manager
    quotes:
      - "Only collaborators with the Admin (Co-Owner) or Website Manager roles can view or manage secrets in the dashboard."
      - "its secrets transfer with it and the new owner can read and manage them"
  - url: https://dev.wix.com/docs/overview/auth-permissions/authentication-methods
    quotes:
      - "Account owners and co-owners can create keys."
order: 2
---

## Invite someone

1. Open the site's dashboard and go to **[[fact:wix#roles_path]]**.[^1]
2. Click **Invite People**.[^1]
3. Enter their email address. You can enter several at once if they get the same role.[^1]
4. Choose a [role](doc:wix/admin/roles).[^1]
5. Click **Send Invite**.[^1]

The person accepts from the email. They need a Wix account with that same address, and can create one as they accept.[^2] Ask which address they use for Wix before you send it, or they end up with a second account.

Each invitation can be used once and expires if ignored.[^4] The person joins the Roles & Permissions list after accepting.[^1]

## Remove someone

Find the person in the same list and remove them. That clears every role they had on this site,[^3] and only on this site. It cannot be undone,[^3] so to bring them back you send a new invitation.

An invitation nobody has accepted is a separate thing: cancel it, or it can still be used until it expires. Removing works only on people who have accepted.[^3]

The owner cannot leave without transferring the site first.[^3]

After removing someone with a high role, deal with what they could copy:

- A co-owner could create API keys.[^6] Delete those you do not recognize.
- A co-owner or Website Manager could read the values in the site's Secrets Manager.[^5] Replace them at the service each belongs to.

## Transfer the site to someone else

Only the owner can do this.[^2]

1. Open `https://manage.wix.com/dashboard/{siteId}/home?alwaysfs=TRUE&action=transfer` with the site's ID in place of `{siteId}`. The ID is in the address of the site's dashboard.[^2]
2. Enter the new owner's email.[^2]
3. Choose whether the plan and the domain move with the site.[^2]
4. To go on working on the site, check **Keep my role as Co-Owner of this site after the transfer**. Unchecked, you lose all access.[^2]

The new owner has three days to accept before the transfer expires.[^2]

Two costs to settle beforehand: some Premium subscriptions cannot move with a site (the transfer form says so), and your payment method never does, so the new owner pays the next renewal.[^2] The Secrets Manager does move, and the new owner can read what is in it.[^5] Remove any key that belongs to you first.

## Do it by API

Wix has endpoints to invite, resend, revoke and remove. They identify collaborators by account ID and not by email, and none of them lists pending invitations, so save each invitation's ID when you create it.[^3] Transfers have no public API.[^2]
