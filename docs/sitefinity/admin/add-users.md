---
title: Add and remove users
summary: Create accounts at Administration → Users, tick back-end access and pick roles; to remove someone, sign them out, then delete them or take away access.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.progress.com/documentation/sitefinity-cms/administration-create-and-delete-users
    quotes:
      - 'on Users page, click Create a user in the toolbar of the page'
      - 'select This user can access site backend checkbox'
      - 'In Roles checkboxes list, select the roles which you want to assign to the new user.'
      - 'Sitefinity CMS passwords must be at least 7 characters long'
      - 'The username, password, and email fields are always present and required.'
      - 'Select one or more users and click Delete button.'
      - 'This dropdown box appears only if you have more than one created membership provider.'
  - url: https://www.progress.com/documentation/sitefinity-cms/overview-users
    quotes:
      - 'click Administration » Users'
      - 'Only a user with the Manage Users permission can manage users.'
      - 'You can also see when a user was registered in Sitefinity CMS and when they last logged in.'
  - url: https://www.progress.com/documentation/sitefinity-cms/administration-modify-users
    quotes:
      - 'Non-administrator users can only create and manage users that have equivalent to their roles.'
      - 'In the right side of the page, click Force logout link.'
      - 'The link appears only if a user is logged in.'
      - 'Define whether the user can access the site backend.'
      - 'Non-administrator users need Manage Users and Manage Roles permissions'
  - url: https://www.progress.com/documentation/sitefinity-cms/administration-set-password-requirements
    quotes:
      - 'In left menu click Security » Membership Providers.'
      - 'minRequiredPasswordLength'
      - 'By default, password recovery is disabled.'
      - 'if you do not set it, password recovery will not work'
      - 'To enable Sitefinity CMS to send e-mails, you must have configured the SMTP settings.'
  - url: https://www.progress.com/documentation/sitefinity-cms/license-information
    quotes:
      - 'The maximum number of concurrent backend (content creators, editors, administrators, etc.) users permitted by your license type'
      - 'navigate to Administration » Version & Licensing'
  - url: https://www.progress.com/documentation/sitefinity-cms/overview-roles
    quotes:
      - 'Delete the last user in the Administrators role.'
  - url: https://www.progress.com/documentation/sitefinity-cms/site-specific-users
    quotes:
      - 'By default, the user groups are disabled, and all user accounts can interact with all sites.'
      - 'the administrators that belong to one of the groups can create other administrator accounts in the other user groups that the site uses'
      - 'User groups are not a strict security boundary.'
      - 'To avoid this, use only one user group per site.'
      - 'Authentication with separate User groups is not working when your site has subfolders'
  - url: https://www.progress.com/documentation/sitefinity-cms/enable-user-groups
    quotes:
      - 'Navigate to Administration » Settings » Advanced » Security » Users per site.'
      - 'Select Allow separate users per site.'
      - 'If you do not use Sitefinity CMS Enterprise license, the checkbox is visible, but inactive.'
      - 'Restart your Sitefinity CMS instance.'
      - 'All current users belong to the Default user group and have access to all existing sites.'
  - url: https://www.progress.com/documentation/sitefinity-cms/administration-configure-external-identity-providers
    quotes:
      - 'You can also extend Sitefinity CMS to support any OpenId Connect external provider.'
      - 'ADFS (Active Directory Federation Services)'
      - 'Windows authentication (based on LDAP)'
      - 'External authentication with Google is not supported for Google APIs created after the Google+ deprecation of March 2019.'
  - url: https://www.progress.com/documentation/sitefinity-cms/associate-sitefinity-cms-roles-to-external-claims
    quotes:
      - 'expand Authentication » RelyingParty and click Claims to roles mappings'
      - 'For example, enter BackendUsers , Administrators'
      - 'all users that acquire the role in ADFS will be automatically assigned to the mapped role in Sitefinity CMS'
  - url: https://www.progress.com/documentation/sitefinity-cms/insight/manage-users-in-data-centers-and-accounts
    quotes:
      - 'You can administer and manage all data centers and users in a particular account.'
  - url: https://www.progress.com/documentation/sitefinity-cms/create-and-edit-user-groups
    quotes:
      - 'You can create a user group while you are creating a new site or editing an existing one.'
      - 'Click Change user group » Create user group.'
order: 2
---

Users live at **Administration → Users**. You need to be an administrator or have the **Manage Users** permission, plus **Manage Roles** to set roles.[^2][^3] People who are not administrators can only manage accounts at their own level.[^3]

## Add a user

1. At **Administration → Users**, click **Create a user**.[^1]
2. If a list of membership providers appears, choose where the account belongs. It shows only when there is more than one.
3. Fill in the username, password and email, which are always required.
4. Select **This user can access site backend** if the person will edit content or settings. Leave it clear for a site member.
5. Select one or more [roles](doc:sitefinity/admin/roles).
6. Click **Create this user**.

Passwords need at least seven characters by default.[^1] That is weak for a CMS login. Raise `minRequiredPasswordLength` at **Administration → Settings → Advanced → Security → Membership Providers**, under the provider's **Parameters**, then restart the application.[^4] Self-service password recovery is off until you turn it on and set a sender address there. It also needs working SMTP settings.[^4]

Your license limits how many people can use the back end at once, not how many accounts exist. The number is at **Administration → Version & Licensing**.[^5]

## Remove a user

1. Open the user at **Administration → Users** and click **Force logout**. The link appears only while they are signed in.[^3]
2. Go back to the list, select the user and click **Delete**.[^1]

To keep the account, open it and clear its back-end access and roles instead.[^3] You cannot delete the last administrator.[^6]

Progress's page on deleting users does not say what happens to the person's name on content they wrote.[^1] If that record matters, take away access and keep the account.

Two other places to check:

- **Sitefinity Insight** has its own users and accounts.[^11] Removing someone from the CMS does not remove them there.
- **External sign-in.** If people sign in through a company directory, close the account there too.

The Users page shows when each person last signed in,[^2] which makes a regular clean-up quick.

## Limit a user to some sites

By default every account works with every site on the installation.[^7] **User groups** change that, but need an Enterprise license:[^8]

1. Go to **Administration → Settings → Advanced → Security → Users per site** and select **Allow separate users per site**.
2. Save, then restart Sitefinity.
3. Edit each site and choose or create its group with **Change user group**.[^12] Existing accounts stay in the **Default** group, which can reach all current sites.

Use one group per site. Where a site uses two, an administrator from one can create administrators in the other, including full administrators if that is the Default group.[^7] User groups also fail on sites that are subfolders of one domain, such as `example.com/eu`.[^7]

Without that license, use [permissions](doc:sitefinity/admin/roles#several-sites-on-one-installation).

## Company sign-in

Sitefinity supports Windows authentication, ADFS and several social logins, and can be extended to any OpenID Connect provider. The built-in Google sign-in does not work with Google APIs created after March 2019.[^9]

Roles can follow the directory. At **Administration → Settings → Advanced → Authentication → RelyingParty → Claims to roles mappings**, map a claim from the provider to one or more Sitefinity roles, then restart. Anyone who gets that role in the directory gets it in Sitefinity.[^10] Include **BackendUsers** in the mapping for people who need the back end.
