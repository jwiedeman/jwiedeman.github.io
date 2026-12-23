---
title: Add and remove users
summary: Create a customer with the Registered role plus a staff role. To remove someone, clear the Active box rather than deleting the account.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/customer-management/managing-customers.md
    quotes:
      - 'To manage customers, go to **Customers → Customers**.'
      - 'in the *Customers* window, click **Add new**'
      - 'any role that needs to log in to the system (for example, administrator, vendor) should have the "Registered" customer role among others'
      - '**Customer must change password** - Check to require the customer to change their password.'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/vendor-management.md
    quotes:
      - 'Go to **Customers → Vendors**.'
      - 'ensure the *Vendors* customer role is selected'
      - 'A vendor customer account cannot belong to the default *Administrators* customer role.'
      - 'find the **Manager of vendor** field'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/Areas/Admin/Controllers/CustomerController.cs
    quotes:
      - 'if (!await _permissionService.AuthorizeAsync(StandardPermission.Configuration.MANAGE_ACL)) return await _localizationService.GetResourceAsync("Admin.Customers.Customers.CustomerRolesManagingError");'
      - 'You''re not allowed to edit administrators. Only administrators can do it.'
      - 'await _customerService.RemoveCustomerRoleMappingAsync(customer, vendorRole);'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/App_Data/Localization/defaultResources.nopres.xml
    quotes:
      - 'Not enough rights to manage customer roles.'
      - 'The customer cannot be in both ''Guests'' and ''Registered'' customer roles'
      - 'Valid Email is required for customer to be in ''Registered'' role'
      - 'A customer in the Vendors role should have a vendor account associated.'
      - 'To disable/suspend a customer''s account, uncheck this.'
      - 'You can''t deactivate the last administrator. At least one administrator account should exists.'
      - 'You can''t delete the last administrator. At least one administrator account should exists.'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web.Framework/WebWorkContext.cs
    quotes:
      - 'if (customer != null && !customer.Deleted && customer.Active && !customer.RequireReLogin)'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Customers/CustomerService.cs
    quotes:
      - 'customer.Deleted = true;'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/developer/web-api/index.md
    quotes:
      - 'you need to generate a secret key on the plugin configuration page. This key will be used to sign and verify each JWT token.'
order: 2
---

There are two ways to start. Create the account yourself with a password, or let the person register in the store and add the role afterwards. The second is safer, because nobody has to pass on a password.

## Add a staff user

1. Go to **Customers → Customers** and click **Add new**.[^1] If the person already has an account, open that one.
2. Fill in the email address and a password, and select **Customer must change password**.[^1]
3. Under **Customer roles**, select **Registered** and the staff role.[^1] Remove **Guests** if it is there.
4. Leave **Active** selected and save.

Give the Administrators role only to people who need everything. [Roles and permissions](doc:nopcommerce/admin/roles) shows how to make a smaller one.

## Add a vendor user

1. Create the vendor under **Customers → Vendors**.
2. Open or create the customer account. Select the **Vendors** role as well as **Registered**.
3. In **Manager of vendor**, select the vendor. Save.[^2]

A vendor account cannot also be an administrator.[^2]

## Error messages

| Message | Meaning |
|---|---|
| Not enough rights to manage customer roles | You can edit customers but lack the permission **Admin area. ACL. Manage**, which is needed to change roles[^3] |
| The customer cannot be in both 'Guests' and 'Registered' customer roles | Remove Guests |
| Valid Email is required for customer to be in 'Registered' role | The email address is empty or wrong |
| A customer in the Vendors role should have a vendor account associated | **Manager of vendor** is empty. The account is saved, but without the Vendors role[^3] |
| You're not allowed to edit administrators | Only an administrator can change another administrator[^3] |

The first four texts are from the 5.00.2 language file.[^4]

## Remove someone

Clear **Active** on the account and save. That is how nopCommerce suspends an account,[^4] and it works on the person's next click, because every request checks it.[^5] If the person still shops with you, remove the staff role instead and keep the account active.

Deleting gains little: the record is only marked as deleted and stays in the database.[^6] You cannot deactivate or delete the last administrator, so add the new one first.[^4]

Then look outside the customer list:

- hosting, server and database passwords
- the Web API plugin's secret key, which signs its access tokens,[^7] if the person knew it
- payment provider, email and analytics accounts, which have their own users
