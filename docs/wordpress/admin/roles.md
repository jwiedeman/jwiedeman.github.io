---
title: 'Roles and permissions'
summary: 'What each built-in role can do, who is allowed to add scripts, how multisite cuts the administrator down, and why custom roles outlive the plugin that made them.'
status: proven
checked: 2026-12-22
sources:
  - url: https://wordpress.org/documentation/article/roles-and-capabilities/
    quotes:
      - 'Administrator (slug: ‘administrator’) – somebody who has access to all the administration features within a single site.'
      - 'Editor (slug: ‘editor’) – somebody who can publish and manage posts including the posts of other users.'
      - 'Author (slug: ‘author’) – somebody who can publish and manage their own posts.'
      - 'Contributor (slug: ‘contributor’) – somebody who can write and manage their own posts but cannot publish them.'
      - 'Subscriber (slug: ‘subscriber’) – somebody who can only manage their profile.'
      - 'Super Admin – somebody with access to the site network administration features and all other features.'
      - 'Allows user to post HTML markup or even JavaScript code in pages, posts, comments and widgets.'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/includes/schema.php
    quotes:
      - '$role = get_role( ''author'' ); $role->add_cap( ''upload_files'' ); $role->add_cap( ''edit_posts'' ); $role->add_cap( ''edit_published_posts'' ); $role->add_cap( ''publish_posts'' ); $role->add_cap( ''read'' );'
      - '$role = get_role( ''contributor'' ); $role->add_cap( ''edit_posts'' ); $role->add_cap( ''read'' ); $role->add_cap( ''level_1'' ); $role->add_cap( ''level_0'' );'
      - '$role = get_role( ''subscriber'' ); $role->add_cap( ''read'' ); $role->add_cap( ''level_0'' );'
      - '$role->add_cap( ''manage_links'' ); $role->add_cap( ''upload_files'' ); $role->add_cap( ''unfiltered_html'' );'
      - '$role->add_cap( ''promote_users'' ); $role->add_cap( ''edit_theme_options'' );'
      - '$role->add_cap( ''manage_categories'' ); $role->add_cap( ''manage_links'' );'
      - '''users_can_register'' => 0,'
      - '''default_role'' => ''subscriber'','
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/kses.php
    quotes:
      - 'if ( ! current_user_can( ''unfiltered_html'' ) ) { kses_init_filters();'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/capabilities.php
    quotes:
      - 'case ''unfiltered_html'':'
      - 'if ( defined( ''DISALLOW_UNFILTERED_HTML'' ) && DISALLOW_UNFILTERED_HTML ) {'
      - 'case ''install_plugins'':'
      - 'case ''update_core'':'
      - '// If multisite only super admins can delete users.'
      - 'case ''edit_themes'':'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/options-general.php
    quotes:
      - 'apply_filters( ''default_role_dropdown_excluded_roles'', array( ''administrator'', ''editor'' ) )'
      - '@since 7.0.0'
  - url: https://developer.wordpress.org/plugins/users/roles-and-capabilities/
    quotes:
      - 'After the first call to add_role() , the Role and it’s Capabilities will be stored in the database!'
      - 'Sequential calls will do nothing: including altering the capabilities list'
  - url: https://developer.wordpress.org/cli/commands/role/reset/
    quotes:
      - 'Removes any capabilities that were added, and restores any capabilities that were removed. Custom roles are not affected.'
      - 'If set, all default roles will be reset.'
order: 3
---

WordPress comes with five roles on a single site, and a sixth, Super Admin, on a multisite network.[^1]

| Role | Own posts | Other people's posts | Upload files | Site settings and plugins |
|---|---|---|---|---|
| Administrator | Publish | Publish | Yes | Yes |
| Editor | Publish | Publish | Yes | No |
| Author | Publish | No | Yes | No |
| Contributor | Write, cannot publish | No | No | No |
| Subscriber | No | No | No | No |

The table combines the documentation [^1] with the capabilities set in the code of version 7.2.[^2] Three consequences are easy to miss:

- **A contributor cannot add an image** to their own draft from their computer. Someone with a higher role has to upload it.
- **An editor manages pages and categories, but not menus, widgets or theme settings.** Those need `edit_theme_options`, which only administrators have.[^2]
- **A subscriber can do nothing but edit a profile.** Someone who only reads statistics needs no WordPress account at all. Give them access in the analytics tool.

## Who can add a script

The capability is called `unfiltered_html`, and it covers JavaScript in posts and pages.[^1] Administrators and editors have it.[^2] When an author or contributor saves a `<script>` tag, WordPress filters it out.[^3]

This makes Editor a more powerful role than it looks: an editor's account can put code in front of every visitor. To take the ability away from everyone, administrators included, set `DISALLOW_UNFILTERED_HTML` to true in `wp-config.php`.[^4] Code added through a plugin or theme still works.

## Administrators on multisite

On a network, a site's administrator cannot do several things that the same role can do on a single site. These belong to super admins:[^4]

- Install, update or delete plugins and themes, and update WordPress
- Edit plugin and theme files
- Delete user accounts
- Post unfiltered HTML, so a tag pasted by a site administrator disappears

## Open registration

Registration is off by default, and new accounts become subscribers.[^2] The settings screen leaves Administrator and Editor out of the choices for the default role.[^5] If you find a site where new sign-ups get either role, treat it as a sign of tampering, of a plugin that changed the setting, or of a choice made before version 7.0 removed those two roles from the list.

## Custom roles stay behind

Plugins can add roles and change the built-in ones. The result is saved in the database the first time, and running the same code again changes nothing.[^6] Two problems follow:

- A role can remain after its plugin is removed, unless the plugin cleans up after itself.
- Changing the capability list in a plugin's `add_role()` call has no effect until the role is removed and added again.

To put the built-in roles back as they were, use WP-CLI. It removes added capabilities, restores missing ones and leaves custom roles alone:[^7]

```bash
wp role reset --all
```

This also takes away anything plugins such as shops added to the built-in roles, so take a backup first. [WooCommerce](doc:woocommerce/admin/roles) has its own roles.
