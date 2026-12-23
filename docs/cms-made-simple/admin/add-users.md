---
title: "Add and remove users"
summary: "Create the account under Backend Users and give it a group. On departure disable it first, because a user who owns pages cannot be deleted."
status: proven
checked: 2026-12-22
applies_to: CMS Made Simple 2.2
sources:
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/lang/en_US.php
    quotes:
      - "$lang['adduser'] = \"Add New User\";"
      - "$lang['users'] = \"Backend Users\";"
      - "The username field must consist of alphanumeric characters,, the dot (.), underscore, or space"
      - "This user still owns content pages. Please change ownership to another user before deleting."
      - "Toggle this checkbox off to preserve the user information, but prevent the user from logging in to the Admin console"
      - "$lang['copyusersettings2'] = \"Copy settings from another user\";"
      - "$lang['lostpw'] = \"Forgot your password?\";"
      - "$lang['selecteditems'] = \"With Selected\";"
      - "$lang['disable'] = \"Disable\";"
      - "$lang['groups'] = \"Backend Groups\";"
      - "$lang['myprefs'] = \"My Preferences\";"
      - "$lang['myaccount'] = \"My Account\";"
      - "$lang['mail_settings'] = \"Mail Settings\";"
      - "$lang['usertags'] = \"User Defined Tags\";"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/adduser.php
    quotes:
      - "if (!check_permission($userid, 'Manage Users')) die('Permission Denied');"
      - "if ($assign_group_perm && is_array($sel_groups) && count($sel_groups)) {"
      - "$assign_group_perm = check_permission($userid, 'Manage Groups');"
      - "if (!empty($email) && !is_email($email)) {"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/login.php
    quotes:
      - "if ($oneuser->email == '') {\n            $error = lang('nopasswordforrecovery');"
      - "$obj->AddAddress($user->email,"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/internal/class.LoginOperations.php
    quotes:
      - "if( !$oneuser->active ) return FALSE;"
      - "password_verify( $oneuser->id.$oneuser->password.__FILE__, $checksum )"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/deleteuser.php
    quotes:
      - "if ($ownercount > 0) {\n            $dodelete = false;"
      - "if ($user_id != $cur_userid) {"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/class.useroperations.inc.php
    quotes:
      - "if( $id <= 1 ) return false;"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/modules/CMSContentManager/lang/en_US.php
    quotes:
      - "$lang['bulk_changeowner'] = 'Change Owner';"
      - "$lang['prompt_withselected'] = 'With Selected';"
      - "$lang['friendlyname'] = 'Content Manager';"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/modules/CMSContentManager/action.admin_bulk_changeowner.php
    quotes:
      - "if( !$this->CheckPermission('Manage All Content') ) {"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/listusers.php
    quotes:
      - "continue; // can't delete user who owns pages."
      - "continue; // can't disable the magic user..."
      - "if ($_GET[\"toggleactive\"] == 1) {"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/myaccount.php
    quotes:
      - "if (isset($_POST['submit_account']) && check_permission($userid,'Manage My Account')) {"
order: 2
---

## Add a user

You need the **Manage Users** permission. Without **Manage Groups** as well, the form does not let you choose a group,[^2] and the new account can do almost nothing until someone else assigns one.

1. Go to **[[fact:cms-made-simple#users_path]]** and choose **Add New User**.[^1]
2. Enter a name and a password. The name may contain letters, digits, dots, underscores and spaces.[^1] An email address will not work as a login name.
3. Enter an email address. The form accepts an account without one,[^2] but that person can then never use **Forgot your password?**.[^3]
4. On the **Backend Groups** tab,[^1] tick the [groups](doc:cms-made-simple/admin/roles) they need.
5. Submit.

You choose the password, so pass it on through a safe channel and ask the person to change it under **My Preferences > My Account**.[^1] Saving a change there needs the [Manage My Account](doc:cms-made-simple/admin/roles) permission.[^10] Password recovery depends on the site being able to send mail. Test that once under **Mail Settings** in Global Settings,[^1] before somebody is locked out.

## Remove a user

Disable first, then tidy up, then delete.

1. **Disable the account.** In **Backend Users**, turn off the user's **Active** setting, or select several people and use **With Selected > Disable**.[^1] This keeps the account but stops the login.[^1] A session that is already open ends too, because the admin checks the setting again on each request.[^4]
2. **Give their pages to someone else.** A user who still owns pages cannot be deleted.[^1][^5] In **Content > Content Manager**, select the pages and use **With Selected > Change Owner**.[^7] This takes **Manage All Content**.[^8]
3. **Delete the account.** Bulk deletion skips anyone who still owns pages,[^9] so check the list afterwards.

You cannot delete your own account.[^5] The first account created at installation, user number 1, cannot be deleted[^6] or disabled from the user list.[^9] If it belonged to the person who left, change its name, email address and password instead. Changing the password also ends its open sessions.[^4]

## What the account does not cover

An administrator or designer may have had other ways in. Change the hosting, FTP and database passwords they knew. Read through **Extensions > User Defined Tags**[^1] and the templates for code nobody recognizes. Then remove the person from your analytics and tag manager accounts, which have their own user lists.
