---
title: ExpressionEngine
summary: "An open-source PHP content management system with its own template language. It offers one sample theme at most, and it needs a paid license once more than one person uses the control panel."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/README.md
    quotes:
      - "ExpressionEngine is a self-hosted, open-source PHP CMS for developers and agencies building custom websites."
      - "Build custom designs with HTML and readable template tags, without writing PHP."
  - url: https://expressionengine.com/pro
    quotes:
      - "Perfect for projects that only require control panel access for 1 user."
      - "Includes one year of updates. Additional updates start at $49/year."
      - "$249 Includes one year of updates."
      - "Additional MSM Site $49 Includes one year of updates. Additional updates start at $39/year."
      - "Please note it will NOT take your site down."
      - "After the 1 year grace period, you will be required to re-purchase a full site license."
      - "you may request a free license"
  - url: https://docs.expressionengine.com/latest/installation/license-management.html
    quotes:
      - "an invalid license will present warning banners throughout the Control Panel that cannot be permanently dismissed"
      - "All of ExpressionEngine’s features are available to any sites where only a single member (no matter the role) is being used."
      - "When used in a local development environment with an approved top-level domain"
      - "When more than one member is needed, a Pro license is required before the site is able to be used in a production environment."
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/ExpressionEngine/Addons/pro/Service/Access/Access.php
    quotes:
      - "static::$requiresLicense = ($countMemberWithCPAccess > 1);"
  - url: https://docs.expressionengine.com/latest/getting-started/the-big-picture.html
    quotes:
      - "ExpressionEngine stores your content inside Channels."
      - "There is no assumed association between this data and any particular page of your site."
      - "Templates are organized into Template Groups."
      - "https://example.com/template_group/template"
  - url: https://expressionengine.com/support/version-support
    quotes:
      - "Apr 23, 2004"
      - "Dec 14, 2020"
      - "Dec 31, 2021"
      - "Dec 31, 2026"
      - "Aug 03, 2022"
  - url: https://expressionengine.com/blog/expressionengine-6-end-of-life-is-coming-plan-your-upgrade-now
    quotes:
      - "After that date, EE6 will no longer receive updates, bug fixes, or security patches of any kind."
      - "ExpressionEngine 8 is right around the corner"
      - "Any ExpressionEngine installation running EE 2.0.0 or newer can upgrade directly to ExpressionEngine 8."
      - "there is no additional upgrade cost to move to ExpressionEngine 8"
  - url: https://docs.expressionengine.com/latest/installation/changelog.html
    quotes:
      - "(Release: November 24th, 2026)"
      - "Added support for PHP 8.6"
      - "This version includes important security updates."
  - url: https://docs.expressionengine.com/latest/installation/requirements.html
    quotes:
      - "PHP 7.4 OR 8.2, running with PHP-FPM"
      - "MySQL 5.6 or newer"
      - "ExpressionEngine can run on PHP 7.2.5+ with 32M of memory, and MySQL 5.6.4+"
      - "there may be third-party add-ons that are not updated as rapidly as EE is"
  - url: https://expressionengine.com/blog/open-source-has-won
    quotes:
      - "why we decided to re-license ExpressionEngine as free and open source software"
      - "11/19/2018 / By Rick Ellis"
  - url: https://expressionengine.com/blog/transition-status
    quotes:
      - "10/16/2019 / By Tom Jaeger"
      - "we (Packet Tide / EEHarbor) have acquired ExpressionEngine"
  - url: https://docs.expressionengine.com/latest/msm/overview.html
    quotes:
      - "Each Site is has its own set of preferences, templates, and channels."
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/installer/language/english/installer_lang.php
    quotes:
      - "'install_default_theme' => 'Install default theme?',"
      - "'install_default_theme_info' => 'When enabled, ExpressionEngine will install a default theme.',"
---

ExpressionEngine is a self-hosted PHP system for custom websites. You write the HTML and fill it with template tags, without writing PHP.[^1] It suits an agency or developer who wants full control of the markup. It is a poor choice if you want to pick a theme and publish the same day: the installer offers a single default theme, which is a small sample site.[^13]

## What it costs

The code is open source, but the free offer covers one control panel user.[^2] The program counts how many members can open the control panel, and expects a license from the second one on.[^4] The documentation puts it more strictly, as more than one member of any role, so ask Packet Tide if you run public accounts on the free version.[^3]

| | Price |
|---|---|
| Core, one control panel user | Free |
| Pro, unlimited control panel users | $249 with one year of updates, then from $49 a year |
| Each additional site in the same installation | $49 with one year of updates, then from $39 a year |

Prices are from the vendor's Pro page. Non-profits can ask for a free license there.[^2]

An expired license does not take the site down. The control panel shows warnings, and after a one-year grace period you have to buy the full license again.[^2] Development on local addresses such as `.test` needs no license.[^3]

## How a site is built

Content is stored in **channels**, each with its own fields. A channel is only data and has no page of its own. **Templates** decide what is shown, and they are kept in **template groups**. By default the address names both: `example.com/template_group/template`.[^5]

If the templates share a layout, that is the place for [site-wide scripts](doc:expressionengine/setup/add-scripts). The order in which tags are read explains some odd behavior, including [damaged scripts and stale pages](doc:expressionengine/troubleshoot/common-problems).

One installation can run several websites through the Multiple Site Manager. Each has its own settings, templates and channels.[^12]

## Versions

| Version | Released | Status in December 2026 |
|---|---|---|
| 7 | August 3, 2022 | Current |
| 6 | December 14, 2020 | Security fixes end December 31, 2026 |
| 5 and older | | No fixes |

The dates come from the vendor's support table.[^6] After December 31, version 6 gets no patches of any kind. Packet Tide described version 8 as "right around the corner" in September 2026. It says that anything from 2.0 on can upgrade to it directly, and that a current Pro license covers it.[^7]

Version 7.6.0, from November 24, 2026, contains security fixes and adds support for PHP 8.6.[^8] The vendor recommends PHP 7.4 or 8.2 with MySQL 5.6 or later. Third-party add-ons may lag behind on newer PHP versions, so check each one before a server upgrade.[^9]

## Who owns it

The first version dates from April 2004.[^6] Its creators at EllisLab re-licensed it as open source in November 2018.[^10] Packet Tide announced in October 2019 that it had bought it.[^11]
