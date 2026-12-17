---
title: Add scripts and tags
summary: Shopware has no script field in the admin; extend the head template from a theme or plugin, and register the tag's cookie so consent applies.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.shopware.com/docs/guides/plugins/plugins/storefront/javascript/add-javascript-as-script-tag.html
  - https://developer.shopware.com/docs/guides/plugins/plugins/storefront/advanced/add-cookie-to-manager.html
  - https://github.com/shopware/shopware/blob/trunk/src/Storefront/Resources/views/storefront/layout/meta.html.twig
  - https://github.com/shopware/shopware/blob/trunk/src/Storefront/Resources/views/storefront/base.html.twig
  - https://github.com/shopware/shopware/blob/v6.7.0.0/src/Core/Framework/DependencyInjection/services.xml
order: 1
---

The admin only has a field for a Google tag or Tag Manager ID, described under [Google Analytics](doc:shopware/with/google-analytics). Any other script goes into a template in your own theme or plugin, or comes from a store extension. Template changes need file access, so on a hosted plan use an extension.

## Every page

Shopware's head template has a block meant for tracking scripts. Create this file in your theme or plugin:

```twig
{# src/Resources/views/storefront/layout/meta.html.twig #}
{% sw_extends '@Storefront/storefront/layout/meta.html.twig' %}

{% block layout_head_javascript_tracking %}
    {{ parent() }}
    <script src="https://example.com/tag.js" async></script>
{% endblock %}
```

Keep `{{ parent() }}`. Without it, Shopware's own analytics stop loading. Then run `bin/console cache:clear`.

For code at the end of the body, extend `@Storefront/storefront/base.html.twig` and use the `base_body_script` block. Always add `async` or `defer`, because a plain external script holds up the shop's own JavaScript.

## Some pages only

Test the route name inside the block:

```twig
{% if activeRoute == 'frontend.checkout.finish.page' %}
    <script src="https://example.com/tag.js" async></script>
{% endif %}
```

Useful routes are `frontend.detail.page` for a product and `frontend.checkout.finish.page` for the order confirmation. Checkout templates are yours to edit like any others.

To load a script in one sales channel only, assign the theme to that channel, or store the setting in a plugin, where values can differ per channel.

## Consent

Shopware has a built-in cookie notice, but it only controls scripts that check it. A tag added to a template loads for everyone. Register its cookie by listening to `CookieGroupCollectEvent`, then load the script in JavaScript once that cookie is set.

## Caching and security policy

- Pages go through an HTTP cache. Anything printed by Twig is the same for every visitor until the cache clears, so do not print customer or cart data.
- The storefront has no Content-Security-Policy by default. The administration has a strict one. If your host adds a policy to the storefront, allow the tag's domains.

## Check it is live

Navigation is a normal page load. Open the shop in a private window, accept cookies, and look for the script in the page source and the Network tab. If it is missing, check that the theme is assigned to that sales channel and the plugin is active.
