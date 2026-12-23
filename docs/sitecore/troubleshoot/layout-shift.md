---
title: Layout shift (CLS)
summary: "On Sitecore the usual cause is an image printed without a size. Server-side personalization is not a cause, but browser-side personalization can be."
status: proven
checked: 2026-12-22
sources:
  - url: https://doc.sitecore.com/xp/en/developers/105/sitecore-experience-manager/access-image-fields.html
    quotes:
      - 'string imgTag = String.Format(@"<img src=""{0}"" alt=""{1}"" />", src, image.Alt);'
  - url: https://doc.sitecore.com/xp/en/developers/sxa/105/sitecore-experience-accelerator/render-image-fields-using-the-responsive-image-variant.html
    quotes:
      - 'The values in the following screenshot of the Variant details sections generate the following img tag'
      - 'alt="Simple description of the image" sizes="(max-width: 320px) 280px, (max-width: 480px) 440px, 800px" srcset="'
      - 'If left empty, the image is rendered in its original size.'
  - url: https://doc.sitecore.com/sai/en/developers/content-sdk/20/sitecoreai-layout-data-for-fields.html
    quotes:
      - 'the value of an Image field includes the image-specific attributes src, alt, width, and height'
      - 'When a page is rendered in an SitecoreAI editor, the rendered result must include additional markup containing metadata.'
  - url: https://github.com/Sitecore/content-sdk/blob/db613b2a9550bb98715f86b238f6a0e847004265/packages/react/src/components/Image.tsx
    quotes:
      - 'const resolvedSrc = mediaApi.updateImageUrl(src, imageParams, mediaUrlPrefix);'
      - 'const attrs = getImageAttrs({ ...img, ...otherProps }, imageParams, mediaUrlPrefix);'
  - url: https://github.com/Sitecore/content-sdk/blob/db613b2a9550bb98715f86b238f6a0e847004265/packages/nextjs/src/components/NextImage.tsx
    quotes:
      - 'Exclude `width`, `height` in case image is responsive, `fill` is used'
      - 'delete imageProps.height;'
  - url: https://nextjs.org/docs/app/api-reference/components/image.md
    quotes:
      - 'This property is used to infer the correct **aspect ratio** used by browsers to reserve space for the image and avoid layout shift during loading.'
  - url: https://doc.sitecore.com/xp/en/developers/105/platform-administration-and-architecture/tracking-and-personalization.html
    quotes:
      - 'When the visitor requests a page from the Content Delivery role, Sitecore personalizes the content based on metadata and rules.'
  - url: https://doc.sitecore.com/sai/en/developers/content-sdk/20/troubleshooting-personalization-and-tracking-events.html
    quotes:
      - 'Personalization runs on the server through PersonalizeProxy.'
      - 'If a request times out, the visitor sees the default page.'
  - url: https://doc.sitecore.com/sai/en/developers/content-sdk/20/configure-consent-for-tracking-and-personalization.html
    quotes:
      - 'Browser web personalization is optional and standard starters typically do not enable it.'
      - 'This option loads the browser personalization script independently of the cookie flags'
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric and the general fixes. This page covers which parts of Sitecore print something without reserving space for it. Measure the published page. SitecoreAI's editors, for one, add markup of their own.[^3]

## XM and XP: images without a size

Look at the `img` tags in the page source first. Code written from Sitecore's own example for image fields prints only `src` and `alt`,[^1] so the browser does not know the height until the file arrives.

SXA's **Responsive Image** field has the same gap. The tag in Sitecore's documentation has `sizes` and `srcset` but no `width` or `height`,[^2] and adding `sizes` does not reserve any height. We compared the documentation, not a running site, so confirm it in your own source.

In your own views, print the dimensions of the media item. Where you cannot change the markup, as with SXA, reserve the shape in the theme's CSS:

```css
.hero-banner img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
}
```

That works only if editors upload images of one shape for that component. Write the shape into the field's help text.

## SitecoreAI: the size is there until code removes it

An image field arrives with its `width` and `height`,[^3] and the Content SDK's `Image` component copies them to the tag.[^4] Shifts on SitecoreAI therefore usually come from one of these:

- **A plain `img` tag that uses only `field.value.src`.** Use `Image` or `NextImage`.
- **`NextImage` with `fill`.** The SDK then drops both dimensions.[^5] The parent element must have a height or an `aspect-ratio`.
- **A different crop.** `width` and `height` written in the code replace those from the field.[^4] If their proportions differ from the file's, the browser reserves the wrong shape.[^6] `imageParams` changes the file that is requested, not these attributes,[^4] so set both to match.

## Personalization

Rules on XP run on the server while the page is built,[^7] and SitecoreAI also chooses the variant on the server.[^8] The visitor receives one finished page, so a personalized banner does not jump. When SitecoreAI's decision takes too long, the visitor gets the default page,[^8] not a late swap.

Swaps come from personalization that runs in the browser. In SitecoreAI that means the `webPersonalization` option, which loads a script and is normally off in the starter.[^9] Many testing tools from other companies also work in the browser. Reserve the height of the largest variant, or move the choice to the server.
