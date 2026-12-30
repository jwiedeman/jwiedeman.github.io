---
title: 'WordPress'
summary: 'Free, open-source software for building websites, extended with themes and plugins. What the two versions of it are, how a page is built, and what upkeep it needs.'
status: proven
checked: 2026-12-30
sources:
  - url: https://wordpress.org/about/
    quotes:
      - 'WordPress started in 2003 when Mike Little and Matt Mullenweg created a fork of b2/cafelog.'
      - 'WordPress is built on PHP and MariaDB, and licensed under the GPLv2.'
  - url: https://creatorshelp.automattic.com/documentation/wordpress-com-vs-wordpress-org/
    quotes:
      - 'Includes both the WordPress website building software and web hosting, all in one.'
      - 'Many updates are handled through WordPress.com, with more controls available on some plans.'
      - 'Users choose their own web hosting and are responsible for their hosting, backups, security, and support.'
      - 'Updates are usually managed by the site owner, host, developer, or agency.'
  - url: https://creatorshelp.automattic.com/documentation/wordpress-com-hosting-plans/
    quotes:
      - 'Users can install plugins and themes on all paid WordPress.com plans'
      - 'The WordPress.com Personal plan includes everything in Free'
      - 'The WordPress.com Premium plan includes everything in Personal'
      - 'The Business plan includes everything in Premium'
      - 'The Commerce plan includes everything in Business'
  - url: https://developer.wordpress.org/themes/block-themes/
    quotes:
      - 'Block themes rely on HTML-based block templates that contain block markup.'
      - 'Both creators and users can edit the templates in the Site Editor.'
      - 'Classic themes use a PHP-based templating system, which is still supported in WordPress today.'
  - url: https://developer.wordpress.org/plugins/hooks/
    quotes:
      - 'Hooks are a way for one piece of code to interact/modify another piece of code at specific, pre-defined spots.'
  - url: https://developer.wordpress.org/themes/advanced-topics/child-themes/
    quotes:
      - 'can still receive updates to the parent theme without losing those modifications'
  - url: https://endoflife.date/api/wordpress.json
    quotes:
      - '"cycle":"7.2","supportedPHPVersions":"7.4 - 8.6","releaseDate":"2026-12-08"'
      - '"cycle":"7.1","supportedPHPVersions":"7.4 - 8.5","releaseDate":"2026-08-19"'
      - '"cycle":"7.0","supportedPHPVersions":"7.4 - 8.5","releaseDate":"2026-05-20"'
  - url: https://wordpress.org/documentation/article/supported-versions/
    quotes:
      - 'The only current officially supported version is the last major release of WordPress.'
      - 'Security updates are only backported to older branches as a courtesy.'
  - url: https://wordpress.org/about/requirements/
    quotes:
      - 'PHP version 8.3 or greater.'
      - 'MariaDB version 10.11 or greater OR MySQL version 8.4 or greater.'
      - 'WordPress also works with PHP 7.4+ and MySQL 5.5.5+'
      - 'these versions have reached their official End Of Life'
  - url: https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/
    quotes:
      - 'Overall 11,334 new vulnerabilities were found in the WordPress ecosystem in 2025'
      - '91% of new vulnerabilities were found in plugins, and 9% were found in themes.'
  - url: https://wordpress.org/news/2026/07/wordpress-7-0-2-release/
    quotes:
      - 'A REST API batch-route confusion and SQL injection issue leading to Remote Code Execution'
      - 'have enabled forced updates via the auto-update system for sites running affected versions'
  - url: https://wordpress.org/documentation/article/updating-wordpress/
    quotes:
      - 'Most sites are now able to automatically apply these updates in the background.'
---

WordPress is free, open-source software for building websites, written in PHP and licensed under the GPL. It began in 2003 as a fork of a blogging tool called b2/cafelog.[^1] Plugins add features and a theme controls the design.

Choose something else if nobody will keep it updated, or if you want hosting, software and support for every add-on from one company.

## WordPress.org or WordPress.com

The same software comes in two ways, and instructions for one often fail on the other.

| | Self-hosted (WordPress.org) | WordPress.com |
|---|---|---|
| Hosting | You find it, pay for it and look after it [^2] | Included [^2] |
| Plugins | Any | Paid plans only: Personal, Premium, Business and Commerce [^3] |
| Updates | Yours or your host's to manage [^2] | Mostly managed for you [^2] |

This book describes self-hosted WordPress unless it says otherwise.

## How a page is built

The **theme** supplies the templates. In a **classic theme** they are PHP files. In a **block theme** they are HTML files made of blocks, which users can change in the Site Editor.[^4] Much old advice, such as "paste this into header.php", applies only to classic themes.

**Plugins** and themes add to the page through **hooks**, named points where WordPress runs their code.[^5] That is why code can be added without editing a template, and why two plugins can both add the same tag without knowing of each other. Edits made straight in a theme you did not write are lost when it updates. A child theme keeps them.[^6]

WordPress has no built-in place for tracking code. See [Add scripts and tags](doc:wordpress/setup/add-scripts).

## Versions and support

Dates are from endoflife.date, a third-party tracker.[^7]

| Version | Released |
|---|---|
| 7.2 | December 8, 2026 |
| 7.1 | August 19, 2026 |
| 7.0 | May 20, 2026 |

Only the latest major release is officially supported. Older branches may get security fixes, but the project calls that a courtesy and promises no timeframe.[^8] There is no long-term support version to settle on, so plan for several upgrades a year.

WordPress still runs on PHP 7.4 and MySQL 5.5.5, both long out of support. The project recommends at least PHP 8.3, with MariaDB 10.11 or MySQL 8.4.[^9]

## The upkeep is mostly plugins

Patchstack, a security vendor, counted 11,334 new vulnerabilities in the WordPress ecosystem in 2025, 91% of them in plugins.[^10] Each plugin is separate code from a separate author, so remove the ones you do not use, and look at when a plugin was last updated before you install it.

The core is not immune. Version 7.0.2, in July 2026, fixed a flaw that allowed remote code execution, serious enough that WordPress.org forced the update on affected sites.[^11] Most sites can apply minor and security releases in the background.[^12] Leave that on.
