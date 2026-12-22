---
title: Roles and permissions
summary: Bludit has three fixed roles. Authors manage their own pages, Editors manage everyone's, and only Administrators reach plugins, themes, settings and users.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/admin/views/new-user.php
    quotes:
      - "'options'=>array('author'=>$L->g('Author'), 'editor'=>$L->g('Editor'), 'admin'=>$L->g('Administrator'))"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-languages/en.json
    quotes:
      - 'Author: Can write and edit their own content. Editor: Can write and edit the content of others.'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/admin/themes/booty/html/sidebar.php
    quotes:
      - "<?php if (checkRole(array('admin'),false)): ?>"
      - "HTML_PATH_ADMIN_ROOT.'categories'"
      - "HTML_PATH_ADMIN_ROOT.'users'"
      - "HTML_PATH_ADMIN_ROOT.'settings'"
      - "HTML_PATH_ADMIN_ROOT.'plugins'"
      - "HTML_PATH_ADMIN_ROOT.'themes'"
      - "<?php if (checkRole(array('admin', 'editor'),false)): ?>"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/ajax/change-type.php
    quotes:
      - "checkRole(array('admin', 'editor', 'author'));"
      - "$allowed = array('published', 'sticky', 'static', 'draft');"
      - '// Authors can only change their own pages'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/admin/controllers/edit-user.php
    quotes:
      - '// Prevent non-administrators to change other users'
      - "unset($_POST['role']);"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/login.class.php
    quotes:
      - "return Session::get('role');"
      - "Session::set('role', $role);"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/pages.class.php
    quotes:
      - "$contentRaw = (empty($args['content']) ? '' : $args['content']);"
      - "file_put_contents(PATH_PAGES . $key . DS . FILENAME, $contentRaw)"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/admin/controllers/edit-content.php
    quotes:
      - 'if (checkRole(array(''author''), false)) {'
      - 'if ($page->username()!==$login->username()) {'
order: 3
---

Every account has one of three roles: Author, Editor or Administrator.[^1] You cannot rename them, add a fourth or change what one of them may do from the admin panel.

| Can they | Author | Editor | Administrator |
|---|---|---|---|
| Write and publish their own pages | Yes | Yes | Yes |
| Edit, unpublish or delete other people's pages | No | Yes | Yes |
| Change their own profile and password | Yes | Yes | Yes |
| Create categories | No | No | Yes |
| Use sidebar screens that plugins add | No | Yes | Yes |
| Manage users, plugins, themes and settings | No | No | Yes |

This follows Bludit's own description of the roles[^2] and the checks in the admin code.[^3][^5][^8]

## There is no approval step

An Author can publish, unpublish and pin their own pages without anybody's review.[^4] If you need a check before something goes live, ask authors to save drafts and have an Editor publish them. Nothing enforces it.

## Any author can add a script to a page

Bludit saves page content exactly as it is submitted, HTML included.[^7] So an Author can put a `<script>` into a page, and it runs for every visitor, including an Administrator who opens the page while signed in. Give accounts only to people you trust that far.

Adding a script to the whole site needs the [HTML Code plugin](doc:bludit/setup/add-scripts), and therefore an Administrator.

## A new role starts at the next sign-in

Bludit copies the role into the session when a person signs in, and checks that copy from then on.[^6] A demoted Administrator who is still signed in keeps full rights. To make the change take effect at once, [end their session](doc:bludit/admin/access-overview#end-somebodys-access-at-once).
