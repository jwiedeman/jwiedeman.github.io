---
title: 'Groups, permissions and access'
summary: 'An admin user can do what their one user group allows, in every store of the installation. How to build a group, which permissions amount to full control, and what API users can reach.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/common/column_left.php
    quotes:
      - "if ($this->user->hasPermission('access', 'user/user_permission')) {"
      - "if ($this->user->hasPermission('access', 'user/api')) {"
      - "if ($this->user->hasPermission('access', 'customer/customer')) {"
      - "'name' => $this->language->get('text_api'),"
      - "if ($this->user->hasPermission('access', 'sale/returns')) {"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/system/library/cart/user.php
    quotes:
      - 'SELECT `permission` FROM `" . DB_PREFIX . "user_group` WHERE `user_group_id`'
      - 'return in_array($value, $this->permission[$key]);'
      - "AND `status` = '1'"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/install/opencart.sql
    quotes:
      - "(10, 'Demonstration', '');"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/install/opencart-en-gb.sql
    quotes:
      - "(2, 'Demonstration', '')"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/startup/permission.php
    quotes:
      - "if (!in_array($route, $ignore) && !$this->user->hasPermission('access', $route)) {"
      - "'common/dashboard',"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/user/user.php
    quotes:
      - "if (!$this->user->hasPermission('modify', 'user/user')) {"
      - "'user_group_id' => 0,"
  - url: https://docs.opencart.com/admin-interface/system/users/user-groups.md
    quotes:
      - 'Modify permissions automatically include access permissions'
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/system/library/cart/user.php
    quotes:
      - 'return in_array($value, $this->permission[$key]);'
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/view/template/user/user_group_form.twig
    quotes:
      - '<th class="text-center">{{ text_access }}</th> <th class="text-center">{{ text_modify }}</th>'
      - '{% for extension in extensions %}'
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/language/en-gb/user/user_group.php
    quotes:
      - 'This user group cannot be deleted as it is currently assigned to %s users!'
      - "$_['entry_extension'] = 'Extensions';"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/admin/controller/common/column_left.php
    quotes:
      - "if ($this->user->hasPermission('access', 'sale/return')) {"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/admin/controller/extension/analytics/google.php
    quotes:
      - "if (!$this->user->hasPermission('modify', 'extension/analytics/google')) {"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/admin/controller/marketplace/extension.php
    quotes:
      - "if ($this->user->hasPermission('access', 'extension/extension/' . $extension)) {"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/marketplace/extension.php
    quotes:
      - "if ($this->user->hasPermission('access', 'extension/' . $extension)) {"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/admin/controller/report/report.php
    quotes:
      - "$this->user->hasPermission('access', 'extension/report/' . $code)"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/report/report.php
    quotes:
      - "$this->user->hasPermission('access', 'extension/' . $result['extension'] . '/report/' . $result['code'])"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/user/user_permission.php
    quotes:
      - "if (!$this->user->hasPermission('modify', 'user/user_permission')) {"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/design/theme.php
    quotes:
      - "if (!$this->user->hasPermission('modify', 'design/theme')) {"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/marketplace/installer.php
    quotes:
      - "if (!$this->user->hasPermission('modify', 'marketplace/installer')) {"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/tool/backup.php
    quotes:
      - "if (!$this->user->hasPermission('modify', 'tool/backup')) {"
      - "$file = DIR_STORAGE . 'backup/' . $filename;"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/setting/setting.php
    quotes:
      - "if (!$this->user->hasPermission('modify', 'setting/setting')) {"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/admin/controller/extension/extension/analytics.php
    quotes:
      - "addPermission($this->user->getGroupId(), 'modify', 'extension/analytics/' . $this->request->get['extension'])"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/extension/analytics.php
    quotes:
      - "addPermission($this->user->getGroupId(), 'modify', 'extension/' . $extension . '/analytics/' . $code)"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/UPGRADE.md
    quotes:
      - 'Edit the Top Administrator group. Check All boxes.'
      - 'This will ensure you have permissions for all the new files'
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/startup/api.php
    quotes:
      - "$allowed = [ 'api/order', 'api/subscription' ];"
      - 'if (!in_array(oc_get_ip(), $ip_data)) {'
      - "hash_hmac('sha1', $string, $api_info['key'], true)"
      - "$this->model_user_api->addHistory($api_info['api_id'], $this->request->get['call'], oc_get_ip());"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/controller/api/login.php
    quotes:
      - "$this->model_account_api->addApiSession($api_info['api_id'], $session->getId(), $this->request->server['REMOTE_ADDR']);"
      - "if (!in_array($this->request->server['REMOTE_ADDR'], $ip_data)) {"
      - "$json['api_token'] = $session->getId();"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/language/en-gb/user/api.php
    quotes:
      - 'You must have at least one IP added to the allowed list!'
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/system/helper/general.php
    quotes:
      - "'HTTP_X_FORWARDED_FOR', // AWS LB and other reverse-proxies"
      - "$ip = trim(explode(',', $_SERVER[$header])[0]);"
order: 1
---

Three kinds of account exist and none of them opens the door of another:[^1]

| Account | Signs in to | Managed under |
|---|---|---|
| Admin user | The admin panel | **System → Users → Users** |
| Customer | The storefront | **Customers → Customers** |
| API user | The store's order API, by key | **System → Users → API** |

Every admin user belongs to one user group, and the group holds the permissions.[^2] A new store has two groups. **Administrator** has every permission. **Demonstration** is created empty in both version 3 and version 4,[^3][^4] so a user placed in it can sign in and see little more than the dashboard. It is not a read-only role.

## How a permission is checked

A permission is the internal address of an admin screen, such as `catalog/product`. Each address has two switches:

- **Access** opens the screen. The check runs before every admin page except a few, such as the dashboard and the login page.[^5] It also decides which menu items appear.[^1]
- **Modify** allows saving and deleting there. Each screen checks it when you press the button.[^6]

Tick both when somebody has to edit. The official documentation says Modify includes Access,[^7] but in the code of 3.0.5.1 and 4.1.0.4 they are two separate lists,[^2][^8] so Modify alone leads to a permission error. The group is read again on each request,[^2] so a change applies at the user's next click.

The check knows the screen and nothing else.[^2] You cannot limit a person to one store of a multi-store setup, to one category, or to certain fields of a product. If two teams must not see each other's orders, give them separate installations or find an extension that adds the limit.

## Make a group

1. Go to **System → Users → User Groups** and add a group.
2. Tick the screens the job needs, under **Access** and **Modify**. Version 4 lists the permissions of extensions in a second box below the first.[^9][^10]
3. Save, then assign users to it.

A group with users in it cannot be deleted.[^10] Move the users first.

## What to tick for common jobs

These are starting points. Sign in with a test account in the new group and do the real task before you hand it over.

| Job | Access and Modify | Access only |
|---|---|---|
| Edit products | `catalog/product`, `common/filemanager` | `catalog/category`, `catalog/manufacturer`, `catalog/option` |
| Handle orders | `sale/order`, and `sale/return` in version 3[^11] or `sale/returns` in version 4[^1] | `customer/customer` |
| Read reports | | `report/report`, plus each report |
| Edit tags, version 3 | `extension/analytics/google`[^12] | `marketplace/extension`, `extension/extension/analytics`[^13] |
| Edit tags, version 4 | The analytics extension's own line | `marketplace/extension`, `extension/analytics`[^14] |

Each report is a permission of its own, for example `extension/report/sale_order` in version 3[^15] and `extension/opencart/report/sale_order` in version 4.[^16] With `report/report` alone the list stays empty.

## Permissions that amount to full control

Give Modify on these only to people you would trust with the whole store:

| Permission | What it lets someone do |
|---|---|
| `user/user` | Move any user, including themselves, into Administrator. The form checks only this one permission[^6] |
| `user/user_permission` | Add any permission to their own group[^17] |
| `design/theme` | Put any script on any page, checkout included[^18] |
| `marketplace/installer` | Upload an extension, which is PHP code on your server[^19] |
| `tool/backup` | Download the database with every customer and order[^20] |
| `setting/setting` | Change mail, security and checkout settings[^21] |

An outside agency that only needs to place a tag does not need Administrator. On version 3, the "Edit tags" row is enough, although a tag box also lets them run any script on every page. On version 4 without an analytics extension, they need `design/theme`, which opens every storefront template to them, so installing an extension for them is the safer choice.

## A new extension is invisible to other groups

Installing an extension gives the permission to **the installer's own group** and no other.[^22][^23] Everybody else gets a permission error until you open their group and tick the new line. Do this as part of every install.

Updates can do the same to you. New screens arrive without permissions, and the upgrade notes tell you to open the Administrator group and tick every box.[^24]

## API users

In 4.1.0.4 outside callers can reach only `api/order` and `api/subscription`.[^25] The API is not a general way to reach products or customers.

| | Version 3 | Version 4.1 |
|---|---|---|
| Signing in | Send the key, get a session token[^26] | Sign every request with the key[^25] |
| IP allow list | Required[^26] | Required[^25][^27] |
| Recorded | The sign-in and its address[^26] | Each call and its address[^25] |

User groups play no part in either, so a key cannot be made read-only that way. Create one API user per integration, so that you can switch one off without breaking the rest.

On version 4 the allow list trusts the address in headers such as `X-Forwarded-For`,[^28] which a caller can write themselves unless your proxy overwrites them. Treat the key as the real protection, not the list.
