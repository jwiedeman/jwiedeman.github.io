---
title: How access works
summary: One owner, invited staff with section permissions, and apps with API tokens. Removing a person does not cancel the tokens they copied.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.ecwid.com/blog/how-to-manage-staff-accounts.html
    quotes:
      - "as the store owner, only you can view, add, and remove staff members, grant permissions, see billing information, and change the store’s subscription"
      - "you can combine the permissions as you like"
  - url: https://docs.ecwid.com/api-reference/rest-api/staff-accounts/get-staff-account-scopes.md
    quotes:
      - "Full Ecwid admin access including the"
  - url: https://docs.ecwid.com/develop-apps/app-settings.md
    quotes:
      - "non-expiring authorization keys for REST API requests"
      - "is only limited by the app permissions, so it must not be used in the publically available code"
      - "Change order details, update order statuses, and delete orders."
  - url: https://docs.ecwid.com/get-started/add-more-features-to-your-custom-app.md
    quotes:
      - "Update token values on your end as old access tokens become unusable after that"
      - "find your custom app and click Uninstall"
      - "to get new tokens"
  - url: https://retail-support.lightspeedhq.com/hc/en-us/articles/8808591335579-Managing-employee-access-for-Retail-POS-R-Series-and-eCom-E-Series
    quotes:
      - "Use the Role dropdown to select a role that has eCom permissions enabled."
      - "If you want to give an employee access to your online store only, create an employee profile in your eCom dashboard."
      - "Navigate to Settings > Employee Setup."
order: 1
---

A store has one owner. Only the owner can see billing, change the plan, and add or remove staff.[^1] Everyone else is a staff member with a set of [permissions](doc:ecwid/admin/roles), or an app with an API token.

| Who | Gets in with | Limited by |
|---|---|---|
| Owner | Their own Ecwid login | Nothing |
| Staff member | Their own login, after an [invitation](doc:ecwid/admin/add-users) | The permissions the owner ticked |
| App | An access token | The access scopes given to the app[^3] |

If the agency or developer who built the store is the owner, the business cannot see its own bill or remove anybody. Settle who holds the owner login before launch.

## Tokens outlive people

A staff member with the store settings permission can open the page where custom apps are managed.[^2] Each app there has a secret token, which never expires and is limited only by the app's permissions.[^3] It belongs to the app, not to the person, so somebody who copied one can keep using it after you remove their account. Custom apps can read and change orders by default.[^3]

When a person with that permission leaves:

1. [Remove their staff account](doc:ecwid/admin/add-users#remove-someone).
2. Find out which custom apps are in use and who runs them.
3. Uninstall each custom app under **My apps**, then install it again from its page in `#develop-apps`. This is how Ecwid issues new tokens, and the old ones stop working.[^4]
4. Put the new token in every system that used the old one. Those integrations fail until you do.

Ecwid describes step 3 for apps whose scopes have changed.[^4] We have not tested it as a way to shut someone out, so try the old token afterward.

## Stores run through Lightspeed Retail POS

With Retail POS (R-Series), there are two routes. An employee who needs both systems gets a Retail POS role with the eCom permission, under **Settings → Employee Setup**. An employee who needs only the online store gets a staff account in the eCom dashboard.[^5] When somebody leaves, check both places.
