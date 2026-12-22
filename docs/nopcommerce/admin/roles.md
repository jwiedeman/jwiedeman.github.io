---
title: Roles and permissions
summary: Four roles are built in. For staff who should not be administrators, create a role and tick its permissions in the access control list.
status: proven
checked: 2026-12-22
sources:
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
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/customer-management/access-control-list.md
    quotes:
      - 'go to **Configuration → Access control list**'
      - 'Click **Edit** and select the required roles beside the *Permission* items.'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/customer-management/managing-customers.md
    quotes:
      - 'should have the "Registered" customer role among others'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Security/PermissionService.cs
    quotes:
      - '//yes, we have such permission'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Security/DefaultPermissionConfigManager.cs
    quotes:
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
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.GoogleAnalytics/Controllers/WidgetsGoogleAnalyticsController.cs
    quotes:
      - '[CheckPermission(StandardPermission.Configuration.MANAGE_WIDGETS)]'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/Areas/Admin/Controllers/SettingController.cs
    quotes:
      - '[CheckPermission(StandardPermission.Configuration.MANAGE_SETTINGS)] public virtual async Task<IActionResult> GeneralCommon()'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/getting-started/advanced-configuration/plugins-in-nopcommerce.md
    quotes:
      - 'From the **Limited to customer roles** dropdown list, choose roles you want to be able to use this plugin.'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/developer/tutorials/permissions.md
    quotes:
      - 'in nopCommerce 4.80 and above'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web.Framework/Mvc/Filters/AuthorizeAdminAttribute.cs
    quotes:
      - 'if (!await _permissionService.AuthorizeAsync(StandardPermission.Security.ACCESS_ADMIN_PANEL))'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Core/Domain/Security/PermissionRecordCustomerRoleMapping.cs
    quotes:
      - 'public int PermissionRecordId { get; set; }'
      - 'public int CustomerRoleId { get; set; }'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.GoogleAnalytics/EventConsumer.cs
    quotes:
      - 'return await _widgetPluginManager.IsPluginActiveAsync(GoogleAnalyticsDefaults.SystemName);'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-4.70.0/src/Libraries/Nop.Services/Security/StandardPermissionProvider.cs
    quotes:
      - 'Name = "Admin area. Manage Orders"'
order: 3
---

A new store has four roles that the code depends on: **Administrators**, **Registered**, **Guests** and **Vendors**.[^1] The Forums plugin adds a fifth, **Forum Moderators**.[^2] Roles marked **Is system role** are used by the code.[^3]

Roles also serve shoppers: a role can carry free shipping or a tax exemption.[^3] So the list usually mixes staff and customer groups. Give staff roles a clear name, such as "Staff: reports".

## Make a role for staff

1. Go to **Customers → Customer roles**, click **Add new**, name the role and save it.[^3]
2. Go to **Configuration → Access control list**. Click **Edit** beside each permission and select your role.[^4]
3. Always include **Access admin area**. Without it the other admin permissions have no effect.[^12]
4. Give the person both the new role and **Registered**. An account without Registered cannot sign in.[^5]

Permissions only add up. If any of the person's roles has a permission, they have it,[^6] and no role can take one away. A role that seems to allow too much is usually combined with another one.

## Which permissions to tick

Names as in 5.00.2:[^7]

| Person | Permissions, besides Access admin area |
|---|---|
| Analyst who reads sales reports | Admin area. Reports. Sales summary, Country sales, Bestsellers and the other Reports lines you want |
| Someone who checks orders but changes nothing | Admin area. Orders. View |
| Marketer who configures the bundled tracking plugins, once an administrator has installed them | Admin area. Widgets. Manage |
| Someone who pastes scripts | Admin area. Settings. Manage |

The bundled Google Analytics plugin's settings page asks for the widget permission.[^8] The [custom HTML fields](doc:nopcommerce/setup/add-scripts) ask for the settings permission,[^9] and that one opens many other store settings too. It also lets a person run any script on the checkout page. Consider pasting scripts for them instead.

Treat these as administrator rights in practice: **Admin area. Plugins. Manage** and **Admin area. ACL. Manage**.[^7] A person with the first can install code on the server.

## Limits

- **A role applies to all stores.** The access control list links a permission to a role, with no field for a store.[^13] You cannot make someone administrator of one store in a multi-store installation.
- **Vendors are the exception.** A vendor account is tied to one vendor's products and orders. See [adding a vendor user](doc:nopcommerce/admin/add-users#add-a-vendor-user).
- **Roles gained by buying stay.** A role can be given to customers who buy a product. After a refund you remove it by hand.[^3]
- **Plugins can be limited to roles.** On the plugin's edit window, **Limited to customer roles** decides who can use it.[^10] For a tracking plugin, that also decides on whose pages its script appears. The server events of the bundled Google Analytics plugin ignore this limit.[^14]

The code behind permissions changed in version 4.80,[^11] and so did the names. Guides for older versions, and parts of nopCommerce's own documentation, still use names such as "Manage Orders".[^15]
