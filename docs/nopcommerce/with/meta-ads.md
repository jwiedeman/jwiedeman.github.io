---
title: Meta Ads on nopCommerce
summary: The bundled Facebook Pixel plugin covers nine standard events, but its Conversions API copy has no event ID and ignores the consent setting.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.FacebookPixel/Services/FacebookPixelService.cs
  - https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.FacebookPixel/Domain/ConversionsEventDatum.cs
  - https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.FacebookPixel/Services/EventConsumer.cs
  - https://docs.nopcommerce.com/en/running-your-store/promotional-tools/facebook-pixel.html
---

nopCommerce ships with a **Facebook Pixel** plugin that can send events from the browser, from the server through the Conversions API, or both. Install it under **Configuration → Local plugins**, choose **Configure → Add new configuration**, and enter the pixel ID. The Conversions API also needs an access token.

It tracks `PageView`, `ViewContent`, `Search`, `AddToCart`, `AddToWishlist`, `InitiateCheckout`, `Purchase`, `Contact` and `CompleteRegistration`, each with its own checkbox. You can add custom events that fire when a chosen widget zone is shown.

This page describes the plugin's source code as of release 5.00.2.

## Do not turn on both without testing

Meta matches a browser event with its server copy by event ID. This plugin sends no event ID from either side. With **Pixel enabled** and **Conversions API enabled** both ticked, the same purchase can be counted twice. Use one, or check the event's deduplication status in Events Manager.

## The consent setting covers the browser only

**Disable for users not accepting Cookie Consent** stops the pixel script. The code that sends Conversions API events does not check it, so server events go out for visitors who declined. If you need consent before sending data to Meta, leave the Conversions API off or change the plugin.

## Other behavior

- `Purchase` is sent when the order is **placed**, whether or not it has been paid. The bundled [Google Analytics plugin](doc:nopcommerce/with/google-analytics) waits for payment, so the two will not match.
- Products are identified by SKU. Blank or mismatched SKUs break matching with a Meta catalog.
- **Advanced Matching** and **Include User properties** cannot be used together.
- Each configuration belongs to one store, so a multi-store installation needs one per store.
