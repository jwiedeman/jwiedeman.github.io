---
title: Add scripts and tags
summary: Shopware has no field for scripts on every page; extend the head template from a theme, plugin or app, and register the tag's cookie so consent applies.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.shopware.com/en/shopware-6-en/settings/saleschannel
    quotes:
      - 'User-defined events or scripts cannot be stored via this. This is possible via extensions from our store'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/views/storefront/layout/meta.html.twig
    quotes:
      - 'Block for tracking scripts which are required to be included in the `head` section of the document'
      - "{% block layout_head_javascript_tracking %} {% sw_include '@Storefront/storefront/component/analytics.html.twig' %}"
      - "window.activeRoute = '{{ activeRoute }}';"
      - "'frontend.checkout.finish.page': '{{ path('frontend.checkout.finish.page') }}'"
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/plugins/framework/caching/index.md
    quotes:
      - 'To clear all caches, you can execute the `cache:clear:all` command, which clears the HTTP-Cache and the object caches'
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/plugins/storefront/javascript/add-javascript-as-script-tag.md
    quotes:
      - 'near the body using block `base_body_script` in `src/Storefront/Resources/views/storefront/base.html.twig`'
      - 'It should be avoided to add external `<script src="#">` without `defer` or `async` because it will block rendering'
      - 'Please consider that non-async `<script src="#">` that are added before the Storefront JavaScript will postpone its execution.'
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/apps/storefront/apps-as-themes.md
    quotes:
      - 'The changes will be applied to all sales channels automatically, as long as your app is active.'
      - 'will be visible only if your theme is assigned to the Storefront'
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/index.md
    quotes:
      - 'Plugins (including theme plugins) cannot run in Cloud.'
      - 'In cloud environments, storefront themes are delivered via apps.'
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/apps/storefront/customize-templates.md
    quotes:
      - 'the path could look like this: `<app root>/Resources/views`'
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/plugins/storefront/advanced/add-cookie-to-manager.md
    quotes:
      - 'Adding custom cookies requires you to listen to the `CookieGroupCollectEvent` and add your custom cookies to the collection.'
      - 'Those changes will mainly just show your new cookies in the cookie consent manager, but without much function.'
      - 'the hash changes automatically, triggering a re-consent flow for users'
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/plugins/storefront/advanced/reacting-to-cookie-consent-changes.md
    quotes:
      - 'When a user gives consent, Shopware creates a cookie with the name you defined.'
      - 'Every time a user saves a cookie configuration, Shopware fires a `COOKIE_CONFIGURATION_UPDATE` event.'
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/apps/storefront/cookies-with-apps.md
    quotes:
      - 'you can add a `cookies` section to your `manifest.xml`'
      - 'If unset, the cookie will not be updated (set active or inactive) by Shopware, but passed to the update event.'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Framework/DependencyInjection/services.php
    quotes:
      - "'storefront' => '',"
      - "'administration' => \"\\nobject-src 'none';\\nscript-src 'strict-dynamic'"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/views/storefront/element/cms-element-html.html.twig
    quotes:
      - '{{ element.data.content|raw }}'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-cms/snippet/en.json
    quotes:
      - 'Unfiltered HTML code can lead to security risks.'
  - url: https://github.com/shopware/docs/blob/main/concepts/framework/http_cache.md
    quotes:
      - "public function index(SalesChannelContext $context, Request $request): Response"
      - "name: 'frontend.detail.page', methods: ['GET'], defaults: ['_httpCache' => true]"
order: 1
---

The admin has a field for a Google tag or Tag Manager ID, described under [Google Analytics](doc:shopware/with/google-analytics), and it takes nothing else.[^1] Any other script goes into a template in your own theme, plugin or app, or comes from a store extension.

## Every page

Shopware's head template has a block meant for tracking scripts.[^2] Create this file in your theme or plugin:

```twig
{# src/Resources/views/storefront/layout/meta.html.twig #}
{% sw_extends '@Storefront/storefront/layout/meta.html.twig' %}

{% block layout_head_javascript_tracking %}
    {{ parent() }}
    <script src="https://example.com/tag.js" async></script>
{% endblock %}
```

Keep `{{ parent() }}`. The block also loads Shopware's own analytics,[^2] which stop without it.

Then run `bin/console cache:clear:all`,[^3] because the plain `cache:clear` [is not enough](doc:shopware/troubleshoot/common-problems#a-change-is-not-visible).

For code at the end of the body, extend `@Storefront/storefront/base.html.twig` and use the `base_body_script` block. Always add `async` or `defer`, because a plain external script blocks rendering and holds up the shop's own JavaScript.[^4]

## On the cloud version

A cloud shop takes apps, not plugins or plugin themes.[^6] The same template works in an app, under `Resources/views/storefront/layout/`.[^7] An ordinary app applies to every sales channel while it is active. An app with a `theme.json` is a theme and applies only where it is assigned.[^5]

## Some pages only

Test the route name inside the block:

```twig
{% if activeRoute == 'frontend.checkout.finish.page' %}
    <script src="https://example.com/tag.js" async></script>
{% endif %}
```

`frontend.checkout.finish.page` is the order confirmation[^2] and `frontend.detail.page` is a product.[^14]

For a single content page, the **HTML** block in Shopping Experiences prints what you enter without filtering it.[^12][^13] That needs no developer, but the code runs without waiting for consent.

## Consent

Shopware's cookie notice only controls scripts that check it. A tag added to a template loads for everyone. To put it behind the notice:

1. Register the cookie. A plugin listens to `CookieGroupCollectEvent`.[^8] An app lists it in a `cookies` section of `manifest.xml`.[^10] This only makes the entry appear in the notice. Give the cookie a value, because Shopware does not set an app's cookie without one.[^10]
2. Load the script from JavaScript, not from the template. On page load, check for the cookie, which Shopware sets under the name you registered. Also listen for `COOKIE_CONFIGURATION_UPDATE`, which fires when a visitor saves a choice.[^9]

Adding or changing a cookie makes the notice appear again for people who had already answered.[^8]

## Caching and security policy

- Product pages and other public pages go through the HTTP cache.[^14] Do not print customer or cart data in a script, because the next visitor may receive the same page.
- The storefront has no Content-Security-Policy by default. The administration has a strict one.[^11] If your host adds a policy to the storefront, allow the tag's domains.

## Check it is live

Open the shop in a private window, accept cookies, and look for the script in the page source and the Network tab. If it is missing, check that the theme is assigned to that sales channel, or that the plugin or app is active.
