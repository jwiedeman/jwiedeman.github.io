---
title: How access works
summary: Rights go to groups, nested groups pass them down, and the admin account made at installation ignores all of them.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Package/StartingPointPackage.php
    quotes:
      - 'The guest group represents unregistered visitors to your site.'
      - 'The registered users group represents all user accounts.'
      - '->setName(tc(''GroupName'', ''Administrators''))'
      - '$dashboard->assignPermissions($g3, [''view_page'']);'
      - '$superuser = UserInfo::addSuperUser('
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Permission/Access/Entity/GroupEntity.php
    quotes:
      - 'foreach($group->getParentGroups() as $parentGroup) { $ingids[] = $parentGroup->getGroupID(); }'
  - url: https://documentation.concretecms.org/9-x/user-guide/permissions/advanced-permissions
    quotes:
      - 'Regardless of how permissions are set, the "admin" superuser will always have access'
      - 'It is a special user, not simply a user in your Administrators group - members of the Administrators group can be locked out, while admin cannot.'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Application/Service/Dashboard.php
    quotes:
      - '$c = Page::getByPath(''/dashboard'', ''ACTIVE'');'
      - '$this->canRead = $cp->canViewPage();'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/controllers/single_page/dashboard/system/seo/codes.php
    quotes:
      - 'if (!$this->token->validate(''update_tracking_code''))'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/install/base/permissions.xml
    quotes:
      - 'handle="access_user_search" name="Access User Search"'
      - 'handle="install_packages" name="Install Packages"'
      - 'handle="access_sitemap" name="Access Sitemap"'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/install/base/single_pages/dashboard.xml
    quotes:
      - 'name="User Groups" path="/dashboard/users/groups"'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/User/User.php
    quotes:
      - 'now we populate also with guest information, since presumably logged-in users'
      - '$ug[GUEST_GROUP_ID] = GUEST_GROUP_ID;'
order: 1
---

Accounts belong to groups, and groups hold the rights. A new site has three groups:[^1]

| Group | Who is in it |
|---|---|
| Guest | Visitors who are not logged in |
| Registered Users | Every account |
| Administrators | People you put there |

Concrete counts logged-in users as members of Guest too,[^8] so a right given to Guest is a right for everyone.

There is no ready-made group for editors. Make your own under **Dashboard → Members → User Groups**,[^7] then give it rights as described in [roles and permissions](doc:concrete-cms/admin/roles).

## Nested groups

A right given to a group also covers the groups below it.[^2] If "Writers" sits under "Editors", writers can do everything editors can. To avoid that, keep the groups side by side.

## The admin account

The account created at installation[^1] is not an ordinary administrator. It passes every permission check. Members of the Administrators group can be locked out by a bad setting, and `admin` cannot.[^3]

Keep it for repairs. Store its password safely, give each person their own account in Administrators, and make sure `admin` does not belong to someone who might leave.

## Who can open the dashboard

The dashboard is a set of pages, and entering it takes the View right on them.[^4] A new site gives that to Administrators only.[^1]

Some actions need a separate right as well: opening the user search, the sitemap, or installing packages.[^6] **Tracking Codes** has none. Its save action checks only the form token,[^5] so whoever can open that page can add a script to every public page. Treat the View right on it as you would the right to edit the theme.
