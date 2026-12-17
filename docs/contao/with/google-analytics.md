---
title: Google Analytics on Contao
summary: "Contao ships an analytics template that skips back-end users and handles the security policy, but you have to fill in the ID yourself."
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/contao/contao/blob/6.0/core-bundle/contao/templates/analytics_google.html.twig
  - https://github.com/contao/contao/blob/5.7/core-bundle/contao/templates/analytics/analytics_google.html5
  - https://docs.contao.org/5.x/manual/en/layout/theme-manager/manage-page-layouts/
---

Contao comes with a Google Analytics template, so you need neither an extension nor a pasted snippet.

1. Copy the `analytics_google` template into your theme's templates folder. It is `analytics_google.html5` in Contao 5 and `analytics_google.html.twig` in Contao 6.
2. Set `GoogleAnalyticsId` at the top to your `G-XXXXXXX` ID.
3. Edit the page layout and select the template under **Analytics templates**. Repeat for each layout.

The manual still shows a `UA-` example. The template itself accepts `G-` IDs.

## What it does

- **Skips signed-in back-end users.** Your editors are not counted. It also means that you see no tag while testing in the same browser, which looks like a failed installation. Test in a private window.
- **Handles part of Content-Security-Policy.** It allows `www.googletagmanager.com` in `script-src` and adds a nonce to the inline script. It does not allow the addresses that data is sent to. If your policy restricts connections, add the Google Analytics hosts to `connect-src` yourself.
- **Uses the default configuration.** It sets `anonymize_ip` and nothing else.
- **Does not check consent.** The tag runs before a visitor has agreed to anything. Combine it with a consent tool where the law requires one.

## Upgrading

A customized `.html5` copy stops working in Contao 6. Copy the ID into the Twig version when you upgrade.
