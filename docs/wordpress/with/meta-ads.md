---
title: Meta Ads on WordPress
summary: What Meta's official WordPress plugin sends, which events it skips for staff, and why it stands aside when the WooCommerce plugin is active.
status: reviewed
checked: 2026-12-16
sources:
  - https://wordpress.org/plugins/official-facebook-pixel/
  - https://github.com/facebookincubator/Facebook-Pixel-for-Wordpress
---

Meta publishes two plugins. Which one you need depends on whether you run a shop.

| Site | Plugin |
|---|---|
| No WooCommerce | **Meta pixel for WordPress** (folder name `official-facebook-pixel`) |
| WooCommerce | Meta's WooCommerce plugin (`facebook-for-woocommerce`) |

With both active, Meta pixel for WordPress turns off its own WooCommerce events. Meta's consent guide says running the two together is not supported. Use one.

## What Meta pixel for WordPress sends

It adds the pixel with `PageView`, and sends events from the browser and the server (Conversions API) for these plugins: Contact Form 7, WPForms, Ninja Forms, Formidable Forms, Mailchimp for WordPress, Easy Digital Downloads and WooCommerce.

Each event gets one ID shared by both copies, so Meta can match them. If you add a second pixel through Tag Manager or a theme, its events do not share that ID and are counted again.

A form plugin that is not on the list sends nothing. Track it yourself through [the pixel](doc:meta-ads/setup/install) or Tag Manager.

## Testing as an administrator misleads you

The plugin treats anyone who can edit posts or upload files as internal. For them:

- `PageView` still fires.
- Form and shop events do **not**.

The result looks like a broken integration. Log out, or use a private window, before you test a form.

## Consent

The plugin does not show a consent banner. It can hold its events until a consent tool releases them, and its code repository has guides for Complianz and CookieYes. That route needs a small must-use plugin. If your consent tool also blocks the plugin's scripts, events on the first page are lost, so exclude them from automatic blocking as the guides describe.

## Quality

The plugin's rating on WordPress.org was 2.7 out of 5 when checked, with complaints about errors and about connections that stay pending. Watch the PHP error log after installing it.
