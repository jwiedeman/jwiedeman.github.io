---
title: Slow loading
summary: Tilda already resizes and delays images. What is left to fix is usually the cover image, hidden text while a font loads, entrance animation, and code you added.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.tilda.cc/website-speed
    quotes:
      - "make sure that the \"Disable Lazy Load for images\" box is unchecked"
      - "check that the feature is not disabled in the Image and Shape settings in Zero Block"
      - "This way, you can save 100-400KB"
      - "in 95% of cases, the code added to the website is not optimized for the loading strategy"
      - "connect and initialize the script 3 seconds after the main content has been rendered"
      - "by default, we connect these counters 2 seconds after the page loads"
      - "we do not recommend placing too many pictures at the top of the page"
      - "add different blocks for the desktop and mobile versions of the website and upload images of different sizes and weights"
      - "Connect CDN and display images via a distributed content delivery network."
      - "Turn on the CSS/JS/HTML caching headers in the web server settings"
      - "Enable Gzip or Brotli compression for CSS, JS, and HTML files."
  - url: https://tilda.cc/lp/image-optimization/
    quotes:
      - "Adaptive Image Loading is active on all Tilda websites by default"
      - "requests optimized images from the server"
      - "You disabled Lazy Load in your website settings."
      - "You disabled Lazy Load for an element in Zero Block."
      - "An optimized version of an image has not been prepared yet."
      - "This happens if you have just uploaded a new picture on your website"
      - "Tilda automatically converts all website images to WebP."
  - url: https://help.tilda.cc/photo-for-publishing
    quotes:
      - "When uploading to Tilda, all large images are automatically resized down to 1680 pixels."
      - "its size will become 1.2MB"
      - "you will get an 353KB image"
  - url: https://static.tildacdn.com/js/tilda-lazyload-1.0.min.js
    quotes:
      - 'window.lazyload_cover=new window.LazyLoad({elements_selector:".t-cover__carrier",show_while_loading:!1,data_src:"content-cover-bg",placeholder:"",threshold:700})}),100)'
  - url: https://help.tilda.cc/fonts
    quotes:
      - "By default, the text on a website is displayed after the font file is loaded"
      - "You can set the system fallback font to show while the website is loading in Site Settings → Fonts and Colors → Advanced."
  - url: https://static.tildacdn.com/css/tilda-animation-1.0.min.css
    quotes:
      - "@media screen and (min-width:980px){.t-animate[data-animate-style=fadein]"
      - "{opacity:0;-webkit-transition-property:opacity,transform"
      - ".t396 .t-animate[data-animate-style=fadein],.t396"
  - url: https://web.dev/articles/lcp
    quotes:
      - "Elements with an opacity of 0, that are invisible to the user"
      - "Elements that cover the full viewport, that are likely considered as background rather than content"
  - url: https://tilda.cc/en/answers/a/pagespeed/
    quotes:
      - "The Tilda code itself cannot be modified or disabled."
      - "try temporarily disabling it → republishing all project pages → clearing the browser cache → checking the load speed again"
  - url: https://static.tildacdn.com/js/tilda-animation-1.0.min.js
    quotes:
      - "setTimeout(function(){t_animate__startAnimation()},1500)"
order: 3
---

Tilda delays images below the screen, resizes them for the visitor's device and converts them to WebP without any action from you.[^1][^2] You cannot change or remove Tilda's own scripts,[^8] so ignore the parts of a speed report that point at them. Work on what you control, in this order.

## Check that image optimization is on

Open **Site Settings → More** and make sure that **Disable Lazy Load for images** is not selected. Check the image and shape settings in Zero Block too, where it can be switched off for a single element.[^1] Turning off lazy loading also turns off the resizing and WebP versions, so it costs more than its name suggests.[^2]

## The cover image

The cover is often the [largest element](doc:concepts/web-performance/lcp) on the first screen. Tilda does not load it as an ordinary image. A script adds it as a background after the page has started,[^4] so the browser cannot fetch it early. If the cover fills the whole screen, Chrome treats it as a background and measures something else, often the headline.[^7]

- **Do not add a preload tag for the uploaded file.** Visitors usually get an optimized copy from another address,[^2] so the preload would download a second image.
- **Compress before you upload.** Tilda shrinks large images to 1680 pixels. In its own example that alone gave 1.2 MB, while resizing and compressing by hand first gave 353 KB.[^3] This matters most just after publishing, because the optimized copy of a new image is not ready at once.[^2]
- **Use a separate, lighter cover for phones.** Tilda suggests one block for desktop and one for mobile, each with its own image.[^1]
- **Keep other pictures off the first screen.** They compete with the cover.[^1]

## Text that waits for a font

By default, Tilda shows no text until the font file has loaded.[^5] On a cover without a picture, the headline is then what makes the page slow. You have two ways out:

- Use a system font such as Arial or Georgia. Tilda puts the saving at 100 to 400 KB.[^1]
- Set a fallback font under **Site Settings → Fonts and Colors → Advanced**. Text appears at once and changes when the real font arrives.[^5] That can cause [layout shift](doc:tilda/troubleshoot/layout-shift).

## Animation on the first screen

Elements with an entrance animation start fully transparent: in standard blocks on screens 980 pixels and wider, in Zero Block on phones too.[^6] The script that shows them waits another 1.5 seconds before it starts.[^9] Chrome does not count transparent elements as [largest contentful paint](doc:concepts/web-performance/lcp),[^7] so an animated headline or picture does not count at the moment it loads. Turn animation off for the first block and keep it further down.

## Code you added

Tilda says that 95% of the added code it sees is not set up to load well.[^1] That is its own observation, not a published study. To find out whether it applies to you, remove your code, republish all pages, clear the browser cache and measure again.[^8]

Load chat widgets and similar tools a few seconds late. Tilda suggests 3 seconds after the main content, and delays its own counters by 2 seconds:[^1]

```html
<script>
  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () {
      var s = document.createElement('script');
      s.src = 'https://example.com/widget.js';
      s.async = true;
      document.body.appendChild(s);
    }, 3000);
  });
</script>
```

## Exported sites

If you host an export yourself, you lose Tilda's servers and must set up compression, cache headers and a CDN for images on your own.[^1]
