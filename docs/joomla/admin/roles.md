---
title: Roles and permissions
summary: "What each default Joomla user group can do, which groups can log in to the administrator, and how to build a group of your own."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/installation/sql/mysql/base.sql
    quotes:
      - '"core.login.site":{"6":1,"2":1},"core.login.admin":{"6":1}'
      - '"core.admin":{"8":1},"core.manage":{"7":1}'
      - '"core.create":{"6":1,"3":1},"core.delete":{"6":1},"core.edit":{"6":1,"4":1},"core.edit.state":{"6":1,"5":1},"core.edit.own":{"6":1,"3":1}'
      - '''com_content'', ''com_content'', ''{"core.admin":{"7":1},"core.manage":{"6":1}'
      - '''com_banners'', ''com_banners'', ''{"core.admin":{"7":1},"core.manage":{"6":1}}'''
      - '''com_contact'', ''com_contact'', ''{"core.admin":{"7":1},"core.manage":{"6":1}}'''
      - '''com_newsfeeds'', ''com_newsfeeds'', ''{"core.admin":{"7":1},"core.manage":{"6":1}}'''
      - '''com_finder'', ''com_finder'', ''{"core.admin":{"7":1},"core.manage":{"6":1}}'''
      - '(12, 46, ''Admin Menu'', '''', '''', 1, ''menu'', NULL, NULL, 1, ''mod_menu'', 3, 1,'
      - '(3, ''Special'', 3, ''[6,3,8]'')'
      - '''com_media'', ''com_media'', ''{"core.admin":{"7":1},"core.manage":{"6":1},"core.create":{"3":1},"core.delete":{"5":1}}'''
      - '''com_installer'', ''com_installer'', ''{"core.manage":{"7":0},"core.delete":{"7":0},"core.edit.state":{"7":0}}'''
      - '"8":{"filter_type":"NONE","filter_tags":"","filter_attributes":""}'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/components/com_content/src/View/Articles/HtmlView.php
    quotes:
      - 'ContentComponent::CONDITION_TRASHED && $canDo->get(''core.delete'')'
      - '$childBar->trash(''articles.trash'')->listCheck(true);'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/components/com_templates/src/Controller/TemplateController.php
    quotes:
      - 'return $this->app->getIdentity()->authorise(''core.admin'');'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/components/com_config/src/Dispatcher/Dispatcher.php
    quotes:
      - 'For everything else, user is required to have global core.admin permission to perform action'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/components/com_users/src/Controller/UserController.php
    quotes:
      - 'If I''m not a Super Admin, then disallow the edit.'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/joomla.ini
    quotes:
      - 'JACTION_ADMIN_GLOBAL="Super User"'
      - 'JACTION_LOGIN_ADMIN="Administrator Login"'
      - 'JACTION_MANAGE="Access Administration Interface"'
      - 'JACTION_EDITSTATE="Edit State"'
      - 'JACTION_EDITOWN="Edit Own"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/com_users.ini
    quotes:
      - 'COM_USERS_GROUP_FIELD_PARENT_LABEL="Group Parent"'
      - 'COM_USERS_GROUP_FIELD_TITLE_LABEL="Group Title"'
      - 'COM_USERS_USER_GROUPS_HAVING_ACCESS="User Groups With Viewing Access"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/components/com_users/tmpl/users/default.php
    quotes:
      - 'index.php?option=com_users&view=debuguser&user_id='
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/components/com_config/forms/application.xml
    quotes:
      - 'name="core.login.admin" title="JACTION_LOGIN_ADMIN"'
order: 3
---

Joomla's roles are user groups with preset permissions. These are the settings of a new site, read from the installer of Joomla 6.2.2.[^1] Any of them can be changed, so check a site you inherit.

| Group | Can log in to | Articles | Site management |
|---|---|---|---|
| Registered | Site | Read only | None |
| Author | Site | Create, edit own | None |
| Editor | Site | Also edit anyone's | None |
| Publisher | Site | Also publish and unpublish, delete media files | None |
| Manager | Site and administrator | All, including delete | Articles, media, contacts, banners, news feeds, Smart Search |
| Administrator | Site and administrator | All | Also users, menus, modules, plugins |
| Super Users | Everything | All | Everything |

**Author, Editor and Publisher cannot open the administrator.** They work from the public site through edit links and submission forms. If a writer needs the back end, give them Manager, or a group of your own.

**An Administrator is not a Super User.** They cannot install extensions, because the installer is denied to that group outright.[^1] They also cannot open Global Configuration[^4] or save template files,[^3] and they cannot edit a Super User's account.[^5] So a tag added through a template file needs a Super User, while a plugin's settings do not.

Super User status is itself a permission. Any group that is allowed the action named Super User in Global Configuration has it.[^6] When you audit a site, check that row as well as the members of the Super Users group.

## What the actions mean

Some labels in the permission lists are not obvious:[^6]

| Label | Allows |
|---|---|
| Administrator Login | Logging in at `/administrator` |
| Access Administration Interface | Opening that component once logged in |
| Edit Own | Editing items the person created |
| Edit State | Publishing, unpublishing and moving to the trash. Emptying the trash needs Delete [^2] |

A back-end group needs the first two together. With only the first, the person can log in but cannot open the component they came for. The group also needs the Special access level, because the administrator's own menu is a module with that level.[^1]

Script and HTML rights are not in this list. They are set by group under Text Filters, where only Super Users start with no filtering.[^1] See [add scripts and tags](doc:joomla/setup/add-scripts#custom-module).

## Make a group of your own

1. Go to **Users > Groups > New**. Enter a **Group Title** and choose a **Group Parent**.[^7] The group starts with everything the parent has, so choose the lowest one that fits.
2. Open the **Options > Permissions** of the component they will work in and allow what is missing. For a back-end group, a Super User must also allow **Administrator Login** in **System > Global Configuration > Permissions**, because that action is not in a component's list.[^9]
3. If they need to see restricted content or the administrator menu, open **Users > Access Levels**, choose the level and tick the group under **User Groups With Viewing Access**.[^7]
4. Test with a real account in that group. The user list also links to a permission report for each person,[^8] which shows the result for every component.

Add rights to a low group. Taking them away from a high one means using Denied, and [a denial cannot be undone further down](doc:joomla/admin/access-overview#where-the-settings-are).
