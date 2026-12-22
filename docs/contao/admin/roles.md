---
title: User groups and permissions
summary: 'What a user group can grant, how rights combine, and the permissions that amount to full control of the site.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/languages/en/modules.xlf
    quotes:
      - 'Manage user groups (back end)'
  - url: https://docs.contao.org/5.x/manual/en/user-management/users/
    quotes:
      - 'back end modules that have not been unlocked do not appear in the back end navigation'
      - 'The user cannot access folders outside the filemount.'
      - 'Here you define the access to content elements.'
      - 'Here you can define which page types the members of the user group are allowed to create'
      - 'Only the rights of the active groups are inherited.'
      - 'The rights of the active groups are inherited and additionally extended by individual rights.'
      - 'Only individual rights are used.'
      - 'No more rights can be inherited from a deactivated group.'
      - 'by not unlocking the fields for publishing an article or a news item for editors'
      - 'The user may rename, duplicate and move files and directories.'
      - 'The user is allowed to edit the content of certain files with the source code editor directly on the server.'
      - 'disable every single input field if necessary'
      - 'by default, normal users have no rights at all ("deny all")'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/languages/en/tl_user.xlf
    quotes:
      - 'Here you can select which operations are allowed for which table.'
      - 'Here you can grant access to one or more pages (subpages are included automatically).'
  - url: https://github.com/contao/contao/blob/5.7/core-bundle/contao/dca/tl_user_group.php
    quotes:
      - '{cud_legend},cud;{alexf_legend:hide},alexf'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/src/Security/User/ImplicitAdminUsers.php
    quotes:
      - '''tpl_editor'' => ''TemplateEditor'''
      - '''settings'' => ''SettingsModule'''
      - '''theme_import'' => ''ThemeImport'''
      - '''layout'' => ''ThemeLayout'''
      - '''unfiltered_html'' => ''UnfilteredHtml'''
      - '''listing'' => ''ListingModule'''
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/languages/en/default.xlf
    quotes:
      - 'Since layouts can contain arbitrary scripts, this user effectively has full control over the system.'
      - 'Since the module can contain arbitrary SQL queries'
      - 'Since themes can contain arbitrary templates and templates are PHP files'
      - 'Since settings include security-related settings'
      - 'Since the HTML code of that element is not filtered'
      - 'Since templates are PHP files, this user effectively has full control over the system.'
      - 'The same applies to anyone who can edit the group or add themselves to it.'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/src/Security/Voter/DataContainer/UserImplicitAdminVoter.php
    quotes:
      - '!$this->accessDecisionManager->decide($token, [''ROLE_ADMIN''])'
      - 'getNewlyGrantedValues'
  - url: https://github.com/contao/contao/security/advisories/GHSA-r9qp-pqx5-8369
    quotes:
      - 'escalates to arbitrary PHP execution on the server'
      - '5.3.50 5.7.12'
  - url: https://contao.org/en/news/contao-6-0-0-is-available
    quotes:
      - 'the Templates menu item has been removed from the backend'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/src/Controller/Backend/TemplateStudioController.php
    quotes:
      - '#[IsGranted(''ROLE_ADMIN'', message: ''Access restricted to administrators.'')]'
order: 3
---

Contao has no ready-made roles such as "Editor". You build your own as user groups under **Accounts → User groups**.[^1] Everything is denied until a group or the user account allows it.[^2]

## What a group can grant

| Section | Controls |
|---|---|
| Allowed modules | Which back-end modules, theme modules and front-end modules are available. Others do not appear in the navigation[^2] |
| Allowed elements | Which content elements and form fields can be used[^2] |
| Pagemounts | Which pages are visible, including the pages below them,[^3] and which page types can be created[^2] |
| Filemounts | Which folders are visible, and whether files can be uploaded, edited, moved or deleted[^2] |
| Table permissions | Which records can be created, updated and deleted.[^3] In Contao 5.7 and 6[^4] |
| Allowed fields | Which single input fields can be edited[^2] |

Seeing a page is not enough to edit it. The [rights on the page itself](doc:contao/admin/access-overview#access-rights-on-pages) are set in the page structure.

**Allowed fields** gives you a simple approval step. Leave out the publishing fields for articles and news, and editors can write but not publish.[^2]

## Rights that make someone an administrator in practice

Contao itself treats some permissions as implicit administrator rights[^5] and warns that users and groups with one of them effectively have full control over the system. These are its reasons:[^6]

| Permission | Why |
|---|---|
| Edit page layouts | A layout can contain any script |
| Unfiltered HTML element or module | Its code is not filtered |
| Import themes | A theme can contain templates, which are PHP files |
| Templates module | Same reason |
| Settings module | It holds security settings |
| Listing module | It can contain SQL queries |

This matters for marketing teams. The [script fields](doc:contao/setup/add-scripts) are in the page layout, so whoever may add tags there holds one of these rights. **Allowed fields** can hide the other layout settings, but not what a script can do. Install a tag manager once and give people access to that instead, or have an administrator add the tags. A tag manager can run scripts on the site too, so limit who can publish in it.

Only an administrator can grant these permissions.[^7] Someone who can edit or join a group that already has them gets the same control,[^6] so do not hand out user management lightly. Before Contao 5.3.50 and 5.7.12, a user who was allowed to manage users could give themselves the theme import right and run PHP on the server.[^8]

In Contao 6 the Templates module is gone.[^9] Its replacement, Template Studio, opens for administrators only.[^10]

## Combine groups and individual rights

A user can be in several groups, and the rights add up. **Permission inheritance** in the user account decides what else counts:[^2]

| Setting | Effect |
|---|---|
| Use group settings only | Only the rights of the active groups |
| Extend group settings | Group rights plus rights set on the user |
| Use individual settings only | Group rights are ignored |

Stay with the first where you can. Individual rights are easy to miss when you later check who can do what. Deactivating a group takes its rights away from all its members at once.[^2]
