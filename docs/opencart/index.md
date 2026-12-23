---
title: "OpenCart"
summary: "A free PHP shopping cart that you host yourself. It is cheap to run, and in return the updates, the security and the choice of extensions are your job."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/README.md
    quotes:
      - "OpenCart is a free open source e-commerce platform for online merchants."
      - "GNU General Public License version 3 (GPLv3)"
      - "This increment would likely break most 3rd party modules."
  - url: https://github.com/opencart/opencart/releases.atom
    quotes:
      - "<updated>2026-08-11T10:59:24Z</updated>"
      - "<updated>2026-08-11T11:00:08Z</updated>"
      - "<title>3.0.5.1</title>"
      - "<title>4.1.0.4</title>"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/system/startup.php
    quotes:
      - "exit('PHP8.1+ Required');"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/system/startup.php
    quotes:
      - "if (version_compare(PHP_VERSION, '8.1', '<')) {"
  - url: https://docs.opencart.com/getting-started/system-requirements.md
    quotes:
      - "PHP 8.0 or later"
      - "MySQL or MariaDB are supported"
  - url: https://github.com/opencart/opencart/blob/16c5b07e1b0f4c65a8ae1203ca4e4b396c368892/upload/admin/index.php
    quotes:
      - "define('VERSION', '5.0.0.0 Alpha');"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/CHANGELOG.md
    quotes:
      - "## [v4.1.0.3] (Release date: 24.03.2025)"
      - "## [v4.1.0.4] (Unreleased: 29.07.2026)"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/extension/analytics.php
    quotes:
      - "DIR_EXTENSION . $extension . '/admin/controller/analytics/' . $code . '.php'"
      - "'Opencart\\Admin\\Controller\\Extension\\\\' . $namespace"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/admin/controller/extension/extension/analytics.php
    quotes:
      - "$this->load->controller('extension/analytics/' . $this->request->get['extension'] . '/install');"
  - url: https://docs.opencart.com/getting-started/upgrade-from-3.x-to-4.x.md
    quotes:
      - "Test in staging environment"
      - "The upgrade script will automatically update your database schema"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/UPGRADE.md
    quotes:
      - "# Upgrading from versions 4.1.0.0 - 4.1.0.3"
      - "* Don't use with previous versions"
      - "If you have an older version and want to upgrade __to 4.1.0.4__, You may try to"
  - url: https://docs.opencart.com/developer-guide/events.md
    quotes:
      - "allow developers to extend and modify core functionality without altering the core codebase"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/marketplace/modification.php
    quotes:
      - "// Search and replace"
      - "$log[] = 'NOT FOUND - OPERATIONS ABORTED!';"
---

OpenCart is a free, open-source store under the GPLv3 license.[^1] There is no monthly fee and no vendor running it for you. You supply the hosting, install the updates and pick the extensions. It suits a small or medium store with someone technical to look after it.

Choose a hosted platform instead if nobody will own the server. Choose something else too if you need a page cache, a general REST API or permissions per store in the core: here those come from extensions or custom work.

## Versions 3 and 4 are both alive

| | Version 3 | Version 4 |
|---|---|---|
| Latest release | 3.0.5.1, August 2026[^2] | 4.1.0.4, August 2026[^2] |
| Needs PHP | 8.1 or later[^3] | 8.1 or later[^4] |

The official requirements page says PHP 8.0,[^5] but both releases stop with an error below 8.1. The main development branch already calls itself 5.0.0.0 Alpha,[^6] which is not for live stores.

Releases can be far apart. Version 4.1.0.3 came out in March 2025[^7] and the next one more than 16 months later, so watch the project's repository for fixes between releases.

**Extensions and themes for 3 need a rewrite for 4.** Version 4 loads them from their own folder under `extension/`, with namespaced classes,[^8] where version 3 mixes their files into the core folders.[^9] The project itself says a new major version is likely to break most third-party modules.[^1] List everything your store depends on and check each item before you pick a version.

## Moving from 3 to 4

Treat it as a migration, not an update. The vendor's own texts disagree. The documentation describes uploading the new files over the old ones and running the upgrade script.[^10] The upgrade notes shipped with 4.1.0.4 cover only 4.1.0.0 to 4.1.0.3 and refer owners of anything older to the project's dedicated support service.[^11] Rehearse on a copy, and be ready to rebuild the theme and import the data.

## Two ways to change it without editing core files

- **Events** run your code before or after a controller, model or template.[^12] They do not depend on the exact text of a core file, so they are the safer choice across updates.
- **OCMOD** modifications search for text in core files and write a changed copy. If an update alters that text, the search fails, and by default the modification's remaining changes to that file are dropped, with only a line in a log.[^13]

When both the Theme Editor and an OCMOD extension touch one template, [only one of them wins](doc:opencart/setup/add-scripts#theme-editor-or-ocmod), and which one depends on the version.

## Tracking and data

Neither version sends store events by itself. Start with [add scripts and tags](doc:opencart/setup/add-scripts), then [give the success page its order data](doc:opencart/setup/add-scripts#order-data-on-the-success-page).
