---
title: How access works
summary: Groups hold permissions, and page settings limit who edits what. By default everyone who can open Pages can also edit and publish every page.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.silverstripe.org/en/6/developer_guides/security/permissions/
    quotes:
      - 'Permissions are defined on a group-by-group basis.'
      - 'any user granted the ADMIN permission has all other permissions granted to them'
      - 'The CMS_ACCESS_LeftAndMain permission grants access to every single area of the CMS, without exception.'
  - url: https://github.com/silverstripe/silverstripe-siteconfig/blob/6.3.0/code/SiteConfig.php
    quotes:
      - '"CanEditType" => "LoggedInUsers",'
      - 'Anyone who can log-in to the CMS'
      - 'Who can edit pages on this site?'
      - 'return Permission::checkMember($member, "EDIT_SITECONFIG");'
  - url: https://github.com/silverstripe/silverstripe-cms/blob/6.3.5/code/Model/SiteTree.php
    quotes:
      - '// Default to relying on edit permission return $this->canEdit($member);'
      - 'Who can edit this page?'
      - 'Inherit from parent page'
      - 'Only these groups (choose from list)'
  - url: https://github.com/silverstripe/silverstripe-framework/blob/6.3.22/src/Security/Group.php
    quotes:
      - 'If you choose a parent group, this group will take all it\''s roles'
      - 'Permission::grant($authorGroup->ID, ''CMS_ACCESS_CMSMain'');'
      - 'Permission::grant($adminGroup->ID, ''ADMIN'');'
  - url: https://docs.silverstripe.org/en/6/developer_guides/security/authentication/
    quotes:
      - 'password to be configured for a single special user outside of the normal membership system'
      - 'This means that the password can be reset or changed by simply updating the .env file.'
  - url: https://github.com/silverstripe/silverstripe-framework/blob/6.3.22/src/Security/MemberAuthenticator/MemberAuthenticator.php
    quotes:
      - '// If logging is as default admin, ensure record is setup correctly'
      - 'findOrCreateDefaultAdmin()'
  - url: https://github.com/silverstripe/silverstripe-reports/blob/6.3.2/code/SecurityReport/Reports/UserSecurityReport.php
    quotes:
      - 'Users, Groups and Permissions'
      - 'Permission::checkMember($member, "CMS_ACCESS_SecurityAdmin")'
      - 'unset($columns[''LastLoggedIn'']);'
  - url: https://github.com/silverstripe/silverstripe-framework/blob/6.3.22/src/Security/Security.php
    quotes:
      - 'private static $login_recording = false;'
  - url: https://docs.silverstripe.org/en/6/project_governance/supported_modules/
    quotes:
      - 'silverstripe/totp-authenticator'
  - url: https://docs.silverstripe.org/en/6/changelogs/6.3.0/
    quotes:
      - 'whether those are assigned to the group directly, granted through a role, or inherited from an ancestor group'
order: 1
---

Permissions belong to groups, not to people.[^1] A person can do whatever any of their groups allows. A second set of controls, on the pages themselves, limits which pages they can touch.

| Layer | Where | What it decides |
|---|---|---|
| Group | **Security > Groups** | Which sections and special powers its members have |
| [Role](doc:silverstripe/admin/roles) | **Security > Roles** | A reusable set of permissions to give to groups |
| Site settings | **Settings > Access** | Who can edit pages that set no rule of their own |
| Page settings | A page's **Settings** tab | Who can view and edit that page and the pages below it |

A new site has two groups if none existed when the database was built. **Administrators** can do everything, and **Content Authors** can work with pages, files and reports.[^4] A group placed inside another also gets the parent's roles and permissions.[^10]

## Editors can change every page by default

In **Settings > Access**, "Who can edit pages on this site?" starts as "Anyone who can log-in to the CMS".[^2] Pages inherit that. There is also no separate right to publish: the CMS lets anyone who can edit a page publish it.[^3] So a new Content Author can put a change live on the home page.

To limit a group to one part of the site:

1. Open the top page of that part and go to its **Settings** tab.
2. Under "Who can edit this page?", choose "Only these groups (choose from list)" and pick the group.[^3]
3. Leave the pages below on "Inherit from parent page".[^3]
4. Do the same for the rest of the site, or change the default in **Settings > Access** to the groups that may edit everything.

Step 4 is the one people forget. Without it, the group is kept out of nothing.

## Two permissions that open everything

`ADMIN` includes every other permission.[^1] `CMS_ACCESS_LeftAndMain`, shown as "Access to all CMS sections", opens every section without exception.[^1] That includes **Security**, where its holders can edit other users. **Settings** opens too, but changing anything there still takes `EDIT_SITECONFIG`.[^2] Do not use it as a basic "can log in" permission. Give access to single sections instead.

## The login that lives in .env

`SS_DEFAULT_ADMIN_USERNAME` and `SS_DEFAULT_ADMIN_PASSWORD` define one special user outside the normal list.[^5] Logging in with them creates the administrator record again if it is missing.[^6] Deleting that person in the CMS therefore does not lock them out.

Use it to set up the site and to get back in when every administrator has left. Then remove both lines, and change the password whenever someone with server access leaves.

## Review who has access

Open **Reports > Users, Groups and Permissions**. You need access to the Security section to see it.[^7] It leaves out the last login date unless login recording is on,[^7] and that is off by default.[^8] Turn it on with this setting, then flush. Dates are collected only from then on.

```yaml
SilverStripe\Security\Security:
  login_recording: true
```

Multi-factor login comes as separate modules that a developer adds. The supported one for codes from an app is `silverstripe/totp-authenticator`.[^9]
