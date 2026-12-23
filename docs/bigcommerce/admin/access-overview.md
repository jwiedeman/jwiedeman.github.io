---
title: How access works
summary: Who can reach a BigCommerce store, through user accounts, API accounts, installed apps and file access, and where each one is controlled.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Users
    quotes:
      - 'A single user can have access to multiple BigCommerce stores'
      - 'To give an individual user WebDAV access, check the box marked Enable WebDAV.'
      - 'The Store Owner or Admin will need to create a user account on each store, using the same email address.'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/User-Permissions
    quotes:
      - 'The Store Owner or a System Admin can create or delete users and grant permissions from Settings › Users.'
      - 'Generate store-level API accounts in the control panel. Only the store owner can create and manage account-level API accounts.'
      - 'Access all marketplace apps installed on the store.'
      - 'This setting grants users individual access to third-party Single Click Apps'
      - 'Access Store Logs. Note that associated permissions, such as Manage Payments or Manage Orders, must be enabled to display more than basic log entries.'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Store-API-Accounts
    quotes:
      - 'Go to Settings › Store-level API accounts and click Create API Account.'
      - 'Go to Settings › Account-level API accounts.'
      - 'As long as an API account is active on your store, any app using its credentials can successfully make requests corresponding to the scopes enabled for the account.'
      - 'A maximum of 50 store-level accounts can be created per store.'
      - 'There is no way to return to this pop-up after you dismiss it.'
      - 'existing accounts cannot have their OAuth scopes updated'
      - 'Webhooks associated with an API account will be deleted when the account is deleted.'
      - 'a Stencil-CLI token used for theme customization'
      - 'account-level API accounts that function in all stores within your BigCommerce account'
  - url: https://docs.bigcommerce.com/developer/docs/overview/api-fundamentals/api-accounts
    quotes:
      - 'access tokens do not expire based on time and cannot be manually invalidated'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/User-Profile
    quotes:
      - 'By default, all users have the Email verification method enabled for two-factor authentication.'
      - 'you will need to re-verify a device once every 30 days'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Setting-Up-2FA
    quotes:
      - 'No, it must be set up by the individual user.'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Security-and-Privacy-Settings
    quotes:
      - 'The Control Panel Inactivity Timeout setting can be configured from 20 minutes to a maximum of two hours.'
  - url: https://support.bigcommerce.com/articles/Learning/Preparing-for-a-Theme-Change
    quotes:
      - 'In your Staff Action Log, you can view a report of when the designer logged in to their user account and what general actions they took in the control panel.'
      - 'What edits were made to your theme, scripts, or pages'
      - 'Which store settings were updated'
      - 'When the designer uses developer tools like the Stencil CLI'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Data-Solutions
    quotes:
      - 'The logs provide information on what change was made to the data solution (connection, disconnection, or script update), when the change was made, and which control panel user made it.'
order: 1
---

People and software reach a store in different ways, and each has its own switch. Closing a user account does not close the last two.

| Access | Controlled in |
|---|---|
| Control panel login | **[[fact:bigcommerce#users_path]]**, with a [role and permissions](doc:bigcommerce/admin/roles) [^2] |
| Store files over WebDAV | A checkbox on the user account [^1] |
| Installed apps | One app at a time under Single Click Apps, or all of them with the Launch applications permission [^2] |
| API access to one store, or to its themes with the Stencil CLI | **Settings > Store-level API accounts** [^3] |
| API access to every store in the account | **Settings > Account-level API accounts**,[^3] store owner only [^2] |

One login can serve several stores, but each store needs its own user account with the same email address.[^1] An agency person removed from one store can still be on another.

## API accounts outlive people

An API account is not tied to the person who made it. It works for anyone who holds the credentials, for as long as the account exists,[^3] and its token does not expire with time.[^4] When a developer leaves, ask which API accounts they had the keys to and replace those.

- The credentials are shown once. If they are lost, create a new account.[^3]
- Scopes cannot be changed later. A different scope also means a new account.[^3]
- Deleting an account also deletes its webhooks.[^3] Set them up under a new account first, or the integrations that rely on them stop hearing about orders.
- A store can have 50 store-level accounts.[^3] Give each integration its own, so you can cut one off without breaking the rest.

## Sign-in checks

Every user has two-factor authentication by email from the start. The code is asked for on a new device and again every 30 days.[^5] An authenticator app is safer, but each person has to set it up. The store owner cannot turn it on for them.[^6]

Idle users are logged out after a time you can set between 20 minutes and two hours.[^7]

## See who did what

The Staff Action Log shows when a user logged in and what they did in general terms, such as publishing a theme or editing a Script Manager script. It does not show what was changed inside the theme, script or page, which store settings were updated, or any use of the Stencil CLI.[^8] Analytics connections are logged in more detail: who connected, disconnected or updated GA4 or the Meta Pixel, and when.[^9] Keep your own copy of the theme if you need to compare versions.

Viewing the logs takes the Store Logs permission. Details stay blank for areas the viewer has no permission for.[^2]
