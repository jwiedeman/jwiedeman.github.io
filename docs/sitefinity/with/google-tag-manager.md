---
title: Google Tag Manager on Sitefinity
summary: Use Script manager on MVC sites or the layout file on renderers, allow each vendor's domain, and connect Sitefinity's consent cookie yourself.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.progress.com/documentation/sitefinity-cms/script-manager
    quotes:
      - 'you learn how to integrate external scripts, such as GTM on your Sitefinity CMS sites'
      - 'Google Tag Manager is automatically enabled as a trusted source. However, if you are updating an existing Sitefinity deployment, you need to manually add its domains as described above.'
      - 'By default, Sitefinity CMS security blocks such requests.'
      - 'click All to let Sitefinity CMS serve the script on all sites'
      - 'The scripts will be added to the beginning of the <body> tag.'
      - 'You can selectively disable them for a particular page.'
  - url: https://www.progress.com/documentation/sitefinity-cms/insight/google-tag-manager
    quotes:
      - 'Paste the head script that you copied in the previous procedure inside the <head> section'
      - "import { GoogleTagManager } from '@next/third-parties/google'"
      - 'Select the Use this tag only on Sitefinity CMS sites checkbox.'
      - 'In step 3, enter Progress Sitefinity Insight.'
  - url: https://www.progress.com/documentation/sitefinity-cms/content-security-policy-(csp)-http-response-header
    quotes:
      - 'default-src ‘self’'
      - 'The CSP header is preconfigured to prevent loading resources from external sources.'
  - url: https://www.progress.com/documentation/sitefinity-cms/next.js-content-security-policy-(csp)-http-response-header
    quotes:
      - "script-src https://cdn.insight.sitefinity.com https://player.vimeo.com/api/player.js https://www.youtube.com/iframe_api *.googleapis.com 'unsafe-eval' 'unsafe-inline' 'self';"
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - 'the CSP must allow the'
      - 'execution of your Tag Manager container code.'
      - 'will evaluate to undefined in the presence of a CSP unless the'
      - "In order to use Google Tag Manager's Preview Mode, the CSP must allow the"
      - 'https://www.googletagmanager.com https://tagmanager.google.com https://fonts.googleapis.com'
      - 'https://www.googletagmanager.com https://ssl.gstatic.com https://www.gstatic.com'
      - 'https://fonts.gstatic.com data:'
  - url: https://www.progress.com/documentation/sitefinity-cms/configure-google-tag-manager-to-work-with-the-sitefinity-tracking-cookie
    quotes:
      - 'your third-party solution must turn off itself when the cookie is set to false'
      - 'In Cookie Name, enter sf-tracking-consent.'
      - 'In Format Value select Convert undefined to… and enter false.'
      - 'In Format Value select Convert null to… and enter false.'
      - 'Page View.» Some Page Views'
      - 'Click Add Exception.'
  - url: https://www.progress.com/documentation/sitefinity-cms/administration-activate-and-deactivate-the-web-security-module
    quotes:
      - 'By default, upgraded projects have the Web security module turned off.'
---

Where the container goes depends on [how the site is built](doc:sitefinity).

- **MVC:** add it at **[[fact:sitefinity#script_manager_path]]**. The script goes in the head field. If your snippet also has a `<noscript>` part, put it in the body field, which prints at the start of the body.[^1]
- **ASP.NET Core renderer:** paste it into the layout file.[^2]
- **Next.js renderer:** use the `GoogleTagManager` component from `@next/third-parties` in the root layout.[^2]

## Allow Tag Manager itself

| Site | Is Tag Manager allowed? |
|---|---|
| MVC, new installation | Yes, automatically[^1] |
| MVC, upgraded from an older version | While the Web security module is off, which is the default after an upgrade, nothing is blocked.[^7] Once it is on, you must add Tag Manager's domains[^1] |
| ASP.NET Core renderer | No. The default allows only your own domain, and no inline scripts[^3] |
| Next.js renderer | No. The default script list does not include it[^4] |

Tag Manager's snippet contains inline code, which the policy must allow with a nonce, a hash or `'unsafe-inline'`.[^5] [Add scripts and tags](doc:sitefinity/setup/add-scripts#2-allow-its-domain) lists where each policy is edited.

## Why the container loads but tags fail

The policy also covers whatever the container loads, and requests to outside domains are blocked by default.[^1] So a marketer can publish a tag and see it marked as fired while the browser blocks its script. Every new vendor needs an administrator to add its domains. Agree who does this before you hand over the container.

Two failures look like something else:

- **Custom JavaScript variables return `undefined`** unless the policy allows `'unsafe-eval'`.[^5] Tags still fire, with a value missing.
- **Preview mode breaks** unless the policy also allows `https://tagmanager.google.com` for scripts and styles, plus Google's font and image hosts: `fonts.googleapis.com` for styles, `fonts.gstatic.com` and `data:` for fonts, `ssl.gstatic.com` and `www.gstatic.com` for images.[^5]

## Respect Sitefinity's consent cookie

Sitefinity's own consent dialog stores the answer in a cookie, `sf-tracking-consent`. Tag Manager does not know about it, so tags fire whatever the visitor chose until you set this up:[^6]

1. Create a **1st Party Cookie** variable for `sf-tracking-consent`. Under **Format Value**, convert both null and undefined to `false`, so that no answer counts as no.
2. Create a **Page View** trigger, **Some Page Views**, that matches when the variable equals `false`.
3. Add that trigger as an exception to each tag that needs consent.

Progress's example covers one tag that fires on all pages. Tags that fire on clicks or custom events need checking too: test each one with consent declined.

## Several sites

One Script manager entry can serve all sites or only those you select.[^1] Use a separate entry for each container. An entry set to **All** plus another for a selected site loads two containers on that site.

If one page is missing from reports, check whether **Enable script manager** is cleared in its properties.[^1]

## Sitefinity Insight through Tag Manager

Progress has a **Progress Sitefinity Insight** template in Tag Manager's gallery. On a Sitefinity site, select **Use this tag only on Sitefinity CMS sites**.[^2]
