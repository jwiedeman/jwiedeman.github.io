---
title: Grav
summary: "Free, open-source CMS written in PHP that stores content in files and needs no database."
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.getgrav.org/2/basics/requirements
    quotes:
      - 'Grav is built with plain text files for your content. There is no database needed.'
      - 'PHP 8.3 or higher (8.3.11 or newer recommended)'
  - url: https://learn.getgrav.org/2/content/content-pages
    quotes:
      - 'All content pages are located in the /user/pages folder. Each Page should be placed in its own folder.'
  - url: https://learn.getgrav.org/2/themes/theme-vars
    quotes:
      - 'This returns the page headers as defined in the YAML front-matter of the page.'
  - url: https://learn.getgrav.org/2/admin-panel
    quotes:
      - 'powered entirely by the first-party Grav API plugin'
      - 'it is free, and it installs at the same /admin route the classic admin used'
      - 'does not apply to Grav 2.0'
      - 'Admin2 is the plugin you install to get it'
  - url: https://getgrav.org/blog/grav-2-stable-released
    quotes:
      - 'JUN 20, 2026'
      - 'Today, Grav 2.0 is stable.'
      - 'There is no bin/gpm self-upgrade path from 1.7 to 2.0.'
      - 'stays supported with security fixes'
      - 'Grav itself has been around since 2014'
  - url: https://learn.getgrav.org/2/migration/overview
    quotes:
      - 'your live 1.x site is not modified until you choose to promote the staged 2.0 install in its place'
      - 'There is no fixed deadline to migrate.'
  - url: https://getgrav.org/migrate-to-2
    quotes:
      - 'Grav CMS &middot; MIT License'
      - 'by Trilby Media.'
  - url: https://learn.getgrav.org/2/plugins/plugin-compatibility
    quotes:
      - 'Existing plugins without the property are assumed to be compatible with 1.7 only'
  - url: https://learn.getgrav.org/2/basics/what-is-grav
    quotes:
      - 'Twig Templating: for powerful control of the user interface'
      - 'Symfony Event Dispatcher: for plugin event handling'
---

Grav keeps each page as a Markdown file in a folder. There is no database,[^1] so you can keep a whole site in Git, copy it to another server, or edit it in a text editor. It is made by Trilby Media, carries an MIT license[^7] and has been around since 2014.[^5]

## How it works

- **Pages** live in `user/pages`, one folder each.[^2] A page can start with a block of settings called frontmatter, which templates read as `page.header`.[^3]
- **Themes** use the Twig template language. **Plugins** are PHP and respond to events as a page is built.[^9]
- **The admin** is a plugin that adds a browser interface at `/admin`. In Grav 2 it is a new single-page app that does everything through Grav's own REST API.[^4]

## Grav 1.7 or Grav 2

Grav 2.0 became stable on June 20, 2026.[^5] It needs PHP 8.3 or newer.[^1] Version 1.7 still gets security fixes,[^5] and there is no deadline to move.[^6]

There is no in-place upgrade from 1.7.[^5] You install Grav 2 next to the old site, import the content and swap them when it works. The live site is not touched before the swap.[^6]

Check which version a guide or plugin is for. The 1.7 admin manual does not apply to Grav 2,[^4] and the migration tool treats a plugin that does not say otherwise as made for 1.7 only.[^8] What changes for users is on [how access works](doc:grav/admin/access-overview), and what tends to break is on [common problems](doc:grav/troubleshoot/common-problems).

These pages describe Grav 2 unless they say otherwise.

## Who it suits

Documentation, blogs and small business sites run by someone comfortable with files and a web server. It also suits developers who want content in version control, or content behind an API without running a database.

## When to choose something else

- Content is highly relational. A database-backed CMS copes better.
- You depend on many third-party plugins. Look up each one in Grav's directory before you commit, and check that it is marked for Grav 2.
- Nobody can look after PHP hosting. You run the server, the updates and the backups yourself.
