---
title: Add and remove users
summary: Create the account, put it in a group, and check your licenses, which limit how many people can be signed in at once.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.miva.com/mm5/merchant.mvc?Screen=PROD&Product_Code=users
    quotes:
      - 'Click Add User'
      - 'User May Create Additional Users'
      - 'Force Password Change at Next Login'
      - 'Optionally choose whether this account will expire'
      - 'Assign the user you created to the Group.'
      - 'Please note that these users exist in the admin interface and are not related to customer accounts'
  - url: https://docs.miva.com/developer/developer-resources/mmt-command-line/getting-started/credentials/
    quotes:
      - 'Settings > User Management > API Tokens'
      - 'The user must not be locked out, and its password can''t be expired or due to be changed.'
  - url: https://docs.miva.com/mm5/merchant.mvc?Screen=PROD&Product_Code=admin-user-lics
    quotes:
      - 'the number of admin users who can login at the same time (concurrently) is limited to'
      - 'Each Miva Merchant store that you own comes with a single concurrent license.'
      - 'a reserved license is assigned to a specific user account'
      - 'Both of these users have administrator rights, so they can close someone else''s session.'
      - 'You can buy additional concurrent licenses for a monthly fee'
      - 'Developer: A developer license can be used in any store, in any domain'
      - 'A developer license has a special key that expires on the last day of each month.'
      - 'The session used by a reserved license cannot be closed by an administrator.'
  - url: https://docs.miva.com/mm5/merchant.mvc?Screen=PROD&Product_Code=user-groups
    quotes:
      - 'all new administrator users created must have 2 factor enabled'
  - url: https://docs.miva.com/release-notes/miva10/miva-10-07-00-feature-list/
    quotes:
      - 'Administrators can now force another admin user''s 2-factor authentication to be reset. This will force them to set it up upon next login.'
      - 'Admin users can now reset their password via a forgot password link'
  - url: https://docs.miva.com/release-notes/miva10/miva-10-05-00-feature-list/
    quotes:
      - 'If a user with the Administrator privilege is created with an expiration date, that user can no longer self-extend or remove their expiration.'
      - 'Another Administrator user is now required to make such a change.'
  - url: https://docs.miva.com/developer/developer-resources/json-api/getting-started/create-api-token/
    quotes:
      - 'An API token identifies your integration to the store.'
      - 'Treat both like passwords.'
  - url: https://docs.miva.com/developer/developer-training/introduction-to-miva/architecture-ecosystem/
    quotes:
      - 'user permissions, are not isolated at the store level but are shared across the domain'
order: 2
---

Admin users are the people who run the store. They have nothing to do with customer accounts.[^1]

## Add someone

Miva's readable guide to this screen was written for version 9, so a label may have moved. The current docs put API tokens under **Settings → User Management**,[^2] so start there.

1. Open the list of users and click **Add User**.
2. Enter a user name and a temporary password, and turn on **Force Password Change at Next Login**.
3. Choose a license type, explained below.
4. Leave **Administrator** off unless the person needs every feature in every store.
5. Leave **User May Create Additional Users** off for most people.
6. For a contractor, set **Account Expires on**.
7. Save, then assign the user to a group.[^1] [Roles and permissions](doc:miva/admin/roles) lists what each group is for.

A new administrator must use two-factor authentication.[^4] Since version 10.05, an administrator created with an expiry date cannot extend it. Another administrator has to.[^6]

## Someone cannot sign in

Miva limits how many people can be signed in at the same time, not how many accounts you create.[^3]

| License | How it works |
|---|---|
| Concurrent | Taken from a shared pool. Each store comes with one, and more cost a monthly fee |
| Reserved | Belongs to one named user, who can sign in even when the pool is full |
| Developer | For people who build stores. Works in any store and sits outside the pool, but its key expires every month |

So a second person on a store with one license is turned away while the first is working. An administrator who meets that message can close the other session, unless it uses a reserved or developer license.[^3] The license page is also from version 9. Ask Miva how many licenses your contract includes.

For other sign-in trouble, version 10.07 added two ways out:[^5]

- **Forgotten password:** use the forgot password link on the sign-in page.
- **Lost phone:** an administrator can reset that user's two-factor setup. The person sets it up again at the next sign-in.

## When someone leaves

We found no public Miva page that describes deleting a user, so check the result on screen. Work through these:

1. Remove the account, or set it to expire. Users are shared by all the stores on a domain,[^8] so this is not a per-store job.
2. Look at **Settings → User Management → API Tokens**.[^2] A token identifies an integration, not a person,[^7] so it does not depend on the account you removed. Replace any token whose access token or signing key the person knew.
3. If they were a developer, their account may have held an SSH key. Those requests stop when the account is locked or its password has expired.[^2]
4. Remove them from the services around the store, such as [Google Tag Manager](doc:miva/with/google-tag-manager), the payment provider and the domain registrar.
