---
title: How access works
summary: Rights come from groups, except for the God user made during installation, who can do everything and cannot be deleted.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.fork-cms.com/documentation/detail/user-guide/settings
    quotes:
      - "The users are logins that can be used to access the cms (backend) or the API."
      - "The permissions of these users are set by groups."
  - url: https://docs.fork-cms.com/documentation/detail/user-guide/standard-modules
    quotes:
      - "It enables visitors to create their own profile. In the backend you can manage these profiles"
  - url: https://docs.fork-cms.com/documentation/detail/installation/installation-wizard
    quotes:
      - 'The user you create here has "god status"'
      - "which means he has all rights"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Core/Engine/Authentication.php
    quotes:
      - "if (in_array($module, BackendModel::getModules(), true) && self::getUser()->isGod()) { return true; }"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Users/Actions/Delete.php
    quotes:
      - "// God-users can't be deleted"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Users/Actions/Edit.php
    quotes:
      - "if ($this->user->isGod()) { $this->form->getField('email')->setAttributes(['disabled' => 'disabled']); }"
      - "// check if we're god or same user"
      - "if ($this->authenticatedUser->getUserId() != $this->record['id'] ) { $user['active'] = $fields['active']->isChecked(); }"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Authentication/Actions/Index.php
    quotes:
      - "->addText('backend_email')"
      - "->addPassword('backend_password')"
      - "if (BackendModel::getSession()->get('backend_login_attempts', 0) >= 5) {"
  - url: https://github.com/forkcms/forkcms/branches/all
    quotes:
      - "2fa-login Copy branch name to clipboard Mar 15, 2024"
  - url: https://github.com/forkcms/forkcms/security/advisories/GHSA-fcr9-v5pf-4x98
    quotes:
      - 'Affected versions <= 5.12.1 Patched versions 5.12.2'
      - 'ANY authenticated backend user - including the lowest-privileged editor'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/UPGRADE_5.0.md
    quotes:
      - "The full API is removed."
order: 1
---

Fork has two kinds of account, and they have nothing to do with each other:

| Account | Signs in to | Managed in |
|---|---|---|
| User | The back end at `/private` | [[fact:fork-cms#users_path]][^1] |
| Profile | The public site, for members-only pages | The Profiles module[^2] |

A user's rights come from the [groups](doc:fork-cms/admin/roles) they belong to.[^1] There is nothing to set on the user alone. The documentation says users can also sign in to an API,[^1] but version 5 removed it.[^10]

## The God user

The account made during installation has "god status".[^3] It is a mark on the account and not a group: Fork answers every permission question with yes for this user.[^4]

- It cannot be deleted,[^5] and its email address cannot be changed on the edit screen.[^6]
- Only this user can set another person's password on the edit screen.[^6]
- It can be deactivated. The edit screen lets another administrator untick the account's CMS access, with no exception for God.[^6] That is the way to shut out a former agency without its help, but then nobody has the full rights.

So the address entered at installation matters. If an agency installed the site, that account is probably still theirs. Agree in writing who holds it, or ask for its password to be handed over. Taking it out of the admin group changes nothing.

## Sign-in

The login form asks for an email address and a password and nothing else.[^7] A branch for two-factor login exists, last changed in March 2024,[^8] but it is not in the released code. If you want a second factor, put one in front of `/private` on the web server or at your CDN.

After five failed attempts Fork makes the visitor wait.[^7] The count is kept in the visitor's session, so a script that starts a new session for each attempt is not slowed down. This is another reason to limit `/private` by address or by a second login.

## Old versions let any user take over

In Fork 5.12.1 and earlier, any back-end user could become God, whatever their group allowed. Version 5.12.2 closed the hole,[^9] so update before you rely on groups.
