---
title: Add and remove users
summary: Create a user in Settings > Users, then on departure remove the account and the API keys, apps and file access that do not go with it.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Users
    quotes:
      - 'Only the store owner and users with the Add Users permission can create new user accounts.'
      - 'Click the Create a User Account button.'
      - 'set their user account status as active (default) or inactive'
      - 'Select a User Role for the user and toggle any desired permissions.'
      - 'The subject line of this email confirmation is "Confirm your BigCommerce account".'
      - 'they will instead receive an email to notify them that they''ve been added to this store'
      - 'They will sign in with their existing password.'
      - 'they can use the password reset link to create a password for the new user account'
      - 'you may need to use a different email address for their user account'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/User-Permissions
    quotes:
      - 'The Store Owner or a System Admin can create or delete users and grant permissions from Settings › Users.'
      - 'click the Action menu (⋯) for the desired user account, then select Edit'
      - 'Delete existing users Manage Users, Edit Users'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Account-Dashboard
    quotes:
      - 'Remove any unneeded permissions from the old owner''s user account or set it as Inactive.'
      - 'As the final step, contact our support team so that we can update the owner in our systems.'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Store-API-Accounts
    quotes:
      - 'As long as an API account is active on your store, any app using its credentials can successfully make requests'
      - 'Webhooks associated with the account will also be deleted.'
      - 'View, write, or delete information for users belonging to the account for Account level GraphQL.'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Logging-Into-Your-Store
    quotes:
      - 'another store user can create a new user account with your current email address'
      - 'However, if you are the store owner, you will need to contact our support team by phone.'
order: 2
---

## Add a user

You need to be the store owner or have the **Add Users** permission.[^1]

1. Go to **[[fact:bigcommerce#users_path]]** and click **Create a User Account**.
2. Enter the email address. Leave the status as active.
3. Choose a **User Role** and adjust the permissions.[^1] [Roles and permissions](doc:bigcommerce/admin/roles) says what to untick.
4. Save.

The person gets an email titled "Confirm your BigCommerce account" and sets their own password. If the address is already used on another BigCommerce store, the email only says they were added, and they sign in with the password they have.[^1]

If no email arrives, check the spam folder, then use the password reset link on the login page. If that fails too, BigCommerce suggests a different email address.[^1]

Give each person their own account. Shared logins send the sign-in code to one mailbox, and the action log cannot tell you who did what.

## Change someone's access

Open the action menu (⋯) beside the user in **[[fact:bigcommerce#users_path]]** and select **Edit**.[^2] The person has to [log out and back in](doc:bigcommerce/admin/roles#when-a-change-does-not-take-effect) before the change applies.

For someone on leave, or a contractor between projects, set the status to inactive instead of deleting the account.[^1]

## Remove a user

Delete the account in **[[fact:bigcommerce#users_path]]**. This takes the Delete Users, Edit Users and Manage Users permissions.[^2]

Then deal with what the account did not contain:

1. **API accounts.** Any key the person copied still works while its API account exists.[^4] Create a replacement, move the integration to it, then delete the old one. Its webhooks go with it,[^4] so set those up again under the new account.
2. **Other stores.** Each store has its own user list. Repeat the removal on every store they worked on.
3. **Outside services.** Remove them from the connected analytics, ad and app accounts, which have their own logins.

If you manage users across many stores, an account-level API account can be given the right to list and delete them through the GraphQL Account API.[^4]

## When the person is the store owner

[Transfer the ownership](doc:bigcommerce/admin/roles#the-store-owner) first. Then set the old owner to inactive or cut their permissions, and tell BigCommerce support, who update the owner in their own systems.[^3]

If the owner's mailbox is already gone, the transfer code cannot be read. An ordinary user can be given a new account by a colleague, but a store owner has to phone support.[^5]
