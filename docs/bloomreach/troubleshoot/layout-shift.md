---
title: Layout shift (CLS)
summary: The two causes particular to Bloomreach are asynchronous components, which take up no space until they arrive, and templates that print images without their size.
status: proven
checked: 2026-12-22
sources:
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-16.1.1/site-toolkit/components/core/src/main/java/org/hippoecm/hst/core/container/AjaxAsynchronousComponentWindowRenderer.java
    quotes:
      - 'hiddenDiv.setAttribute("style", "display:none;");'
      - 'response.addPreamble(hiddenDiv);'
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-16.1.1/site-toolkit/components/core/src/main/resources/org/hippoecm/hst/core/container/simple-io-template.js
    quotes:
      - 'parent.replaceChild(fragment, element);'
  - url: https://docs.content.bloomreach.com/build/component-development/asynchronous-hst-components-and-containers
    quotes:
      - 'For preview requests or when viewing the application in the Experience manager, components marked as asynchronous are rendered synchronously.'
      - 'For requests from web crawlers or bots, asynchronous rendering is automatically disabled (since v13.4).'
      - 'These modes allow aggregation by a server or CDN'
      - 'hst:asyncmode: esi'
  - url: https://docs.content.bloomreach.com/build/web-application/freemarker-snippets
    quotes:
      - '<@hst.link var="img" hippobean=document.image.original />'
      - '<img src="${img}"/>'
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-16.1.1/site-toolkit/api/src/main/java/org/hippoecm/hst/content/beans/standard/HippoGalleryImageBean.java
    quotes:
      - 'if their is no height property available, -1 is returned'
      - 'int getWidth();'
  - url: https://docs.content.bloomreach.com/build/images-assets/create-a-custom-image-set
    quotes:
      - 'This type stores the original and thumbnail variants, along with their width and height.'
      - 'public HippoResourceBean getPreview() {'
      - 'Determines whether images are cropped to fill the bounding box. Accepts true or false. Default is false.'
      - 'The processor scales the original image to fit this box, preserving aspect ratio.'
  - url: https://freemarker.apache.org/docs/ref_builtins_number.html
    quotes:
      - 'locale specific number formatting, so 3000000 is possibly printed as 3,000,000'
  - url: https://docs.content.bloomreach.com/frontend/page-model-api/page-model-api-v1.0
    quotes:
      - '"width" : -1,'
      - 'ImageSet objects are serialized with type imageset and include all image variants and their URLs'
order: 4
---

Layout shift on a Bloomreach site usually has the [general causes](doc:concepts/web-performance/cls). These two come from the platform.

## Asynchronous components take up no space

When a component has `hst:async: true`, HST prints an empty placeholder with `display:none`.[^1] A script then replaces it with the real content.[^2] Until that moment the component has no height, so everything below it jumps down when it arrives. We read this in the source of version 16.1.1.

You cannot style the placeholder, because the script replaces it. Reserve the space in the template around it:

```html
<div class="store-finder-slot">
  <@hst.include ref="storefinder"/>
</div>
```

```css
.store-finder-slot { min-height: 320px; }
```

`storefinder` stands for the name of your component. Measure the height on a phone as well as on a desktop.

If the component does not depend on the visitor, remove `hst:async` and [cache the page](doc:bloomreach/troubleshoot/slow-loading#turn-on-the-page-cache) instead. If a proxy or CDN in front of the site supports it, `hst:asyncmode: esi` puts the page together there,[^3] and nothing moves in the browser.

**You will not see this fault in the Experience manager.** Preview loads these components in the normal way, and so do requests from known crawlers.[^3] Test on the live address in an ordinary browser.

## Images printed without a size

brXM stores the width and height of each image,[^6] but Bloomreach's sample template prints only the `src`.[^4] Templates copied from it give the browser nothing to reserve space with. Add both attributes:

```html
<#assign picture=document.image.original>
<@hst.link var="src" hippobean=picture/>
<img src="${src}" alt=""
  <#if (picture.width > 0) && (picture.height > 0)>width="${picture.width?c}" height="${picture.height?c}"</#if>>
```

Fill in `alt` from your own content. We have not run this against a live site. Three details matter:

- A missing size comes back as `-1`,[^5] hence the check.
- `?c` is needed. Without it FreeMarker may write 1200 as `1,200`, depending on the site's language.[^7]
- For an extra image size, look at the Java class. Bloomreach's example returns it as `HippoResourceBean`,[^6] while the size methods belong to `HippoGalleryImageBean`.[^5] Have your class return the latter.

By default, variants are scaled to fit inside a box and keep their proportions,[^6] so two pictures of the same variant can differ in height. Print each picture's own numbers, not those of the box.

## Separate front ends

The Delivery API sends the width and height with every image variant.[^8] The front end has to use them, and `-1` can appear here too, as it does in Bloomreach's own example.[^8] Treat it as unknown and set an `aspect-ratio` in the CSS.
