---
title: 'Events not firing'
summary: 'Tracking faults particular to TYPO3: campaign links that end in a 404, pages cached with an old tag, a security policy that blocks requests, and forms without a thank-you page.'
status: proven
checked: 2026-12-22
sources:
  - url: https://get.typo3.org/release-notes/10.4.35
    quotes:
      - '2023-02-06 5e1585ea79 [BUGFIX] Enforce validation when no cHash is given'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/10.4.x/Important-95297-StrictCHashValidationFeatureFlag.rst
    quotes:
      - 'The new option is disabled for existing installations, but enabled for new installations.'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Configuration/DefaultConfigurationDescription.yaml
    quotes:
      - 'unless the query argument is included in the excludedParameters list'
      - 'a page not found call is made when cHash evaluation error occurs'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/frontend/Classes/Middleware/PageArgumentValidator.php
    quotes:
      - 'Request parameters could not be validated (&cHash empty)'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Configuration/DefaultConfiguration.php
    quotes:
      - '''utm_source'', ''utm_medium'', ''utm_campaign'''
      - '''gclid'', ''dclid'', ''wbraid'''
      - '''fbclid'', // Microsoft Bing Ads. ''msclkid'''
      - '''li_fat_id'', // TikTok Tracking Parameter ''ttclid'', // Reddit Ads Click ID ''rdt_cid'''
      - '''oppref'', ], ''requireCacheHashPresenceParameters'' => []'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/10.3/Feature-90234-IntroduceCacheHashConfigurationAndMatchingIndicators.rst
    quotes:
      - 'matching the beginning of a parameter name'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/redirects/Configuration/TCA/sys_redirect.php
    quotes:
      - '''keep_query_parameters'' => [ ''exclude'' => true,'
      - '''renderType'' => ''checkboxToggle'', ''default'' => 0,'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/redirects/Resources/Private/Language/locallang_db.xlf
    quotes:
      - 'Keep GET Parameters'
  - url: https://docs.typo3.org/m/typo3/reference-typoscript/14.3/en-us/TopLevelObjects/Config.html
    quotes:
      - 'The default was raised from 86400 (24 hours) to 31536000 (365 days)'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ExtensionArchitecture/Extbase/Caching/NonCacheable.html
    quotes:
      - 'later requests for that page never execute the plugin again'
      - 'it is rendered fresh on every single request'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/14.0/Breaking-107927-ExternalAttributesRemoved.rst
    quotes:
      - 'leave out the file. No exception is thrown.'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/14.0/Deprecation-107057-DeprecateAuto-renderAssetsSections.rst
    quotes:
      - 'will be removed in TYPO3 v15.0'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/14.0/Feature-108148-AlternativeFluidSyntaxForCDATASections.rst
    quotes:
      - 'the Fluid variable and inline ViewHelper syntax collides with inlined CSS or JavaScript code'
      - 'sections, this syntax is now ignored'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/frontend/Configuration/ContentSecurityPolicies.php
    quotes:
      - 'new Mutation(MutationMode::Extend, Directive::DefaultSrc, SourceKeyword::self)'
      - 'new Mutation(MutationMode::Extend, Directive::ImgSrc, SourceScheme::data)'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ApiOverview/ContentSecurityPolicy/Index.html
    quotes:
      - 'needs to be enabled, or the site-specific csp.yaml configuration file needs to set the enforce or report disposition'
      - 'System > Content Security Policy backend module supports users to keep track of recent violations'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/form/Classes/Domain/Finishers/ConfirmationFinisher.php
    quotes:
      - 'A finisher that outputs a given text'
      - '''message'' => ''The form has been submitted.'''
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/form/Classes/Domain/Finishers/RedirectFinisher.php
    quotes:
      - 'Redirects the request to another page.'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/form/Resources/Private/Language/Database.xlf
    quotes:
      - 'Redirect to a page'
      - 'Confirmation message'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/frontend/Classes/Typolink/EmailLinkBuilder.php
    quotes:
      - '''data-mailto-token'' => $mailToUrl'
      - '$mailToUrl = ''#'';'
      - '(int)($frontendTypoScriptConfigArray[''spamProtectEmailAddresses''] ?? 0)'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Classes/Resource/Rendering/YouTubeRenderer.php
    quotes:
      - '$urlParams[] = ''enablejsapi=1&origin='''
      - '!isset($options[''no-cookie'']) || !empty($options[''no-cookie'']) ? ''-nocookie'' : '''''
  - url: https://docs.typo3.org/m/typo3/reference-typoscript/14.3/en-us/Conditions/Index.html
    quotes:
      - 'True, if the current backend user is logged in.'
      - '[backend.user.isLoggedIn]'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/frontend/Classes/Middleware/BackendUserAuthenticator.php
    quotes:
      - 'EXT:frontend: Logged in backend user forced reload disabled cache.'
  - url: https://get.typo3.org/release-notes/11.5.23
    quotes:
      - '2023-02-06 840f8af3ea [BUGFIX] Enforce validation when no cHash is given'
  - url: https://github.com/TYPO3/typo3/blob/v12.2.0/typo3/sysext/core/Configuration/FactoryConfiguration.php
    quotes:
      - '''enforceValidation'' => true'
  - url: https://github.com/TYPO3/typo3/blob/v12.4.0/typo3/sysext/core/Configuration/DefaultConfiguration.php
    quotes:
      - '''utm_source'', ''utm_medium'', ''utm_campaign'', ''utm_term'', ''utm_content'', ''gclid'', ''fbclid'', ''msclkid'', ], ''requireCacheHashPresenceParameters'''
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/frontend/Classes/Middleware/PrepareTypoScriptFrontendRendering.php
    quotes:
      - '''groupIds'' => implode('','', $this->context->getAspect(''frontend.user'')->getGroupIds())'
order: 2
---

Work through [Events not firing](doc:concepts/tracking/events-not-firing) for causes that any site can have. The ones below are particular to TYPO3 and were checked in the code of 14.3.14.

## Campaign links that open a 404

Add a made-up parameter to a page address, such as `?testclick=1`. If the page turns into "not found", TYPO3 is rejecting addresses with parameters it does not know, and visitors from some ads never reach the site.

TYPO3 wants a checksum, `cHash`, for parameters that could change the page. New installations have enforced this since February 2023, when the setting arrived in 10.4.35, 11.5.23 and 12.2.[^1][^23][^24] Older ones that were upgraded do not until someone turns it on.[^2] A missing checksum is then answered with a 404,[^4][^3] and no tag runs on it unless your error page has one.

Common tracking parameters are on a list of exceptions: `utm_` tags, Google, Meta, Microsoft, LinkedIn, TikTok, Reddit and others.[^5] Older versions know fewer: 12.4.0 had five `utm_` names, `gclid`, `fbclid`, `msclkid` and some for Matomo.[^25] In 14.3.14 the list still lacks, for example, `twclid` (X), `epik` (Pinterest) and `mc_cid` (Mailchimp). Add what your campaigns use in `config/system/additional.php`:

```php
array_push(
    $GLOBALS['TYPO3_CONF_VARS']['FE']['cacheHash']['excludedParameters'],
    'twclid', 'epik', '^mc_'
);
```

A leading `^` matches every name that begins that way.[^6] Then flush all caches and test one real link per ad platform. The sample was not run on a live site.

## Redirects that lose the campaign

In the Redirects module, **Keep GET Parameters**[^8] is off for a new redirect.[^7] A link such as `/sale?utm_source=mail` then arrives without its tag and counts as direct traffic. Turn it on for every redirect used in marketing.

## The tag is missing or out of date

View the page source in a private window.

| You see | Likely cause |
|---|---|
| Old tag, or none, on some pages | They were cached before the change. Since 14.3.1 a page may stay in the cache for 365 days instead of one,[^9] so waiting no longer helps. Flush the caches |
| Tag missing everywhere, no error | TYPO3 could not resolve the address given to `includeJS` and left it out silently[^11] |
| Tag from a Fluid template disappeared | The sections `HeaderAssets` and `FooterAssets` are deprecated in 14 and gone in 15.[^12] Use the [current methods](doc:typo3/setup/add-scripts#from-a-fluid-template) |
| Script present but cut up or empty in places | Fluid read the curly braces in your JavaScript as its own. From version 14, wrap the code in `<![CDATA[ ]]>`[^13] |

A forced reload while you are logged in to the back end skips the cache,[^22] so you can see the new tag while visitors still get the old one.

## Values that belong to someone else

A cached page is shared by all visitors in the same website user groups.[^26] If a plugin writes a user ID or a cart into the data layer, the first visitor's values are stored and sent to the later ones, because the plugin does not run again.[^10] Print only facts about the page. Read visitor values in the browser, or have the developer mark that one action as not cacheable, which costs [time on every request](doc:typo3/troubleshoot/slow-loading#parts-that-are-never-cached).

## The script loads but its data is blocked

This applies only if the front-end [Content-Security-Policy](doc:typo3/setup/add-scripts#content-security-policy) is turned on.[^15] The default policy limits everything to your own site and widens it only for certain images, frames and scripts.[^14] A vendor's script can therefore be allowed while the requests it sends are refused. Look for refused requests in the browser console or under **System > Content Security Policy**,[^15] and add the host to `connect-src`, and to `img-src` if the tag uses a pixel.

## Form conversions

The form framework ends a form with "finishers". **Confirmation message**[^18] prints a text in place of the form,[^16] so there is no thank-you page to match. **Redirect to a page**[^18] sends the visitor to another page.[^17] Choose that one, create a thank-you page and trigger the conversion there. A click on the submit button also counts attempts that fail validation.

## Email link clicks

If `config.spamProtectEmailAddresses` is set, an email link has `href="#"` and keeps the address, scrambled, in `data-mailto-token`.[^19] A trigger that looks for `mailto:` never matches. Use the selector `a[data-mailto-token]` instead.

## YouTube videos

TYPO3 embeds videos from its media fields with `enablejsapi=1`, which a tag needs to follow playback. The frame's address is on `youtube-nocookie.com` by default,[^20] so a selector that looks for `youtube.com` in it finds nothing.

## Leave out your own editors

TypoScript can tell when a back-end user is logged in.[^21] Place this after the lines that add the tag, with the number you used there:

```typoscript
[backend.user.isLoggedIn]
page.headerData.8431 >
[END]
```

Test in a private window afterwards. A missing tag while you are logged in is then intended.
