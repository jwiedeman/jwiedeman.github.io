---
title: Roles and permissions
summary: The core has no roles, so every login can edit theme code. SimplePress in the Community Edition adds Administrator and Editor, and both of its admin plugins can block sections for a user.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/theme-edit.php
    quotes:
      - '# variable settings login_cookie_check();'
      - '$SavedFile = $_POST[''edited_file''];'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/cookie_functions.php
    quotes:
      - 'return TRUE; // Cookie proves logged in status.'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/plugins/simplepress/includes/users.php
    quotes:
      - "'Administrator (full access)'"
      - "'Editor (page management)'"
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/plugins/simplepress/includes/hidden.php
    quotes:
      - "if (($_GET['id'] ?? '') !== 'simplepress') { return; }"
      - "'This section requires administrator role.'"
      - "in_array($file, ['theme', 'theme-edit', 'components', 'sitemap', 'navigation'], true)"
      - "'This section has been disabled by the administrator.'), 403);"
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/plugins/simplepress/includes/storage.php
    quotes:
      - "return $roles[$username] ?? 'administrator';"
  - url: https://cdn.jsdelivr.net/gh/GetSimpleCMS-CE/GetSimpleCMS-CE@v3.3.23.1/plugins/massiveAdmin/class/massiveAdmin.class.php
    quotes:
      - "'hidethemes' => ['theme.php', 'theme-edit.php'],"
      - "'hidepages' => ['pages.php', 'edit.php'],"
      - 'echo "You don''t have access to this page";'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/plugins/massiveAdmin/lang/en_US.php
    quotes:
      - "'HIDSECTIONTITLE' => 'What sections do you want to hide?',"
      - "'HIDEMENUTITLE' => 'User Manager & Sections',"
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/plugins/simplepress.php
    quotes:
      - "['settings-sidebar', wp_i18n('TAB_HIDDEN', 'Hidden sections'), 'hidden', 'hidden'],"
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/template/js/ckeditor/config.js
    quotes:
      - 'config.allowedContent = true; // disable acf'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/admin/setup.php
    quotes:
      - 'change_plugin(''gsConfigGUI.php'',true);'
order: 3
---

GetSimple's core has no roles. An admin screen asks only whether you are signed in.[^2] The theme editor is one of those screens,[^1] so any login can put PHP on the server. Give accounts only to people you trust that far.

The Community Edition (CE) comes with two admin plugins that narrow what a user sees. They work differently.

## SimplePress: two roles

SimplePress has **Administrator (full access)** and **Editor (page management)**.[^3] You choose the role when you [add the user](doc:getsimple-cms/admin/add-users).

The Editor role does less than its name suggests. It closes SimplePress's own settings,[^4] not GetSimple's. An Editor can still open **Theme → Edit Theme**, **Plugins** and **Settings** until you hide them. We checked this on CE 3.3.23.1.

Go to **Settings → Hidden sections**[^8] and tick at least **Themes**, **Plugins**, **Backups** and **GetSimple settings** for each Editor. SimplePress then answers those pages with a 403 error, even if the person types the address. Hiding **Themes** also covers components.[^4]

A user who has no saved role counts as an Administrator.[^5] That includes accounts made before you switched to SimplePress.

## Massive Admin: hidden sections only

Massive Admin has no roles. Under **Settings → User Manager & Sections → What sections do you want to hide?**[^7] you choose tabs to hide for each user. The tab disappears, and most of the pages behind it answer "You don't have access to this page".[^6]

The list of blocked pages is short. Hiding **Backups** hides only the tab. Hiding **Themes** blocks the theme chooser and the theme editor, but not **Edit Components**,[^6] and [components run PHP](doc:getsimple-cms/setup/add-scripts#in-a-component).

**If the site is installed in a subfolder, nothing is blocked.** The tabs are gone, but in our test on CE 3.3.23.1 the theme editor and the plugin list opened from their addresses. For a user who must stay away from code, SimplePress is the better of the two.

## Treat every login as trusted

We would not rely on either plugin to stop a hostile user. The installer also turns on GS Config GUI,[^10] a plugin that edits `gsconfig.php`, and hiding sections does not close it. In our test, a user with every section hidden could open it and save a change, under Massive Admin and SimplePress alike. Turn it off on the **Plugins** tab if anyone has limited access.

The page editor's own HTML filter is switched off,[^9] so anyone who can edit a page can add a script to it. For someone you do not trust with the server, take their text by email and publish it yourself, or use a system with roles in its core.
