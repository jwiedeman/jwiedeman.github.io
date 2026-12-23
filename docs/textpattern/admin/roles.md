---
title: Roles and permissions
summary: Six fixed roles, what each can do in version 4.9.3, and which ones can put scripts on the site.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/lib/admin_config.php
    quotes:
      - "1 => 'publisher',"
      - "0 => 'privs_none',"
      - "'admin.edit' => '1',"
      - "'admin.list' => '1,2,3',"
      - "'article.delete' => '1,2',"
      - "'article.edit' => '1,2,3',"
      - "'article.edit.own' => '1,2,3,4,5,6',"
      - "'article.publish' => '1,2,3,4',"
      - "'category' => '1,2,3',"
      - "'css' => '1,2, 6',"
      - "'diag' => '1,2',"
      - "'discuss' => '1,2,3',"
      - "'file' => '1,2,3,4',"
      - "'file.edit' => '1,2',"
      - "'form' => '1,2,3, 6',"
      - "'image' => '1,2,3,4,5,6',"
      - "'image.edit' => '1,2,3, 6',"
      - "'link' => '1,2,3',"
      - "'lore' => '1,2,3', // More?"
      - "'page' => '1,2,3, 6',"
      - "'plugin' => '1,2',"
      - "'prefs.site' => '1,2',"
      - "'section' => '1,2, 6',"
      - "'skin' => '1,2, 6',"
  - url: https://docs.textpattern.com/administration/user-roles-and-privileges
    quotes:
      - "edit full account data for any inferior role"
      - "And smd_user_manager can modify the default role titles, altogether creating new role types and associated rights"
      - "if the ‘Allow PHP in pages?’ preference is set to ‘Yes’ in the Preferences panel panel, then a Designer could use PHP"
  - url: https://textpattern.com/weblog/security-considerations-and-user-privileges-in-textpattern
    quotes:
      - "HTML, CSS and JavaScript content is permitted in any Textpattern article"
      - "Administrators are advised not to assign “Staff Writer” privileges to untrusted authors"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/include/txp_article.php
    quotes:
      - "if (!has_privs('article.publish') && $Status >= STATUS_LIVE) {"
      - "$Status = STATUS_PENDING;"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/vendors/Textpattern/DB/Data/core.prefs
    quotes:
      - '"allow_page_php_scripting": { "val": "0",'
      - '"allow_article_php_scripting": { "val": "0",'
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/UPGRADE.txt
    quotes:
      - "Replace everything in the /textpattern/ directory except:"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/include/txp_admin.php
    quotes:
      - "// Can't change your own role."
  - url: https://docs.textpattern.com/administration/plugins-panel
    quotes:
      - "To access the PHP code, select the plugin’s name"
order: 3
---

Each user has one role. This table follows the permission list in the 4.9.3 source code.[^1]

| | Publisher | Managing Editor | Copy Editor | Staff Writer | Freelancer | Designer |
|---|---|---|---|---|---|---|
| Write own articles | Yes | Yes | Yes | Yes | Yes | Yes |
| Publish | Yes | Yes | Yes | Yes | No | No |
| Edit others' articles | Yes | Yes | Yes | No | No | No |
| Delete others' articles | Yes | Yes | No | No | No | No |
| Upload images | Yes | Yes | Yes | Yes | Yes | Yes |
| Edit others' images | Yes | Yes | Yes | No | No | Yes |
| Upload files | Yes | Yes | Yes | Yes | No | No |
| Edit others' files | Yes | Yes | No | No | No | No |
| Links, categories, comments | Yes | Yes | Yes | No | No | No |
| Page templates and forms | Yes | Yes | Yes | No | No | Yes |
| Themes, sections, styles | Yes | Yes | No | No | No | Yes |
| Site preferences, plugins, diagnostics | Yes | Yes | No | No | No | No |
| Visitor logs | Yes | Yes | Yes | No | No | No |
| See the user list | Yes | Yes | Yes | No | No | No |
| Add, change and delete users | Yes | No | No | No | No | No |

A seventh choice, **None**, has no rights at all.[^1] When a Freelancer or Designer tries to publish, the article is saved as pending instead.[^4]

The official manual differs in places. It says, for example, that a Managing Editor can edit the accounts of lower roles.[^2] In the code only a Publisher can.[^1] Where they disagree, trust the code and test with a spare account.

## Who can put a script on the site

- **Everywhere:** any role that can edit page templates and forms. That includes the Copy Editor,[^1] which is easy to miss.
- **In an article:** any role that can publish. JavaScript is allowed in articles by design, and the developers advise against giving Staff Writer to people you do not trust.[^3] Use Freelancer for them.
- **As PHP on the server:** Publishers and Managing Editors, because they manage plugins[^1] and plugins are PHP that can be edited in the panel.[^8] PHP in templates and articles works only after you turn on **Allow PHP in pages?** or **Allow PHP in articles?** Both are off by default.[^5] With the first on, a Designer could use PHP in a template to gain administrator-like power.[^2]

To [add a tracking script](doc:textpattern/setup/add-scripts), Designer is the narrowest role that is meant for template work. It cannot publish or change site preferences.

## Change what a role can do

Textpattern has no screen for editing roles. The manual points to the plugin smd_user_manager, which can rename roles and create new ones.[^2] Check that it supports your version first.

Do not edit `textpattern/lib/admin_config.php` by hand. An upgrade replaces everything in `/textpattern/` except your configuration, plugins and custom files,[^6] so the change would be lost.

## Keep two Publishers

Nobody can change their own role,[^7] and only a Publisher can change anyone else's.[^1] With a second Publisher account, one person leaving does not lock you out of user management.
