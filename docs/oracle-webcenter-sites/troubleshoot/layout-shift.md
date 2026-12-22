---
title: Layout shift (CLS)
summary: Pass width and height to the image tag yourself, and look at browser-side tests and widgets. Pieces put together by Satellite Server do not cause shifts.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/understanding-page-design-and-caching.html
    quotes:
      - 'The Satellite servlet assembles Pagelets A, B, and C into the page, and sends the assembled page to the requester.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/12.2.1.4/wcseb/JSP/render-satelliteblob.html
    quotes:
      - 'Name/value modifiers for the HTML tag.'
      - 'This code creates an HTML <img> tag.'
      - '<render:argument name="hspace" value="5"/>'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/use/working-b-testing.html
    quotes:
      - 'All you need to do is to add one javascript in the template of the pages for the site and integrate with maxymiser.'
      - 'Edit text, styling, and images as per the requirement to create different variants.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/coding-templates-context-and-presentation-editing.html
    quotes:
      - 'The in-context UI is injecting styles and JavaScript into web pages, when rendered in the Contributor interface in Web Mode / Edit View (and only in this case).'
      - 'restrict available templates to any pagelet template whose name starts with Detail'
      - 'content contributors are now shown a tooltip, giving access to the upload component'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/website-development-mvc-framework-and-apis.html
    quotes:
      - 'This site has a sample reference implementation of avisports built completely with REST APIs.'
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric and how to find what moved. On WebCenter Sites, start with the images.

Do not start with the cache. A page is made of separately cached pieces, but Satellite Server puts them together before it sends the page.[^1] A slow piece delays the page. It does not push content around in the browser.

## Images without dimensions

The `render:satelliteblob` tag prints the `<img>` for an image stored in the system. It has no attributes for width and height. Anything extra for the `<img>` has to be passed with `render:argument`,[^2] so templates often leave the size out. Add both:

```jsp
<render:satelliteblob c="ImageFile" field="urlpicture"
    cid='<%=ics.GetVar("imageId")%>'
    blobheader="image/jpeg" service="img src">
  <render:argument name="alt" value='<%=ics.GetVar("imageAlt")%>'/>
  <render:argument name="width" value="1200"/>
  <render:argument name="height" value="600"/>
</render:satelliteblob>
```

This follows Oracle's example with our values, and we have not run it on a live installation. Templates that use `render:getbloburl` write the `<img>` themselves, so add the two attributes there.

Fixed numbers work when every image in that place has the same proportions. Editors can replace an image from the page itself,[^4] and nothing in the template makes the new one the same shape. Either store the width and height as attributes of the image asset and print those, or fix the shape in the CSS:

```css
.article-hero img {
  width: 100%;
  height: auto;
  aspect-ratio: 2 / 1;
  object-fit: cover;
}
```

`object-fit: cover` crops images of another shape instead of stretching them.

## Content that is changed in the browser

These arrive after the page and do move it:

- **A/B tests.** Oracle now points to Maxymiser, a script in the template that changes text, styles and images in the browser.[^3] Keep the variants the same height, or test something below the first screen.
- **Parts that load through the REST API.** A site can be built entirely that way.[^5] Give each container a `min-height` close to its final size.
- **Ads, consent banners and chat widgets** from a tag manager. The [concept page](doc:concepts/web-performance/cls#reserve-the-space) covers these.

If editors may choose between templates for a slot, a `min-height` that suits one can leave a gap with another. The `variant` attribute limits which templates they can pick,[^4] so allow only ones of similar height where you reserve space.

## Measure on the public site

Do not measure in the Contributor interface. Its editing view adds its own styles and scripts to the page,[^4] which visitors never get. Use the public address while signed out, and test one page of each layout.
