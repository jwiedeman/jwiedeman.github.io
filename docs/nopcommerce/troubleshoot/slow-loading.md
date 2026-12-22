---
title: Slow loading (LCP)
summary: Turn off lazy loading in the home page slider, upload images as WebP, check compression over HTTPS, and see what tracking plugins add to each request.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.Swiper/SwiperPlugin.cs
    quotes:
      - 'LazyLoading = true,'
      - '["Plugins.Widgets.Swiper.LazyLoading"] = "Lazy loading"'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.Swiper/Views/_PublicInfo.Slide.cshtml
    quotes:
      - '@(Model.LazyLoading ? "loading=lazy" : string.Empty)'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Installation/InstallRequiredData.cs
    quotes:
      - 'ProductThumbPictureSize = 415'
      - 'ProductDetailsPictureSize = 550'
      - 'CategoryThumbPictureSize = 450'
      - 'MaximumImageSize = 1980'
      - 'DefaultImageQuality = 80'
      - 'UseResponseCompression = true'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/getting-started/design-your-store/media-settings.md
    quotes:
      - 'Once changed you have to manually delete all already generated thumbs.'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Media/PictureService.cs
    quotes:
      - 'GetFileExtensionFromMimeTypeAsync(picture.MimeType)'
      - 'if (await _thumbService.GeneratedThumbExistsAsync(thumbFilePath, thumbFileName))'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web.Framework/Infrastructure/NopStaticFilesStartup.cs
    quotes:
      - 'services.AddResponseCompression();'
  - url: https://learn.microsoft.com/en-us/aspnet/core/performance/response-compression
    quotes:
      - 'Compressed responses over secure connections can be controlled with the EnableForHttps option, which is disabled by default because of the security risk.'
      - 'Use server-based response compression technologies in IIS, Apache, or Nginx.'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Events/EventPublisher.cs
    quotes:
      - 'await consumer.HandleEventAsync(@event);'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.FacebookPixel/Services/EventConsumer.cs
    quotes:
      - 'await _facebookPixelService.SendPageViewEventAsync();'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.FacebookPixel/Services/FacebookConversionsHttpClient.cs
    quotes:
      - 'await _httpClient.PostAsync(urlString, requestContent)'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.GoogleAnalytics/Api/GoogleAnalyticsHttpClient.cs
    quotes:
      - '_httpClient.Timeout = TimeSpan.FromSeconds(10);'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web.Framework/WebOptimizer/WebOptimizerConfig.cs
    quotes:
      - 'public bool EnableJavaScriptBundling { get; protected set; } = true;'
      - 'public bool EnableCssBundling { get; protected set; } = true;'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Core/Configuration/CommonConfig.cs
    quotes:
      - 'public,max-age=31536000'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/developer/tutorials/appsettings-json-file.md
    quotes:
      - 'nopCommerce version 4.70 introduces a new way of caching with synchronization through the message mechanism in *Redis*.'
      - 'This option has very high performance since the cache itself is stored in memory and *Redis* is used only as a synchronizer.'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/App_Data/Localization/defaultResources.nopres.xml
    quotes:
      - 'You may delete the plugins you don''t use in order to decrease startup time'
order: 3
---

Measure one home page, one category page and one product page. If the first byte is late, start with the server sections. If it is early and the main image is late, start with the images. [LCP](doc:concepts/web-performance/lcp) explains how to tell. Details here are for 5.00.2.

## Home page: the slider

The bundled Swiper slider installs with lazy loading on.[^1] Every slide then gets `loading="lazy"`, the first one too.[^2] That first banner is usually the largest thing on the page, so the browser is told to delay exactly the image people wait for.

Open the Swiper plugin's settings and turn off **Lazy loading**. The other slides then load right away as well, so keep the number small.

## Images

nopCommerce makes smaller copies of each upload. The defaults for a new store are:[^3]

| Setting | Default |
|---|---|
| Product thumbnail in lists | 415 px |
| Product detail image | 550 px |
| Category thumbnail | 450 px |
| Largest upload kept | 1980 px |
| Quality | 80 |

They are under **Configuration → Settings → Media settings**. Set them to the size your theme shows. After a quality change, delete the existing thumbnails, or nothing changes for old images.[^4]

A copy keeps the format of the upload.[^5] A PNG photo stays a PNG at every size, and there is no conversion to WebP. Upload photos as WebP or JPEG.

Copies are made when a page first asks for them.[^5] The first visit to a new category, or to any page after you delete the thumbnails, is therefore slow. Do not measure that one.

## Compression may be off

**Use response compression** is on by default,[^3] but nopCommerce adds the ASP.NET Core feature without further options.[^6] That feature skips HTTPS unless told otherwise.[^7] So on a secure site the setting may do nothing.

Check the page's response headers for `content-encoding`. If it is missing, turn on compression in IIS, nginx or your CDN. Microsoft recommends the web server for this anyway.[^7]

## Tracking that runs on the server

nopCommerce waits for each plugin that reacts to an event before it goes on.[^8] Two bundled plugins call an outside service in that time:

- **Facebook Pixel** with the Conversions API and the `PageView` event on sends one for every public page view[^9] and waits for Meta's answer.[^10] A slow answer makes the page slow.
- **Google Analytics** calls Google when the cart changes and when an order is paid, and gives up after 10 seconds.[^11]

Turn the Conversions API off for an hour and compare the time to first byte. If it matters, send those events from the browser or from a [server container](doc:meta-ads/setup/server-side).

## Server and cache

- Bundling of CSS and JavaScript[^12] and a one-year browser cache for static files[^13] are on by default. Check that nobody turned them off.
- With more than one server, the cache type matters. From 4.70 there is **Redis Synchronized Memory**, which keeps the cache in memory and uses Redis only to synchronize. nopCommerce's documentation calls its performance very high.[^14]
- Uninstall and delete plugins you do not use. nopCommerce itself advises this to shorten startup.[^15]
