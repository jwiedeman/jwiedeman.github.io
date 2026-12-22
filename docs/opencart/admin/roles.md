---
title: "Groups and permissions"
summary: "A new store has two user groups: Administrator, with everything, and Demonstration, with nothing. Make your own, and know which permissions amount to full control."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/install/opencart.sql
    quotes:
      - "(10, 'Demonstration', '');"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/install/opencart-en-gb.sql
    quotes:
      - "(2, 'Demonstration', '')"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/view/template/user/user_group_form.twig
    quotes:
      - "<th class=\"text-center\">{{ text_access }}</th> <th class=\"text-center\">{{ text_modify }}</th>"
      - "{% for extension in extensions %}"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/language/en-gb/user/user_group.php
    quotes:
      - "This user group cannot be deleted as it is currently assigned to %s users!"
      - "$_['entry_extension'] = 'Extensions';"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/admin/controller/common/column_left.php
    quotes:
      - "if ($this->user->hasPermission('access', 'sale/return')) {"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/common/column_left.php
    quotes:
      - "if ($this->user->hasPermission('access', 'sale/returns')) {"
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
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/user/user.php
    quotes:
      - "if (!$this->user->hasPermission('modify', 'user/user')) {"
      - "'user_group_id' => 0,"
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
      - "Edit the Top Administrator group. Check All boxes."
      - "This will ensure you have permissions for all the new files"
order: 2
---

OpenCart has no ready-made roles beyond two groups. **Administrator** has every permission. **Demonstration** is created empty in both versions,[^1][^2] so a user placed in it can sign in and see little more than the dashboard. It is not a read-only role.

## Make a group

1. Go to **System → Users → User Groups** and add a group.
2. Tick the screens the job needs, under **Access** and **Modify**. [How access works](doc:opencart/admin/access-overview#how-a-permission-is-checked) explains the two. Version 4 lists the permissions of extensions in a second box below the first.[^3][^4]
3. Save, then assign users to it.

A group with users in it cannot be deleted.[^4] Move the users first.

## What to tick for common jobs

The list shows internal addresses, not menu names. These are starting points. Sign in with a test account in the new group and do the real task before you hand it over.

| Job | Access and Modify | Access only |
|---|---|---|
| Edit products | `catalog/product`, `common/filemanager` | `catalog/category`, `catalog/manufacturer`, `catalog/option` |
| Handle orders | `sale/order`, and `sale/return` in version 3[^5] or `sale/returns` in version 4[^6] | `customer/customer` |
| Read reports | | `report/report`, plus each report |
| Edit tags, version 3 | `extension/analytics/google`[^7] | `marketplace/extension`, `extension/extension/analytics`[^8] |
| Edit tags, version 4 | The analytics extension's own line | `marketplace/extension`, `extension/analytics`[^9] |

Each report is a permission of its own, for example `extension/report/sale_order` in version 3[^10] and `extension/opencart/report/sale_order` in version 4.[^11] With `report/report` alone the list stays empty.

## Permissions that amount to full control

Give Modify on these only to people you would trust with the whole store:

| Permission | What it lets someone do |
|---|---|
| `user/user` | Move any user, including themselves, into Administrator. The form checks only this one permission[^12] |
| `user/user_permission` | Add any permission to their own group[^13] |
| `design/theme` | Put any script on any page, checkout included[^14] |
| `marketplace/installer` | Upload an extension, which is PHP code on your server[^15] |
| `tool/backup` | Download the database with every customer and order[^16] |
| `setting/setting` | Change mail, security and checkout settings[^17] |

An outside agency that only needs to place a tag does not need Administrator. On version 3, the "Edit tags" row is enough, although a tag box also lets them run any script on every page. On version 4 without an analytics extension, they need `design/theme`, which opens every storefront template to them, so installing an extension for them is the safer choice.

## A new extension is invisible to other groups

Installing an extension gives the permission to **the installer's own group** and no other.[^18][^19] Everybody else gets a permission error until you open their group and tick the new line. Do this as part of every install.

Updates can do the same to you. New screens arrive without permissions, and the upgrade notes tell you to open the Administrator group and tick every box.[^20]
