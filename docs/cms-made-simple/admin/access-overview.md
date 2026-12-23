---
title: "How access works"
summary: "Permissions belong to groups and add up across them. Page owners and additional editors get single pages. None of it is meant to contain people you do not trust."
status: proven
checked: 2026-12-22
applies_to: CMS Made Simple 2.2
sources:
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/class.useroperations.inc.php
    quotes:
      - "if( in_array(1,$groups) ) return TRUE; // member of admin group"
      - "foreach( $groups as $gid ) {"
      - "'SELECT group_id FROM '.CMS_DB_PREFIX.'user_groups WHERE user_id = ?'"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/lang/en_US.php
    quotes:
      - "group is a special group and is automatically granted all permissions."
      - "A user who is not a member of any groups will still be able to login to the Admin console"
      - "This group is inactive.  Members of this group will not realize the permissions associated with the group"
      - "This field allows you to specify other Admin users who will be able to edit this content page."
      - "$lang['zz_4perms_tab__'] = \"Permissions\";"
      - "$lang['basic_attributes'] = \"Basic Properties\";"
      - "$lang['usersgroups'] = \"User Management\";"
      - "$lang['editcontent_settings'] = \"Content Editing Settings\";"
      - "$lang['adminlog'] = \"Admin Log\";"
      - "$lang['additionaleditors'] = \"Additional Editors\";"
  - url: https://www.cmsmadesimple.org/community/get-involved/report-a-vulnerability
    quotes:
      - "Access to the backend of CMS Made Simple should only be given to trusted users."
      - "this is intended primarily as a division of tasks rather than a security measure"
      - "use a third-party module for frontend users"
      - "we don't consider the ability to include scripts in any field in the backend"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/class.contentoperations.inc.php
    quotes:
      - "'SELECT content_id FROM '.CMS_DB_PREFIX.'content WHERE owner_id = ? ORDER BY hierarchy'"
      - "$list[] = $group * -1;"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/class.ContentBase.php
    quotes:
      - "$basic_attributes = array('title','parent');"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/lang/help/en_US.php
    quotes:
      - "permission are allowed to edit.<br />This feature is useful when you have content editors with restricted permission"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/modules/News/action.addarticle.php
    quotes:
      - "$status       = 'draft';\nif ($this->CheckPermission('Approve News'))  $status = 'published';"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/class.user.inc.php
    quotes:
      - "$this->password = md5(get_site_preference('sitemask','').$password);"
  - url: https://www.php.net/manual/en/function.md5.php
    quotes:
      - "It is not recommended to use this function to secure passwords"
  - url: https://github.com/cmsmadesimple/module-two-factor/blob/HEAD/README.md
    quotes:
      - "Two-factor authentication module for CMS Made Simple. Adds 2FA to the admin login flow"
      - "CMS Made Simple 2.2.23+"
      - "PHP 8.1+\n- HTTPS (required for Passkey"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/login.php
    quotes:
      - "audit('', '(IP: ' . $ip_login_failed . ') ' . \"Admin Username: \" . $username, 'Login Failed');"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/contenttypes/Content.inc.php
    quotes:
      - "$props = parent::GetEditableProperties();\n\n\t\t// add in content blocks"
order: 1
---

Users belong to groups, and groups hold permissions. A user in several groups has every permission that any of them grants,[^1] and there is no way to deny one. Members of the built-in **Admin** group have all permissions automatically.[^2] A user in no group can still log in,[^2] but finds almost nothing to do.

Users, groups and permissions are under **User Management** in the admin menu.[^2] See [what each permission opens](doc:cms-made-simple/admin/roles) and [how to add or remove a person](doc:cms-made-simple/admin/add-users).

## Permissions divide work, they do not contain people

The project says so itself. Backend access is only for people you trust, and group permissions are "intended primarily as a division of tasks rather than a security measure". It does not treat an editor's ability to put a script in a page as a vulnerability.[^3]

So use groups to keep each person's menu short and to prevent accidents. Do not rely on them to hold back a stranger. For members or customers who need a login, the project recommends a separate module for frontend users.[^3]

## Pages have owners and editors

A person without site-wide content rights can still work on single pages. Each page has an owner and a list of **Additional Editors**, on the **Permissions** tab of the page.[^2] You can add a whole group there as well as a person.[^4]

Such an editor can change the text blocks, the title and the parent page.[^5][^12] To open more fields, choose them under **Basic Properties** in **[[fact:cms-made-simple#global_settings_path]]**, on the **Content Editing Settings** tab.[^2][^6] The choice applies to every restricted editor on the site.

## News has an approval step, pages do not

An article by someone without the **Approve News** permission is saved as a draft.[^7] The page permissions have no equivalent, so an editor's saved change to an active page is public. If you need a review, make an inactive copy of the page for the editor and publish it yourself.

## Weak points to know about

- **Do not switch a group off to remove its rights.** The admin says members of an inactive group lose its permissions.[^2] In the 2.2.24 code, the permission check reads a user's groups without looking at that setting.[^1] We read this in the source and did not test it. Take the people out of the group instead.
- **Passwords are stored as MD5** with one salt for the whole site,[^8] a method PHP's own manual advises against.[^9] A stolen database would give up short passwords quickly, so use long ones that are used nowhere else.
- **Two-factor login is a separate module.** The project publishes one called TwoFactor. It needs version 2.2.23 and PHP 8.1 or later.[^10]
- **Failed logins are recorded** with the IP address[^11] in **Site Admin > Admin Log**.[^2]
