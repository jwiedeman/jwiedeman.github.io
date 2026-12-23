---
title: 'TYPO3'
summary: 'An open-source PHP content management system for organizations that run several sites, languages and editor teams from one installation.'
status: proven
checked: 2026-12-22
sources:
  - url: https://typo3.com/typo3-cms/what-is-typo3
    quotes:
      - 'TYPO3 is suitable for both small-scale projects and multinational enterprises.'
      - 'supported by a large global community and more than 1,000 members of the TYPO3 Association'
  - url: https://typo3.org/project/licenses
    quotes:
      - 'TYPO3 CMS 3.x and higher is licensed under the GNU General Public License, version 2 or later.'
  - url: https://typo3.org/project/history
    quotes:
      - 'Kasper launched the first public beta in August 2000'
  - url: https://w3techs.com/technologies/segmentation/cl-de-/content_management
    quotes:
      - 'Shopify 6.5% TYPO3 6.4%'
      - 'Percentages of websites using various content management systems among the sites that use German'
  - url: https://w3techs.com/technologies/details/cm-typo3
    quotes:
      - 'TYPO3 is used by 0.5% of all the websites whose content management system we know.'
  - url: https://get.typo3.org/api/v1/major/
    quotes:
      - '"release_date":"2026-04-21T00:00:00+02:00","maintained_until":"2029-06-30T00:00:00+02:00","elts_until":"2032-06-30T00:00:00+02:00"'
      - '"release_date":"2024-10-15T00:00:00+02:00","maintained_until":"2027-12-31T00:00:00+01:00","elts_until":"2030-12-31T00:00:00+01:00"'
      - '"release_date":"2023-04-25T00:00:00+02:00","maintained_until":"2026-04-30T00:00:00+02:00","elts_until":"2030-04-30T00:00:00+02:00"'
      - '"category":"php","name":"php","min":"8.2.0","max":"8.5.99"'
      - '"category":"php","name":"php","min":"8.1.0","max":"8.4.99"'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Security/Versions/Index.html
    quotes:
      - 'LTS versions get full support (bug fixes and security fixes) for at least three years.'
      - 'TYPO3 GmbH is offering an Extended Long Term Support (ELTS) service'
      - 'The content rendering may change, so that updates in TypoScript, templates or CSS code may be necessary.'
  - url: https://docs.typo3.org/m/typo3/reference-typoscript/14.3/en-us/Introduction/Index.html
    quotes:
      - 'TypoScript is not a programming language but a means of configuring the website.'
      - 'Frontend TypoScript is mainly used to configure which data should be send to the Fluid templates.'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ApiOverview/Fluid/Index.html
    quotes:
      - 'Fluid is a templating engine commonly used within TYPO3.'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ExtensionArchitecture/Index.html
    quotes:
      - 'A site package is a custom TYPO3 extension containing files that together provide a site'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ApiOverview/SiteHandling/Basics.html
    quotes:
      - 'Language configuration: the languages of my site.'
      - 'located at <project-root>/config/sites/<identifier>/'
      - 'config/sites/<some_site>/config.yaml | typo3conf/sites/<some_site>/config.yaml'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ExtensionArchitecture/Extbase/Caching/NonCacheable.html
    quotes:
      - 'it runs once, and its rendered output is stored in the page cache and reused for every following visitor'
      - 'it is rendered fresh on every single request, after the page cache has been read'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/14.1/Feature-108539-Default-Theme-Camino.rst
    quotes:
      - 'On fresh classic-mode installations, the theme will be enabled by default.'
      - 'On Composer-mode installations, the package `typo3/theme-camino` needs to be required'
      - 'it will be moved to TER/Packagist/GitHub in a separate repository in v15.0'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/14.0/Feature-107628-ImprovedBackendModuleNamingAndStructure.rst
    quotes:
      - 'TYPO3 Core''s backend module structure has been modernized with clearer, more intuitive naming conventions'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/frontend/Classes/Middleware/PrepareTypoScriptFrontendRendering.php
    quotes:
      - '''groupIds'' => implode('','', $this->context->getAspect(''frontend.user'')->getGroupIds())'
      - '''setupConditionList'' => $frontendTypoScript->getSetupConditionList()'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ApiOverview/Backend/AccessControl/PasswordReset/Index.html
    quotes:
      - 'config/system/additional.php | typo3conf/system/additional.php'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Administration/UserManagement/Groups/Index.html
    quotes:
      - 'typo3/sysext/core/bin/typo3 setup:begroups:default'
---

TYPO3 is a free CMS that you run on your own server, licensed under the GPL.[^2] The project presents it for anything from small sites to multinational companies.[^1] Its first public beta came out in August 2000.[^3] In December 2026 the W3Techs survey found it on 6.4% of the sites in German whose CMS is known,[^4] against 0.5% worldwide.[^5]

Its case is structure. One installation can hold several sites, each with its own domains and languages,[^11] and access can be set by page, language, record type and field. See [how access works](doc:typo3/admin/access-overview).

Choose something else for a small site without a developer. Changing what a page outputs means editing TypoScript and templates, and a new major version can require changes to both.[^7]

## Which version to run

The dates and PHP ranges are the project's own.[^6]

| Version | LTS release | Free support ends | Paid support (ELTS) ends | PHP |
|---|---|---|---|---|
| 14 | April 21, 2026 | June 30, 2029 | June 30, 2032 | 8.2 to 8.5 |
| 13 | October 15, 2024 | December 31, 2027 | December 31, 2030 | 8.2 to 8.5 |
| 12 | April 25, 2023 | Ended April 30, 2026 | April 30, 2030 | 8.1 to 8.4 |

LTS versions get at least three years of free fixes. After that, TYPO3 GmbH sells extended support.[^7]

Version 14 renamed and moved many back-end modules,[^14] so instructions written for 13 and earlier often name menus that no longer exist. This book uses the version 14 names.

The paths and commands are those of a Composer installation. In a classic one, `config/sites` and `config/system` are in `typo3conf/`,[^11][^16] and the command `vendor/bin/typo3` is `typo3/sysext/core/bin/typo3`.[^17]

## How a page is built

- **TypoScript** is configuration, not a programming language. Today it mostly decides which data goes to the templates.[^8]
- **Fluid** is the template engine.[^9]
- A **site package** is an extension that holds one site's templates, styles and settings.[^10]
- The **site configuration** is a folder of files under `config/sites/`, not a set of database records.[^11]

Version 14 includes a ready theme named Camino. A new classic installation turns it on, a Composer project has to require the package `typo3/theme-camino`. It will leave the core in version 15,[^13] so treat it as a starting point, not as a long-term base.

TYPO3 stores the finished page and reuses it. It keeps separate copies for each combination of website user groups and matching TypoScript conditions,[^15] but not for each person. Output that depends on the individual visitor has to come from a part marked as not cacheable, which runs on every request,[^12] or be fetched by the browser. See what that does to [tracking](doc:typo3/troubleshoot/events-not-firing) and to [speed](doc:typo3/troubleshoot/slow-loading).
