---
title: Silverstripe CMS
summary: An open-source PHP content management system built on its own framework. Developers define page types as classes and editors fill them in.
status: proven
checked: 2026-12-22
recheck: 2027-04-29
sources:
  - url: https://github.com/silverstripe/silverstripe-installer/blob/6.3.0/composer.json
    quotes:
      - '"license": "BSD-3-Clause"'
      - '"silverstripe/recipe-cms": "~6.3.0@stable"'
  - url: https://docs.silverstripe.org/en/6/developer_guides/templates/template_inheritance/
    quotes:
      - 'So, your Page class will be rendered with the templates/Page.ss template.'
  - url: https://docs.silverstripe.org/en/6/getting_started/server_requirements/
    quotes:
      - 'PHP 8.3 - 8.5'
      - 'The webroot of your webserver should be configured to the public/ subfolder.'
  - url: https://docs.silverstripe.org/en/6/getting_started/composer/
    quotes:
      - 'composer create-project silverstripe/installer my-project'
  - url: https://endoflife.date/api/silverstripe.json
    quotes:
      - '"cycle":"6.3","releaseDate":"2026-10-28","eol":"2027-10-31"'
      - '"cycle":"6.2","releaseDate":"2026-04-17","eol":"2027-04-29"'
      - '"cycle":"6.1","releaseDate":"2025-10-13","eol":"2026-10-18"'
      - '"cycle":"6.0","releaseDate":"2025-06-10","eol":"2026-04-14"'
      - '"latestReleaseDate":"2026-04-17","lts":false,"support":"2026-10-28"'
      - '"cycle":"5.4","releaseDate":"2025-04-10","eol":"2027-04-30"'
      - '"cycle":"4.13","releaseDate":"2023-04-26","eol":"2025-06-10"'
  - url: https://docs.silverstripe.org/en/6/project_governance/release_policy/
    quotes:
      - 'At any given time, only two major version series are officially supported.'
      - 'only high and critical impact security vulnerabilities (those with a CVSS score of 7.0 or above) are addressed'
      - 'CMS 5.4 will remain in partial support until CMS 7.0 is released'
  - url: https://www.silverstripe.com/news/critical-security-patches-for-the-silverstripe-cms-framework-coming-24-november/
    quotes:
      - 'The critical security patches for the Silverstripe CMS framework are now available.'
      - 'Patches for all versions of Silverstripe CMS from 4.13 onwards will be released.'
  - url: https://github.com/silverstripe/silverstripe-framework/releases/tag/6.3.10
    quotes:
      - '[SS-2026-009] Prevent login bypass for accounts without a password'
      - '[SS-2026-008] Prevent unauthenticated RCE via form submissions'
  - url: https://github.com/silverstripe/silverstripe-framework/releases/tag/6.2.15
    quotes:
      - '[SS-2026-008] Prevent unauthenticated RCE via form submissions'
  - url: https://github.com/silverstripe/silverstripe-framework/releases/tag/5.4.31
    quotes:
      - '[SS-2026-008] Prevent unauthenticated RCE via form submissions'
  - url: https://github.com/silverstripe/silverstripe-framework/releases/tag/4.13.45
    quotes:
      - '[SS-2026-008] Prevent unauthenticated RCE via form submissions'
  - url: https://github.com/silverstripe/silverstripe-template-engine/releases/tag/1.0.3
    quotes:
      - '[SS-2026-008] Prevent unauthenticated RCE via form submissions'
  - url: https://docs.silverstripe.org/en/6/changelogs/6.3.0/
    quotes:
      - 'This vulnerability only affects CMS 5.4, and CMS 6 is not affected.'
      - 'no patch will be released for it. Upgrade to CMS 6 to resolve it.'
      - 'The medium severity fixes were only released for CMS 6.2.'
  - url: https://github.com/silverstripe/recipe-cms/blob/6.3.0/app/src/Page.php
    quotes:
      - 'class Page extends SiteTree'
  - url: https://github.com/silverstripe/silverstripe-framework/releases/tag/6.1.17
    quotes:
      - '[SS-2026-008] Prevent unauthenticated RCE via form submissions'
  - url: https://github.com/silverstripe/silverstripe-framework/releases/tag/6.0.17
    quotes:
      - '[SS-2026-008] Prevent unauthenticated RCE via form submissions'
  - url: https://github.com/silverstripe/silverstripe-framework/releases/tag/5.3.24
    quotes:
      - '[SS-2026-008] Prevent unauthenticated RCE via form submissions'
  - url: https://github.com/silverstripe/silverstripe-framework/releases/tag/5.2.23
    quotes:
      - '[SS-2026-008] Prevent unauthenticated RCE via form submissions'
  - url: https://github.com/silverstripe/silverstripe-framework/releases/tag/5.1.24
    quotes:
      - '[SS-2026-008] Prevent unauthenticated RCE via form submissions'
  - url: https://github.com/silverstripe/silverstripe-framework/releases/tag/5.0.24
    quotes:
      - '[SS-2026-008] Prevent unauthenticated RCE via form submissions'
  - url: https://docs.silverstripe.org/en/6/getting_started/
    quotes:
      - 'Now you should be able to build your database by running this command:'
      - 'you can rename the .env.example file to .env'
---

Silverstripe CMS joins a page editor to a full PHP framework. Each kind of page is a PHP class that extends the built-in one,[^14] and usually has a template file of the same name.[^2] The code is open source under the BSD license.[^1]

Choose it for a custom site that a PHP developer will build and maintain. It is a poor fit if you want to assemble a site from ready-made themes and plugins without code.

## Which version to run

Start new sites on 6.3. It needs PHP 8.3 to 8.5.[^3]

| Version | On December 22, 2026 | Support ends |
|---|---|---|
| 6.3 | Current | October 31, 2027[^5] |
| 6.2 | Serious security fixes only | April 29, 2027[^5] |
| 6.1 and 6.0 | Ended | October 18 and April 14, 2026[^5] |
| 5.4 | Serious security fixes only | April 30, 2027,[^5] or when version 7 is out[^6] |
| 4.13 | Ended | June 10, 2025[^5] |

The dates come from endoflife.date, which is not run by Silverstripe. Silverstripe supports two major versions at a time.[^6] In the last stage of support it fixes only problems rated 7.0 or higher.[^6] So 5.4 did not get the medium-rated fixes of October 2026, and its password reset can still skip multi-factor login.[^13] The only cure for that one is version 6.[^13]

## Install the November 2026 fixes

On November 24, 2026, Silverstripe released critical patches for every version from 4.13 on.[^7] One of the holes let a visitor without an account run code on the server through a form.[^8] The other let someone log in to an account that has no password.[^8]

Look in `composer.lock` for the version of `silverstripe/framework`. It must be at least the one below.

| Site version | First `silverstripe/framework` with both fixes |
|---|---|
| 6.3 | 6.3.10[^8] |
| 6.2 | 6.2.15[^9] |
| 6.1 | 6.1.17[^15] |
| 6.0 | 6.0.17[^16] |
| 5.4 | 5.4.31[^10] |
| 5.3 | 5.3.24[^17] |
| 5.2 | 5.2.23[^18] |
| 5.1 | 5.1.24[^19] |
| 5.0 | 5.0.24[^20] |
| 4.13 | 4.13.45[^11] |

Version 6 sites also need `silverstripe/template-engine` 1.0.3 or later.[^12] If your site was behind these versions after November 24, update it first, then look for users, files and scheduled tasks you do not recognize.

## Install a new site

1. Run `composer create-project silverstripe/installer my-project`.[^4]
2. Point the web server at the `public/` folder, not at the project folder.[^3]
3. Rename `.env.example` to `.env`[^21] and fill in the database and [a first login](doc:silverstripe/admin/access-overview#the-login-that-lives-in-env).
4. Run `vendor/bin/sake db:build` to create the tables,[^21] then log in at `/admin`.

## Before you add tracking

A developer adds [scripts and tags](doc:silverstripe/setup/add-scripts) to a template or a controller. If the numbers are wrong afterward, start with [events not firing](doc:silverstripe/troubleshoot/events-not-firing).
