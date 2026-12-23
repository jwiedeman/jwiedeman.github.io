---
title: Contao
summary: 'An open-source PHP content management system built on Symfony, with its largest community in German-speaking countries.'
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.contao.org/5.x/manual/en/introduction/contao-open-source-cms/
    quotes:
      - 'is now licensed under the Lesser General Public License'
  - url: https://packagist.org/packages/contao/core-bundle
    quotes:
      - 'Type:symfony-bundle'
      - 'Requires php: ^8.4'
  - url: https://contao.org/en/news/a-look-back-at-20-years-of-contao
    quotes:
      - 'The first version of TYPOlight was released on 12 March 2006.'
      - 'TYPOlight will be renamed Contao with the release of version 2.9'
  - url: https://docs.contao.org/5.x/manual/en/introduction/the-contao-network/
    quotes:
      - 'The German speaking community is currently the largest of all Contao communities'
  - url: https://contao.org/en/features
    quotes:
      - 'multiple websites in one tree'
      - 'allows you to control the access to each and every form field in the back end'
  - url: https://docs.contao.org/5.x/manual/en/introduction/contao-quickstart/
    quotes:
      - 'which means that the page structure is the central element of your website'
      - 'Each article is permanently linked to a specific page.'
      - 'As long as you have not created at least one page layout, Contao will not know how to display the content'
  - url: https://docs.contao.org/5.x/manual/en/layout/theme-manager/manage-page-layouts/
    quotes:
      - 'If a page is not assigned a page layout, it inherits the page layout from a parent page.'
  - url: https://docs.contao.org/5.x/dev/internals/experimental-features/
    quotes:
      - 'The modern page layout logic based on Twig and Slots, since Contao 5.6'
  - url: https://docs.contao.org/5.x/dev/internals/release-procedure/
    quotes:
      - 'The winter release is published around February 15 of each year'
      - 'The summer release is published around August 15 of each year'
  - url: https://endoflife.date/contao
    quotes:
      - 'LTS releases are actively supported for three years, plus one year with security fixes.'
      - 'Non-LTS versions are supported for half a year.'
  - url: https://endoflife.date/api/contao.json
    quotes:
      - '"cycle":"6.0","releaseDate":"2026-08-26","eol":"2027-02-14"'
      - '"cycle":"5.7","lts":true,"releaseDate":"2026-02-18","eol":"2030-02-14"'
      - '"cycle":"5.3","lts":true,"releaseDate":"2024-02-16","eol":"2028-02-14"'
      - '"latest":"5.3.56","latestReleaseDate":"2026-12-15","support":"2027-02-14"'
  - url: https://contao.org/en/news/contao-5-7-lts-unlimited-possibilities-with-limited-width
    quotes:
      - 'Contao 5.7 will receive updates until February 2030'
      - 'there will be no more updates for Contao 5.6 or Contao 4.13'
  - url: https://contao.org/en/news/contao-6-0-0-is-available
    quotes:
      - 'Contao 6.0 will receive updates until February 2027'
      - 'Contao now operates entirely without HTML5 templates and relies solely on Twig.'
      - 'please ensure you first update to the latest version of Contao 5.7'
  - url: https://packagist.org/packages/isotope/isotope-core
    quotes:
      - 'Isotope is the premier open source eCommerce solution for Contao Open Source CMS'
      - 'contao/core-bundle: ^5.7.4'
      - '3.0.2 2026-12-17 12:22 UTC'
recheck: 2027-02-14
---

Contao is a free PHP content management system under the LGPL license.[^1] Its core is a Symfony bundle.[^2] It started in 2006 as TYPOlight and took its present name with version 2.9.[^3] The German-speaking community is the largest,[^4] so expect much of the forum discussion to be in German.

It suits organizations that run several sites or languages from one installation and need tight control over what each editor may change. One page tree can hold several websites, and permissions go down to single input fields in the back end.[^5] For a small site with one editor that is a lot of structure. Nothing is displayed until there is a theme with a page layout.[^6]

## How a page is put together

The page tree is the center of the system. Content sits in articles, and each article belongs to one page.[^6] What surrounds the content comes from a **page layout**, which is part of a theme. A page without its own layout uses its parent's.[^7]

There are two kinds of layout. The default one is assembled from form fields in the back end. The newer "Twig layout with slots" takes its structure from a template, and Contao still lists it as experimental.[^8] The difference decides [where scripts can be added](doc:contao/setup/add-scripts).

## Which version to run

New versions appear around February 15 and August 15.[^9] A long-term support (LTS) version gets three years of fixes plus one year of security fixes, and any other version gets half a year.[^10]

These are the versions still supported in December 2026, with the end dates listed by endoflife.date, a third-party tracker:[^11]

| Version | Released | All support ends |
|---|---|---|
| 5.3 LTS | February 16, 2024 | February 14, 2028 |
| 5.7 LTS | February 18, 2026 | February 14, 2030 |
| 6.0 | August 26, 2026 | February 14, 2027 |

After February 14, 2027, version 5.3 gets security fixes only.[^11] Contao's own announcements give the same end months for 5.7[^12] and 6.0.[^13] Versions 4.13 and 5.6 get no more updates.[^12] Choose 5.7 for a site that should be left alone for years. Choosing 6.0 means committing to an upgrade every six months until the next LTS.

Contao 6 needs PHP 8.4[^2] and accepts only Twig templates, so customized `.html5` files have to be converted. Update to the latest 5.7 first, because it holds the migration tools.[^13]

## Online shops

Isotope is an open source shop extension for Contao. Version 3.0.2, released in December 2026, requires `contao/core-bundle` `^5.7.4`,[^14] which rules out Contao 6. Check that before upgrading a shop.
