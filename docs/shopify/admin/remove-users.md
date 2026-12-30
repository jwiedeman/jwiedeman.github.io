---
title: Remove a user
summary: Suspend someone to block their access and keep their history, then close the other ways in that a user account does not cover.
status: proven
checked: 2026-12-22
sources:
  - url: https://changelog.shopify.com/posts/unified-pos-staff-management
    quotes:
      - "Staff management for your entire team—POS and admin users—is now unified in Settings > Users"
      - "Suspend or deactivate seasonal staff without deleting their accounts. When they return, reactivate them and keep their history"
  - url: https://changelog.shopify.com/posts/bulk-staff-setup-with-csv-import
    quotes:
      - "You can now create, suspend, and reactivate staff accounts in bulk by uploading a CSV file"
      - "go to Settings > Users > Import in Shopify Admin"
  - url: https://www.shopify.com/legal/terms
    quotes:
      - "Your Shopify Store can only be associated with one Store Owner"
      - "is responsible for the actions of others accessing the Account"
  - url: https://shopify.dev/docs/apps/build/authentication-authorization/legacy/admin-custom-apps
    quotes:
      - "It doesn't expire, so treat it like a password and keep it secret"
      - "go to Settings > Apps and sales channels > Develop apps"
      - "To generate a new access token, uninstall and reinstall the app from the Shopify admin"
      - "Your app's requests and webhooks are disrupted until you update your code with the new access token"
  - url: https://shopify.dev/docs/apps/build/authentication-authorization/access-tokens/offline-access-tokens
    quotes:
      - "A non-expiring token stays valid until the app is uninstalled or its credentials are revoked"
  - url: https://shopify.dev/docs/storefronts/themes/tools/collaborator-accounts
    quotes:
      - "The merchant can find this in their Shopify admin under Settings > Users > Security"
  - url: https://eva.guru/answers/how-do-i-remove-an-agencys-access-to-my-shopify-store/
    quotes:
      - "in the Collaborators section, click Generate new code. Shopify says old codes then stop working"
  - url: https://help.shopify.com/en/manual/your-account/users/manage-users
    quotes:
      - "Click Actions > Suspend."
      - "Click Actions > Reactivate, and then click Reactivate to confirm"
      - "To permanently remove the user from your store, click Actions > Remove."
      - "Click Remove to confirm."
      - "You can't undo this action."
      - "their cards are automatically locked and can't be used"
      - "their cards are automatically unlocked"
      - "their cards are automatically canceled and can't be used"
order: 5
---

Go to **[[fact:shopify#users_path]]** and select the person's name. Admin and point of sale users are in the same list.[^1] For an agency account, follow the [collaborator removal steps](doc:shopify/admin/collaborators).

| Goal | Action on the user page[^8] | Effect on active Shopify Credit secondary cards held by that user[^8] |
|---|---|---|
| Block access while you check dependencies | **Actions → Suspend**, then confirm | Cards lock |
| Bring a seasonal worker back with their history intact[^1] | **Actions → Reactivate**, then confirm | Cards unlock automatically |
| Permanently remove the user from the store | **Actions → Remove**, then **Remove** | Cards are canceled |

Removal cannot be undone.[^8] Before reactivating a user, check that they should regain access to any cards as well as the store.

To suspend many people at once, such as seasonal staff, upload a CSV file under **[[fact:shopify#users_path]] → Import**.[^2]

A store has exactly one store owner, who answers for what everybody else does in it.[^3] If the owner is the person leaving, transfer the store before you do anything else. For an agency, see [collaborators](doc:shopify/admin/collaborators#when-the-work-ends).

## What removing a user does not do

A user account is only one way into a store. Check the others the same day.

- **App tokens keep working.** The token of a custom app made in the admin does not expire.[^4] Other non-expiring app tokens last until the app is uninstalled or its credentials are revoked.[^5] If the person could have copied one, replace it. For a custom app made in the admin, that means uninstalling and reinstalling the app, which stops working until its code has the new token.[^4]
- **The collaborator code may be known.** Anyone with it can send you an access request. It is under **[[fact:shopify#users_path]] → Security**.[^6] **Generate new code** there makes the old one useless, according to the agency Eva.[^7]
- **Shared logins still work.** Change any password they knew, including those of the domain registrar and the email account behind the owner's login.
- **Other platforms are separate.** Remove them from analytics, ad accounts and the payment provider too.
- **Their code stays.** Read through theme code and custom pixels they added.

## Verify the handover

For each integration, record who can maintain it and the last successful run after the access change. For example, if the departing developer ran a nightly order export, compare the next file with a known order placed after the handover. An old file in the right folder can make a stopped export look healthy.

If the export fails, check which account runs the job, which app reads orders and which account writes the file. Restore only the missing access under the new maintainer.
