---
title: "How access works"
summary: "osCommerce 4 gives each admin member an access level, with exceptions per person. Version 2 and Phoenix have no roles. In version 4, a disabled member can become active again, so delete leavers."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/admin/includes/default_menu.xml
    quotes:
      - "BOX_HEADING_ADMINISTRATOR"
      - "BOX_ADMINISTRATOR_MEMBERS"
      - "BOX_ADMINISTRATOR_BOXES"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/sql/trueloaded.sql
    quotes:
      - "BOX_HEADING_ADMINISTRATOR','admin/main','Managers'"
      - "BOX_ADMINISTRATOR_MEMBERS','admin/main','Members'"
      - "BOX_ADMINISTRATOR_BOXES','admin/main','Access levels'"
      - "INSERT INTO `access_levels` VALUES (1,'TOP Administrator'"
      - "TEXT_OVERRIDE_PERMISSIONS','admin/adminmembers','Override Permissions'"
      - "TEXT_ASSIGN_PLATFORMS','admin/adminmembers','Assign sales channels'"
      - "Admin members with restricted access should be assigned to frontends."
      - "BOX_HEADING_GOOGLE_ANALYTICS','admin/main','Analytics Tools'"
      - "INSERT INTO `access_control_list` VALUES (1,0,'BOX_HEADING_CUSTOMERS',0),(2,0,'BOX_HEADING_CATALOG',1)"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/backend/controllers/AdminfilesController.php
    quotes:
      - "IMAGE_DUBLICATE"
      - "public function actionAclDublicate()"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/helpers/Acl.php
    quotes:
      - "$selectedIds[] = $permissionIs;//add to list"
      - "unset($selectedIds[$key]);//remove from list"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/backend/controllers/AdminmembersController.php
    quotes:
      - "$makePassword = \\common\\helpers\\Password::randomize();"
      - "$email_params['NEW_PASSWORD'] = $makePassword;"
      - "if (false === \\common\\helpers\\Acl::rule(['SUPERUSER'], 0, '', $admin_id)) {"
      - "set login_failture = 3 where admin_id ="
      - "\"delete from \" . TABLE_ADMIN . \" where admin_id = '\""
      - "\\common\\models\\AdminLogin::deleteAll(['al_admin_id' => (int)$admin_id]);"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/backend/controllers/LoginController.php
    quotes:
      - "$stamp = date('Y-m-d H:i:s', strtotime(\"-1 hour\"));"
      - "where login_failture > 2 and login_failture_date IS NOT NULL and login_failture_date <"
      - "if ($check_admin['login_failture'] >= 3) {"
      - "set login_failture = 0, login_failture_ip = '', token = '', admin_logdate = now()"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/backend/controllers/Google_analyticsController.php
    quotes:
      - "public $acl = ['BOX_HEADING_SEO', 'BOX_HEADING_GOOGLE_ANALYTICS'];"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/backend/controllers/DesignController.php
    quotes:
      - "public $acl = ['BOX_HEADING_DESIGN_CONTROLS', 'BOX_HEADING_THEMES'];"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/admin/administrators.php
    quotes:
      - "(user_name, user_password) values ('"
      - "'AuthUserFile ' . DIR_FS_ADMIN . '.htpasswd_oscommerce'"
  - url: https://github.com/CE-PhoenixCart/PhoenixCart/blob/master/admin/includes/actions/administrators/insert.php
    quotes:
      - "INSERT INTO administrators (user_name, user_password) VALUES ('"
      - "'AuthUserFile ' . DIR_FS_ADMIN . '.htpasswd_phoenix'"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/admin/includes/languages/english.php
    quotes:
      - "define('BOX_HEADING_CONFIGURATION', 'Configuration');"
      - "define('BOX_CONFIGURATION_ADMINISTRATORS', 'Administrators');"
  - url: https://github.com/CE-PhoenixCart/PhoenixCart/blob/master/admin/includes/languages/english/modules/boxes/configuration_administrators.php
    quotes:
      - "MODULES_ADMIN_MENU_CONFIGURATION_ADMINISTRATORS = 'Administrators';"
order: 1
---

## osCommerce 4

People who work in the admin are **Members**, and what they may do is set by an **Access level**. Both are under **Managers**.[^1][^2] A new shop has one level, **TOP Administrator**.[^2] Create your own before you invite anyone, or everybody gets full control.

An access level is a tree of check boxes that follows the admin menu.[^2] The quickest start is to duplicate a level[^3] and remove what does not belong.

Use **Override Permissions** on a member for a single exception.[^2] It adds or removes rights for that person on top of the level,[^4] so a later change to the level can still leave them with more than you think. Prefer a separate level when two people need the same exception.

### Add a member

1. Go to **Managers → Members** and click **Insert**.
2. Enter the name and email address and choose the access level.
3. Save. The shop makes up a password and emails it in plain text.[^5] Ask the person to change it after the first sign-in.
4. If the shop then warns you to assign the member to frontends, use **Assign sales channels**. This applies to everyone without superuser rights.[^2][^5]

### Remove a member

**Delete people who leave. Do not only disable them.** In version 4.14, disabling a member is not lasting for everyone.

The shop has no separate field for a disabled account. **Disable User** sets the counter of failed sign-ins to 3,[^5] the same state as someone who typed a wrong password three times. That lock is lifted an hour after the last wrong password, for all accounts at once, whenever anybody opens the sign-in page. The date of the last wrong password survives a successful sign-in.[^6] So a disabled member who once mistyped a password, even long ago, can be active again the next time anybody opens the sign-in page, with the old password.

We found this by reading the code and have not tried it on a live shop. Deleting removes the account and its saved sign-ins.[^5] If you have to keep the account, change its password and move it to an access level without rights.

### Rights for analytics work

| Task | Right needed |
|---|---|
| Set up [Google modules](doc:oscommerce/with/google-tag-manager) | SEO, with Analytics Tools inside it[^7] |
| Edit the [theme's JavaScript box](doc:oscommerce/setup/add-scripts) | Design and CMS, with Themes inside it[^8] |

The second is a powerful right. Anyone who can edit that box can run code on every page of the shop, including the checkout. For an agency, the Tag Manager module plus access to the container is usually enough, though a container can also run any script.

## osCommerce 2.3 and Phoenix

There are no roles. An administrator is a name and a password,[^9][^10] and everyone listed under **Configuration → Administrators**[^11][^12] can do everything. Give each person an account of their own anyway, so that you can remove one without changing the password for all.

Both can also protect the admin folder with a second password through the web server.[^9][^10] Use it, or limit the folder to known addresses. It does not separate one administrator from another.
