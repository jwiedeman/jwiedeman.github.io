---
title: Layout shift (CLS)
summary: Use one size for all homepage slides, photos of one shape for products, and add width and height to images in classic template files.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.volusion.com/s/homepageslideshowimagedimensionsforyourtheme
    quotes:
      - 'Just make sure that all your images are the same width and height!'
      - 'a complete list of our themes and the ideal dimensions for the Homepage Slideshow on that theme'
      - 'Boost Width: 1440 px Height: 620 px'
      - 'Royal Width: 2600 px Height: 1516 px'
  - url: https://help.volusion.com/s/yourhomepageslideshowandmainimage
    quotes:
      - 'your slide images will be scaled when they load on the storefront'
  - url: https://help.volusion.com/s/howtoconfigurecustomproductimagesizes
    quotes:
      - 'enter the maximum height or width for each version of the product image'
      - 'you will not have access to those dimensions unless you delete all the images from a product record'
      - 'select Remember These Advanced Settings'
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - 'Always include width and height size attributes on your images and video elements.'
      - 'reserve the required space with CSS aspect-ratio or similar'
  - url: https://help.volusion.com/s/howtoaccessthewebsiteheaderandfooter
    quotes:
      - 'You can find your store''s template.html file at Design > File Editor in your store Admin Area.'
      - 'template_xx.css'
  - url: https://help.volusion.com/s/creatingpage-specificcssstyleorhtmlcode
    quotes:
      - 'If you need to add page-specific CSS code, you can add some JavaScript into your template_###.htm file'
      - 'location.pathname.indexOf("-p/") != -1'
      - 'location.pathname.indexOf("_p/") != -1'
      - 'location.pathname.indexOf("-s/") != -1'
      - 'location.pathname.indexOf("_s/") != -1'
  - url: https://help.volusion.com/s/volusiontoolbar
    quotes:
      - 'Any time you''re viewing your storefront while logged in with an admin account, if you have not upgraded to Site Designer, you''ll see a blue box with an arrow on the right side of the screen.'
      - 'If you have not upgraded to Site Designer, the Site Designer feature is replaced by access to the Themes, Navigation Menu, File Editor, and Homepage Slideshow pages.'
  - url: https://help.volusion.com/s/site-designer-updating-blocks
    quotes:
      - 'If there is an update, a message will display prompting you to update'
      - 'you can click the Purple Gear Icon to change between versions'
order: 4
---

Volusion publishes nothing about layout shift. These are the places in a store where its own settings decide how much room a picture gets. [Find what moved](doc:concepts/web-performance/cls#find-what-moved) before you change any of them, signed out, because a signed-in administrator gets extra editing controls on a classic storefront.[^7]

## Homepage slideshow

On a classic theme with a slideshow, everything below it moves with it. Slides are scaled as they load,[^2] and Volusion's one firm rule is that all of them have the same width and height.[^1] If one is taller, the page can jump each time it comes around, not only during loading.

Volusion lists [the right size for each classic theme](https://help.volusion.com/s/homepageslideshowimagedimensionsforyourtheme). They differ a lot: Boost uses 1440 × 620 pixels, Royal 2600 × 1516.[^1] After a theme change, export the slides again.

## Product photos

Volusion resizes product photos to a *maximum* height or width.[^3] That is a limit, not a shape. A portrait photo and a landscape photo in the same grid can end up with different heights, and rows can move as the files arrive.

Use one shape for all main photos. Pad odd ones with background before you upload. To change the limits, use **Advanced Settings** in the upload window and tick **Remember These Advanced Settings** so the next products match. The sizes for category and cart photos can be changed only after deleting all images of that product,[^3] so decide before you load a catalog.

## Images in the template and articles

On a classic theme, you can fix logos, banners and trust badges in the HTML itself. Open `template_xx.html` in **Design → File Editor**,[^5] or the article under **Design → Site Content**, and give every image its size:[^4]

```html
<img src="/v/vspfiles/templates/yourtheme/images/banner.jpg"
     width="1200" height="200" alt="Free shipping over $50"
     style="max-width:100%; height:auto">
```

The numbers set the shape, so the browser can keep the space on any screen.

For a banner, review widget or chat box that a script adds later, reserve its height in `template_xx.css`. The template is shared by all pages. If the space is needed on one kind of page only, Volusion's way is to test the address in JavaScript: product pages contain `-p/` or `_p/`, category and search pages `-s/` or `_s/`.[^6]

## Site Designer

There is no template file to edit.[^7] If a Volusion block causes the shift, open it and look for a message that a new version is available. You can go back to the old version with the purple gear icon if the new one is worse.[^8] If the block is up to date, report it to Volusion. For a block you filled yourself, start with pictures of one size.
