---
title: How access works
summary: 'Back-end users, front-end members and Contao Manager accounts are three separate lists, and an editor needs rights in several places before a page can be edited.'
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.contao.org/5.x/manual/en/introduction/contao-quickstart/
    quotes:
      - 'we distinguish between "users" who have access to the back end and "members" who have access to the front end'
      - 'You can access the back end by adding /contao to the URL of your website.'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/languages/en/modules.xlf
    quotes:
      - 'Manage user accounts (back end)'
      - 'Manage member accounts (front end)'
  - url: https://docs.contao.org/5.x/manual/en/installation/contao-manager/
    quotes:
      - 'This account is independent from the following Contao installation.'
      - 'with ADMIN rights you can invite other users to the Contao Manager'
      - 'may update and install packages and change system settings'
      - 'the user data in the users.json'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/languages/en/tl_user.xlf
    quotes:
      - 'Here you can select which operations are allowed for which table.'
      - 'Administrators have unlimited access to all modules and elements!'
  - url: https://docs.contao.org/5.x/manual/en/user-management/users/
    quotes:
      - 'Normal users, unlike administrators, have no rights at all by default'
      - 'in which you activate the modules "Page structure" and "Articles"'
      - 'see more than just an empty page'
      - 'you have to assign access rights to the pages that a user should be able to edit'
      - 'The different permissions are added together'
      - 'to be able to click on the corresponding navigation icons'
      - 'Here you define the access to content elements.'
  - url: https://github.com/contao/contao/blob/5.7/core-bundle/contao/dca/tl_user_group.php
    quotes:
      - '{cud_legend},cud;{alexf_legend:hide},alexf'
  - url: https://docs.contao.org/5.x/manual/en/site-structure/website-root/
    quotes:
      - 'Similar to the Unix permissions system, each page belongs to a specific user and user group'
      - 'If you do not select this option, the access rights will be inherited from a parent page.'
      - 'access protection refers to the protection of a page from access in the front end'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/languages/en/default.xlf
    quotes:
      - 'Edit page hierarchy'
      - 'Edit article hierarchy'
      - '<source>Everybody</source>'
  - url: https://docs.contao.org/5.x/manual/en/user-management/members/
    quotes:
      - 'Members are also organized in groups and inherit access rights to protected pages from them.'
order: 1
---

A Contao site has up to three separate sets of accounts. Removing someone from one leaves the others untouched.

| Account | Signs in to | Managed under |
|---|---|---|
| User | The back end, at `/contao`[^1] | **Accounts → Users**[^2] |
| Member | Protected pages on the website | **Accounts → Members**[^2] |
| Contao Manager account | The update and installation tool | The Manager's own **Accounts** screen[^3] |

The third is easy to forget. Manager accounts are independent of the Contao installation and are kept in a `users.json` file. One with the INSTALL permission can install packages and change system settings.[^3]

## Administrators and other users

An administrator can do everything.[^4] Any other user starts with no rights at all and gets them from [user groups](doc:contao/admin/roles). Rights from several groups add up.[^5]

## What an editor needs to edit a page

The settings are in two places, the user group and the page itself. A group that edits articles needs all of these:

1. **Modules:** the page structure and articles modules, or they are missing from the navigation.[^5]
2. **Pagemounts:** the part of the page tree the group works in.[^5]
3. **Allowed elements:** the types of content element the group may use.[^5]
4. **Allowed fields:** the input fields of `tl_page`, `tl_article` and `tl_content`. Without them the editor opens an article and sees an empty page.[^5]
5. **Table permissions:** which records may be created, updated and deleted.[^4] Contao 5.7 and 6 have this section.[^6]
6. **Access rights on the page itself**, set in the page structure and not in the group. Without them the edit icons cannot be clicked.[^5]

## Access rights on pages

Each page has an owner and a group, as files do on Unix.[^7] Separate rights to edit, move and delete pages and articles can be given to the owner, the group and everybody.[^8] A page without its own settings takes them from its parent,[^7] so set them once on the website root and make exceptions lower down.

Do not confuse **access rights** with **access protection**. The first controls the back end. The second hides a page from visitors until they sign in as a member[^7] of an allowed member group.[^9]
