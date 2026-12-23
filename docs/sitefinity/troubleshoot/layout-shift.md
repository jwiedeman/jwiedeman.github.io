---
title: Layout shift
summary: Personalized widgets arrive after the page has loaded, and some image settings leave out width and height.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.progress.com/documentation/sitefinity-cms/personalize-widgets
    quotes:
      - 'Since personalized widgets are loaded asynchronously on the client side, they are not rendered on the page itself.'
      - 'personalized widgets are not indexed by search engines, such as Google'
  - url: https://www.progress.com/documentation/sitefinity-cms/implement-personalized-widgets-mvc
    quotes:
      - 'After the page is loaded, the manager takes care of loading the markup for each personalized widget and replacing the control wrapper with the proper markup.'
  - url: https://www.progress.com/documentation/sitefinity-cms/administration-output-cache
    quotes:
      - 'Sitefinity CMS caches a different cache variation for each personalization segment of the page.'
  - url: https://www.progress.com/documentation/sitefinity-cms/cloud/platform-overview/performance
    quotes:
      - 'Pages that have fully personalized versions for the whole page will also be excluded from the CDN cache.'
      - 'Pages that have personalization per widget will have CDN cache, because the changes are applied client-side after the page is rendered.'
  - url: https://www.progress.com/documentation/sitefinity-cms/image-widget-mvc
    quotes:
      - 'To use these attributes, in Step 6 of the procedure Edit image properties below, select the Image dimensions template.'
      - 'we recommend adding the following CSS to your styles so that images do not overlap their container in the rendered page'
  - url: https://www.progress.com/documentation/sitefinity-cms/image-widget-core
    quotes:
      - 'Sitefinity CMS automatically uses width and height attributes within the img tag.'
  - url: https://raw.githubusercontent.com/Sitefinity/sitefinity-aspnetcore-mvc-widgets/master/Progress.Sitefinity.AspNetCore.Widgets/Views/Shared/Components/SitefinityImage/Image.cshtml
    quotes:
      - '<img @Html.BuildAttributes(Model.Attributes) loading="lazy" @(Model.FitToContainer ? "class=img-fluid" : "") src="@this.Model.SelectedImageUrl"'
      - 'type="@thumbnail.MimeType" @sourceWidthAttr @sourceHeightAttr>'
      - '<img @Html.BuildAttributes(Model.Attributes) @widthAttr @heightAttr loading="lazy"'
  - url: https://unpkg.com/@progress/sitefinity-nextjs-sdk@15.4.8645/widgets/image/image.view.js
    quotes:
      - 'if (imageModel.imageSize === ImageDisplayMode.CustomSize || imageModel.imageSize === ImageDisplayMode.Thumbnail) {'
      - "imageCustomAttributes['width'] = imageModel.width.toString();"
      - 'type: thumbnail.MimeType, width: sourceWidth, height: sourceHeight'
      - 'renderImage(imageCustomAttributes, imageClassName, imageModel.selectedImageUrl, imageModel.title, imageAltAttribute)'
  - url: https://unpkg.com/@progress/sitefinity-nextjs-sdk@15.4.8645/widgets/image/image.js
    quotes:
      - 'Thumbnails for images imported from DAM providers are not stored in Sitefinity and we do not know their width and height.'
  - url: https://raw.githubusercontent.com/Sitefinity/sitefinity-aspnetcore-mvc-widgets/master/Progress.Sitefinity.AspNetCore.Widgets/Models/Image/ImageModel.cs
    quotes:
      - 'viewModel.Width = isSvg && hasZeroDimensions ? null : viewModel.Item.Width;'
      - 'viewModel.Width = selectedThumbnail.Width;'
      - 'viewModel.Width = null;'
      - 'viewModel.Width = entity.CustomSize.Width;'
  - url: https://html.spec.whatwg.org/multipage/images.html
    quotes:
      - "If child has width or height attributes, set element's dimension attribute source to child."
order: 3
---

For what layout shift is and the causes any site can have, see [CLS](doc:concepts/web-performance/cls). Two causes are particular to Sitefinity.

## Personalized widgets arrive late

A widget with a personalized version is not in the page the server sends. After the page has loaded, a script fetches the right version and puts it in place.[^1][^2] Everything below moves unless space was reserved. It is worst for a banner at the top.

Two ways out:

- **Personalize the whole page instead.** Sitefinity then caches one finished copy per audience segment, so nothing is swapped in the browser.[^3] The cost on Sitefinity Cloud is that such pages are left out of the CDN cache.[^4]
- **Reserve the space.** Put the widget in a container with a `min-height` that fits its tallest version, and keep the versions similar in height.

Progress says search engines do not index personalized widgets,[^1] so do not put a page's main content in one.

## Images without width and height

Browsers use the `width` and `height` attributes to hold a place for an image. Whether Sitefinity's Image widget prints them depends on the front end and on **Image size**.

| Front end | What to do |
|---|---|
| MVC | Select the **Image dimensions** template in the widget. Other templates may leave the attributes out[^5] |
| ASP.NET Core | **Original size**, **Use thumbnail** and **Custom size** print them. **Responsive** prints them for thumbnails only[^7][^10] |
| Next.js | **Use thumbnail** and **Custom size** print them. **Responsive** prints them for thumbnails only. **Original size** does not[^8] |

**Responsive** puts a size on each thumbnail it offers,[^7][^8] and browsers use that size when they pick the thumbnail.[^11] A screen wider than the largest thumbnail gets the original image, which has no size. A thumbnail profile wide enough for your largest screens avoids that.

The last two rows come from reading Progress's published widget code in December 2026: the Next.js SDK 15.4.8645 and the current ASP.NET Core widget source. Progress's documentation says that the attributes are always added,[^6] so look at your own page source before you change anything.

Both renderers have one more gap. Thumbnails of images that come from an outside asset library have no stored size, so the attributes are missing for those too.[^9][^10]

Where they are missing, set an `aspect-ratio` in CSS on the image or its container. When you do print the attributes, also set `max-width: 100%` and `height: auto`, as Progress advises,[^5] or wide images overflow on phones.
