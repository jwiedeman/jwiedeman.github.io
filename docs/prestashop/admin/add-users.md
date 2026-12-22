---
title: Add and remove users
summary: "Create an employee under Advanced Parameters > Team. PrestaShop sends no invitation, so you have to pass on the password yourself."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Resources/views/Admin/Configure/AdvancedParameters/Employee/index.html.twig
    quotes:
      - '''Add new employee''|trans'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Form/Admin/Configure/AdvancedParameters/Employee/EmployeeType.php
    quotes:
      - '''label'' => $this->trans(''Email address'', [], ''Admin.Global''),'
      - '''label'' => $this->trans(''Role'', [], ''Admin.Advparameters.Feature''),'
      - '''Allow or deny this employee\''s access to the Admin panel.'''
      - '''Select the stores the employee is allowed to access.'''
      - '''label'' => $this->trans(''Default page'', [], ''Admin.Advparameters.Feature''),'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/Adapter/Profile/Employee/CommandHandler/AddEmployeeHandler.php
    quotes:
      - '$employee = $this->createLegacyEmployeeObjectFromCommand($command); $this->associateWithShops($employee, $command->getShopAssociation()); return new EmployeeId((int) $employee->id);'
      - '$this->assertHomepageIsAccessible($command->getDefaultPageId(), $command->getProfileId());'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/install-dev/data/xml/configuration.xml
    quotes:
      - '<configuration id="PS_SECURITY_PASSWORD_POLICY_MINIMUM_LENGTH" name="PS_SECURITY_PASSWORD_POLICY_MINIMUM_LENGTH"> <value>8</value>'
      - '<configuration id="PS_SECURITY_PASSWORD_POLICY_MAXIMUM_LENGTH" name="PS_SECURITY_PASSWORD_POLICY_MAXIMUM_LENGTH"> <value>72</value>'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/Core/Employee/Access/ProfileAccessChecker.php
    quotes:
      - 'if ($this->employeeDataProvider->isSuperAdmin($employeeId)) { return true; } return $profileId !== $this->superAdminProfileId;'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Controller/Admin/Configure/AdvancedParameters/EmployeeController.php
    quotes:
      - '''You cannot edit the SuperAdmin profile.'''
      - '''You cannot disable or delete the administrator account.'''
      - '''You cannot disable or delete your own account.'''
      - '''An account already exists for this email address:'''
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Security/Admin/EmployeeProvider.php
    quotes:
      - 'if (empty($doctrineEmployee) || !$doctrineEmployee->isActive()) {'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Entity/Employee/Employee.php
    quotes:
      - '&& $user->getPassword() === $this->getPassword() && $user->getProfile()->getId() === $this->getProfile()->getId()'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/install-dev/data/xml/tab.xml
    quotes:
      - '<class_name>AdminEmployees</class_name> <wording>Employees</wording>'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/Core/Grid/Query/LogQueryBuilder.php
    quotes:
      - '->leftJoin(''lg'', $this->dbPrefix . ''employee'', ''e'', ''e.id_employee = lg.id_employee'')'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/classes/order/Order.php
    quotes:
      - 'LEFT JOIN `'' . _DB_PREFIX_ . ''employee` e ON e.`id_employee` = oh.`id_employee`'
  - url: https://devdocs.prestashop-project.org/9/basics/keeping-up-to-date/
    quotes:
      - 'it is recommended to manually recreate employee accounts, access groups, and permissions in the new store'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Form/Admin/Login/LoginType.php
    quotes:
      - '''I forgot my password'''
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/Core/Domain/Employee/ValueObject/Password.php
    quotes:
      - 'if (isset($result[''score'']) && $result[''score''] < $this->minScore) {'
order: 2
---

Go to **Advanced Parameters > Team > Employees**[^10] and click **Add new employee**.[^1] Labels and defaults here are from PrestaShop 9.2.2.

## Add someone

1. Fill in the name, email address and password. A new shop accepts passwords of 8 to 72 characters[^4] and refuses those it scores as too weak.[^14] An address can belong to one employee only.[^6]
2. Pick a **Role**. An employee has exactly one. [Roles and permissions](doc:prestashop/admin/roles) explains what each can do.
3. In a multistore setup, tick the stores under **Store association**.[^2]
4. Choose a **Default page**, the one shown after login.[^2] It has to be a page that the role can open.[^3]
5. Leave **Active** on and save.

**PrestaShop does not email the new person.** Saving creates the account and does nothing else.[^3] Send them the back office address, and pass on the password another way. Better still, have them use **I forgot my password** on the login page[^13] and set their own.

Give each person an account of their own. A shared agency login makes the log useless, and you cannot remove one person from it.

## Who can add a SuperAdmin

Only a SuperAdmin can give someone the SuperAdmin role[^5] or edit the account of a person who has it.[^6] A role that can manage employees can still hand out every other role, including ones with more rights than its own, so treat the Employees page as sensitive.

## Remove someone

**Turn the account off rather than delete it.** Set **Active** to off. The employee is reloaded on each request and refused if the account is not active,[^7] so an open session stops working too. Changing the person's password or role also ends their sessions.[^8]

Deleting the account removes the name from the past. The logs[^9] and each order's status history[^11] look the name up in the employee table when they are shown. Once the employee is gone, you can no longer see who changed an order.

PrestaShop refuses two cases: your own account, and the last SuperAdmin.[^6] Before an agency hands over a shop, make sure that the owner has a SuperAdmin account and has logged in with it.

Then close the ways in that the account does not control. [When an agency leaves](doc:prestashop/admin/access-overview#when-an-agency-leaves) lists them.

## After a move to a new major version

A migration from an older version does not bring employees along cleanly. PrestaShop recommends that you create accounts, roles and permissions again in the new shop.[^12] Use it as the moment to drop the accounts nobody needs.
