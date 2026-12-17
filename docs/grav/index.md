---
title: Grav
summary: Free, open-source CMS written in PHP that stores content in files and needs no database.
status: imported
---

Grav keeps each page as a Markdown file in a folder. There is no database, so you can keep a whole site in Git, copy it to another server, or edit it in a text editor.

## How it works

- **Pages** live in `user/pages`. Each has a block of settings at the top, called frontmatter, and Markdown below.
- **Themes** use the Twig template language. The page's settings are available in templates as `page.header`.
- **Plugins** are PHP and respond to events as a page is built. `bin/gpm` installs and updates them.
- **Admin** is an optional plugin that adds a browser interface.
- **Caching** keeps parsed pages and compiled templates on disk.

Grav 2 is the current version. It adds a REST API and a new admin built on it. Grav 1.7 is now labeled legacy, so check which one a plugin or guide is for.

## Who it suits

Documentation, blogs and small business sites run by someone comfortable with files and a web server. It also suits developers who want content in version control.

## When to choose something else

- Many editors work at once, or content is highly relational. A database-backed CMS copes better.
- You need a wide choice of maintained plugins. WordPress and Drupal have far more.
- Nobody can manage PHP hosting.

## Common faults

| Symptom | Cause |
|---|---|
| Custom changes vanished | The original theme was edited, then updated |
| Template edits do not show | Twig caching is on with automatic reload turned off |
| Twig code appears as text in a page | Twig processing is off for page content, which is the default |
