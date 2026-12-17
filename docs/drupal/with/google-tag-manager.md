---
title: Google Tag Manager on Drupal
summary: The Google Tag module loads containers, pushes Commerce and login events into the data layer, and loads the first matching container only.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.drupal.org/project/google_tag
  - https://git.drupalcode.org/project/google_tag
---

Install the **Google Tag** module (`google_tag`, 2.x) and enter the `GTM-` ID at **Configuration → Web services → Google Tag**. The same module handles [Google Analytics without a container](doc:drupal/with/google-analytics).

## Events already in the data layer

The module sends Commerce, login, sign-up and search events with `gtag()`, which writes to the data layer even when only a container is configured. Before building your own Commerce data layer, open Tag Manager's preview mode and see what arrives.

They arrive as `gtag('event', ...)` commands, not as the `{ event: ..., ecommerce: ... }` objects that most Tag Manager recipes assume. Check the variable paths in preview mode before you copy a recipe.

If the container also holds a GA4 tag and the same measurement ID is entered in the module, page views count twice.

## Behavior to know about

- **Placement.** The script loads at the end of the page, not in the `<head>`. Tags that must run before the page appears, such as A/B tests, run late.
- **Search Console.** Verification through Tag Manager can fail because the `<noscript>` frame is not directly after `<body>`. Tracking is unaffected. Verify another way.
- **Several containers.** One set of settings can hold several `GTM-` IDs. If you turn on multiple containers in the module settings, only the **first** enabled one whose conditions match is used. Order matters.
- **Conditions.** Containers can be limited by path, role and response code. If a tag is missing on some pages, look there first.
- **Consent.** **Enforce Privacy Consent Policy** sets Google consent to denied until a consent tool grants it.
- **Content-Security-Policy.** With the CSP module, Google's domains are added for you. Domains used by other tags in the container are not.
- **Environments.** The module accepts a Tag Manager environment ID and token. Override them in `settings.php` on staging to keep test traffic out of the live container.
