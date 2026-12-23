---
title: Roles and permissions
summary: "A PrestaShop shop installed without demo data has one role, SuperAdmin. You build the others, and the View box on a module can silently decide whether its tracking works."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/install-dev/data/xml/profile.xml
    quotes:
      - '<profile id="SuperAdmin"> <name>SuperAdmin</name> </profile>'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/install-dev/fixtures/fashion/data/profile.xml
    quotes:
      - '<name>Logistician</name>'
      - '<name>Translator</name>'
      - '<name>Salesman</name>'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/install-dev/fixtures/fashion/data/access.xml
    quotes:
      - 'id_profile="Logistician" id_authorization_role="TAB_ADMINPRODUCTS_DELETE"'
      - 'id_profile="Logistician" id_authorization_role="TAB_ADMINORDERS_UPDATE"'
      - 'id_profile="Logistician" id_authorization_role="TAB_ADMINCARRIERS_UPDATE"'
      - 'id_profile="Translator" id_authorization_role="TAB_ADMINTRANSLATIONS_UPDATE"'
      - 'id_profile="Translator" id_authorization_role="TAB_ADMINPRODUCTS_DELETE"'
      - 'id_profile="Salesman" id_authorization_role="TAB_ADMINORDERS_UPDATE"'
      - 'id_profile="Salesman" id_authorization_role="TAB_ADMINCARTS_UPDATE"'
      - 'id_profile="Salesman" id_authorization_role="TAB_ADMINWEBSERVICE_CREATE"'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/install-dev/data/xml/tab.xml
    quotes:
      - '<class_name>AdminProfiles</class_name> <wording>Roles</wording>'
      - '<class_name>AdminAccess</class_name> <wording>Permissions</wording>'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/admin-dev/themes/default/template/controllers/access/helpers/form/form.tpl
    quotes:
      - '{l s=''Add'' d=''Admin.Actions''}'
      - '{l s=''Configure'' d=''Admin.Actions''}'
      - '{l s=''Uninstall'' d=''Admin.Actions''}'
      - '{l s=''Administrator permissions cannot be modified.'' d=''Admin.Advparameters.Notification''}'
      - '{if $access_edit == 1 && $accesses[$employee_profile_id][$tab.id_tab][$perm]}'
      - 'showSuccessMessage("{l s=''Update successful'' d=''Admin.Notifications.Success''}");'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/classes/Hook.php
    quotes:
      - 'Next, we check employee permissions in backoffice - we check for ''view'' permission on the given module. * We only do this for display hooks'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/classes/module/Module.php
    quotes:
      - 'WHERE r.`slug` = "ROLE_MOD_TAB_ADMINMODULESSF_'' . $action . ''"'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/classes/Tab.php
    quotes:
      - '$access->updateLgcAccess(1, $idTab, $action, true); if ($context->employee && $context->employee->id_profile) {'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/Adapter/Profile/CommandHandler/DeleteProfileHandler.php
    quotes:
      - '$this->assertProfileIsNotAssignedToEmployee($entity);'
      - 'Cannot delete Profile with id %s'
      - 'FailedToDeleteProfileException::PROFILE_IS_ASSIGNED_TO_CONTEXT_EMPLOYEE'
order: 3
---

A role is a named set of permissions. Create one under **Advanced Parameters > Team > Roles**, then fill it in under **Permissions**, the next tab.[^4] Older guides call roles "profiles", and the code still does. The details here are from PrestaShop 9.2.2.

## The roles you may find

**SuperAdmin** is the only role that every shop has.[^1] It can do everything, and its permissions cannot be changed.[^5]

Three more come with the demo catalog, if it was installed:[^2]

| Role | Can work with[^3] |
|---|---|
| Logistician | Orders, invoices, delivery slips, returns, products, categories, suppliers, carriers |
| Translator | Translations and localization, and also products and categories |
| Salesman | Orders, carts, invoices, products, categories, customer addresses, and **webservice keys** |

These are samples, not careful designs. The Translator can delete products, and the Salesman can create webservice keys.[^3] A key has permissions of its own, so a Salesman could make one that reaches data the role itself does not. Take that right away, or build your own roles and delete the samples.

## Set the permissions

Choose the role on the left of the Permissions page. There are two lists:[^5]

- **Menu**: View, Add, Edit and Delete for each back office page.
- **Modules**: View, Configure and Uninstall for each module.

**There is no save button.** Each box is saved the moment you tick it. You can only change a box for something your own role is allowed to do, and the others are grayed out.[^5]

Useful starting points:

| Person | Give |
|---|---|
| Marketing agency | View on Stats and Orders, View and Configure on the tracking modules only |
| Content editor | Products, categories and pages, without Delete |
| Developer | SuperAdmin on a test copy. On the live shop, only for as long as the work takes |

Someone who can add modules can run any code in the shop. Treat Add on the Module Manager as equal to SuperAdmin.

## Tracking stops for staff who lack View on a module

A module also prints things on back office pages, and PrestaShop skips that output when the employee's role has no View permission on the module.[^6] There is no error message.

This matters for the [official Google Analytics module](doc:prestashop/with/google-analytics#refunds-and-late-orders-depend-on-the-back-office). It sends refunds and staff-made orders from the employee's own browser. If the people who process refunds lack View on that module, the refunds never reach GA4. Tick **View** for every role that handles orders.

## After you install a module

- Roles get the same rights on the new module as they have on the Module Manager.[^7] A role without access there gets nothing, so add View by hand where it is needed.
- If the module adds its own menu page, only SuperAdmin and the role of the person who installed it can open that page.[^8]

## Delete a role

PrestaShop refuses to delete SuperAdmin, your own role, and any role that an employee still has.[^9] Move those people to another role first.
