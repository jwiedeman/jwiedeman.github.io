---
title: Bolt CMS
summary: A small open-source PHP content management system built on Symfony and Twig, with content types defined in a configuration file.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/bolt/core/blob/6.1/CHANGELOG.md
    quotes:
      - "## 6.1.10 Released: 2026-10-24"
      - "## 6.0.0 Released: 2026-01-01"
      - "## 5.0.0 Released: 2021-08-30"
      - "Bolt now requires at least PHP 8.2"
      - "We have upgraded to Symfony 6.4!"
      - "Upgraded erusev parsedown dependencies (used for Markdown), which can have impact on existing pages."
      - "Migrations are no longer provided by Bolt. You will need to start managing the migrations yourself"
  - url: https://github.com/bolt/core/blob/6.1.10/README.md
    quotes:
      - "Only the latest minor release of Bolt is officially supported, which currently is Bolt 6.x!"
      - "Sadly, the previous main maintainer Bob den Otter has passed early 2024"
      - "Since then new maintainers have been found"
      - "Adding new types of pages, new fields, new languages, etc. is all done in neat YAML."
      - "Out-of-the-box API**: RESTful and GraphQL"
      - "## License MIT"
  - url: https://boltcms.io/newsitem/major-announcements-bolt-3-eol-bolt-4-2-5-0-releases
    quotes:
      - "Bolt 3 was first released over 5 years ago, on 10 May 2016."
      - "Bolt 3 will receive security updates until 31 December 2021."
      - "Security updates will be available until the end of support for Symfony 5, which is November 2023."
  - url: https://boltcms.io/newsitem/announcement-bolt-developer-survey-2021
    quotes:
      - "With Bolt 4 out and about for some time now, we achieved a complete rebuild of the content management system."
  - url: https://github.com/bolt/docs/blob/5.2/docs/howto/twig-changes-in-bolt5.md
    quotes:
      - "Transfer the Twig templates + css files."
      - "Repeatable content fields are replaced by"
      - "There will be errors, not least because the contenttypes.yaml will not be exactly the same."
  - url: https://symfony.com/releases/6.4
    quotes:
      - "End of security fixes: November 2027"
  - url: https://en.wikipedia.org/wiki/Bolt_(content_management_system)
    quotes:
      - "It was released in 2012"
  - url: https://github.com/bolt/docs/blob/5.2/docs/configuration/introduction.md
    quotes:
      - "| `config/bolt/contenttypes.yaml` | The definitions of your contenttypes (pages, blog items etc.)"
      - "can also be edited via the Bolt backend"
      - "In the folder for the active theme, there can optionally be a `theme.yaml`."
  - url: https://github.com/bolt/docs/blob/5.2/docs/templating/building-templates.md
    quotes:
      - "Base layout template, that other templates"
      - "located in the `theme` folder in the public directory of your site"
      - "Since this is a generic template, `record` contains the record of the current requested page."
  - url: https://github.com/bolt/core/blob/6.1.10/src/Controller/Frontend/ListingController.php
    quotes:
      - "'records' => $records,"
  - url: https://github.com/bolt/docs/blob/5.2/docs/extensions/project.md
    quotes:
      - "You can do this by adding your custom code to the `src/` folder in your project."
  - url: https://github.com/bolt/project/blob/HEAD/.env
    quotes:
      - "DATABASE_URL=sqlite:///%kernel.project_dir%/var/data/bolt.sqlite"
      - "For a MySQL / MariaDB database, use:"
      - "For a PostgreSQL database, use:"
  - url: https://github.com/bolt/core/blob/6.1.10/src/TemplateChooser.php
    quotes:
      - "First candidate: Theme-specific config.yml file. $templates->push($this->config->get('theme/homepage_template'));"
      - "Second candidate: Content record has a templateselect field, and it's set."
      - "Third candidate: defined specifically in the content type."
      - "a template with the same filename as the name of"
recheck: 2027-11-01
---

Bolt suits developers who know Symfony or Twig and want a light CMS for a custom site. New page types and fields are written in YAML, not clicked together in the admin.[^2] It is free under the MIT license.[^2]

Look elsewhere if you rely on ready-made plugins, or if nobody on the project can run Composer.

## Versions and support

The first version appeared in 2012, according to Wikipedia.[^7] Version 4 was a complete rebuild,[^4] so guides for Bolt 3 and earlier do not apply to later versions.

| Version | State in December 2026 |
|---|---|
| Bolt 6 | Current. 6.0 came out on January 1, 2026 and 6.1.10 on October 24, 2026[^1] |
| Bolt 5 | Released on August 30, 2021.[^1] No longer supported, because only the latest minor release is[^2] |
| Bolt 4 | Security updates were promised until November 2023[^3] |
| Bolt 3 | Released in May 2016. No security updates since December 31, 2021[^3] |

Bolt 6 needs PHP 8.2 and runs on Symfony 6.4.[^1] Symfony stops fixing security faults in 6.4 in November 2027,[^6] so expect to need another large upgrade by then.

The project is small. Its main maintainer, Bob den Otter, died in early 2024, and new maintainers have taken over.[^2] Weigh that before you start a site that has to last ten years.

## Upgrading an old site

From 5 to 6, the work is in your own code, the configuration files and the database. Bolt no longer ships database migrations, so you create and run them yourself.[^1] Version 6.1 also changed the Markdown parser, which can alter how existing pages look.[^1] See [errors after an upgrade to Bolt 6](doc:bolt-cms/troubleshoot/common-problems#database-errors-after-an-upgrade-to-bolt-6).

From 3, plan a rebuild. Bolt's own guide starts with a new, empty project, then moves the content types and templates across and fixes what breaks. Repeating fields have to be redone as collections and sets.[^5]

## How a site is put together

- **Content types** live in `config/bolt/contenttypes.yaml`. Administrators can also edit the configuration files in the admin.[^8]
- **The database** is SQLite in a new project. MySQL, MariaDB and PostgreSQL work too.[^12]
- **Themes** are folders in `public/theme/`,[^9] with an optional `theme.yaml`.[^8] `partials/_master.twig` is the layout that other templates extend.[^9]
- **Templates** for one item get a `record` variable.[^9] A listing gets `records`.[^10]
- **Your own PHP** goes in `src/`, as in any Symfony application.[^11]
- **The API** offers the same content over REST and GraphQL without extra setup.[^2] It is [open to the public by default](doc:bolt-cms/admin/access-overview#the-api-is-readable-by-anyone).

To find out which template draws a page, check in this order: a template chosen in the record itself, the `record_template` of the content type, then a file named after the content type, such as `page.twig`. The homepage has its own setting, `homepage_template`, which comes first.[^13]
