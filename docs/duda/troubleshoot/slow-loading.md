---
title: Slow loading and layout shift
summary: "Duda already optimizes images and reserves space for them, so work on what you control: the top of the page, heavy fonts, and the code and widgets you add."
status: proven
checked: 2026-12-22
order: 3
sources:
  - url: https://www.duda.co/product-updates/webp-images
    quotes:
      - In addition to converting JPEG and PNG files to WebP, we're also adjusting the size of images so that they automatically fit their containers.
      - For all existing sites, simply republish the site and the images will be automatically converted.
  - url: https://www.duda.co/product-updates/duda-sets-a-new-standard-in-web-performance
    quotes:
      - Identifying and preloading LCP images
      - Lazy loading of images and iframes only when scrolled to
      - December 2, 2024
  - url: https://www.duda.co/product-updates/core-web-vitals
    quotes:
      - Duda prioritizes loading the first image in the Image Slider, and then lazy loads the other images
      - Duda automatically identifies the width and height of an image, and sets these attributes on the image HTML tag
      - Duda sets the min-height CSS property of the Photo Gallery, to reserve space on the page
      - embeds it directly into the HTML of the page (up to a max size of 50kb)
      - The image width/height improvements described above are now implemented for images within widgets, too.
      - April 21, 2021
  - url: https://www.duda.co/website-builder/seo
    quotes:
      - Load times are significantly reduced thanks to Duda's global CDN (Content Delivery Network), which hosts all static files
      - All Duda websites are automatically optimized for Google PageSpeed upon publishing and republishing.
  - url: https://www.duda.co/product-updates/lighthouse-tips-improvements
    quotes:
      - Content in the header is loaded immediately so it's best to have as little content as possible here
      - Widgets that are above the fold are initialized immediately, whereas widgets placed further down the page are loaded on demand.
      - place them low on the page
      - wait a couple of minutes after publishing before you do so
      - To make sure that your sites are benefitting from these ongoing updates, republish your sites.
  - url: https://developer.duda.co/docs/javascript-api
    quotes:
      - If placed elsewhere on the page (ex. header or body), you risk the website not being
  - url: https://developer.duda.co/docs/javascript-functions
    quotes:
      - The best way to load external scripts is through the Duda loadScript function.
      - "Mobile: 640px, Tablet: 1280px, Desktop: 1920px"
      - Using the standard device sizes results in a slight performance boost.
      - The original image must be stored in Duda.
      - Specifying a specific width results in images being resized at request time
  - url: https://developer.duda.co/docs/best-practices
    quotes:
      - Often font libraries are ~100kb in size, where a single SVG is a few hundred bytes.
  - url: https://developer.duda.co/docs/javascript
    quotes:
      - All the Javascript you include in the widget is executed when the widget is loaded on the page
---

Most general advice about [Largest Contentful Paint](doc:concepts/web-performance/lcp) and [Cumulative Layout Shift](doc:concepts/web-performance/cls) is already done for you here, or cannot be changed. The part you control is small: what you put at the top of the page, and what code you add.

## What Duda does by itself

- Converts JPEG and PNG images to WebP and sizes them to fit their containers[^1]
- Finds the largest image and preloads it, and loads other images and frames only when the visitor scrolls to them[^2]
- Loads the first picture of a background slider before the rest[^3]
- Serves images and other files from a content delivery network[^4]
- Writes the width and height of images into the page, also inside widgets, and gives photo galleries a minimum height, so their space is kept (since 2021)[^3]
- Puts the fonts used at the top of the page into the HTML itself, up to 50 KB[^3]

So do not set image sizes by hand, and do not add your own `preload` tag for the hero image or a lazy-loading script. At best they repeat Duda's work. At worst they delay the image that matters.

## First, republish

Duda applies its optimization when a site is published.[^4] A site nobody has touched for years misses the improvements made since, and Duda's advice is to republish for that reason.[^5] It costs nothing and is the only fix that needs no redesign.

Wait a couple of minutes before you test, because the optimization runs after publishing.[^5]

## Then clear the top of the page

Duda's tips here date from 2019, but they describe how the page is put together:[^5]

- **The header loads at once.** Everything in it competes with the hero. Keep the logo and menu, and move the rest.
- **Widgets at the top start at once. Widgets further down wait.** Each one you move below the first screen stops slowing it.
- **Widgets that call another company's server** belong near the bottom: social feeds, chat, reviews.

A slider at the top is a poor trade even though its first picture gets priority. One still image shows as much without a script.

## Then look at your own code

If one Duda site is slow and a similar one is not, compare their custom code. Duda warns that code using its JavaScript API outside the end of the body can keep the site from being optimized for speed.[^6] Move what you can to [Body End HTML](doc:duda/setup/add-scripts).

Load outside libraries with Duda's own function, which waits until the page is ready:[^7]

```html
<script>
dmAPI.loadScript('https://example.com/library.js', function () {
  // start the library here
});
</script>
```

In custom widgets, two things matter most. Use a single SVG in place of an icon font, which is often around 100 KB.[^8] And request images through `dmAPI.getOptimizedImageURL(url)` without a width. That returns a copy prepared in advance for the device, 640, 1280 or 1920 pixels wide. If you pass a width, the image is resized when it is requested, which is slightly slower. The original has to be stored in Duda.[^7]

## When the page jumps while loading

Run the published page through PageSpeed Insights, which names the elements that moved. If the name is one of Duda's own widgets with no custom code near it, report it to Duda, because you cannot fix that from the editor. Otherwise it is probably one of these.

**Embeds.** Duda cannot know how tall a booking form, map or review feed will be once another company's script has filled it. Give the container a height yourself, in the HTML widget:

```html
<div style="min-height: 420px">
  <!-- paste the embed code here -->
</div>
```

Measure the finished embed at phone and desktop width. If the heights differ a lot, use a class and a media query.

**Custom widgets.** A custom widget's JavaScript runs when the widget loads,[^9] and anything it builds then pushes the page down. Put the outer structure in the widget's HTML with a `min-height` in its CSS, and let the script only fill it. A widget near the top shifts everything the visitor is looking at.

**Heavy fonts.** A heading font with several weights, or with characters for many languages, can go over the 50 KB limit. We infer that such a font loads the ordinary way and swaps in late; Duda does not say so. Use fewer weights at the top of the page, then republish and compare.
