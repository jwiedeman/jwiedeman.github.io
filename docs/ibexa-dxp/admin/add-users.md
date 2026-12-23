---
title: Add and remove users
summary: Invite people to a user group under Admin → Users. When they leave, disable the account instead of deleting it.
status: proven
checked: 2026-12-22
sources:
  - url: https://doc.ibexa.co/projects/userguide/en/6.0/user_management/manage_users/
    quotes:
      - 'navigate to the user group, and click Invite members in the top right corner'
      - 'drag and drop to upload a .csv file with an email list'
      - 'Invited users then receive an email message with a registration link.'
      - 'Users in Cohesivo are treated the same way as other content items.'
      - 'content created by this user can be broken and the application can face malfunction'
      - 'new users created in this way are placed in the Guest accounts group'
  - url: https://doc.ibexa.co/en/6.0/users/invitations/
    quotes:
      - 'a user needs to have the user/invite permission added to their role'
      - 'You can limit the ability to invite other members to specific user groups'
      - 'Refresh resets the time limit and changes the hash in the invitation link.'
      - 'but sending them requires additional setup'
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/security/security_checklist/
    quotes:
      - 'The account invitation feature defaults to "P7D" (seven days).'
      - 'Any user leaving the organization must be disabled without delay.'
  - url: https://doc.ibexa.co/en/6.0/permissions/permission_overview/
    quotes:
      - "A new user doesn't have permissions for any part of the system, unless they're explicitly given access."
  - url: https://doc.ibexa.co/en/6.0/permissions/permission_use_cases/
    quotes:
      - 'Users are treated like other content, so to create and modify them, the user needs to have the same permissions as for managing other content items.'
      - 'grant the following policies to the Anonymous role'
  - url: https://doc.ibexa.co/en/6.0/users/update_basic_user_data/
    quotes:
      - 'php bin/console ibexa:user:update-user --disable <login>'
      - 'you may need to revoke user access by disabling the account when offboarding an employee'
      - 'php bin/console ibexa:user:update-user --enable <login>'
  - url: https://doc.ibexa.co/en/saas/ibexa_products/cohesivo_saas_guide/
    quotes:
      - 'Ibexa SSO provides preconfigured identity management and automatic user provisioning.'
      - 'provision the first account with administrator permissions during onboarding'
      - 'Your administrator can then create accounts'
      - 'no server or filesystem access'
order: 1
---

Accounts live in user groups, and the group normally supplies the permissions. An account in a group without a role can do nothing.[^4] So choose the group first, and check [which roles it has](doc:ibexa-dxp/admin/roles#assign-a-role).

## Invite people

1. Go to **Admin → Users** and open the user group.
2. Click **Invite members** in the top right corner.
3. Type the email addresses, or drop in a `.csv` file with a list of them.
4. Click **Send**.[^1]

Each person gets an email with a link and creates the account themselves.[^1] The link works for seven days by default.[^3] After that, refresh the invitation, which restarts the clock and makes a new link.[^2]

To invite, you need the `user/invite` permission. It can be limited to certain groups,[^2] which is a good idea: a team lead who may invite editors should not be able to invite administrators.

If no email arrives, ask a developer. Sending invitations needs setup in the project.[^2]

## Create an account directly

Users are stored as content items,[^1] so the back office creates and edits them like any other content. The same applies to permissions: whoever may create content in a user group can create accounts there.[^5] Watch for this when you give a role broad `content/create` rights.

## Let visitors register

The form is at `/register`. It works only if the Anonymous role has `user/register`, plus `content/create` limited to the User content type and the groups you choose.[^5] New accounts land in the group **Guest accounts**.[^1]

## When someone leaves

Disable the account the same day.[^3] On the server:

```bash
php bin/console ibexa:user:update-user --disable johndoe
```

`--enable` brings it back.[^6]

Do not delete the account. Ibexa warns that content created by that person can break and that the application may malfunction.[^1]

Disabling the account closes only the CMS. Hosting, code and support are separate. See [who can reach what](doc:ibexa-dxp/admin/access-overview).

## On Cohesivo SaaS

There is no command line. Ibexa sets up the first administrator, who then creates the other accounts. Sign-in runs through Ibexa's own single sign-on.[^7]
