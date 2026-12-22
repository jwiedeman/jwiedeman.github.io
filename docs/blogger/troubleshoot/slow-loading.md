---
title: Slow loading (LCP)
summary: "The two image settings Blogger offers, how to resize theme images, and what third-party themes add."
status: proven
checked: 2026-12-22
sources:
  - url: https://markhorwrites.blogspot.com/2023/09/blogger-lazy-load-images-webp-image-serving.html
    quotes:
      - "Inside the posts setting, you will see both options just below the image lightbox."
      - "Right now there is no official announcement from the Blogger community or developers."
      - "WebP image serving is all about serving post images using WebP."
  - url: https://sdavidprincespace.blogspot.com/2023/11/how-to-implement-lazy-load-images-on.html
    quotes:
      - "Blogger automatically adds the loading=\"lazy\" attribute to all tags within the post/page content."
      - "only targets and affect only images in posts"
  - url: https://template-data.blogspot.com/2017/05/featuredimage.html
    quotes:
      - "Resizes the given image url to the given width (and crops it to the given ratio, if present)."
      - "the image will not be stretched/upscaled"
      - "Produces a srcset attribute for the given image"
      - "This can be problematic when the requested size is larger than the image"
  - url: https://template-data.blogspot.com/p/snippets.html
    quotes:
      - "The responsiveImage includable helps to easily produce a responsive image tag, using the img tag, and the srcset attribute."
      - "imageSizes: [32, 64, 128, 256]"
      - "This example features in the Contempo theme's Blog markup."
  - url: https://blogger.googleblog.com/2017/03/share-your-unique-style-with-new.html
    quotes:
      - "Each one has been built to automatically adjust to any screen and load quickly"
  - url: https://template-data.blogspot.com/p/bif.html
    quotes:
      - "cond - Boolean expression for whether the b:if tag's descendants should be rendered."
  - url: https://bloggerbasics101.blogspot.com/2018/11/blogger-resizeimage-operator.html
    quotes:
      - "URLs for images hosted by Google through Blogger"
order: 2
---

Google runs the servers, so there is nothing to tune there. What you control is the theme, the gadgets and the images. For what LCP measures and how to find the element, see [Largest Contentful Paint](doc:concepts/web-performance/lcp).

## Two settings for post images

In **Settings**, under **Posts**, just below the image lightbox option, there are two switches: **WebP image serving** and **Lazy load images**.[^1] They appeared in 2023 without an official announcement,[^1] so what follows comes from bloggers who tried them.

Turn WebP serving on. It affects post images.[^1]

Lazy loading needs a check. It adds `loading="lazy"` to the images in the post,[^2] and that can include the large picture at the top, which [should never be lazy](doc:concepts/web-performance/lazy-loading#keep-it-off-the-first-screen). When we read the source of four blogs on December 22, 2026, the first post image was lazy on three of them. If your posts open with a large image, switch the editor to HTML view and write `loading="eager"` on that one image. In one published post we read, the first image had that attribute and the next was lazy, so the setting seems to leave it alone. Check the page source after you publish.

Images in the theme and in gadgets are not covered by the setting.[^2] Add `loading='lazy'` to those yourself if they sit low on the page.

## Ask for the right size in the theme

A theme can print a full-size photo as a small thumbnail. Two operators in the theme language fix that.[^3] They work on images hosted by Google, including those uploaded to Blogger:[^7]

```xml
<img alt=''
     expr:src='resizeImage(data:post.featuredImage, 800, "16:9")'
     expr:srcset='sourceSet(data:post.featuredImage, [400, 800, 1200], "16:9")'
     sizes='(max-width: 800px) 100vw, 800px'/>
```

This sample was not run on a live blog. It belongs inside the loop that prints posts. The ratio is optional and crops the picture. Neither operator enlarges a small image, so do not list widths in `sourceSet` that are larger than your pictures: the browser then scales them wrongly.[^3] Newer themes such as Contempo do this through a ready-made block called `responsiveImage`, whose `imageSizes` you can edit.[^4]

## Third-party themes and gadgets

Google built its 2017 themes to load quickly.[^5] Themes from other sites can add jQuery, icon fonts, sliders and web fonts to the head. To see what yours costs, make a second blog with the same posts and a Google theme, hide it from search engines, and test the same post on both. Do not make it private, or outside speed tests cannot open it. If the gap is large, changing the theme is less work than repairing it.

Then go through **Layout** and remove gadgets nobody uses, above all those that load scripts from another site. If a script is needed only on posts, move it from the gadget to the theme and wrap it in a [`b:if` condition](doc:blogger/setup/add-scripts#some-pages-only), so the home page does not pay for it.[^6]
