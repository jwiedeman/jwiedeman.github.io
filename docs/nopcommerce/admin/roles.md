---
title: 'Roles and access'
summary: 'Staff, vendors and shoppers are all customer records, and roles decide what each can open. How to build a staff role and protect the admin area.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/customer-management/managing-customers.md
    quotes:
      - 'In nopCommerce, customers include all users, such as administrators, vendors, and buyers.'
      - 'should have the "Registered" customer role among others'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/customer-management/access-control-list.md
    quotes:
      - 'go to **Configuration → Access control list**'
      - 'Click **Edit** and select the required roles beside the *Permission* items.'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Installation/InstallRequiredData.cs
    quotes:
      - 'SystemName = NopCustomerDefaults.AdministratorsRoleName'
      - 'SystemName = NopCustomerDefaults.RegisteredRoleName'
      - 'SystemName = NopCustomerDefaults.GuestsRoleName'
      - 'SystemName = NopCustomerDefaults.VendorsRoleName'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Misc.Forums/Services/ForumInstallService.cs
    quotes:
      - 'Name = "Forum Moderators"'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/customer-management/customer-roles.md
    quotes:
      - 'go to **Customers → Customer roles**'
      - 'Click **Add new** to add a new customer role.'
      - 'This setting shows whether this role is used in the code.'
      - 'tax exemption, free shipping, and more'
      - 'A customer is added to this customer role once this product is purchased (paid).'
      - 'In the case of refund or order cancellation, you must manually remove a customer from this role.'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Security/DefaultPermissionConfigManager.cs
    quotes:
      - 'new ("Access admin area", StandardPermission.Security.ACCESS_ADMIN_PANEL, nameof(StandardPermission.Security), NopCustomerDefaults.AdministratorsRoleName, NopCustomerDefaults.VendorsRoleName)'
      - '"Access admin area"'
      - '"Admin area. Orders. View"'
      - '"Admin area. Orders. Create, edit, delete"'
      - '"Admin area. Orders. Import and export"'
      - '"Admin area. Reports. Sales summary", Reports.SALES_SUMMARY, nameof(Reports), NopCustomerDefaults.AdministratorsRoleName)'
      - '"Admin area. Reports. Bestsellers"'
      - '"Admin area. Reports. Country sales"'
      - '"Admin area. Widgets. Manage"'
      - '"Admin area. Settings. Manage"'
      - '"Admin area. Plugins. Manage"'
      - '"Admin area. ACL. Manage"'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/vendor-management.md
    quotes:
      - 'Each vendor can be provided with administrator panel access to manage their products, review sales reports and order details regarding their products.'
      - "Vendors can't see each other's activities."
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/developer/web-api/index.md
    quotes:
      - 'a special "Access Web API Backend" permission is required. By default, this permission is provided for the administrator role only.'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web.Framework/Mvc/Filters/AuthorizeAdminAttribute.cs
    quotes:
      - 'if (!await _permissionService.AuthorizeAsync(StandardPermission.Security.ACCESS_ADMIN_PANEL))'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Security/PermissionService.cs
    quotes:
      - '//yes, we have such permission'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.GoogleAnalytics/Controllers/WidgetsGoogleAnalyticsController.cs
    quotes:
      - '[CheckPermission(StandardPermission.Configuration.MANAGE_WIDGETS)]'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/Areas/Admin/Controllers/SettingController.cs
    quotes:
      - '[CheckPermission(StandardPermission.Configuration.MANAGE_SETTINGS)] public virtual async Task<IActionResult> GeneralCommon()'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/developer/tutorials/permissions.md
    quotes:
      - 'in nopCommerce 4.80 and above'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-4.70.0/src/Libraries/Nop.Services/Security/StandardPermissionProvider.cs
    quotes:
      - 'Name = "Admin area. Manage Orders"'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Core/Domain/Security/PermissionRecordCustomerRoleMapping.cs
    quotes:
      - 'public int PermissionRecordId { get; set; }'
      - 'public int CustomerRoleId { get; set; }'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/getting-started/advanced-configuration/plugins-in-nopcommerce.md
    quotes:
      - 'From the **Limited to customer roles** dropdown list, choose roles you want to be able to use this plugin.'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.GoogleAnalytics/EventConsumer.cs
    quotes:
      - 'return await _widgetPluginManager.IsPluginActiveAsync(GoogleAnalyticsDefaults.SystemName);'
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

So a shopping account becomes a staff account when you add a role, and it keeps its order history and address book. We suggest a separate account for admin work.

A new store has four roles that the code depends on: **Administrators**, **Registered**, **Guests** and **Vendors**.[^3] The Forums plugin adds a fifth, **Forum Moderators**.[^4] The code uses the roles marked **Is system role**.[^5] Roles also serve shoppers, with free shipping or a tax exemption,[^5] so give staff roles a clear name, such as "Staff: reports".

## Who can get in

| Way in | What controls it |
|---|---|
| Admin area | The permission **Access admin area**. By default the Administrators and Vendors roles have it[^6] |
| Vendor access | A vendor account sees its own products and orders, not those of other vendors[^7] |
| Web API for the admin area, if that plugin is installed | The permission **Access Web API Backend**, by default only for administrators[^8] |
| The server, its files and the database | Your hosting accounts. nopCommerce has no say over these |

The last row is easy to forget when someone leaves. Anyone who can write to the database can give an account the Administrators role.

## Make a role for staff

1. Go to **Customers → Customer roles**, click **Add new**, name the role and save it.[^5]
2. Go to **Configuration → Access control list**. Click **Edit** beside each permission and select your role.[^2]
3. Always include **Access admin area**. Without it the other admin permissions have no effect.[^9]
4. Give the person both the new role and **Registered**. An account without Registered cannot sign in.[^1]

Permissions only add up. If any of the person's roles has a permission, they have it,[^10] and no role can take one away. A role that seems to allow too much is usually combined with another one.

## Which permissions to tick

Names as in 5.00.2:[^6]

| Person | Permissions, besides Access admin area |
|---|---|
| Analyst who reads sales reports | Admin area. Reports. Sales summary, Country sales, Bestsellers and the other Reports lines you want |
| Someone who checks orders but changes nothing | Admin area. Orders. View |
| Marketer who configures the bundled tracking plugins, once an administrator has installed them | Admin area. Widgets. Manage |
| Someone who pastes scripts | Admin area. Settings. Manage |

The bundled Google Analytics plugin's settings page asks for the widget permission.[^11] The [custom HTML fields](doc:nopcommerce/setup/add-scripts) ask for the settings permission,[^12] and that one opens many other store settings too. It also lets a person run any script on the checkout page. Consider pasting scripts for them instead.

Treat these as administrator rights in practice: **Admin area. Plugins. Manage** and **Admin area. ACL. Manage**.[^6] A person with the first can install code on the server.

The code behind permissions changed in version 4.80,[^13] and so did the names. Guides for older versions, and parts of nopCommerce's own documentation, still use names such as "Manage Orders".[^14]

## Limits of roles

- **A role applies to all stores.** The access control list links a permission to a role, with no field for a store.[^15] You cannot make someone administrator of one store in a multi-store installation. A [vendor user](doc:nopcommerce/admin/add-users#add-a-vendor-user), tied to one vendor's products, is the exception.
- **Roles gained by buying stay.** A role can be given to customers who buy a product. After a refund you remove it by hand.[^5]
- **Plugins can be limited to roles.** On the plugin's edit window, **Limited to customer roles** decides who can use it.[^16] For a tracking plugin, that also decides on whose pages its script appears. The server events of the bundled Google Analytics plugin ignore this limit.[^17]

## Protect the admin area

- **Limit it by address.** Under **Configuration → Settings → General settings**, the field **Admin area allowed IP** lists the addresses that may open it, separated by commas.[^18] Each entry is compared with the visitor's address as a whole,[^19] so ranges do not work. Add your own address first, or you lock yourself out.
- **Add a second factor.** The Google Authenticator plugin comes with nopCommerce but is not installed by default. After installing it, activate it under **Configuration → Authentication → Multi-factor authentication**. Each staff member then has to turn it on under **My account → Multi-factor authentication** in the store.[^20]
- **Look at who did what** under **Customers → Activity log**.[^21]
