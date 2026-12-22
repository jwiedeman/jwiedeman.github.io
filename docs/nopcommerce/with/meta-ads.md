---
title: Meta Ads on nopCommerce
summary: The bundled Facebook Pixel plugin covers nine standard events, but its Conversions API copy has no event ID and ignores the consent setting.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/promotional-tools/facebook-pixel.md
    quotes:
      - 'Click the **Add new configuration** button.'
      - 'Configuration → Local plugins'
      - 'some events include product SKU or product combination SKU'
      - 'You also need to activate the **DisplayEuCookieLawWarning** setting'
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/
    quotes:
      - 'We determine if events are identical based on their'
      - 'it only works for deduplicating events sent first from the browser and then through the server'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.FacebookPixel/Services/FacebookPixelService.cs
    quotes:
      - 'fbq(''{actionName}''{additionalParameter}, ''{trackedEvent.EventName}''{eventObjectParameter});'
      - 'if (!configuration.DisableForUsersNotAcceptingCookieConsent)'
      - 'Where(configuration => configuration.ConversionsApiEnabled)'
      - '//get previously stored events and remove them from the session data'
      - '//prepare script and store it into the session data, we use this later'
      - 'Value = order.OrderTotal'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.FacebookPixel/Domain/ConversionsEventDatum.cs
    quotes:
      - 'public string ActionSource { get; set; }'
      - 'public string EventName { get; set; }'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.FacebookPixel/Domain/ConversionsEventUserData.cs
    quotes:
      - '[JsonProperty(PropertyName = "client_ip_address")]'
      - '[JsonProperty(PropertyName = "external_id")]'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.FacebookPixel/FacebookPixelPlugin.cs
    quotes:
      - 'Access token is required'
      - 'Advanced Matching cannot be used together with User Properties'
      - 'Choose a store in which the Facebook Pixel is used.'
      - 'Disable for users not accepting Cookie Consent'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.FacebookPixel/Services/EventConsumer.cs
    quotes:
      - 'IConsumer<OrderPlacedEvent>'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/Areas/Admin/Controllers/WidgetController.cs
    quotes:
      - '//mark as active _widgetSettings.ActiveWidgetSystemNames.Add(widget.PluginDescriptor.SystemName);'
---

nopCommerce ships with a **Facebook Pixel** plugin that can send events from the browser, from the server through the Conversions API, or both. Install it under **Configuration → Local plugins**, choose **Configure → Add new configuration**, and enter the pixel ID.[^1] The Conversions API also needs an access token.[^6]

Installing does not switch the plugin on, unlike the Google Analytics plugin. Under **Configuration → Widgets**, edit it and select **Is active**.[^8] Until then it sends nothing.

It tracks `PageView`, `ViewContent`, `Search`, `AddToCart`, `AddToWishlist`, `InitiateCheckout`, `Purchase`, `Contact` and `CompleteRegistration`, each with its own checkbox.[^1] You can add custom events that fire when a chosen widget zone is shown.

This page describes the plugin's source code as of release 5.00.2.

## Do not turn on both without testing

Meta matches a browser event with its server copy by event ID and name.[^2] This plugin sends no event ID, neither in the pixel call[^3] nor in the server event.[^4] With **Pixel enabled** and **Conversions API enabled** both ticked, the same purchase can be counted twice.

Meta's other method, matching on the person, works only when the browser event arrives first.[^2] Here many arrive second: the plugin stores events such as the purchase in the session and prints the pixel call later,[^3] while the server copy goes out right away. Use one of the two, or check [the event's deduplication](doc:meta-ads/setup/deduplication) in Events Manager.

If you use the server only, expect weaker matching. The plugin sends the IP address, browser and customer details, but has no field for the browser ID and click ID, `fbp` and `fbc`.[^5] See [match quality](doc:meta-ads/setup/match-quality) for what those add.

## The consent setting covers the browser only

**Disable for users not accepting Cookie Consent**[^6] stops the pixel script. It needs the **DisplayEuCookieLawWarning** setting to be on as well.[^1] The code that sends Conversions API events does not check it,[^3] so server events go out for visitors who never accepted. Browser events from before the choice are not discarded either: they wait in the session and are sent once the visitor accepts.[^3] If you need consent before sending data to Meta, leave the Conversions API off or change the plugin.

## Other behavior

- `Purchase` is sent when the order is **placed**, whether or not it has been paid.[^7] The bundled [Google Analytics plugin](doc:nopcommerce/with/google-analytics) waits for payment, so the two will not match.
- Products are identified by SKU.[^1] Blank or mismatched SKUs break matching with a Meta catalog.
- **Advanced Matching** and **Include User properties** cannot be used together.[^6]
- Each configuration belongs to one store,[^6] so a multi-store installation needs one per store.
