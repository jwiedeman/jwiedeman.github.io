---
title: Give an agency access
summary: Collaborator accounts let an agency or freelancer into a store without using a staff place. They send a request, and you decide what they can reach.
status: proven
checked: 2026-12-22
sources:
  - url: https://shopify.dev/docs/storefronts/themes/tools/collaborator-accounts
    quotes:
      - "it doesn't count toward the store's staff limit"
      - "A Shopify Partner account."
      - "send them the Help Center page on collaborator accounts"
      - "Enter the store's permanent myshopify.com URL. Custom or secondary domains aren't supported"
      - "The merchant can find this in their Shopify admin under Settings > Users > Security"
      - "Enter the merchant's 4-digit collaborator request code"
      - "The merchant receives a request to grant your organization collaborator access"
      - "you can request collaborator access without a collaborator request code"
      - "A store can have a maximum of two pending collaborator requests at a time"
      - "If a staff member on the store uses your organization's partner business email, then your request fails"
      - "The merchant sets the scope of your permissions"
      - "You can't transfer a collaboration store. If the merchant wants to hand off store ownership, that's a separate process they initiate"
      - "Collaborator access expires when nobody from your organization logs into the store for 90 days"
      - "This removes your whole organization's access to the store, not only your own"
      - "On the store page, the same action is End collaboration"
      - "Refer to the Help Center's collaborator FAQs for how a merchant can recover a rejected request"
      - "requesting access again fails with an error saying the request was declined"
      - "Select Re-request access."
      - "Select Request store access."
      - "A verified identity, if Shopify asks you for one"
  - url: https://shopify.dev/docs/apps/build/dev-dashboard/user-permissions
    quotes:
      - "Collaborator access to a merchant's store doesn't make you a user of the merchant's organization"
      - "ask the merchant to assign you the App developer role"
  - url: https://eva.guru/answers/how-do-i-remove-an-agencys-access-to-my-shopify-store/
    quotes:
      - "In an organization, click Actions > Remove. Outside an organization, use the Remove collaborator account section"
      - "Shopify says this cannot be undone"
      - "Shopify says old codes then stop working"
      - "the collaborator needs to resend their collaborator request"
order: 4
---

The agency sends the request, not you. They need a Shopify Partner account and a 4-digit code from your store. A collaborator does not count toward your staff limit.[^1]

## Let them in

1. Go to **[[fact:shopify#users_path]] → Security** and copy the 4-digit collaborator request code.[^1]
2. Send it to the agency, with your `myshopify.com` address and a list of what they need to work on. The request form does not accept a custom domain.[^1]
3. In their Dev Dashboard they open **Stores → Request store access**, enter both, choose the permissions they want and send the request.[^1]
4. You receive the request in Shopify. Compare the permissions with your list, and approve only what the work needs.

You set the scope, and they reach only the parts of the store you grant.[^1] It is a working login to your live store, so grant customer data and settings only if the job needs them.

Do not approve a request you did not expect, even if it names an agency you know. Contact them first. The code is not a complete barrier: a company whose app is already installed on your store can send a request without it.[^1]

## If the request does not arrive

| Cause | Fix |
|---|---|
| Two requests are already waiting. That is the most a store can have, counting all agencies | Approve or decline one |
| Someone on your staff list uses the agency's partner email address | The store owner removes that account |
| You declined an earlier request from them | They cannot clear that themselves. Shopify's help center explains how you can recover it |
| Shopify asked the agency to verify its identity | They finish that first |

All four come from Shopify's guide for partners.[^1]

## When the work ends

Access expires when nobody from the agency has logged in for [[fact:shopify#collaborator_expiry]].[^1] One login resets that, so do not rely on it for someone you no longer work with.

The agency can end it: **End collaboration** on the store's page in their Dev Dashboard removes the whole agency, not only one person.[^1] If access expired while you still need them, they choose **Re-request access** and you approve again.[^1]

You can also end it yourself. These steps come from Eva, a commerce agency that cites Shopify's help center:[^3]

1. Go to **[[fact:shopify#users_path]]** and open the collaborator.
2. Click **Actions → Remove**. If your store is not part of an organization, use **Remove** in the **Remove collaborator account** section instead.
3. Under **[[fact:shopify#users_path]] → Security**, click **Generate new code**. The old code stops working.

Removal cannot be undone. To come back, the agency has to send a new request.

Ending access leaves the agency's changes in place. Before a planned handover, ask the agency to list each app, pixel and theme edit, where it sends data and who can change it. For a purchase pixel, get the destination account and pixel ID. Have someone on the store team sign in with their own account and find that exact ID.

If the agency also had direct access to an ad account or analytics property, review those memberships separately. Use the [offboarding checklist](doc:shopify/admin/remove-users) for shared credentials and app access.

## What a collaborator cannot do

- Transfer the store to someone else. Only you can start that.[^1]
- Use your organization's Dev Dashboard. If they have to manage your own apps there, give them the **App developer** role as a user.[^2]
