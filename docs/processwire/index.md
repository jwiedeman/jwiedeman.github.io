---
title: ProcessWire
summary: Open-source PHP content management system built around custom fields and a template API.
status: proven
checked: 2026-12-22
sources:
  - url: https://processwire.com/about/background/
    quotes:
      - 'ProcessWire was released as an open source project in October, 2010.'
      - 'ProcessWire 2.0 (2010) was the first open source version'
      - 'this directory can be replaced with the same thing from any other version of ProcessWire (without touching your own website files)'
  - url: https://processwire.com/about/license/
    quotes:
      - 'ProcessWire is a pure open-source CMS licensed under the Mozilla Public License 2.0.'
  - url: https://processwire.com/docs/start/templates/
    quotes:
      - "ProcessWire's core framework never outputs markup"
      - 'These template files are located in this directory: /site/templates/.'
      - 'Every time a page is loaded on your site, ProcessWire looks at what template is assigned to the page, loads it, gives it several API variables, and then runs it as a PHP script.'
      - 'The $pages variable is your connection to all the other pages in your site.'
  - url: https://processwire.com/docs/start/structure/pages/
    quotes:
      - "It's also what ProcessWire uses to represent individual users, roles, permissions, languages, and more."
      - 'All the pages in a ProcessWire installation exist within a family tree structure.'
      - "These fields are dictated by the Page's template."
  - url: https://processwire.com/about/requirements/
    quotes:
      - 'PHP 8.x or newer recommended (PHP 7.x versions also supported)'
      - 'MySQL 5.6 or newer recommended (MariaDB also supported)'
      - 'While our official support is just for Apache, ProcessWire is also able to run on any non-Apache server with a few adjustments.'
      - 'please be especially mindful of security and ensuring that all rules translate correctly'
  - url: https://processwire.com/blog/categories/database/
    quotes:
      - 'This week on the dev branch (3.0.274) you can now install and run ProcessWire on SQLite or PostgreSQL, in addition to MySQL.'
      - 'Support for SQLite and PostgreSQL are experimental'
  - url: https://github.com/processwire/processwire/commit/fbd5f44a8782a54193f5f278638a1675b093fa2a
    quotes:
      - 'Bump version to 3.0.262'
  - url: https://github.com/processwire/processwire/commit/95f47665dfb09635880336195b302948f471b576
    quotes:
      - 'When a password is changed, other sessions for that account end.'
      - 'Password reset (ProcessForgotPassword) now requires $config->httpHosts'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/site-blank/config.php
    quotes:
      - "$config->appendTemplateFile = '_main.php';"
      - "$config->prependTemplateFile = '_init.php';"
      - '$config->useMarkupRegions = true;'
  - url: https://processwire.com/store/
    quotes:
      - 'ProcessWire Pro modules are commercial modules for web developers and companies using ProcessWire professionally.'
      - 'Whether you need a large registration form or just a simple contact form, ProcessWire Form Builder helps you get the job done'
  - url: https://processwire.com/blog/posts/pw-3.0.255/
    quotes:
      - 'make sure you are actually replacing the /wire/ directory and not merging the new one into the old one'
---

ProcessWire is a free, open-source CMS written in PHP, under the Mozilla Public License 2.0.[^2] The first open-source release, version 2.0, came out in October 2010.[^1] It gives editors an admin area for content that you define, and its core prints no HTML of its own.[^3]

It suits a developer who builds a custom site for editors. It is the wrong tool for someone who wants a finished design without writing PHP, because you write the templates yourself.

## How it works

- Everything is a **page** in one tree, including users, roles and languages.[^4]
- A **template** decides which fields a page has.[^4] It usually has a PHP file in `/site/templates/`, which runs each time the page is loaded.[^3]
- Template files read content through variables such as `$page` and `$pages`.[^3]
- In the blank starter site, `_init.php` runs before every template file and `_main.php` after it. `_main.php` holds the shared HTML, and [markup regions](doc:processwire/setup/add-scripts#some-pages-only) are switched on.[^9]

Your own files live in `/site/` and the core in `/wire/`.

## What it needs

PHP 8 is recommended and PHP 7 still works. The database is MySQL 5.6 or newer, or MariaDB. Official support covers Apache only. ProcessWire runs on Nginx and others if you translate its `.htaccess` rules, and a rule you miss can expose private files.[^5] SQLite and PostgreSQL support exists on the development branch and is experimental.[^6]

The core is free, but some things other systems include are paid modules here, among them the vendor's form builder and [ProCache](doc:processwire/troubleshoot/slow-loading#cache-whole-pages), its static page cache.[^10]

## Stay on the current version

The newest version on the main branch was [[fact:processwire#main_version]] when we checked.[^7] The releases of late 2026 tighten security. Since 3.0.261, for example, changing a password ends the account's other sessions, and password reset refuses to work until you list your host names.[^8]

To upgrade, back up the site and replace the `/wire/` directory with the new one.[^1] Remove the old directory first. Do not merge the two.[^11] Then check [what changes after an upgrade](doc:processwire/troubleshoot/common-problems#after-an-upgrade).
