---
title: Fork CMS
summary: A small open-source PHP content management system built on Symfony. It still gets security fixes, but the framework underneath does not.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.fork-cms.com/documentation/detail/getting-started
    quotes:
      - "You'll find the private website configuration system in http://yourdomain.com/private."
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/composer.json
    quotes:
      - '"license": "MIT"'
      - '"php": "^7.4||^8.0"'
      - '"rhukster/dom-sanitizer": "^1.0"'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/CHANGELOG.md
    quotes:
      - "5.12.3 (2026-10-15)"
      - "Core: Disallow SVG uploads in CKFinder"
      - "MediaLibrary, Pages: Sanitize uploaded SVG files"
      - "5.12.1 (2026-10-14)"
      - "5.12.0 (2023-07-31)"
      - "Core: Switched to symfony 4.4"
      - "2.0.0 (2010-10-11)"
  - url: https://symfony.com/releases/4.4
    quotes:
      - "End of security fixes: November 2023"
  - url: https://github.com/forkcms/forkcms/security/advisories
    quotes:
      - "Unauthenticated Open Redirect via the login `querystring` parameter"
  - url: https://github.com/forkcms/forkcms/branches/all
    quotes:
      - "fork6 Copy branch name to clipboard Dec 17, 2023"
  - url: https://docs.fork-cms.com/documentation/detail/installation/installation-wizard
    quotes:
      - "One of the most remarkable features of Fork CMS is the built-in multilingual support."
      - "In step 3 the languages are chosen for both the front and back end."
  - url: https://docs.fork-cms.com/documentation/detail/user-guide/standard-modules
    quotes:
      - "Most of the modules work just like the blog module"
      - "Use forms to let visitors send you structured information in an easy way."
      - "With a full list of Frequently Asked Questions you can help your visitors"
  - url: https://docs.fork-cms.com/documentation/detail/installation/minimum-requirements
    quotes:
      - "PHP 7.1 or higher"
      - "Please note that Fork can not be installed in subdirectories."
  - url: https://docs.fork-cms.com/documentation/detail/installation/upgrading
    quotes:
      - "Upgrading a patch or minor version is easy. You can simply overwrite the changed files and everything will still work. You will, however, need to clear the cache folders."
  - url: https://github.com/forkcms/forkcms/blob/fork6/composer.json
    quotes:
      - '"php": "^8.2"'
      - '"symfony/form": "^6.0"'
  - url: https://github.com/forkcms/forkcms/security/advisories/GHSA-fcr9-v5pf-4x98
    quotes:
      - 'Affected versions <= 5.12.1 Patched versions 5.12.2'
---

Fork CMS is a free, MIT-licensed[^2] content management system in PHP. A site is a theme plus modules such as blog, FAQ and form builder.[^8] Editors work in a back end at `/private`.[^1] Support for several languages is built in, for both the site and the back end.[^7]

## Should you use it?

For a new site, no. After version 5.12.0 in July 2023 there was no release for more than three years. Versions 5.12.1 to 5.12.3 came out on 14 and 15 October 2026, almost entirely to close security holes.[^3]

The bigger problem is underneath. Version 5.12 runs on Symfony 4.4,[^3] which stopped getting security fixes in November 2023.[^4] A Fork release can repair Fork's own code, but no longer gets repairs for the framework it is built on. Version 6, written for Symfony 6 and PHP 8.2,[^11] exists only as a branch that was last changed in December 2023.[^6]

## If you already run it

Install [[fact:fork-cms#latest_version]] now. Up to 5.12.1, anyone with a back-end account could make themselves the all-powerful [God user](doc:fork-cms/admin/access-overview#the-god-user).[^12] Up to 5.12.0, a prepared link to the login page could send people to another site.[^5]

Within version 5 an upgrade means overwriting the changed files and [clearing the cache](doc:fork-cms/troubleshoot/common-problems#template-changes-do-not-show).[^10] Keep your changes in your own theme, or the upgrade wipes them out. If you come from 5.12.1 or earlier, run `composer install` as well: 5.12.2 began to clean uploaded SVG files,[^3] and that needs an extra PHP library.[^2]

Two things to know before you move it to another server:

- It needs PHP 7.4 or 8.[^2] The documentation site still says 7.1.[^9]
- It cannot run in a subdirectory, only at the root of a domain or subdomain.[^9]

Then plan the move to another system. The first numbered release in the changelog, 2.0.0, dates from October 2010,[^3] so a long-lived site may also hold old modules and tracking code that nobody has looked at for years.
