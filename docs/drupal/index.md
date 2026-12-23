---
title: Drupal
summary: An open-source PHP content management system built from modules, suited to large, structured or multilingual sites with a developer on hand.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/COPYRIGHT.txt
    quotes:
      - 'All Drupal code is Copyright 2001 - present by the original authors.'
      - 'This program is free software'
  - url: https://github.com/drupal/drupal/blob/12.0.1/README.md
    quotes:
      - 'thousands of free and open source modules'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/content_translation/content_translation.info.yml
    quotes:
      - 'Allows users to translate content.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/content_moderation/content_moderation.info.yml
    quotes:
      - 'name: ''Content Moderation'''
  - url: https://www.drupal.org/api-d7/node/3645746.json
    quotes:
      - 'Drupal 11 will receive security support until December 2028, and Drupal 12 will receive security support until December 2030.'
  - url: https://www.drupal.org/api-d7/node/3645774.json
    quotes:
      - 'Drupal 12 requires PHP 8.5.0 or higher, and 8.5.13 or higher is recommended.'
      - 'Sites must update to at least Drupal 11.5 before updating to Drupal 12.'
      - 'Nine modules and three themes have been removed from Drupal core and moved to contributed projects.'
  - url: https://www.drupal.org/api-d7/node/3645755.json
    quotes:
      - 'Drupal 11.5 is the final feature release of Drupal 11.'
  - url: https://www.drupal.org/api-d7/node/2383987.json
    quotes:
      - 'Not all core security windows will include a core security release'
      - 'Each major version is supported for between 4 and 4.5 years.'
      - 'Security release window for Drupal 12.0.x, 11.5.x and 11.4.x'
      - 'Last day of security support for 11.4.x.'
      - 'Early December 2028'
      - 'Early December 2030'
      - 'December 11, 2026'
      - 'Third Wednesday (UTC) of every month'
      - 'April 21, 2027'
  - url: https://packages.drupal.org/files/packages/8/p2/drupal/commerce.json
    quotes:
      - '"version":"3.4.0"'
      - '"drupal/core":"^10.3 || ^11"'
  - url: https://packages.drupal.org/files/packages/8/p2/drupal/webform.json
    quotes:
      - '"version":"6.3.2"'
      - '"drupal/core":"^10.3 || ^11.0"'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/Hook/Attribute/Hook.php
    quotes:
      - 'Attribute for defining a class method as a hook implementation.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/system/templates/html.html.twig
    quotes:
      - '<js-bottom-placeholder token="{{ placeholder_token }}">'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/Asset/LibraryDiscoveryParser.php
    quotes:
      - 'Library information is parsed from *.libraries.yml files'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/profiles/standard/standard.info.yml
    quotes:
      - '- page_cache - dynamic_page_cache - big_pipe'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/PageCache/RequestPolicy/NoSessionOpen.php
    quotes:
      - 'A policy allowing delivery of cached pages when there is no session open.'
---

Drupal is free software that you host yourself or through a Drupal hosting company.[^1] A core handles content, users, permissions and pages, and thousands of modules add the rest.[^2]

Choose it for many content types, several languages, or strict rules about who edits and approves what. Translation[^3] and an approval workflow[^4] are part of core. For a small site that one person maintains it is more work than it is worth: someone has to run Composer updates every month and move the site to a new major version every few years.

## Which version to run

| Version | Security support ends | Notes |
|---|---|---|
| 12 | December 2030 [^5] | Needs PHP 8.5 [^6] |
| 11 | December 2028 [^5] | 11.5 is its last release with new features [^7] |
| 10 | Ended December 2026 [^8] | Move to 11.5 first |

You cannot jump from 10 to 12. A site has to be on 11.5 before it can go to 12.[^6]

**Check your modules before you choose 12.** On December 22, 2026, the latest stable releases of Drupal Commerce (3.4.0)[^9] and Webform (6.3.2)[^10] still allowed Drupal 11 at most. Drupal 12 also moved nine modules and three themes out of core, and [removing them the wrong way loses their settings](doc:drupal/troubleshoot/common-problems#modules-missing-after-moving-to-drupal-12).

Security fixes are normally released on the third Wednesday of a month, though not every month has one, and only for the listed minor versions. On December 22, 2026, those were 12.0, 11.5 and 11.4. Support for 11.4 ends on April 21, 2027,[^8] so staying on "Drupal 11" is not enough. You have to follow its minor releases as well.

## How a page is built

- **Modules** add features. The usual way in is a hook, a PHP method that Drupal calls at a set point.[^11]
- **Themes** draw the HTML with Twig templates. `html.html.twig` is the outer page.[^12]
- **Asset libraries**, declared in `*.libraries.yml` files, load CSS and JavaScript.[^13] [Add scripts and tags](doc:drupal/setup/add-scripts) uses them.
- **Caching** is on in a standard site.[^14] Visitors without a session, which is most of them, get a stored copy of the finished page.[^15]

Caching causes most surprises. PHP that prints something about the visitor into the page can show it to the next visitor too. [Slow loading](doc:drupal/troubleshoot/slow-loading) explains the layers, and [Events not firing](doc:drupal/troubleshoot/events-not-firing) covers what they do to tracking.
