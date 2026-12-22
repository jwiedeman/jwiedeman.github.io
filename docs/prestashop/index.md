---
title: PrestaShop
summary: "PrestaShop is open-source shop software in PHP that you host yourself and extend with modules."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/composer.json
    quotes:
      - '"license": "OSL-3.0"'
  - url: https://prestashop.com/about-us/
    quotes:
      - 'since PrestaShop was founded in 2007'
      - 'In 2026, we joined the European tech group cyber_Folks'
      - 'PrestaShop sits within cyber_Pixel, alongside Sylius'
  - url: https://build.prestashop-project.org/news/2026/prestashop-9-2-2-maintenance-release/
    quotes:
      - 'PrestaShop 9.2.2 is now available. This is the first regular maintenance release for the 9.2 branch, and it includes one critical security fix'
      - 'Never enable it on a production shop, not even for a few minutes'
      - 'Affects only shops with debug mode enabled, on every PrestaShop 9 version before 9.2.2.'
  - url: https://build.prestashop-project.org/news/2025/82x-extended-support-phase/
    quotes:
      - 'patch releases of PrestaShop 8.2.2 and newer will only be published if critical bugs are reported, if security fixes are needed'
      - 'This maintenance period will end when PrestaShop 10.0.0 is released.'
  - url: https://www.prestashop-project.org/project-organization/release-cycle/
    quotes:
      - 'Example: v8.0 receives bug fixes until v8.1 is released.'
      - 'If v8.2 is released, bug fixes will be delivered through v8.2 patch versions, and v8.1 will not receive patch versions anymore.'
  - url: https://devdocs.prestashop-project.org/9/basics/installation/system-requirements/
    quotes:
      - 'We recommend PHP 8.5'
      - 'MySQL 5.7 minimum or MariaDB 10.2 minimum'
  - url: https://devdocs.prestashop-project.org/9/basics/keeping-up-to-date/
    quotes:
      - 'Your current theme and modules will continue to function as expected.'
      - 'Migration is recommended when switching to a new major version.'
  - url: https://devdocs.prestashop-project.org/9/modules/concepts/hooks/
    quotes:
      - 'Most of the time, they are used to insert content in a page.'
      - 'Triggered by specific events that take place in PrestaShop.'
  - url: https://devdocs.prestashop-project.org/9/modules/concepts/overrides/
    quotes:
      - 'if your module overrides one of PrestaShop’s behaviors, another module will not be able to use that behavior properly'
  - url: https://build.prestashop-project.org/news/2026/prestashop-9-1-0-available/
    quotes:
      - 'Hummingbird replaces Classic as the theme every new PrestaShop 9.1 installation ships with.'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/install-dev/data/xml/tab.xml
    quotes:
      - '<wording>Information</wording>'
---

PrestaShop is a shop you install on your own hosting. The core is free under the Open Software License 3.0[^1] and dates from 2007.[^2] Modules and themes are bought or built separately and have licenses of their own.

You are responsible for hosting, updates and security. If you want one company to do that for you, choose a hosted platform instead.

The company behind it joined the tech group cyber_Folks in 2026. It sits in a subsidiary, cyber_Pixel, next to Sylius, another open-source shop platform.[^2]

## Which version to run

As of December 22, 2026:

| Branch | State |
|---|---|
| 9.2 | Current. 9.2.2 is the latest release and fixes a critical security flaw.[^3] |
| 9.1 and 9.0 | Fixes now come through 9.2, so update.[^5] The security flaw is fixed only in 9.2.2.[^3] |
| 8.2 | Critical bugs and security fixes only, until 10.0.0 is released.[^4] |
| 8.1 and 8.0 | No more patches since 8.2 came out.[^5] |

The flaw fixed in 9.2.2 affects shops on any earlier 9 version that have debug mode turned on.[^3] If that was ever true of your public shop, see [a blank page or a 500 error](doc:prestashop/troubleshoot/common-problems#a-blank-page-or-a-500-error).

For 9.2, PrestaShop recommends PHP 8.5, with MySQL 5.7 or MariaDB 10.2 as the minimum database.[^6]

An update inside one major version, such as 9.1 to 9.2, is meant to keep your theme and modules working. For a new major version, PrestaShop recommends a migration: a fresh installation that you move the data into.[^7] Budget for that as a project, not a click.

## How a shop is put together

- **The core** handles the catalog, cart, orders and back office.
- **Modules** add to it. Payment methods and tracking are modules.
- **The theme** is a set of Smarty templates. New shops since 9.1 use Hummingbird. Before that, the default was Classic.[^10]
- **Hooks** connect them. A `display` hook lets a module print something at a place in the page. An `action` hook runs a module's code when something happens, such as a new order.[^8]
- **Overrides** replace part of the core code. Only one module can safely override the same behavior,[^9] so they are a common cause of conflicts.

This explains most tracking problems. A tag appears only if the module is attached to a hook, the hook is in the theme, and nothing has [switched the module off for that visitor or page](doc:prestashop/troubleshoot/events-not-firing).

## When you take over a shop

1. Read the exact version in the back office under **Advanced Parameters > Information**[^11] and compare it with the table above.
2. Check that debug mode is off.
3. List the [employees, webservice keys and API clients](doc:prestashop/admin/access-overview). They are separate, and old agencies tend to leave keys behind.
4. Look for more than one analytics module, and for tags pasted into the theme. [Add scripts and tags](doc:prestashop/setup/add-scripts) shows where they hide.
