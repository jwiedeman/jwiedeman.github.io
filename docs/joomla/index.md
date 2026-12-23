---
title: Joomla
summary: "A free, open-source PHP content management system with built-in languages, access levels and menus, extended through installable extensions."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.joomla.org/about-joomla.html
    quotes:
      - 'Joomla! is a free and open-source content management system (CMS) for publishing web content.'
      - 'thanks to its global community of developers and volunteers'
  - url: https://www.joomla.org/core-features.html
    quotes:
      - 'out of the box support for multilingual content management and language associations'
      - 'With the integrated ACL (Access Control List), you can define granular access rights for different types of user.'
  - url: https://20-years-of.joomla.org/joomla-story
    quotes:
      - 'Joomla began its story on August 17th, 2005 as a fork of the open-source CMS Mambo.'
      - 'The first version, Joomla 1.0, was launched in September 2005'
  - url: https://virtuemart.net
    quotes:
      - 'VirtueMart is a Free open-source eCommerce extension for Joomla! CMS'
  - url: https://www.hikashop.com
    quotes:
      - 'The e-commerce engine for Joomla and WordPress. Your store, on your own server'
  - url: https://manual.joomla.org/docs/get-started/technical-requirements/
    quotes:
      - 'Requirements for Joomla! 6.x'
      - 'PHP 8.4 8.3.0 8.3.0'
      - 'MySQL 8.4 8.0.13 8.0.13'
      - 'MariaDB 12.0 10.6 10.4'
      - 'PostgreSQL 17.6 14.0 12.0'
  - url: https://endoflife.date/api/joomla.json
    quotes:
      - '"cycle":"6","releaseDate":"2025-10-14","eol":"2029-10-16"'
      - '"cycle":"5","releaseDate":"2023-10-14","eol":"2027-10-12"'
      - '"lts":false,"support":"2028-10-17"'
      - '"lts":false,"support":"2026-10-13"'
      - '"cycle":"4","releaseDate":"2021-08-17","eol":"2025-10-14"'
  - url: https://manual.joomla.org/docs/building-extensions/plugins/plugin-events/application/
    quotes:
      - 'type="metas" - trigger onBeforeCompileHead, and produce metadata to include in the <head>'
      - 'type="component" - include the component output'
  - url: https://manual.joomla.org/docs/building-extensions/modules/
    quotes:
      - 'They are used for small bits of the webpage which are positioned around the main component for that page.'
  - url: https://manual.joomla.org/docs/general-concepts/web-asset-manager/
    quotes:
      - 'WebAssetManager will look to WebAssetRegistry whether the requested asset exists, and will enable it for current Document instance.'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/templates/cassiopeia/index.php
    quotes:
      - '<jdoc:include type="modules" name="footer" style="none" />'
      - '<jdoc:include type="component" />'
---

Joomla is a free CMS that you install on your own hosting, built by a community of developers and volunteers.[^1] It suits sites that publish in several languages, or that need fine control over who sees and edits what: both are in the core, not in add-ons.[^2] It began in August 2005 as a fork of Mambo, and version 1.0 followed in September.[^3]

Choose something else if you want hosting, updates and support from one company, or if the site is mainly a shop. Ecommerce comes from third-party extensions such as VirtueMart[^4] and HikaShop,[^5] each with its own checkout, data and tracking.

## Which version to run

Dates are from endoflife.date, a third-party tracker.[^7]

| Version | Released | Bug fixes end | Security fixes end |
|---|---|---|---|
| 6 | October 14, 2025 | October 17, 2028 | October 16, 2029 |
| 5 | October 14, 2023 | Ended October 13, 2026 | October 12, 2027 |
| 4 | August 17, 2021 | Ended | Ended October 14, 2025 |

Joomla 6 needs PHP 8.3 or later and one of MySQL 8.0.13, MariaDB 10.4 or PostgreSQL 12, or later versions of these. The project itself supports MariaDB only from 10.6 and PostgreSQL only from 14.[^6] Check the host's PHP version before you plan an upgrade.

## How a page is built

- The **component** produces the main content, such as an article.
- **Modules** are the small blocks placed around it, such as a menu or a login form.[^9]
- The **template** holds the outer HTML and the positions that modules go into.[^11]
- **Plugins** react to events while the page is built. `onBeforeCompileHead` runs as Joomla writes the head.[^8]

Scripts and styles go through the Web Asset Manager, which adds a registered file to a page only when something on that page asks for it.[^10] [Add scripts and tags](doc:joomla/setup/add-scripts) uses it.

Two parts of this design cause most surprises. The optional page cache [skips most plugins and serves stored HTML](doc:joomla/troubleshoot/slow-loading#turn-on-the-right-cache), and what a person can see is set [separately from what they can do](doc:joomla/admin/access-overview).
