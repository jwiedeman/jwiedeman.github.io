---
title: 'Groups, permissions and access'
summary: 'Rights come from groups you build action by action, except for the God user made at installation, who can do everything and cannot be deleted.'
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.fork-cms.com/documentation/detail/user-guide/settings
    quotes:
      - 'The users are logins that can be used to access the cms (backend) or the API.'
      - 'The permissions of these users are set by groups.'
  - url: https://docs.fork-cms.com/documentation/detail/user-guide/standard-modules
    quotes:
      - 'It enables visitors to create their own profile. In the backend you can manage these profiles'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Core/Installer/Data/install.sql
    quotes:
      - "INSERT INTO `groups` (`id`, `name`, `parameters`) VALUES (1, 'admin', NULL)"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Groups/Installer/Installer.php
    quotes:
      - "$this->setNavigation($navigationSettingsId, 'Groups', 'groups/index',"
  - url: https://github.com/forkcms/forkcms/security/advisories/GHSA-fcr9-v5pf-4x98
    quotes:
      - 'Affected versions <= 5.12.1 Patched versions 5.12.2'
      - 'ANY authenticated backend user - including the lowest-privileged editor'
  - url: https://docs.fork-cms.com/documentation/detail/installation/installation-wizard
    quotes:
      - 'The user you create here has "god status"'
      - 'which means he has all rights'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Core/Engine/Authentication.php
    quotes:
      - 'if (in_array($module, BackendModel::getModules(), true) && self::getUser()->isGod()) { return true; }'
      - 'SELECT gra.module, gra.action, MAX(gra.level) AS level'
      - 'INNER JOIN users_groups AS ug ON u.id = ug.user_id'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Users/Actions/Delete.php
    quotes:
      - "// God-users can't be deleted"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Users/Actions/Edit.php
    quotes:
      - "if ($this->user->isGod()) { $this->form->getField('email')->setAttributes(['disabled' => 'disabled']); }"
      - "// check if we're god or same user"
      - "if ($this->authenticatedUser->getUserId() != $this->record['id'] ) { $user['active'] = $fields['active']->isChecked(); }"
      - "&& ($this->authenticatedUser->getUserId() != $this->id && !BackendAuthentication::isAllowedAction('Add'))"
      - "$this->form->addMultiCheckbox('groups', BackendGroupsModel::getAll(), $checkedGroups);"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Groups/Actions/Edit.php
    quotes:
      - "->in(BACKEND_MODULES_PATH . '/*/Actions') ->in(BACKEND_MODULES_PATH . '/*/Ajax');"
      - 'if (BackendAuthentication::isAllowedModule($module)) {'
      - '// only allow deletion of empty groups'
      - "$this->hiddenOnDashboard = BackendGroupsModel::getSetting($this->id, 'hidden_on_dashboard');"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Groups/Layout/Templates/Edit.html.twig
    quotes:
      - "{{ 'lbl.Dashboard'|trans|ucfirst }}"
      - "{{ 'lbl.Permissions'|trans|ucfirst }}"
      - "{{ 'lbl.DisplayWidgets'|trans|ucfirst }}"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Core/Engine/Url.php
    quotes:
      - "if (!Authentication::isAllowedAction($action, $this->getModule())) { // set correct headers header('HTTP/1.1 403 Forbidden');"
      - "'/error?type=action-not-allowed',"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Settings/Actions/Index.php
    quotes:
      - "'site_html_head',"
      - "'google_tracking_google_tag_manager_container_id',"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Users/Actions/Add.php
    quotes:
      - "$this->form->addMultiCheckbox('groups', $groups, $checkedGroups);"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Extensions/Actions/UploadModule.php
    quotes:
      - '// directories we are allowed to upload to'
      - "'src/Backend/Modules/', 'src/Frontend/Modules/',"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/README.md
    quotes:
      - 'HTML is allowed in translations because you sometimes need it.'
      - 'Owners of a website can narrow down who can add/edit translation strings using the group permissions.'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Settings/Installer/Installer.php
    quotes:
      - "$this->setActionRights(1, $this->getModule(), 'Email'); $this->setActionRights(1, $this->getModule(), 'Index'); $this->setActionRights(1, $this->getModule(), 'Seo'); $this->setActionRights(1, $this->getModule(), 'TestEmailConnection'); }"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Settings/Ajax/ClearCache.php
    quotes:
      - "'command' => 'forkcms:cache:clear',"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Authentication/Actions/Index.php
    quotes:
      - "->addText('backend_email')"
      - "->addPassword('backend_password')"
      - "if (BackendModel::getSession()->get('backend_login_attempts', 0) >= 5) {"
  - url: https://github.com/forkcms/forkcms/branches/all
    quotes:
      - '2fa-login Copy branch name to clipboard Mar 15, 2024'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/UPGRADE_5.0.md
    quotes:
      - 'The full API is removed.'
order: 1
---

Fork has two kinds of account, and they have nothing to do with each other:

| Account | Signs in to | Managed in |
|---|---|---|
| User | The back end at `/private` | [[fact:fork-cms#users_path]][^1] |
| Profile | The public site, for members-only pages | The Profiles module[^2] |

A user's rights come from the groups they belong to.[^1] A new site has one group, `admin`.[^3] There is no editor or author role until you make one, under [[fact:fork-cms#groups_path]].[^4]

Update to 5.12.2 or later before you rely on groups. In 5.12.1 and earlier, any back-end user could turn their account into a [God user](#the-god-user), whatever their group allowed.[^5]

## The God user

The account made during installation has "god status".[^6] It is a mark on the account and not a group: Fork answers every permission question with yes for this user.[^7] Taking it out of the `admin` group changes nothing.

- It cannot be deleted,[^8] and its email address cannot be changed on the edit screen.[^9]
- Only this user can set another person's password on the edit screen.[^9]
- It can be deactivated. The edit screen lets another administrator untick the account's CMS access, with no exception for God.[^9] That is the way to shut out a former agency without its help, but then nobody has the full rights.

If an agency installed the site, that account is probably still theirs. Agree in writing who holds it, or ask for its password to be handed over.

## Make a group for editors

1. Add a group and give it a name.
2. On the **Dashboard** tab choose the widgets its members see. This changes what is shown, not what is allowed.[^10]
3. On the **Permissions** tab tick the actions.[^11]
4. Save, then sign in as a member and try the job they have to do.

The last step is needed because the permission list is very fine. It shows one box for nearly every screen of each module and for the background requests those screens make.[^10] If you tick the edit screen but miss a background request, the page opens and one button on it fails. Fork answers that request with a 403 error.[^12]

You only see modules that you may use yourself.[^10] If a module is missing from the list, sign in as someone who has it.

A user can be in several groups. Fork adds the rights together and takes the highest,[^7] so a second group can only add rights. To take something away, change or remove the group that grants it.

Fork shows the delete button for a group only when no users are left in it.[^10]

## Permissions to be careful with

| Permission | What it really allows |
|---|---|
| Settings → Index | The general settings, including the [script fields](doc:fork-cms/setup/add-scripts) and the Google IDs.[^13] Whoever has it can run any code on every page |
| Groups → Edit | Changing the rights of any group, including their own, in every module they can already open[^10] |
| Users → Add | Creating a user in any group, `admin` included.[^14] Together with Users → Edit, also moving existing users, themselves included[^9] |
| Extensions → UploadModule | Putting PHP files on the server,[^15] which is full control of the site |
| Locale | Translations may contain HTML by design, and Fork will not treat misuse of that as a security hole.[^16] Limit it to people you trust with the site's code |

## Administrators who cannot clear the cache

The installer gives `admin` four actions in the Settings module, and the **Tools** screen with its cache button is not one of them.[^17] The God user sees it anyway, so whoever set up the site does not notice. Open the group and tick both `Tools` and `ClearCache` under Settings. The second is the request behind the button.[^18]

## Protect the sign-in

The login form asks for an email address and a password and nothing else.[^19] A branch for two-factor login exists, last changed in March 2024,[^20] but it is not in the released code. If you want a second factor, put one in front of `/private` on the web server or at your CDN.

After five failed attempts Fork makes the visitor wait.[^19] The count is kept in the visitor's session, so a script that starts a new session for each attempt is not slowed down. This is another reason to limit `/private` by address or by a second login.

The documentation says users can also sign in to an API,[^1] but version 5 removed it.[^21]
