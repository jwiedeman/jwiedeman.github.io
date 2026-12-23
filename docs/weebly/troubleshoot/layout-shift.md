---
title: Layout shift
summary: On Weebly, look first at embeds, app scripts and banners, which load after the page. Give each a fixed space in its Embed Code element or in the theme's CSS.
status: proven
checked: 2026-12-22
sources:
  - url: https://almanac.httparchive.org/en/2025/cms
    quotes:
      - "Weebly experiences a notable decline (about -8%)"
      - "Other platforms show little change"
      - "Weebly is the only platform showing a clear decline in layout stability, dropping to 58%"
      - "CLS outcomes seem to depend heavily on implementation discipline, not just platform choice"
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - "platforms offering embeds don't always reserve space for their widgets, which causes layout shifts when they finally load"
      - "One approach is to add a min-height CSS rule to reserve space"
      - "Always include width and height size attributes on your images and video elements."
      - "this often happens with banners and forms that shift the rest of the page's content"
      - "Clicking the diamonds shows an animation of the shift"
  - url: https://squareup.com/help/us/en/article/7341-create-widgets-embed-code-and-add-external-content
    quotes:
      - "click inside the Embed Code element and select Edit Custom HTML"
      - "there are some types of code that will not display anything in the editor"
  - url: https://squareup.com/help/us/en/article/7346-add-and-manage-apps
    quotes:
      - "Snippets add JavaScript that runs on every published page."
      - "These won't be visible in the Editor; you must publish your site to see them live."
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/customizing-your-theme
    quotes:
      - "To get started, click the Theme tab and then click the Edit HTML/CSS button."
      - "The first thing you'll see in the code window is your main CSS file"
      - "we don't provide in-depth support for custom theming"
  - url: https://raw.githubusercontent.com/Weebly/base-css-theme/master/main_style.css
    quotes:
      - ".wsite-logo img { max-height: 150px; }"
      - ".wsite-logo img { max-height: 50px; }"
  - url: https://squareup.com/help/us/en/article/7249-adding-pictures-to-a-site
    quotes:
      - "Advanced: Change the aspect ratio and autoplay settings."
order: 4
---

The share of Weebly sites with a good [CLS](doc:concepts/web-performance/cls) on mobile fell by about 8% to 58% in the 2025 Web Almanac, while most other platforms held steady or improved. Its authors add that the result depends heavily on how each site is built.[^1] So look at what was added to yours.

Always test the published page. Scripts from apps, and some embed code, do not show in the editor at all.[^3][^4]

## Embed Code elements

A widget usually starts with no height and pushes the page down when it loads. Reserve the space.[^2] Click the element, choose **Edit Custom HTML**[^3] and wrap the code:

```html
<div style="min-height: 420px">
  <script async src="https://example.com/widget.js"></script>
</div>
```

Use the height the widget has once loaded, and check it on a phone too. If it is taller there, give the `div` a class and set both heights in the theme's CSS.

Images you add this way need `width` and `height` attributes.[^2] For Weebly's own image element, we found no documented setting that writes them.

## Apps and banners

Some apps insert their script on every page.[^4] A chat bubble that floats over the page moves nothing. A promotion or cookie bar that appears at the top moves everything below it.[^2] Choose the version that lies over the page, or place it at the bottom of the screen. If the app has no such setting, reserve its height or replace it.

## The logo

Weebly's public Base theme limits the logo to 150 pixels high, or 50 on small screens, but that is a maximum.[^6] It keeps no space free while the image loads, so the menu and the page can jump. If your theme does the same and you see the header move, give the logo a fixed height:

```css
.wsite-logo img {
  height: 80px;
  width: auto;
}
```

Your theme may use other class names, so check in the browser's inspector first. We have not run this against a live site. To add it, click **Edit HTML/CSS** in the **Theme** tab. The main CSS file opens first. Save and publish when you are done. Weebly does not support custom themes in depth, so keep a copy of the file.[^5]

## Slideshows

If the page moves when the slides change, the pictures probably have different shapes. Crop them to one shape before uploading, or set the aspect ratio in the slideshow's **Advanced** settings.[^7]

## Find what moves

Record a page load in the **Performance** panel of Chrome's developer tools. Each diamond in the layout shift track plays the movement when you click it.[^2] If the thing that moves is your own embed, app or logo, use the fix above. If it is something Weebly adds, test the same page on a standard theme before you blame the platform.
