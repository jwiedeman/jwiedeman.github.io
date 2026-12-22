---
title: 'Common problems'
summary: 'What the usual TYPO3 error messages mean and where to look: Oops an error occurred, missing TypoScript, a new domain, 404 on every page, and changes that do not show.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/frontend/Classes/ContentObject/Exception/ProductionExceptionHandler.php
    quotes:
      - 'Oops, an error occurred! Request: {requestId}'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/frontend/Classes/ContentObject/ContentObjectRenderer.php
    quotes:
      - 'if (Environment::getContext()->isProduction()) {'
  - url: https://docs.typo3.org/m/typo3/reference-typoscript/14.3/en-us/TopLevelObjects/Config.html
    quotes:
      - 'Exceptions which occur during the rendering of content objects (typically plugins) are caught by default in a production context.'
      - 'the page will remain available while the section of the page'
      - 'Be aware that a page displaying an error message can get cached.'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Administration/Troubleshooting/TYPO3.html
    quotes:
      - 'TYPO3 logs written by the Logging Framework located in var/log'
      - 'config.contentObjectExceptionHandler = 0'
      - 'You can remove the entire <var-path>/cache directory at any time'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/frontend/Classes/Page/PageInformationFactory.php
    quotes:
      - 'No site configuration or TypoScript template record found!'
      - 'if ((!$site instanceof NullSite && !$site->isTypoScriptRoot()) && $pageInformation->getSysTemplateRows() === []) {'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/frontend/Classes/Middleware/PrepareTypoScriptFrontendRendering.php
    quotes:
      - 'There is no TypoScript object of type PAGE with typeNum={type}.'
  - url: https://docs.typo3.org/m/typo3/reference-typoscript/14.3/en-us/TopLevelObjects/Page/Index.html
    quotes:
      - 'You must initialize this explicitly'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Classes/Middleware/VerifyHostHeader.php
    quotes:
      - 'The current host header value does not match the configured trusted hosts pattern!'
      - '$hostMatch = $host === strtolower($serverParams[''SERVER_NAME'']) && $port === $serverParams[''SERVER_PORT''];'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Configuration/DefaultConfiguration.php
    quotes:
      - '''trustedHostsPattern'' => ''SERVER_NAME'''
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Administration/Troubleshooting/WebServer.html
    quotes:
      - 'If mod_rewrite is not enabled, the URL handling will not work properly'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ApiOverview/SiteHandling/Basics.html
    quotes:
      - 'Base URL configurations: the domain(s) to access my site.'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/14.0/Breaking-108054-EnforceExplicitOpt-inForTypoScriptTSconfigCallables.rst
    quotes:
      - 'required for callback reference'
      - 'Add the :php:`#[AsAllowedCallable]` attribute to all methods that should be callable from TypoScript or TSconfig.'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/14.3/Important-109585-SerializedCredentialDataInBeUsersDatabaseTable.rst
    quotes:
      - 'has introduced a vulnerability that stored the "password" and "verify password" input data'
      - 'It is important to execute this wizard for safety.'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Resources/Private/Language/locallang_cache.xlf
    quotes:
      - 'Clear cache for this page'
      - 'Flush all caches'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/14.1/Feature-108539-Default-Theme-Camino.rst
    quotes:
      - 'Sets for this Site'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Administration/Installation/SystemRequirements/Index.html
    quotes:
      - 'TYPO3 includes a .htaccess file with rewrite and security rules.'
order: 1
---

Checked against TYPO3 14.3.14. Some problems have their own pages:

- Editors see no pages, or miss a field: [how access works](doc:typo3/admin/access-overview#what-a-user-needs-to-edit-a-page)
- Nobody can log in: [get in when no admin can](doc:typo3/admin/access-overview#get-in-when-no-admin-can)
- Tracking is missing, or campaign links open an error page: [events not firing](doc:typo3/troubleshoot/events-not-firing)

## "Oops, an error occurred!"

If the message sits inside an otherwise normal page, one content element or plugin failed. On a production site TYPO3 catches the error, prints this line in that spot and keeps the rest of the page.[^3][^2]

1. Copy the request number after the message.[^1]
2. Search for it in the files under `var/log`.[^4] The entry holds the real error.
3. If you cannot reach the logs, set `config.contentObjectExceptionHandler = 0` in TypoScript on a test copy to see the error in the page.[^4] Do not leave that on.
4. After the repair, clear the cache of the page. The version with the error message may have been stored.[^3]

## "No site configuration or TypoScript template record found!"

TYPO3 found the page but no TypoScript to draw it with: the site has none of its own, and there is no template record in the page tree either.[^5] Typical after creating a site by hand or moving a page tree. Add a set in the site's properties under **Sites > Setup**,[^15] or put a `setup.typoscript` in the site's folder, as in [add scripts](doc:typo3/setup/add-scripts).

"No page configured for type=0" is the next step along. TypoScript exists, but nothing in it defines a `PAGE` object.[^6] TYPO3 does not create one by itself.[^7] The set or extension that holds your theme is probably not loaded.

## A new domain shows an exception

"The current host header value does not match the configured trusted hosts pattern" means that the address in the browser differs from the server name in the web server's configuration.[^8] That comparison is the default.[^9] It is common after a move, behind a proxy, or with a second domain. Correct the server name, or list the allowed domains in `config/system/additional.php`:

```php
$GLOBALS['TYPO3_CONF_VARS']['SYS']['trustedHostsPattern'] = '(www\.)?example\.com';
```

Avoid the pattern `.*`, which turns the check off. The site also has to know its domain, which is the base address in the [site configuration](doc:typo3#how-a-page-is-built).[^11]

## Every page except the home page is a 404

On Apache, the rewrite module is off[^10] or the `.htaccess` file with TYPO3's rewrite rules[^16] is missing. A copy that skips names beginning with a dot loses that file in a move.

## Changes do not show

- **Content:** use **Clear cache for this page** in the Layout module.
- **Templates, TypoScript or extension files:** use **Flush all caches**,[^14] or `vendor/bin/typo3 cache:flush` on the server. Make that a step in every deployment.
- **The back end itself is broken:** delete the `var/cache` directory, or `typo3temp/var/cache` in a classic installation. TYPO3 rebuilds it on the next request.[^4]

If the change shows in a private window but not in yours, the old copy is in the browser or a CDN, not in TYPO3.

## After an upgrade to version 14

**A custom function stops with "Attribute ... AsAllowedCallable required".** A PHP method called from TypoScript, for example with `userFunc`, now needs the attribute `#[AsAllowedCallable]`.[^12] Update the extension, or add the line in your own code.

**A site that ever ran 14.2** may hold back-end passwords in readable form in its database, if users changed their password in that time. Run the upgrade wizards. If the wizard for this appears, run it,[^13] and have those users change their passwords.
