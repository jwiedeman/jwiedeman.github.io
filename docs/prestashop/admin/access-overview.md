---
title: How access works
summary: "Employees, webservice keys, Admin API clients and server logins are four separate ways into a PrestaShop shop. Removing an employee closes only the first."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/install-dev/data/xml/tab.xml
    quotes:
      - '<class_name>AdminParentEmployees</class_name> <wording>Team</wording>'
      - '<class_name>AdminProfiles</class_name> <wording>Roles</wording>'
      - '<wording>Employee Sessions</wording>'
      - '<wording>Webservice</wording>'
      - '<wording>Admin API</wording>'
  - url: https://devdocs.prestashop-project.org/9/webservice/tutorials/creating-access/
    quotes:
      - 'By default, the webservice feature is disabled on PrestaShop and needs to be switched on before the first use.'
      - 'You can disable any key at any time.'
      - 'Do not give all the rights for all resources to any key'
      - 'This only appears in multistore mode. It enables you to choose which of your stores the key owner should have access to.'
  - url: https://devdocs.prestashop-project.org/9/webservice/getting-started/
    quotes:
      - 'The username is the authentication key you created and there is no password to enter.'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/classes/webservice/WebserviceKey.php
    quotes:
      - '''Webservice key %s has been deleted'', [ $this->key, ],'
      - '''key'' => [''type'' => self::TYPE_STRING, ''required'' => true, ''size'' => 32],'
      - '''Webservice key created: %s'', [ $this->key, ],'
  - url: https://devdocs.prestashop-project.org/9/admin-api/how-to-use/
    quotes:
      - '"product_write"'
      - 'The Admin API is enabled by default'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Form/Admin/AdvancedParameters/AdminAPI/ApiClientType.php
    quotes:
      - '''unit'' => $this->trans(''seconds'', ''Admin.Advparameters.Feature''),'
      - 'The unique identifier for this client, used for API authentication.'
      - 'The duration for which an access token remains valid.'
      - '''label'' => $this->trans(''Scopes'', ''Admin.Advparameters.Feature''),'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Form/Admin/Login/LoginType.php
    quotes:
      - '->add(''email'', EmailType::class, ['
      - '->add(''passwd'', PasswordType::class, ['
      - '->add(''stay_logged_in'', CheckboxType::class, ['
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/EventListener/Admin/EmployeeSessionSubscriber.php
    quotes:
      - '(bool) $this->configuration->get(''PS_COOKIE_CHECKIP'') && $this->getIpAddressFromToken() !== $event->getRequest()->getClientIp()'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/install-dev/data/xml/configuration.xml
    quotes:
      - '<configuration id="PS_COOKIE_CHECKIP" name="PS_COOKIE_CHECKIP"> <value>1</value>'
      - '<configuration id="PS_COOKIE_LIFETIME_BO" name="PS_COOKIE_LIFETIME_BO"> <value>480</value>'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Form/Admin/Configure/AdvancedParameters/Administration/GeneralType.php
    quotes:
      - 'When you access your back office and decide to stay logged in, your cookies lifetime defines your browser session.'
      - 'Lifetime of back office cookies'
      - 'Check the cookie\''s IP address'
      - 'Set here the number of hours during which you want them valid before logging in again.'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Command/EmployeeChangePasswordCommand.php
    quotes:
      - 'The employee will receive the standard "Your new password" notification email.'
      - 'name: ''prestashop:employee:change-password'','
      - 'The new password is asked interactively (hidden) unless <info>--password</info> is provided.'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Command/EmployeeCreateCommand.php
    quotes:
      - 'name: ''prestashop:employee:create-admin'','
      - 'The new employee is always created as a SuperAdmin with full back-office access'
      - '''No active super-administrator exists yet. Create one through the installer first.'''
order: 1
---

PrestaShop calls back office users **employees**, including agencies and freelancers. An employee has one role, and the role decides which pages and modules they can use. Employees are only one of the ways in. The menus and defaults here were read from PrestaShop 9.2.2.

| Way in | Where it is managed | What it reaches |
|---|---|---|
| Employee | **Advanced Parameters > Team** [^1] | The back office, limited by role |
| Webservice key | **Advanced Parameters > Webservice** [^1] | Shop data, limited by the key's own permissions |
| Admin API client | **Advanced Parameters > Admin API** [^1] | Shop data, limited by scopes |
| Hosting, SFTP, database | Your host | Everything |

**None of these depend on each other.** A webservice key made by an agency keeps working after you delete the agency's employee account.

## Webservice keys

The webservice is off on a new shop.[^2] Once it is on, a 32-character key[^4] is all anyone needs: it is the username, and there is no password.[^3]

- Make one key for each integration, and write in its description who uses it.
- Give each key only the resources it needs. PrestaShop's own advice is never to give a key all rights.[^2]
- In a multistore setup, also limit the key to its stores.[^2]
- **The full key is written to the log when it is created, and again when it is deleted.**[^4] Anyone whose role can view **Advanced Parameters > Logs** can read it there.

You can turn a key off without deleting it.[^2] That is the safe way to find out whether something still uses an old key.

## Admin API clients

In PrestaShop 9, the Admin API is on by default.[^5] Each client has a client ID, a list of scopes, and a lifetime in seconds for its tokens.[^6] Remove clients you do not recognize, and be careful with scopes that end in `_write`, such as `product_write`.[^5]

## Logging in

The core login form asks for an email address and a password, with an option to stay logged in.[^7] It has no field for a second factor. If you want one, you need a module, or a second password on the admin folder at your host.

Two defaults surprise people:

- A login is tied to the IP address it started from. If the address changes, the person is logged out.[^8] This is on by default[^9] and is the usual reason why someone on a phone or a VPN has to log in again and again. The setting is **Check the cookie's IP address** in **Advanced Parameters > Administration**.[^10]
- Someone who ticks the box to stay logged in stays logged in for 480 hours, or 20 days.[^9][^10] Shorten it with **Lifetime of back office cookies** on the same page if people use shared computers.

To see who is logged in now, open **Advanced Parameters > Security > Employee Sessions**.[^1]

## Get back in when nobody can log in

With command-line access to the server, run this from the shop's folder:

```bash
php bin/console prestashop:employee:change-password you@example.com
```

It asks for the new password and sends the employee an email that it was changed.[^11] There is also `prestashop:employee:create-admin`, which creates a new SuperAdmin,[^12] but only if the shop still has an active one. Both commands are in 9.2.2. An older shop may not have them.

## When an agency leaves

1. [Disable their employee accounts](doc:prestashop/admin/add-users#remove-someone).
2. Turn off their webservice keys and Admin API clients.
3. Change the hosting, SFTP and database passwords.
4. In each connected module, check whose Google, Meta or payment account it uses.
