---
title: Add and remove users
summary: 'Invite staff from the Staff section of Settings. The link lasts a week. When someone leaves, suspend them to keep their name on their posts.'
status: proven
checked: 2026-12-22
sources:
  - url: https://ghost.org/help/managing-your-team/
    quotes:
      - 'go to the Settings → General → Staff settings in the Ghost admin and click Invite people'
      - 'Editors can also invite new Contributors and Authors to the site.'
      - 'ensure your email config is set up correctly so that invitations are delivered successfully'
      - 'this can be managed by using the Role dropdown within the staff user''s profile'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/admin/src/settings/general/invite-user-modal.tsx
    quotes:
      - 'useState<RoleType>(''contributor'')'
      - 'let okLabel = ''Send invitation'';'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/models/invite.js
    quotes:
      - 'data.expires = moment().add(1, ''week'').valueOf();'
      - 'allowed = [''Author'', ''Contributor''];'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/admin/src/settings/general/users.tsx
    quotes:
      - 'Invite people </Button>'
      - 'let revokeActionLabel = ''Revoke'';'
      - 'let resendActionLabel = ''Resend'';'
      - '<TabsTrigger value="invited"> Invited'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/services/invites/invites.ts
    quotes:
      - 'return existingInvite.destroy(inviteOptions);'
  - url: https://ghost.org/pricing/
    quotes:
      - 'Contributors and Suspended users are always free, they won''t count towards your plan limits. 1 3 15 Unlimited'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/models/user.js
    quotes:
      - 'cannotChangeOwnRole'
      - 'if (roleId !== contextRoleId && editedUserId === context.user) {'
      - 'Trying to change the role of a contributor, who doesn''t count towards the limit, to any other role requires a limit check'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/admin/src/settings/general/user-detail-modal.tsx
    quotes:
      - 'This user will no longer be able to log in but their posts will be kept.'
      - 'deleted and all their posts will be automatically assigned to'
      - 'each post will be given an internal tag of'
      - '''Un-suspend user'' : ''Suspend user'''
  - url: https://ghost.org/help/managing-staff-user-profiles/
    quotes:
      - 'Suspended staff users retain their user profile and content attribution.'
      - 'Deleting a user is irreversible and will attribute all content authored by the deleted staff user to the owner user of the publication.'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/auth/session/index.ts
    quotes:
      - 'return models.User.findOne({ id, status: ''active'' }, { withRelated: [''roles''] });'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/auth/api-key/admin.ts
    quotes:
      - '{ id: apiKey.get(''user_id''), status: ''active'' },'
  - url: https://docs.ghost.org/staff
    quotes:
      - 'Public author archives are only generated for staff users who are assigned to published posts'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/models/relations/authors.js
    quotes:
      - 'swap out current author with the owner'
      - 'remove author as secondary author from any other posts'
order: 2
---

Staff are the people who log in to Ghost Admin. Readers who sign up are [members](doc:ghost/admin/access-overview), and you do not invite them here.

## Invite someone

1. Go to **[[fact:ghost#staff_path]]** and click **Invite people**.[^1] You need to be an Editor or higher. Editors can invite only Authors and Contributors.[^1]
2. Enter the email address and pick a [role](doc:ghost/admin/roles). Contributor is selected at first.[^2]
3. Click **Send invitation**.[^2]

The link works for one week.[^3] Until it is used, the person is listed under **Invited**, with **Resend** and **Revoke** buttons.[^4] Resending makes a new invitation and deletes the old one,[^5] so only the link in the latest email works.

If nothing arrives on a self-hosted site, the mail settings are the likely cause.[^1] See [Email from Ghost does not arrive](doc:ghost/troubleshoot/common-problems#email-from-ghost-does-not-arrive).

## Staff limits by plan

Ghost(Pro) allows [[fact:ghost#staff_limits]]. Contributors and suspended users are free and do not count.[^6] Making a Contributor an Author does use a seat, and Ghost refuses the change when the plan is full.[^7] Self-hosted Ghost has no plan and so no such limit.

## Change a role

Open the person in the Staff section and use the **Role** dropdown in their profile.[^1] You cannot change your own role,[^7] so an Administrator who should step down needs the Owner or another Administrator to do it.

## Remove someone

Open their profile and use the menu at the top right. There are two choices:

| | Suspend user | Delete user |
|---|---|---|
| Can log in | No[^8] | No |
| Byline on old posts | Stays[^9] | Changes to the Owner[^9] |
| Can be undone | Yes, with **Un-suspend user**[^8] | No[^9] |

**Suspend is the better default.** It takes effect at once, because Ghost checks on each request that the account is active,[^10] and the person's staff access token stops too.[^11]

Deleting makes the Owner the author of posts where the person was named first, and takes their name off posts they co-wrote.[^13] It marks all of these with an internal tag made from the person's profile address, such as `#jane`,[^8] so you can find them again and set another author. Their author page goes as well, since Ghost makes one only for staff with published posts.[^12] If the page has links from elsewhere, add a redirect.

Then deal with what the account does not control: [integration keys](doc:ghost/admin/access-overview#api-keys) the person could see, the server and database if you host yourself, and the Stripe, Mailgun and domain accounts.
