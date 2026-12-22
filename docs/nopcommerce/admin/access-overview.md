---
title: How access works
summary: Staff, vendors and shoppers are all customer records. Roles decide which of them can open the admin area and what they see there.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/customer-management/managing-customers.md
    quotes:
      - 'In nopCommerce, customers include all users, such as administrators, vendors, and buyers.'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/customer-management/access-control-list.md
    quotes:
      - 'go to **Configuration → Access control list**'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Security/DefaultPermissionConfigManager.cs
    quotes:
      - 'new ("Access admin area", StandardPermission.Security.ACCESS_ADMIN_PANEL, nameof(StandardPermission.Security), NopCustomerDefaults.AdministratorsRoleName, NopCustomerDefaults.VendorsRoleName)'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/vendor-management.md
    quotes:
      - 'Each vendor can be provided with administrator panel access to manage their products, review sales reports and order details regarding their products.'
      - 'Vendors can''t see each other''s activities.'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/developer/web-api/index.md
    quotes:
      - 'a special "Access Web API Backend" permission is required. By default, this permission is provided for the administrator role only.'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/getting-started/advanced-configuration/security-settings.md
    quotes:
      - 'In the **Admin area allowed IP** field, enter the IP addresses that are allowed to access the back end.'
      - 'Use commas between the IP addresses'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web.Framework/Mvc/Filters/ValidateIpAddressAttribute.cs
    quotes:
      - 'ipAddresses.Any(ip => ip.Equals(currentIp, StringComparison.InvariantCultureIgnoreCase))'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/getting-started/advanced-configuration/multi-factor-authentication.md
    quotes:
      - 'By default, the Google Authenticator plugin is not installed.'
      - 'Go to **Configuration → Authentication → Multi-factor authentication**.'
      - 'a customer should visit the **My account - Multi-factor authentication** page'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/customer-management/activity-log.md
    quotes:
      - 'go to **Customers → Activity log**'
order: 1
---

There is no separate list of staff users. Everyone with an account is a customer, administrators included.[^1] An account gets its rights from its customer roles, and each role is given permissions in one table under **Configuration → Access control list**.[^2]

So anyone's shopping account can become a staff account by adding a role, and it keeps its order history and address book. We suggest a separate account for admin work.

## Who can get in

| Way in | What controls it |
|---|---|
| Admin area | The permission **Access admin area**. By default the Administrators and Vendors roles have it[^3] |
| Vendor access | A vendor account sees its own products and orders, not those of other vendors[^4] |
| Web API for the admin area, if that plugin is installed | The permission **Access Web API Backend**, by default only for administrators[^5] |
| The server, its files and the database | Your hosting accounts. nopCommerce has no say over these |

The last row is easy to forget when someone leaves. Anyone who can write to the database can give an account the Administrators role.

## Protect the admin area

- **Limit it by address.** Under **Configuration → Settings → General settings**, the field **Admin area allowed IP** lists the addresses that may open it, separated by commas.[^6] Each entry is compared with the visitor's address as a whole,[^7] so ranges do not work. Add your own address first, or you lock yourself out.
- **Add a second factor.** The Google Authenticator plugin comes with nopCommerce but is not installed by default. After installing it, activate it under **Configuration → Authentication → Multi-factor authentication**. That only makes it available: each staff member then has to turn it on under **My account → Multi-factor authentication** in the store.[^8]
- **Look at who did what** under **Customers → Activity log**.[^9]

## Next

- [Roles and permissions](doc:nopcommerce/admin/roles): which permission opens what, and a role for a marketer or analyst.
- [Add and remove users](doc:nopcommerce/admin/add-users): the steps, and what to do when someone leaves.
