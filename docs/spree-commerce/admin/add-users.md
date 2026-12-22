---
title: Add and remove users
summary: "Invite a teammate from Settings → Staff, or create the first admin from the command line. Removing someone from staff leaves their account and any API keys in place."
status: proven
checked: 2026-12-22
sources:
  - url: https://spreecommerce.org/docs/user/settings/staff
    quotes:
      - 'navigate to Settings → Staff, under the Users & permissions group'
      - 'Click Invite teammate.'
      - 'Enter their work email address.'
      - 'Click Send invitation.'
      - 'The invitation then works for another two weeks, but never more than 30 days after it was first sent.'
      - 'Copy invitation link'
      - 'to give somebody a second role, invite them first and edit them afterwards'
      - 'Open the row actions and choose Remove from staff.'
  - url: https://spreecommerce.org/docs/developer/core-concepts/staff-roles
    quotes:
      - 'spree user create'
      - 'The created user gets the admin role on the default store.'
      - 'Expiration date (default: 2 weeks)'
      - 'deactivate their account rather than deleting it'
      - 'admin_user.deactivate!'
      - 'Deactivating ends every session the account holds.'
      - 'Secret API keys belong to the store rather than the person who created them, so deactivation leaves them working.'
      - 'Navigate to Settings → Users'
      - 'If they already have an account, they log in to accept.'
  - url: https://raw.githubusercontent.com/spree/spree/main/spree/api/app/controllers/spree/api/v3/admin/admin_users_controller.rb
    quotes:
      - 'Removes role assignments for the current store rather than deleting'
      - 'the account globally, and revokes their pending invitations here.'
      - 'The user keeps access to any other stores.'
  - url: https://raw.githubusercontent.com/spree/spree/main/spree/core/app/models/spree/invitation.rb
    quotes:
      - 'The token is rotated first, so a link that leaked with the earlier email'
      - 'Resends the invitation email if the invitation is pending and not expired.'
  - url: https://spreecommerce.org/docs/v5/user/settings/users
    quotes:
      - 'It’s not possible to outright delete a user, but you can block their access by removing their role in the edit form shown above.'
      - 'click ‘Send Invitation’ in the top right corner'
      - 'Set an invitation expiry date'
  - url: https://spreecommerce.org/docs/developer/providers/sso
    quotes:
      - 'Any OpenID Connect issuer works.'
  - url: https://spreecommerce.org/docs/user/settings/api-keys
    quotes:
      - 'The list shows when each key was last used'
      - 'Revoke a key and every call made with it is refused immediately.'
order: 2
---

This page is about staff, the people who use the dashboard. For what each of them can do, see [roles and permissions](doc:spree-commerce/admin/roles).

## Invite someone

1. Open **Settings → Staff**, under **Users & permissions**.
2. Click **Invite teammate**.
3. Enter their work email address and choose a **Role**.
4. Click **Send invitation**.

These are the steps in the current user guide.[^1] Spree's developer guide still says **Settings → Users** and **Invite User**.[^2]

An invitation carries one role. To give a second, wait until the person has joined, then edit them.[^1]

The link works for two weeks.[^2] **Resend** gives it two more, up to 30 days after the first email.[^1] Resending also replaces the link, so the one in the old email stops working. An invitation that has already expired cannot be resent; send a new one.[^4] If the email does not arrive, use **Copy invitation link** in the row's menu.[^1]

## Create the first admin

With nobody to send an invitation, use the Spree CLI in the project:

```bash
spree user create
```

It asks for an email and password, and gives the account the `admin` role on the default store.[^2] That is full access, so invite everybody else from the dashboard instead.

## Remove someone

Open the menu on their row and choose **Remove from staff**.[^1]

That takes away their roles in this store and cancels their pending invitations. It does not delete the account, and they keep any access they have to other stores in the same installation.[^3]

To shut the account down everywhere, a developer deactivates it from the Rails console:

```ruby
admin_user = Spree.admin_user_class.find_by!(email: 'ada@example.com')
admin_user.deactivate!
```

Deactivating ends every session and blocks sign-in, while past records keep the person's name. Spree recommends it over deleting.[^2] The sample is from Spree's documentation; we have not run it.

**Neither step touches API keys.** Secret keys belong to the store, not to the person who made them, and they keep working.[^2] Open **Settings → API keys**, use the last-used date to see which are live, and revoke any the person could have copied.[^7] Create the replacement first if an integration depends on one.

## Use your company login

Spree 6 can sign staff in through any OpenID Connect provider.[^6]

## Spree 5

The Rails admin has a **Users** tab with **Send Invitation**, where you also set the expiry date. Users cannot be deleted there. To block one, edit them and remove their role.[^5]
