---
title: Add and remove users
summary: Add people under Control Panel, Users and Organizations. To remove someone, deactivate the account first. Delete appears only after that.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/users-admin/users-admin-web/src/main/java/com/liferay/users/admin/web/internal/application/list/UsersPanelApp.java
    quotes:
      - "PanelCategoryKeys.CONTROL_PANEL_USERS"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/portal-language/portal-language-lang/src/main/resources/content/Language.properties
    quotes:
      - "com_liferay_users_admin_web_portlet_UsersAdminPortlet=Users and Organizations"
      - "com_liferay_users_admin_web_portlet_ServiceAccountsPortlet=Service Accounts"
      - "add-user=Add User"
      - "delete-personal-data=Delete Personal Data"
      - "allow-strangers-to-create-accounts=Allow strangers to create accounts?"
      - "category.site_administration.members=People"
      - "com_liferay_site_memberships_web_portlet_SiteMembershipsPortlet=Memberships"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/users-admin/users-admin-web/src/main/java/com/liferay/users/admin/web/internal/servlet/taglib/util/UserActionDropdownItems.java
    quotes:
      - "if (!_user.isActive() && PropsValues.USERS_DELETE) {"
      - "(_user.getUserId() != _themeDisplay.getUserId())"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/user-associated-data/user-associated-data-web/src/main/java/com/liferay/user/associated/data/web/internal/user/action/contributor/ErasePersonalDataUserActionContributor.java
    quotes:
      - "the-user-must-be-deactivated-before-starting-the-data-erasure-"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/portal-impl/src/portal.properties
    quotes:
      - "company.security.strangers=true"
      - "company.security.strangers.verify=true"
      - "default.admin.password=test"
      - "default.admin.email.address.prefix=test"
      - "company.default.add.default.admin.user=true"
      - "passwords.default.policy.change.required=true"
      - "users.delete=true"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/headless/headless-admin-user/headless-admin-user-impl/rest-openapi.yaml
    quotes:
      - "Creates a new user account"
      - "Deletes the user account"
      - '"/user-accounts":'
      - "version: v1.0"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/headless/headless-admin-user/headless-admin-user-impl/rest-config.yaml
    quotes:
      - "baseURI: /headless-admin-user"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/site/site-memberships-web/src/main/java/com/liferay/site/memberships/web/internal/display/context/UsersManagementToolbarDisplayContext.java
    quotes:
      - "ActionKeys.ASSIGN_MEMBERS"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/user-associated-data/user-associated-data-web/src/main/java/com/liferay/user/associated/data/web/internal/user/action/contributor/BaseUADUserActionContributor.java
    quotes:
      - "!permissionChecker.isCompanyAdmin()"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/portal-impl/src/com/liferay/portal/service/impl/UserServiceImpl.java
    quotes:
      - "getPermissionChecker(), userId, ActionKeys.DELETE); userLocalService.deleteUser(userId);"
order: 2
---

An account belongs to the whole Liferay instance, not to one site. Creating it does not let the person edit anything. That takes a second step: a site membership or [a role](doc:liferay/admin/roles). The menus below are those of 2026.Q3, taken from Liferay's source code.

## Add someone

1. Open **Control Panel → Users → Users and Organizations**.[^1][^2]
2. Choose **Add User** and fill in the form.[^2]
3. Save, then open the new account's roles and add what the person needs.

For someone who works on one site only, skip instance-wide roles. In that site's menu, open **People → Memberships**[^2] and add them there. This needs the permission to assign members,[^8] so a site administrator can do it without access to the Control Panel.

If your company signs people in through a directory such as LDAP or SAML, add them there instead. An account made by hand next to it is easily forgotten when the person leaves.

## Remove someone

Liferay makes you do this in two steps. **Delete** is not offered while an account is active.[^3]

1. In **Users and Organizations**, open the actions menu next to the person and choose **Deactivate**. For most departures you can stop here.
2. To delete, change the filter to show inactive users. The person's menu now has **Delete**.

If Delete is still missing, you may lack the permission to delete users, or the setting `users.delete` is off on the server.[^3][^5] You cannot deactivate your own account,[^3] so another administrator has to do it.

Before you delete, check what depends on the account: scheduled jobs, connected applications, and workflows that send approvals to that person.

## Erase personal data

A request to erase someone's data is a separate action, **Delete Personal Data**, in the same menu.[^2] Only instance administrators see it.[^9] The account must be deactivated first, and Liferay offers to do that for you.[^4] It covers data inside Liferay only. Analytics tools and connected systems need their own requests.

## Two defaults to check

**Anyone can register.** By default, visitors can create their own accounts, after confirming their email address.[^5] An intranet rarely wants that. Turn off **Allow strangers to create accounts?** in Instance Settings.[^2]

**A test administrator may exist.** Liferay can create a first administrator whose email name and password are both `test`. It asks for a new password by default.[^5] On a server you have taken over, look for that account and deactivate it once you have your own.

## Through the API

Accounts can be created and deleted over REST at `/o/headless-admin-user/v1.0/user-accounts`.[^6][^7] The delete call does not check that the account was deactivated first,[^10] so test scripts on a copy first.

For programs, look at **Service Accounts** in the same Control Panel group.[^2] A script that runs as a real person stops when that person leaves.
