---
title: Google Analytics on Contao
summary: 'Contao ships an analytics template that skips back-end users and handles part of the security policy, but you fill in the ID yourself.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/contao/contao/blob/5.7/core-bundle/contao/templates/analytics/analytics_google.html5
    quotes:
      - '// Example: ''G-XXXXXXX'' (Google Analytics 4)'
      - '!$this->hasAuthenticatedBackendUser()'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/templates/analytics_google.html.twig
    quotes:
      - 'Example: ''G-XXXXXXX'' (Google Analytics 4) or ''UA-XXXXX-X'' (Universal Analytics)'
      - 'not contao.has_backend_user()'
      - '{% do csp_source(''script-src'', ''www.googletagmanager.com'') %}'
      - '{''anonymize_ip'': true}'
      - 'csp_nonce(''script-src'')'
  - url: https://github.com/contao/contao/blob/5.7/core-bundle/contao/templates/twig/analytics_google.html.twig
    quotes:
      - '{% set GoogleAnalyticsId = ''XXXXX'' %}'
  - url: https://docs.contao.org/5.x/manual/en/layout/templates/twig/manage/
    quotes:
      - 'You can store your own templates in the folder /templates'
      - 'the application cache must be rebuilt'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/languages/en/tl_layout.xlf
    quotes:
      - 'Here you can select one or more analytics templates.'
  - url: https://docs.contao.org/5.x/manual/en/layout/theme-manager/manage-page-layouts/
    quotes:
      - '$GoogleAnalyticsId = ''UA-XXXXX-X'';'
      - 'Here you can select the analytics template of Google Analytics and/or Matomo (Piwik).'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/dca/tl_layout.php
    quotes:
      - '''modern'' => ''{title_legend},name,type;{image_legend:hide},lightboxSize,defaultImageDensities;{modules_legend},template,modules'''
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/src/EventListener/HttpCache/StripCookiesSubscriber.php
    quotes:
      - '''_ga.*'', ''_gid'','
  - url: https://docs.contao.org/5.x/manual/en/performance/http-caching/
    quotes:
      - 'These cookies are removed from the request before cache lookup'
  - url: https://github.com/contao/contao/blob/6.0/UPGRADE.md
    quotes:
      - 'Contao 6 no longer supports .html5 templates.'
---

Contao comes with a Google Analytics template, so you need neither an extension nor a pasted snippet.

1. Copy the `analytics_google` template into the `templates` folder. It is an `.html5` file in Contao 5[^1] and `.html.twig` in Contao 6.[^2] Contao 5.7 has both. Take the Twig one,[^3] because it survives the next upgrade.
2. Set `GoogleAnalyticsId` at the top to your `G-XXXXXXX` ID.
3. If you used Twig, rebuild the application cache.[^4]
4. Edit the page layout and select the template under **Analytics templates**.[^5] Repeat for each layout.

The manual still shows a `UA-` example.[^6] The comment in the template names `G-` IDs for Google Analytics 4.[^2]

## Twig layouts with slots

The newer layout type has no **Analytics templates** field.[^7] Include your copy in the [layout template](doc:contao/setup/add-scripts#twig-layout-with-slots) instead, inside its `end_of_head` block. We have not run this line on a live site:

```twig
{{ include('@Contao/analytics_google.html.twig') }}
```

## What the template does

- **Skips signed-in back-end users.**[^2] Your editors are not counted. You also see no tag while testing in the same browser, which looks like a failed installation. Test in a private window.
- **Handles part of Content-Security-Policy.** It allows `www.googletagmanager.com` in `script-src` and adds a nonce to the inline script.[^2] It does not allow the addresses that data is sent to. If your policy restricts connections, add the Google Analytics hosts to `connect-src` yourself.
- **Uses the default configuration.** It sets `anonymize_ip` and nothing else.[^2]
- **Does not check consent.** The only conditions are a filled-in ID and no back-end user.[^2] Combine it with a consent tool where the law requires one.

Its cookies do not switch off the page cache. Contao's cache proxy ignores cookies that start with `_ga`,[^8] so returning visitors still get cached pages.[^9]

## Upgrading

A customized `.html5` copy stops working in Contao 6.[^10] Copy the ID into the Twig version when you upgrade.
