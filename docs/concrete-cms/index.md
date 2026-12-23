---
title: Concrete CMS
summary: Concrete CMS is open-source PHP software for building websites by editing directly on the page. Its former name is concrete5.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/README.md
    quotes:
      - 'Concrete CMS is an open source CMS'
      - 'This repository is for Concrete CMS 9.0 and later.'
      - 'Concrete CMS used to be called concrete5'
  - url: https://www.concretecms.org
    quotes:
      - 'It''s all offered under the MIT Open Source License.'
      - '© PortlandLabs 2008-2026'
      - 'The core has lots of built-in features, so you''re not forced to use an ecosystem of incompatible extensions.'
  - url: https://en.wikipedia.org/wiki/Concrete_CMS
    quotes:
      - 'the ability to edit website content directly on the page, rather than in an administrative interface'
      - 'Editable areas are defined in Concrete templates which allow editors to insert blocks of content.'
  - url: https://documentation.concretecms.org/9-x/developers/introduction/system-requirements
    quotes:
      - 'Version 9 is the current major release. It offers full support of PHP 8 and a minimum PHP version of 7.3.'
      - 'Version 9.3+ is required for marketplace integration.'
      - 'PHP 7.4 is EOL.'
      - 'PHP 8.2 will receive security updates until 31 December 2026.'
      - 'PHP 8.3 will receive security updates until 31 December 2027.'
      - 'PHP 8+ requires Concrete 9.0.2 or greater.'
      - '8.3 9.1.1+ PHP 8.3 will receive security updates until 31 December 2027. 8.4 9.4+ 8.5 9.5+'
      - 'MySQL (5.7 or higher) or MariaDB both work.'
      - 'Official support is for Apache and Nginx only.'
  - url: https://www.concretecms.org/security
    quotes:
      - 'Security Support for Concrete CMS 8.5.x continues through end of 2024 for major vulnerabilities'
      - 'Version 8 does not work with PHP 8+'
  - url: https://www.concretecms.com
    quotes:
      - 'Choose a Hosting Type'
      - 'Starter $4.99 Per month, billed annually The perfect fit for something small you need to manage yourself. 1 Site Editor Unlimited support questions NO ACCESS to source code'
      - '5 Site Editors Unlimited support questions NO ACCESS to source code'
      - 'Work with the team behind Concrete to manage a custom codebase'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/concrete.php
    quotes:
      - '''version'' => ''9.5.8'','
recheck: 2027-01-01
---

Concrete CMS is open-source content management software in PHP. Older guides, add-ons and file names use its former name, concrete5.[^1] PortlandLabs is behind it, and it is free under the MIT license.[^2]

Editors change text directly on the page, not in a separate admin form. A theme's templates define areas, and editors put blocks (text, images, forms, menus) into those areas.[^3]

It suits organizations with many editors who are not technical and who need different rights on different pages; see [roles and permissions](doc:concrete-cms/admin/roles). It is a poor choice if you count on finding a ready-made add-on for every tool. The project's own pitch is that the core does most of the work.[^2]

## Which version a site runs

Version 9 is current,[^4] and this book describes 9.5.8.[^7]

| Version | State |
|---|---|
| 9 | Needs PHP 7.3 or later. PHP 8.2 gets security fixes only until December 31, 2026, so choose 8.3 or later. PHP 8.3 needs Concrete 9.1.1, 8.4 needs 9.4 and 8.5 needs 9.5. The marketplace needs 9.3 or later [^4] |
| 8 (concrete5) | Announced security support ended with 2024. It does not run on PHP 8 [^5] |

The two facts about version 8 combine badly: a host that moves an old site to PHP 8 breaks it, and leaving it on PHP 7, which has also reached its end of life,[^4] means running two unsupported products. Plan the upgrade to 9 and the PHP change together.

The supported servers are Apache and Nginx, with MySQL 5.7 or later, or MariaDB.[^4]

## Hosted or self-hosted

You can run the software on your own server or buy hosting from the company. Its Starter and Business plans give **no access to the source code**, and are limited to one and five editors. Custom code needs the plan with a service agreement.[^6] On the two smaller plans, anything in this book that edits a theme or a configuration file is out of reach, so [add scripts from the dashboard or the page](doc:concrete-cms/setup/add-scripts).
