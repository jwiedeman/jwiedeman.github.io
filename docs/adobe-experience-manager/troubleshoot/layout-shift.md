---
title: Layout shift (CLS)
summary: "AEM reserves space for most images, but not for older Image components, pictures uploaded onto the page or some Edge Delivery blocks."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/adobe/aem-core-wcm-components/blob/main/content/src/content/jcr_root/apps/core/wcm/components/image/v3/image/image.html
    quotes:
      - 'width="${image.width}" height="${image.height}"'
  - url: https://github.com/adobe/aem-core-wcm-components/blob/main/bundles/core/src/main/java/com/adobe/cq/wcm/core/components/internal/models/v3/ImageImpl.java
    quotes:
      - 'if (StringUtils.isNotEmpty(inheritedFileReference)) {'
      - 'original = new EnhancedRendition(asset.getOriginal());'
      - 'return new Dimension(0, 0);'
      - 'int width = getOriginalDimension().width; if (width > 0) { return String.valueOf(width); } return null;'
  - url: https://github.com/adobe/aem-core-wcm-components/blob/main/content/src/content/jcr_root/apps/core/wcm/components/image/v2/image/image.html
    quotes:
      - '<img src="${image.src}" class="cmp-image__image" itemprop="contentUrl" data-cmp-hook-image="image" data-sly-attribute.usemap='
      - 'data-cmp-lazy="${image.lazyEnabled}"'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/wcm-components/image
    quotes:
      - 'The edit dialog allows the content author to crop and zoom the image.'
      - 'The current version of the Image Component is v3'
  - url: https://github.com/adobe/aem-core-wcm-components/blob/main/content/src/content/jcr_root/apps/core/wcm/components/embed/v2/embed/README.md
    quotes:
      - 'allows third-party widgets (e.g. chatbots, lead generation forms, social media posts, social pixels, videos etc.) to be added to a page'
      - 'BLOCK cmp-embed'
  - url: https://github.com/adobe/aem-boilerplate/blob/main/blocks/cards/cards.js
    quotes:
      - 'img.closest(''picture'').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: ''750'' }]))'
  - url: https://github.com/adobe/aem-boilerplate/blob/main/scripts/aem.js
    quotes:
      - 'const img = document.createElement(''img''); img.setAttribute(''loading'', eager ? ''eager'' : ''lazy''); img.setAttribute(''alt'', alt); picture.appendChild(img);'
  - url: https://github.com/adobe/aem-boilerplate/blob/main/blocks/cards/cards.css
    quotes:
      - '.cards > ul > li img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }'
  - url: https://github.com/adobe/aem-boilerplate/blob/main/styles/styles.css
    quotes:
      - 'header { height: var(--nav-height); }'
      - 'font-family: roboto-fallback; size-adjust: 99.529%; src: local(''Arial'');'
  - url: https://www.aem.live/developer/keeping-it-100
    quotes:
      - 'By default, the AEM Boilerplate implements the font fallback technique to avoid CLS when the font is loaded.'
      - 'which is why they are loaded asynchronously in their respective blocks'
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric. This page covers what AEM's own components do. The image findings come from reading Adobe's source code in December 2026, not from its documentation.

## AEM Sites: images without a size

Version 3 of the Image component writes `width` and `height` on the image,[^1] so the browser can reserve the space. In these cases it does not, or the numbers are wrong:

- **An image uploaded straight onto the page.** The size is read from the file in the asset library. If the component does not point to one, both attributes are left out.[^2] Upload the image to Assets and select it from there.
- **A cropped image.** Authors can crop in the page editor,[^4] but the code reads the size of the original file.[^2] The space reserved then has the original's shape. Crop the file in Assets, or set an `aspect-ratio` in the component's CSS.
- **Version 2 of the component.** Its markup has no `width` or `height` at all,[^3] and version 3 has replaced it.[^4] In the page source, `data-cmp-lazy` on the image's wrapper is a sign of an older version.[^3] Moving to version 3 is a developer task, because site CSS and scripts may depend on the old markup.

For a component your team wrote, check that its HTML prints both attributes.

## AEM Sites: embedded widgets

The Embed component is meant for third-party content such as forms, social posts and videos.[^5] Much of it arrives after the page and pushes everything below it down. Give each kind a minimum height in the site's CSS, for instance through a style that authors can pick:

```css
.my-embed-form .cmp-embed { min-height: 480px; }
```

`cmp-embed` is the component's own class.[^5] The other name and the height are yours to choose. Measure the height on a phone as well as on a desktop.

## Edge Delivery: rebuilt images lose their size

Edge Delivery sends images with `width` and `height`, as we saw on Adobe's boilerplate site on December 22, 2026. The boilerplate's cards block then replaces each picture with a new one,[^6] and the function that makes the new one does not set a size.[^7] Out of the box nothing moves, because the block's CSS crops every card image to a fixed 4:3 shape.[^8]

The shift appears when a redesign removes that `aspect-ratio` line, or when a block of your own calls `createOptimizedPicture` without setting a shape. The images load lazily by default,[^7] so it happens as the visitor scrolls. Either keep a fixed `aspect-ratio` in the block's CSS or copy the size across. This is the second option for `blocks/cards/cards.js`. We have not run it on a live site:

```js
ul.querySelectorAll('picture > img').forEach((img) => {
  const picture = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
  const copy = picture.querySelector('img');
  ['width', 'height'].forEach((name) => {
    if (img.hasAttribute(name)) copy.setAttribute(name, img.getAttribute(name));
  });
  img.closest('picture').replaceWith(picture);
});
```

## Edge Delivery: header and fonts

The boilerplate already handles both, and a redesign often breaks them.

- **Header.** It loads separately from the main content,[^10] into a space whose height is fixed by `--nav-height` in `styles.css`.[^9] If your header is taller, or has an extra banner on top, change that value.
- **Fonts.** The page first shows Arial, scaled to match the width of the boilerplate's Roboto.[^9][^10] When you switch to your brand's font, work out a new `size-adjust` for it. The old number fits only Roboto.
