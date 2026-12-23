---
title: Roles and permissions
summary: A Liferay role works in the whole instance, one site, one organization, one asset library or one account. Choose the narrowest that fits.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/portal-kernel/src/com/liferay/portal/kernel/model/role/RoleConstants.java
    quotes:
      - "public static final int TYPE_REGULAR = 1;"
      - "public static final int TYPE_SITE = 2;"
      - "public static final int TYPE_ORGANIZATION = 3;"
      - "public static final int TYPE_DEPOT = 5;"
      - "public static final int TYPE_ACCOUNT = 6;"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/portal-impl/src/portal.properties
    quotes:
      - "Administrators are super users who can do anything."
      - "Analytics Administrators are users who can view data across the company but cannot make changes except to the company preferences."
      - "Unauthenticated users always have this role."
      - "This is an implied role with respect to the objects users create."
      - "Authenticated users should be assigned this role."
      - "Power Users have their own personal site."
      - "Site Administrators are super users of their site but cannot make other users into Site Administrators."
      - "All users who belong to a site have this role within that site."
      - "Site Owners are super users of their site and can assign site roles to users."
      - "Organization Administrators are super users of their organization but cannot make other users into Organization Administrators."
      - "Organization Owners are super users of their organization and can assign organization roles to users."
      - "For example, if set to true, to be able to have access to a document, a"
      - "permissions.view.dynamic.inheritance=true"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/roles/roles-admin-web/src/main/java/com/liferay/roles/admin/web/internal/application/list/RolesPanelApp.java
    quotes:
      - "PanelCategoryKeys.CONTROL_PANEL_USERS"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/roles/roles-admin-web/src/main/java/com/liferay/roles/admin/web/internal/display/context/RoleDisplayContext.java
    quotes:
      - 'tabsNames.add("define-permissions");'
      - 'tabsNames.add("assignees");'
      - "if (_currentRoleTypeContributor.isAllowAssignMembers(role) &&"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/roles/roles-admin-impl/src/main/java/com/liferay/roles/admin/internal/role/type/contributor/SiteRoleTypeContributor.java
    quotes:
      - "public boolean isAllowAssignMembers(Role role) { return false; }"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/site/site-memberships-web/src/main/java/com/liferay/site/memberships/web/internal/display/context/UsersManagementToolbarDisplayContext.java
    quotes:
      - 'httpServletRequest, "assign-roles"'
      - "ActionKeys.ASSIGN_USER_ROLES"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/portal-language/portal-language-lang/src/main/resources/content/Language.properties
    quotes:
      - "define-permissions=Define Permissions"
      - "assignees=Assignees"
      - "category.site_administration.members=People"
      - "assign-roles=Assign Roles"
order: 3
---

Every role has a type, and the type decides where it counts. You cannot give a site role to someone for the whole instance. The names and defaults here are from the source code of 2026.Q3.

| Type | Counts in |
|---|---|
| Regular | The whole instance |
| Site | One site |
| Organization | One organization |
| Asset library | One asset library |
| Account | One business account |

These are the types you will meet most.[^1] Pick the narrowest that does the job.

## The main built-in roles

Liferay describes them like this:[^2]

| Role | What it gives |
|---|---|
| Administrator | Everything, on every site |
| Analytics Administrator | Sees data across the instance. Can change only the instance's preferences |
| Power User | A personal site |
| User | Meant for everyone with an account |
| Guest | Every visitor who is not logged in |
| Owner | Implied, for things you created yourself |
| Site Administrator | Everything in one site, except making more Site Administrators |
| Site Owner | Everything in one site, and may assign site roles |
| Site Member | Everyone who belongs to the site |

Organizations have the same split between an administrator, who cannot appoint others, and an owner, who can.[^2]

The difference between Site Administrator and Site Owner is the one people trip over. If a site administrator cannot promote a colleague, that is by design. Ask a Site Owner or an Administrator.

## Make a role of your own

There is no built-in role for "may edit news, nothing else". You build it:

1. Open **Control Panel → Users → Roles**.[^3]
2. On the tab for the type you want, add a role and save it.
3. On its **Define Permissions** tab, search for the application, such as Blogs, and tick the actions.

Then assign it. Regular roles have an **Assignees** tab. **Site roles do not**,[^4][^5] because a site role means nothing until you say which site. Go to the site itself, open **People → Memberships**, select the people and choose **Assign Roles**.[^6][^7]

## Who can place tracking code?

Liferay has no role called marketer or tag manager. Two kinds of access matter, and [the method you use](doc:liferay/setup/add-scripts) decides which:

- The analytics field sits in Site Settings. The person needs access to that site's configuration.
- A client extension has to be deployed or added for the instance first. After that, someone who can configure pages can turn it on.

Both allow any script to run on the site. Give them to few people.

## Someone cannot open a file they have access to

Check the folders above it. By default, a person needs permission to view a document's folder and all the folders above that one, not only the document.[^2]
