---
title: Layout shift (CLS)
summary: "Optimizely CMS prints images without a width or height, so templates have to add them. Audiences are rarely the cause; scripts that swap content can be."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.optimizely.com/cms-12/docs/rendering-properties-with-tag-helpers
    quotes:
      - '<img epi-property="ContentReference" /> Output in view mode: when the target content is an image <img src="/globalassets/image.jpg" />'
      - 'You could specify a value for attributes.'
      - 'Tag helpers support the same number of HTML elements and generate the same HTML output as the Html.PropertyFor does.'
  - url: https://github.com/episerver/content-templates/blob/main/templates/Alloy.Mvc/Views/Shared/Blocks/TeaserBlock.cshtml
    quotes:
      - '<img src="@Url.ContentUrl(Model.Image)" />'
  - url: https://github.com/episerver/content-templates/blob/main/templates/Alloy.Mvc/Views/Shared/Components/ImageFile/Default.cshtml
    quotes:
      - '<img src="@Model.Url" alt="@Model.Name" title="@Model.Copyright" class="image-file" />'
  - url: https://docs.optimizely.com/dxp/docs/image-resizing-using-cdn
    quotes:
      - 'if (imageFile is not IHasPixelSize pixelSize) return;'
      - 'SetAttribute(output, "width", pixelSize.Width.ToString());'
      - 'If the image has an aspect ratio different from the ratio of width and height, it is cropped to fit.'
  - url: https://github.com/episerver/content-templates/blob/main/templates/Alloy.Mvc/Models/Media/ImageFile.cs
    quotes:
      - 'public class ImageFile : ImageData'
      - 'public virtual string Copyright { get; set; }'
  - url: https://docs.optimizely.com/cms-13/docs/audiences
    quotes:
      - 'Audiences work only on traditional (in-process) sites, where CMS manages both content authoring and frontend rendering.'
  - url: https://docs.optimizely.com/cms-12/docs/disable-visitor-group-personalization
    quotes:
      - 'The content displayed to the visitor is selected depending on which visitor groups match the request.'
  - url: https://docs.optimizely.com/cms-12/docs/css-styling-and-javascript
    quotes:
      - 'The built-in form elements have minimal styling rules with the expectation that a developer will modify the appearance'
      - 'Form__Status__Message'
      - 'Form__Element__ValidationError'
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric. On Optimizely CMS the main cause is images. The other sections help you rule things in or out.

## Images have no width or height

The standard way to show an image property prints `<img src="/globalassets/image.jpg" />` and nothing about its size,[^1] so the browser reserves no space. Optimizely's Alloy demo site does the same in its teaser block[^2] and its image template,[^3] and a project that started from Alloy has probably inherited that.

Fix it in the template, in one of two ways.

**When the design fixes the shape**, as in a row of cards, set the shape in CSS. It holds whatever editors upload:

```css
.teaserblock img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
```

The class name here is an example. Check what your own templates print around each block.

**When every picture has its own shape**, print the real numbers. You can add `width` and `height` to the tag yourself,[^1] but the values have to come from somewhere. Alloy's image type stores a copyright text and no size.[^5] A developer has to add width and height properties to your image type, fill them when a file is uploaded, and go through the images already there.

Optimizely's sample tag helper for [resized images](doc:optimizely-cms/troubleshoot/slow-loading#images-go-out-at-the-size-they-were-uploaded) prints both attributes, but only if the image type implements `IHasPixelSize`. Otherwise it leaves them out without an error.[^4] If you copy the sample, look at the finished HTML to make sure they are there.

If you also ask the CDN for a fixed width **and** height, it can crop the picture to a new shape.[^4] Print the numbers of the cropped version then, not those of the original.

## Audiences are rarely the cause

Personalization with audiences, formerly visitor groups, happens on the server. The CMS picks the content that matches the request[^7] and sends a page that is already personalized.[^6] Nothing is swapped in the browser, so nothing moves.

Tools that change the page after it loads are different. That includes A/B testing scripts, recommendation widgets and consent banners. To find out which one moves the page, block their domains one at a time in the browser's developer tools and reload.

If your team loads personalized blocks from the browser, so that the page itself can be cached, reserve their height in CSS. The space should fit the tallest version, on a phone as well as on a desktop.

## Forms grow when they show messages

Optimizely Forms has separate elements for its status message and for the error on each field, and comes with very little styling.[^8] If those appear above other content, they push it down. A shift [right after a click](doc:concepts/web-performance/cls) does not count toward the metric, but one that waits for the server's answer can. Give the message area a minimum height, using the class `Form__Status__Message`, or place it below the submit button.
