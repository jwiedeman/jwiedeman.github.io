---
title: nopCommerce
summary: Free ecommerce platform for ASP.NET Core, with public source code, that you host yourself and extend with plugins.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/README.md
    quotes:
      - 'nopCommerce runs on .NET 10 with an MS SQL 2012 (or higher) backend database.'
      - 'nopCommerce is cross-platform, and you can run it on Windows, Linux, or Mac.'
      - 'nopCommerce supports PostgreSQL and MySQL databases.'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/installation-and-upgrading/technology-and-system-requirements.md
    quotes:
      - 'MS SQL Server 2018 or above'
  - url: https://en.wikipedia.org/wiki/NopCommerce
    quotes:
      - 'On October 27, 2026, the nopCommerce team released nopCommerce 5.00, upgrading the platform to .NET 10'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/LICENSE.md
    quotes:
      - 'GNU Affero General Public License version 3 (GNU AGPL v3.0) plus the "powered by nopCommerce" text requirement on every single page'
      - 'Find more info at https://www.nopcommerce.com/nopcommerce-copyright-removal-key'
      - 'must appear in each user interface screen, and must be in the same position'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/getting-started/advanced-configuration/multi-store.md
    quotes:
      - 'nopCommerce enables you to run more than one store using one interface from a single nopCommerce installation.'
      - 'you can override any setting value per store'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/installation-and-upgrading/upgrading-nopcommerce.md
    quotes:
      - 'nopCommerce doesn''t support automatic upgrades, you have to do it manually.'
      - 'Since version 4.40 we don''t use SQL upgrade scripts anymore. The upgrade is performed automatically with migrations (during the first application start).'
      - 'You have to execute them stepwise.'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/developer/plugins/plugin.json.md
    quotes:
      - 'otherwise, it will not be loaded in the plugin list'
  - url: https://github.com/nopSolutions/nopCommerce/releases/tag/release-5.00.2
    quotes:
      - 'So all third-party plugins and themes for 5.00 work for all minor versions (5.00.0-5.00.2).'
  - url: https://learn.microsoft.com/en-us/troubleshoot/sql/releases/download-and-install-latest-updates
    quotes:
      - 'SQL Server 2019 build versions'
      - 'SQL Server 2017 build versions'
---

nopCommerce is a store application you download and run on your own server. Nobody hosts it for you by default, so updates, backups and speed are your job or your agency's.

Version 5.00 runs on .NET 10, on Windows, Linux or macOS, with SQL Server, PostgreSQL or MySQL.[^1] The project gives two answers for the oldest SQL Server: its README says 2012, its [system requirements](https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/installation-and-upgrading/technology-and-system-requirements.md) say 2018.[^2] Microsoft has no 2018 release; its versions go from 2017 to 2019.[^9] Plan for 2019 or later.

These pages describe 5.00.2. Version 5.00 came out on October 27, 2026, according to Wikipedia,[^3] so many stores still run something older. Where we know that older versions differ, the page says so.

## What the license asks for

The code is under the GNU AGPL version 3, with one addition: "Powered by nopCommerce" must stay on every page, in the same position.[^4] Removing the line from a theme's footer breaks the license, unless you have a copyright removal key from nopCommerce.[^4] If you change the code, read the AGPL's terms on sharing it before you launch.

## How it is put together

- **Plugins** add payment, shipping, tax and tracking. Google Analytics and Facebook Pixel plugins come with the download: see [Google Analytics](doc:nopcommerce/with/google-analytics) and [Meta Ads](doc:nopcommerce/with/meta-ads) for what they really send.
- **Custom HTML fields** take a pasted script. See [adding scripts](doc:nopcommerce/setup/add-scripts).
- **Several stores** can run from one installation, and any setting can have a different value per store.[^5] When a setting seems to have no effect, check which store was chosen when it was saved.
- **Everyone is a customer record**, shoppers and staff alike. [How access works](doc:nopcommerce/admin/access-overview) explains what that means for staff accounts.

## Upgrades are a project

There is no automatic upgrade. You replace the files yourself, and the database is updated when the new version first starts. That works from 4.40 on. To leave an older version, you first run its SQL upgrade scripts, one version after another.[^6] Back up files and database before you begin.

A plugin lists the nopCommerce versions it supports and is not loaded on any other.[^7] Before a move such as 4.90 to 5.00, check that every plugin you depend on has a new release. Within 5.00 the minor releases are compatible with each other's plugins and themes.[^8]
