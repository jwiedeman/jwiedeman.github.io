---
title: Layout shift (CLS)
summary: "Umbraco's image helpers return only a URL. Add the width and height yourself, from the media item or the crop, and check rich text and video."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/templating-and-rendering/design/rendering-media
    quotes:
      - '<img src="@mediaItemToCrop.GetCropUrl(width: 800)" alt="@mediaItemToCrop.Name" />'
      - 'the width and height are calculated for you'
      - 'The height is calculated automatically to preserve the original proportions'
      - 'mediaItem.Value<int>("umbracoWidth")'
      - 'Unlike images, video files won’t include properties like umbracoWidth or umbracoHeight'
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - 'Always include width and height size attributes on your images and video elements.'
      - 'Alternatively, reserve the required space with CSS aspect-ratio or similar.'
  - url: https://github.com/umbraco/Umbraco-CMS/blob/release-19.0.0/src/Umbraco.Web.UI.Client/src/packages/tiptap/extensions/media-picker/media-picker.tiptap-toolbar-api.ts
    quotes:
      - 'width: width.toString(), height: height.toString(),'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/model-your-content/property-editors/built-in-umbraco-property-editors/image-cropper
    quotes:
      - 'You can add, edit & delete crop presets the cropper UI can use.'
      - '<img src="@Url.GetCropUrl(Model.Photo, height: 300, width: 400)" alt="@Model.Photo.Name" />'
order: 4
---

The usual cause on an Umbraco site is an image without a size. `GetCropUrl` gives a template an address and nothing more, and Umbraco's own examples print `<img>` tags with no `width` or `height`.[^1] Code copied from them makes the page jump as each image arrives. Browsers need both attributes, or a CSS `aspect-ratio`, to keep the space free.[^2] For the metric itself, see [Cumulative Layout Shift](doc:concepts/web-performance/cls).

## Images from the media library

Umbraco measures every image on upload and stores the size as `umbracoWidth` and `umbracoHeight`.[^1] If you ask for a width only, the image keeps its proportions,[^1] so the height is a short sum:

```html
@using Umbraco.Cms.Core.Models
@{
    var photo = Model.Value<MediaWithCrops>("photo");
}
@if (photo is not null)
{
    const int width = 800;
    var w = photo.Value<int>("umbracoWidth");
    var h = photo.Value<int>("umbracoHeight");
    var height = w > 0 ? width * h / w : 0;

    if (height > 0)
    {
        <img src="@photo.GetCropUrl(width: width)" width="@width" height="@height" alt="@photo.Name" />
    }
    else
    {
        <img src="@photo.GetCropUrl(width: width)" alt="@photo.Name" />
    }
}
```

We have not run this sample on a live site. `photo` is the alias of a single-image picker. Put it in a partial view so every template uses the same one.

If you ask for both a width and a height, or use a named crop, the shape is fixed.[^4] Print those same two numbers as the attributes.

In your stylesheet, pair `max-width: 100%` with `height: auto`. Without `height: auto`, images with a height attribute stretch on small screens.

## Images inside rich text

In version 19 the rich text editor writes a width and height on each image it inserts,[^3] so these rarely shift. If they do, look for CSS that overrides the size, or for text that was imported or pasted as HTML instead of made in the editor.

## Video

Umbraco does not record the size of a video.[^1] Add width and height fields to the Video media type for editors to fill in, or give the player a fixed `aspect-ratio` in CSS.
