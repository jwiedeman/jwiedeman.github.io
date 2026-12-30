---
title: Roles and permissions
summary: Who can do what in the Shopify admin, how roles work, and what to give each kind of user.
status: proven
checked: 2026-12-22
sources:
  - url: https://changelog.shopify.com/posts/unified-pos-staff-management
    quotes:
      - "Create custom roles with the permission sets that make sense for your business"
      - "Give staff members as many roles as they need"
      - "Staff management for your entire team—POS and admin users—is now unified in Settings > Users"
      - "The ability to create, edit, or delete roles is now an organization-wide permission, not a shop-level one"
      - "Shopify Plus merchants can now grant POS staff access across multiple shops within their organization with a single user profile"
  - url: https://changelog.shopify.com/posts/new-and-updated-staff-permissions-for-payments-payouts-disputes-and-tax-documents
    quotes:
      - "Manage payments settings"
      - "Manage disputes"
      - "View payouts"
      - "View tax documents"
      - "assigned to a staff member's role in Settings → Users → Roles → Permissions"
  - url: https://www.shopify.com/legal/terms
    quotes:
      - "Your Shopify Store can only be associated with one Store Owner"
      - "is responsible for the actions of others accessing the Account"
      - "the Store Owner can set permissions and let other people work in their Account"
  - url: https://www.shopify.com/pricing
    quotes:
      - "Additional staff accounts 5 15 Unlimited"
      - "POS Pro Add on +$89/mo For physical storefronts Learn more Level up your stores with: Unlimited staff roles & permissions"
  - url: https://shopify.dev/docs/storefronts/themes/tools/collaborator-accounts
    quotes:
      - "it doesn't count toward the store's staff limit"
      - "The merchant sets the scope of your permissions"
  - url: https://shopify.dev/docs/apps/build/dev-dashboard/user-permissions
    quotes:
      - "To give a user in a merchant store access to the Dev Dashboard, assign them the App developer role"
  - url: https://shopify.dev/docs/apps/build/authentication-authorization/access-tokens/online-access-tokens
    quotes:
      - "the intersection of your app's scopes and that user's permissions"
      - "the user installing it must have every scope your app requires, or the installation fails"
      - "Offline access tokens: These are the default"
      - "cover the work your app does on its own authority"
order: 2
---

Access in Shopify comes from **roles**. A role is a named set of permissions. You can make your own, and give one person as many as they need.[^1] Roles are edited under **[[fact:shopify#users_path]] → Roles → Permissions**.[^2]

## Kinds of user

| User | How many | Can do |
|---|---|---|
| Store owner | One per store[^3] | Sets everyone else's permissions, and answers for what they do[^3] |
| Staff | None on Basic, [[fact:shopify#users_grow]] on Grow, [[fact:shopify#users_advanced]] on Advanced, no limit on Plus[^4] | What their roles allow |
| [Collaborator](doc:shopify/admin/collaborators) | Not counted toward the staff limit[^5] | What you approve. For agencies and freelancers |
| Point of sale staff | Unlimited staff roles and permissions with the POS Pro add-on[^4] | Sells in person. Managed in the same list as admin staff[^1] |

On Basic, do not share the owner's login to get around the limit. Nobody can tell afterwards who did what, and the owner is responsible either way.

A Plus organization with several stores has one more thing to check. For point of sale roles, creating, editing and deleting a role applies to the whole organization and not to one store.[^1] Give that permission only to someone who may change roles for every store.

## What to give people

This is our advice, not a Shopify list. Start from the job and add a permission when something is missing. Names in the admin change, so the table lists areas.

| Job | Needs | Leave out |
|---|---|---|
| Customer support | Orders, customers, view products | Settings, themes, finance |
| Products and stock | Products, inventory | Customers, settings |
| Marketing | Discounts, marketing, analytics, content | Orders, finance |
| Report reader | Analytics for the reports they use | Apps, customer events, themes |
| Tracking implementer | Customer events for a custom pixel, the relevant app for an integration, theme code for a theme script | Unrelated apps, customers, finance |
| Developer | Themes, apps | Customers, finance |
| Accountant | Orders, finance, reports | Themes, products |

For finance, Shopify has separate permissions called **Manage payments settings**, **Manage disputes**, **View payouts** and **View tax documents**.[^2] An accountant usually needs the last two and not the first.

A developer who builds apps for your store also needs the **App developer** role to open the Dev Dashboard.[^6]

## Check a role against a real task

Ask a report reader to find last week's sales by product. If a report is missing, record its name and the step that failed. Check whether the report lives in Shopify or in a separate app before expanding access. Then have the reader confirm they cannot edit a pixel or publish a theme. Stop at the permission check without saving changes.

## Permissions that reach further than they look

**Editing theme code** lets someone put any script on the storefront, including one that collects what customers type.

**Installing apps** can hand customer data to another company. A person's role does not always limit what an app shows them. By default an app works with its own access and not with the user's. Only an app that asks for tokens tied to the user is held to that person's permissions.[^7]

The stricter kind has a side effect: installing it fails if the person doing so lacks any permission the app needs.[^7] Let the owner install it.
