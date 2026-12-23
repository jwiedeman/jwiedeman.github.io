---
title: Google Tag Manager on Drupal
summary: "The Google Tag module loads containers and pushes login, search and Commerce events in gtag() form. Several of its settings apply only to the first container."
status: proven
checked: 2026-12-22
sources:
  - url: https://packages.drupal.org/files/packages/8/p2/drupal/google_tag.json
    quotes:
      - '"version":"2.1.0"'
      - '"drupal/core":"^10.3 || ^11 || ^12"'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/google_tag.links.menu.yml
    quotes:
      - 'title: ''Google Tag'' description: ''Configure the website integration with Google Tag and Google Tag Manager.'''
      - 'parent: system.admin_config_services'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/js/gtag.js
    quotes:
      - 'dataLayer.push(arguments);'
      - 'A GTM-only container has no gtag.js tag ID. Its events are still pushed'
      - 'events.forEach((event) => gtag(''event'', event.name, event.data));'
      - 'gtag(''consent'', ''default'', {'
  - url: https://www.drupal.org/api-d7/node.json?field_project_machine_name=google_tag
    quotes:
      - 'The Google tag and Tag Manager scripts load asynchronously at the end of the page'
      - 'This does not affect tracking.'
      - 'the first enabled container whose conditions match is used'
      - 'certain response status codes'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/Hook/GoogleTagPageAttachments.php
    quotes:
      - '''tagIds'' => $config->getGtmIds(),'
      - '$settings = $config->getGtmSettings();'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/Entity/TagContainer.php
    quotes:
      - 'Choose first gtmID if none was supplied.'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/Form/SettingsForm.php
    quotes:
      - '''#title'' => $this->t(''Allow multiple Tag Containers''),'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/Form/TagContainerForm.php
    quotes:
      - 'Enforce Privacy Consent Policy'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/Form/GoogleTagManagerSettingsTrait.php
    quotes:
      - 'The name of the data layer. Default value is "dataLayer".'
      - 'Include the noscript fallback'
      - 'Uncheck this if a consent management tool must be able to block all tracking until consent is given.'
      - 'Include an environment'
      - 'Enable <strong>only for development</strong> purposes.'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/EventSubscriber/CspSubscriber.php
    quotes:
      - 'private const DOMAINS = [ ''https://www.google-analytics.com'', ''https://www.googletagmanager.com'', ];'
      - '$policy->appendDirective(''connect-src'', self::DOMAINS);'
      - '$policy->appendDirective(''img-src'', self::DOMAINS);'
  - url: https://git.drupalcode.org/project/csp/-/raw/2.3.0/src/LibraryPolicyBuilder.php
    quotes:
      - '$sources[''script-src''][] = $host;'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/js/gtm.js
    quotes:
      - 'script.src = `https://www.googletagmanager.com/gtm.js?id='
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - 'https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com'
  - url: https://github.com/drupal/drupal/blob/12.0.1/sites/default/default.settings.php
    quotes:
      - 'Note that any values you provide in these variable overrides will not be'
---

Install the **Google Tag** module (`google_tag`). Version 2.1.0 supports Drupal 10.3, 11 and 12.[^1] Enter the `GTM-` ID at **Configuration > Web services > Google Tag**.[^2] The same module handles [Google Analytics without a container](doc:drupal/with/google-analytics).

## Events already in the data layer

The module sends login, sign-up, search and Commerce events with `gtag()`, which writes to the data layer even when only a container is configured.[^3] [Which ones really fire](doc:drupal/with/google-analytics#events-it-sends) is on the Google Analytics page. Before building a Commerce data layer of your own, open Tag Manager's preview mode and see what arrives.

They arrive as `gtag('event', ...)` commands,[^3] not as the `{ event: ..., ecommerce: ... }` objects that most Tag Manager recipes assume. Check the variable paths in preview mode before you copy a recipe.

**Keep the data layer name `dataLayer`.** The module lets you change it for the container,[^9] but its events always go to `dataLayer`.[^3] Under any other name the container loads and never sees them.

If the container also holds a GA4 tag and the same measurement ID is entered in the module, page views count twice.

## Placement

The script loads at the end of the page, not in the `<head>`.[^4] Tags that must run before the page appears, such as A/B tests, run late. Search Console can refuse verification through Tag Manager because the `<noscript>` frame is not directly after `<body>`. Tracking is unaffected.[^4] Verify another way.

## Several containers

One set of settings can hold several `GTM-` IDs, and all of them load.[^5] **But the data layer name, class lists and environment of the first ID are used for every one of them** when the script runs.[^5][^6] If two containers need different values, this will not do it.

**Allow multiple Tag Containers** is a different thing.[^7] It lets you make several sets of settings with their own conditions, and only the first enabled set whose conditions match is used.[^4] Order matters, and two sets never load together.

If a tag is missing on some pages, look at the conditions first. They can go by path, role and response code.[^4]

## Consent

**Enforce Privacy Consent Policy**, in the advanced settings,[^8] sets Google consent to denied until a consent tool grants it.[^3] That does nothing for tags in the container that are not Google's. Set consent checks on those in Tag Manager.

The module also adds the `<noscript>` frame, which no consent tool can hold back. Its own help text says to turn off **Include the noscript fallback** if tracking has to wait for consent.[^9]

## Content-Security-Policy

With the CSP module installed, Google Tag adds two addresses to the policy for images and connections: `www.google-analytics.com` and `www.googletagmanager.com`.[^10] That leaves gaps under a strict policy:

- **Scripts.** The CSP module finds script addresses only in declared libraries,[^11] and Google Tag builds the `gtm.js` address in JavaScript.[^12] Add `https://www.googletagmanager.com` to `script-src` yourself.
- **GA4 data.** Google's guide asks for `https://*.google-analytics.com` and `https://*.google.com`,[^13] not only the `www` address.
- **Other tags** in the container need their own entries.

## Staging sites

The module accepts a Tag Manager environment ID and token, meant for development.[^9] Set them in `settings.php` on the staging site rather than in the form, so that they never reach production with the exported configuration. The form does not show values set that way.[^14]
