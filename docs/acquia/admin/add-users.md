---
title: Add and remove users
summary: Invite people to a team, not to the whole account. When someone leaves, deal with Acquia, SSH keys, Pipelines and Drupal separately.
status: proven
checked: 2026-12-30
sources:
  - url: https://docs.acquia.com/acquia-cloud-platform/managing-team-members
    quotes:
      - 'Acquia Support cannot add, remove, or modify user accounts on your behalf'
      - 'The user must accept the invitation.'
      - 'You can resend or cancel any pending invitations'
      - 'new user invitations consume one seat from your license count'
      - 'have any kind of autoresponder enabled'
      - 'Cloud Platform removes the team member from that team.'
      - 'Do not remove the Agent bot account.'
      - 'select Remove member'
      - 'which Cloud Platform grants to Team leads by default'
      - 'as a user with the Owner or Administrator role'
      - 'select Edit roles'
  - url: https://docs.acquia.com/acquia-cloud-platform/working-roles-and-permissions
    quotes:
      - 'A user can have different roles on different teams.'
      - 'You can’t edit the Administrator or Owner roles; those users always have all possible permissions.'
      - 'An Administrator has that role for the entire organization; it isn’t limited by membership on a team.'
  - url: https://docs.acquia.com/acquia-cloud-platform/adding-public-key-acquia-profile
    quotes:
      - 'Acquia supports only RSA user keys.'
      - 'Your SSH public key must be at least 4,096 bits in size.'
      - 'delay of approximately one minute'
      - 'Click Add SSH Key.'
  - url: https://docs.acquia.com/acquia-cloud-platform/known-issues-cloud-platform
    quotes:
      - 'The submitted SSH public key is already associated with another Cloud Platform user account.'
  - url: https://docs.acquia.com/acquia-cloud-platform/best-practices-team-member-departures
    quotes:
      - 'remove the employee from all teams'
      - 'performs jobs with the credentials of the user who first performs a Pipelines job for that subscription'
      - 'your Pipelines jobs may fail'
      - 'Change any administrative passwords to which the employee had access'
      - 'Review IP allowlists on firewalls'
      - 'a departing individual may commit code allowing continued access'
      - 'Click Users and SSH Keys.'
      - 'Acquia does not recommend deleting accounts as that can lead to data loss in Drupal.'
  - url: https://docs.acquia.com/acquia-cloud-platform/managing-user-access-federated-authentication
    quotes:
      - 'delete all outstanding invitations'
  - url: https://docs.acquia.com/source-cms/inviting-users
    quotes:
      - 'Click Invite Users to add a user.'
  - url: https://docs.acquia.com/acquia-cloud-platform/working-teams
    quotes:
      - 'a Team lead or an Administrator can add users to a team or remove users from a team'
  - url: https://www.openssh.com/txt/release-9.5
    quotes:
      - 'ssh-keygen(1): generate Ed25519 keys by default.'
order: 2
---

These steps give access to the hosting. An editor who only works on pages needs a [Drupal account](doc:drupal/admin/add-users) instead. [How access works](doc:acquia/admin/access-overview) explains the split.

Acquia Support will not add or remove people for you.[^1] By default a Team Lead can invite people to their team.[^1] Owners and Administrators have every permission across the organization, so they can invite to any team.[^2]

## Invite someone

1. Sign in to Cloud Platform and select **Manage**, then your organization.
2. Open **Team Management → Members** and click **Invite member**.
3. If you are an Owner or Administrator, choose **Team Member**. The other choice, **Administrator**, gives full control of the whole organization.
4. Enter the email address, choose the team, and choose one or more roles.
5. Click **Invite**. The person gets an email and has to accept.[^1]

An invitation that has not been accepted can be sent again or canceled from the same area. If you use Code Studio, each new invitation takes one of your paid seats.[^1]

Do not invite a shared mailbox with an automatic reply. Acquia warns that it can answer support tickets in an endless loop.[^1]

On Source CMS the button is **Invite Users**, on the **Users** tab of the Sites Dashboard.[^7]

## Let a developer connect with SSH

Each person adds their own key in their account settings, under **SSH Keys → Add SSH Key**. It must be an RSA key of at least 4,096 bits. Allow about a minute before the first connection.[^3] An Ed25519 key, which `ssh-keygen` has created by default since OpenSSH 9.5,[^9] will not work. Use `ssh-keygen -t rsa -b 4096`.

"Error: Key already in use" means the key belongs to another Acquia account.[^4] Make a new key for this one. Whether the key opens production depends on [the role](doc:acquia/admin/roles).

## Change or remove access

- To change a role, use **Edit roles** next to the person on the **Members** tab.[^1] Roles are per team, so check each team they are in.[^2]
- To remove someone from one team, click **Remove** on that team's line.[^1]
- To remove someone from several teams at once, use **Remove member** on the organization's card.[^1]

Acquia's removal steps ask for an Owner or Administrator.[^1] Its page on teams says a Team Lead can remove people too.[^8]

If you see an account named like `bot<id>@acquia.com`, leave it. It belongs to Acquia AI, which stops working properly without it. It has no access to your applications until an administrator gives it some.[^1]

## When someone leaves

1. If they are the Owner, [transfer ownership](doc:acquia/admin/access-overview#keep-the-owner-current) first.
2. Check Pipelines. It runs with the credentials of whoever ran the first job, so builds may fail once that person is gone.[^5] Have someone else's credentials in place before you remove them.
3. Remove them from every team,[^5] and cancel invitations still open in their name.[^6]
4. Open the environment's **Users and SSH Keys** page and look for entries that belong to them.[^5]
5. Change passwords they knew, such as shared administrator logins.[^5]
6. Block their account in Drupal, which Acquia does not do for you. Do not delete it, because that can remove content.[^5]
7. Look at their IP addresses in firewall and `.htaccess` allowlists, and, if they left on bad terms, at the code they committed recently.[^5]
