---
title: Add a user
summary: In Administration → System → Users, click Invite a new user, enter a username and email, pick a first website, and send the invite. The person starts with View and has 7 days to accept. Raise the role under Permissions.
status: proven
checked: 2026-12-22
sources:
  - url: https://matomo.org/faq/general/manage-users
    quotes:
      - 'In Matomo, navigate to Administration > System > Users.'
      - 'you can invite new users by clicking the Invite a New User button'
      - 'The invited user will receive an email to accept or decline the invite.'
      - 'If the user declines the invites, the user recorded will be removed from the database.'
      - 'The invites are valid for 7 days as default'
      - 'default_invite_user_token_expiry_days'
      - 'Click the envelope icon on the users table to resend the invite for a pending user.'
      - 'If you click Copy Invite Link, the invite link will be on your clipboard'
      - 'you can only see other users that currently have access to one of the websites you are an Admin of'
      - 'enter the user’s username or email address and click Add'
      - 'This will give the user the View role for the website currently selected'
      - 'use the Permissions tab in the User Edit Form'
      - 'To change the role for multiple websites, use a Bulk Action'
      - 'To change that website, use the dropdown in the table header'
      - 'As an Admin you cannot edit another user’s basic information (such as their email address or password)'
      - 'Once created, the form will change to the Edit User Form'
      - 'You can then apply additional Tag Manager capabilities if required.'
  - url: https://matomo.org/faq/cloud/how-to-invite-team-members-to-matomo-cloud/
    quotes:
      - 'Each user must have a unique email address.'
      - 'you can restrict user accounts to allowed email domains'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/UsersManager/Tasks.php
    quotes:
      - 'Expired invites will be removed after 3 days, so there''s a chance to resend an invite before it''s removed.'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/UsersManager/lang/en.json
    quotes:
      - 'Resending an invite is only allowed to the user who invited %s or any super user.'
  - url: https://matomo.org/faq/general/faq_69/
    quotes:
      - 'Assign users the ‘view’ or ‘write’ or ‘admin’ permission on the website(s) they have admin permissions for.'
  - url: https://matomo.org/faq/troubleshooting/troubleshoot-matomo-account-access-and-user-permissions/
    quotes:
      - 'Open the Superuser Access page.'
      - 'Read the potential risks before ticking the checkbox, Has Superuser Access.'
      - 'Follow the steps in this guide to reset the Superuser in the database.'
      - 'you will need to contact Matomo Support from a verified company domain'
  - url: https://matomo.org/pricing/
    quotes:
      - 'Unlimited users and hits'
      - 'Up to 4 users and up to 5M hits/month'
      - 'Team members 30'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/UsersManager/API.php
    quotes:
      - 'Initial site to grant `view` access to.'
      - 'inviteUser and // addUser checks'
      - 'granting anonymous view access, or granting the admin role to any user'
      - 'Capabilities can only be added on sites where the user already has a role.'
      - '$idSites = $this->getIdSitesCheckAdminAccess($idSites);'
order: 3
---

You need to be a Super User, or an Admin of the website you are giving access to.[^5]

1. Open [[fact:matomo#users_path]].[^1]
2. Click **Invite a new user**.[^1]
3. Enter a username and an email address no other user has. If your Super User has restricted accounts to certain email domains, the address must match one.[^2]
4. Choose the first website. The person gets View on it, whatever role you have in mind.[^8]
5. Click **Invite user**[^1] and confirm with your own password.[^8]
6. The form turns into the edit form. Under **Permissions**, set the [role](doc:matomo/admin/roles) you want, add other websites and, for people who work with tags, add Tag Manager capabilities.[^1]

The person receives an email, sets a password and accepts. A declined invitation deletes the pending user.[^1]

The free On-Premise edition has no user limit. Cloud's Business plan includes 30 users, and On-Premise plugin bundles start at 4.[^7]

## The invitation expired

Invitations last [[fact:matomo#invite_expiry]]. On-Premise, `default_invite_user_token_expiry_days` in the config file changes that.[^1] To send it again, click the envelope icon in the user list, or edit the user and choose **Copy invite link** to deliver it yourself.[^1] Only the person who sent the invitation or a Super User can do this.[^4]

Do it soon. A daily task deletes the pending account three days after the invitation expires, and then you have to start over.[^3]

## The user already exists

An Admin only sees users who already have access to one of their own sites, so an invitation can fail because the user already exists. Click **Add existing user**, enter the username or email, and click **Add**. The person gets View on the website currently selected; raise it from there.[^1]

## Change a role

1. In [[fact:matomo#users_path]], edit the user and open **Permissions**.[^1]
2. Change the role in the website's row, or tick several websites and use **Bulk actions**.[^1]
3. Confirm. Granting Admin also takes your own password.[^8]

To see everyone on one site instead, choose the website in the header of the user table. An Admin can change roles only on their own sites, and cannot change another user's email or password.[^1]

## Make someone a Super User

A Super User edits the other user, opens **Superuser Access**, reads the risks and ticks **Has Superuser Access**.[^6] Do this before the current Super User leaves. If nobody has Super User access any more, On-Premise owners can reset it in the database. On Cloud, contact Matomo support from an address at your company's domain.[^6]

## Agencies

Give each agency person their own login with Write or Admin on only the client's sites. A shared login hides who changed what.
