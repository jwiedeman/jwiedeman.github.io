---
title: Groups and permissions
summary: "A new site has one group, admin. Make others under Settings, and tick the actions each may use, module by module."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Core/Installer/Data/install.sql
    quotes:
      - "INSERT INTO `groups` (`id`, `name`, `parameters`) VALUES (1, 'admin', NULL)"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Groups/Installer/Installer.php
    quotes:
      - "$this->setNavigation($navigationSettingsId, 'Groups', 'groups/index',"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Groups/Layout/Templates/Edit.html.twig
    quotes:
      - "{{ 'lbl.Dashboard'|trans|ucfirst }}"
      - "{{ 'lbl.Permissions'|trans|ucfirst }}"
      - "{{ 'lbl.DisplayWidgets'|trans|ucfirst }}"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Groups/Actions/Edit.php
    quotes:
      - "->in(BACKEND_MODULES_PATH . '/*/Actions') ->in(BACKEND_MODULES_PATH . '/*/Ajax');"
      - "if (BackendAuthentication::isAllowedModule($module)) {"
      - "// only allow deletion of empty groups"
      - "$this->hiddenOnDashboard = BackendGroupsModel::getSetting($this->id, 'hidden_on_dashboard');"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Core/Engine/Authentication.php
    quotes:
      - "SELECT gra.module, gra.action, MAX(gra.level) AS level"
      - "INNER JOIN users_groups AS ug ON u.id = ug.user_id"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Settings/Installer/Installer.php
    quotes:
      - "$this->setActionRights(1, $this->getModule(), 'Email'); $this->setActionRights(1, $this->getModule(), 'Index'); $this->setActionRights(1, $this->getModule(), 'Seo'); $this->setActionRights(1, $this->getModule(), 'TestEmailConnection'); }"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Settings/Ajax/ClearCache.php
    quotes:
      - "'command' => 'forkcms:cache:clear',"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Core/Engine/Url.php
    quotes:
      - "if (!Authentication::isAllowedAction($action, $this->getModule())) { // set correct headers header('HTTP/1.1 403 Forbidden');"
      - "'/error?type=action-not-allowed',"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Settings/Actions/Index.php
    quotes:
      - "'site_html_head',"
      - "'google_tracking_google_tag_manager_container_id',"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/README.md
    quotes:
      - "HTML is allowed in translations because you sometimes need it."
      - "Owners of a website can narrow down who can add/edit translation strings using the group permissions."
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Users/Actions/Edit.php
    quotes:
      - "&& ($this->authenticatedUser->getUserId() != $this->id && !BackendAuthentication::isAllowedAction('Add'))"
      - "$this->form->addMultiCheckbox('groups', BackendGroupsModel::getAll(), $checkedGroups);"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Users/Actions/Add.php
    quotes:
      - '$this->form->addMultiCheckbox(''groups'', $groups, $checkedGroups);'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Extensions/Actions/UploadModule.php
    quotes:
      - '// directories we are allowed to upload to'
      - '''src/Backend/Modules/'', ''src/Frontend/Modules/'','
order: 3
---

A new site has one group, `admin`.[^1] There is no editor or author role until you make one. The list is under [[fact:fork-cms#groups_path]].[^2]

## Make a group for editors

1. Add a group and give it a name.
2. On the **Dashboard** tab choose the widgets its members see. This changes what is shown, not what is allowed.[^4]
3. On the **Permissions** tab tick the actions.[^3]
4. Save, then sign in as a member and try the job they have to do.

The last step is needed because the permission list is very fine. It shows one box for nearly every screen of each module and for the background requests those screens make.[^4] If you tick the edit screen but miss a background request, the page opens and one button on it fails. Fork answers that request with a 403 error.[^8]

You only see modules that you may use yourself.[^4] If a module is missing from the list, sign in as someone who has it.

## Someone in two groups

A user can be in several groups. Fork adds the rights together and takes the highest,[^5] so a second group can only add rights. To take something away, change or remove the group that grants it.

## Permissions to be careful with

| Permission | What it really allows |
|---|---|
| Settings → Index | The general settings, including the [script fields](doc:fork-cms/setup/add-scripts) and the Google IDs.[^9] Whoever has it can run any code on every page |
| Groups → Edit | Changing the rights of any group, including their own, in every module they can already open[^4] |
| Users → Add | Creating a user in any group, `admin` included.[^12] Together with Users → Edit, also moving existing users, themselves included[^11] |
| Extensions → UploadModule | Putting PHP files on the server,[^13] which is full control of the site |
| Locale | Translations may contain HTML by design, and Fork will not treat misuse of that as a security hole.[^10] Limit it to people you trust with the site's code |

## Administrators who cannot clear the cache

The installer gives `admin` four actions in the Settings module, and the **Tools** screen with its cache button is not one of them.[^6] The [God user](doc:fork-cms/admin/access-overview#the-god-user) sees it anyway, so whoever set up the site does not notice. Open the group and tick both `Tools` and `ClearCache` under Settings. The second is the request behind the button.[^7]

## Delete a group

Fork shows the delete button only when no users are left in the group.[^4] Move them to another group first.
