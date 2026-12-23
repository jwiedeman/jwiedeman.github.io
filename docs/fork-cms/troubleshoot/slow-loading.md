---
title: 'Slow loading and layout shift'
summary: 'Start with the images. Fork sends header and blog images at the size they were uploaded, which slows LCP, and prints blog and slider images without a width and height, which causes layout shift.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Themes/Fork/Core/Layout/Templates/Base.html.twig
    quotes:
      - 'style="background-image: url(''{{ FRONTEND_FILES_URL }}/Pages/images/source/{{ page.data.image }}'');"'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Themes/Fork/Modules/Blog/Layout/Templates/Index.html.twig
    quotes:
      - 'src="{{ FRONTEND_FILES_URL }}/Blog/images/source/{{ item.image }}"'
      - '<img itemprop="image" class="img-responsive" src="{{ FRONTEND_FILES_URL }}/Blog/images/source/{{ item.image }}" alt="{{ item.title }}" />'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Core/Engine/FormImage.php
    quotes:
      - "$this->moveFile($path . '/source/' . $filename);"
      - "$this->isAllowedExtension(['jpg', 'jpeg', 'gif', 'png'], BackendLanguage::err('JPGGIFAndPNGOnly'));"
  - url: https://docs.fork-cms.com/documentation/detail/module-guide/generate-thumbnails-based-on-folder
    quotes:
      - 'Use 720x as foldername to generate an image where the width will be 720px, the height will be calculated based on the aspect ratio.'
      - 'bin/console forkcms:thumbnails:generate --folder=Users/avatars'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Console/Thumbnails/GenerateThumbnailsCommand.php
    quotes:
      - '$this->folder = $folder; $this->files = $this->findFilesInFolder($folder);'
      - 'return FRONTEND_FILES_PATH . DIRECTORY_SEPARATOR . $folder;'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/ForkCMS/Utility/Thumbnails.php
    quotes:
      - '// check if we need to upscale the image to be able to crop it'
      - '$image = $this->imagine->open($forSourceFile);'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/index.php
    quotes:
      - '$response = $kernel->handle($request);'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Common/EventListener/ResponseSecurer.php
    quotes:
      - "'private', 'no-cache',"
      - "'Cache-Control' => implode(', ', $cacheControl),"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Core/Header/Header.php
    quotes:
      - "'privacyConsent' => $this->get(ConsentDialog::class)->getJsData(),"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Themes/Fork/Core/Layout/Templates/Head.html.twig
    quotes:
      - '<link href="https://fonts.googleapis.com/css?family=Courgette|Roboto:300,400,500,700,900" rel="stylesheet">'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Common/Core/Header/Minifier.php
    quotes:
      - "// don't minify when debug is true"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/.htaccess
    quotes:
      - 'ExpiresDefault "access plus 1 month"'
      - 'AddOutputFilterByType DEFLATE text/html'
  - url: https://docs.fork-cms.com/documentation/detail/installation/webservers
    quotes:
      - 'gzip_comp_level 6;'
      - "# Set expires headers for files that don't change often and are served regularly"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Themes/Fork/Core/Layout/Sass/components/_privacy_dialog.scss
    quotes:
      - '#privacyConsentDialog { position: fixed;'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Modules/MediaLibrary/Layout/Widgets/Slider.html.twig
    quotes:
      - '{% for mediaItem in mediaItems %} <div itemprop="associatedMedia"'
      - '<img itemprop="thumbnail" class="img-responsive" src="{{ (mediaItem.getWebPath(''media_library_slider_pano'')) }}" alt="{{ mediaItem.title }}" />'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Core/Engine/TwigTemplate.php
    quotes:
      - "$this->themePath . '/Modules', $this->themePath, FRONTEND_MODULES_PATH,"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Modules/MediaLibrary/Js/Slider.js
    quotes:
      - 'autoplay: multipleItems, adaptiveHeight: true,'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/app/config/config.yml
    quotes:
      - 'media_library_slider_pano:'
      - 'scale: { dim : [1600, 600] }'
order: 3
---

The [largest element](doc:concepts/web-performance/lcp) on a Fork page is usually a picture, and Fork sends two important kinds at the size they were uploaded: the header image of a page[^1] and blog images.[^2] The upload is stored as it is, in a folder called `source`,[^3] and the default templates point to that folder. A photo straight from a phone goes to every visitor.

If the page jumps while it loads, go to [layout shift](#layout-shift).

## Get smaller images without a plugin

Fork makes smaller copies by itself if you give it a folder to put them in. The name of the folder is the size: `720x` means 720 pixels wide with the height to match.[^4]

1. Create the folder next to `source`, for example `src/Frontend/Files/Blog/images/900x/`, and let the web server write to it. For header images use `src/Frontend/Files/Pages/images/1600x/`.
2. Make copies of the images already uploaded:

   ```bash
   php bin/console forkcms:thumbnails:generate --folder=src/Frontend/Files/Blog/images --env=prod
   ```

   Run it again for `src/Frontend/Files/Pages/images` if you made a folder there. Start it in the root folder of the site and give the whole path. The documentation shows a short one, `--folder=Users/avatars`,[^4] but the code uses what you type as it is, and from the root folder there is no such path.[^5] Without `--folder` the command asks, and then the short path is right.[^5]

3. In your theme, change `/source/` to `/900x/` in the blog templates, and to `/1600x/` in `Base.html.twig` for the header.
4. [Clear the cache](doc:fork-cms/troubleshoot/common-problems#template-changes-do-not-show).

Look at the copies before you do step 3. The code enlarges an image that is smaller than the folder name asks for, and it has no step that turns a photo upright.[^6] A phone photo that relies on its rotation mark can therefore come out sideways. Turn it in an image editor and upload it again.

New uploads then get a copy in each size folder. Run step 2 before step 3, or old posts lose their pictures. We took these steps from the documentation and source and have not run them on a live site.

These fields accept JPG, GIF and PNG only,[^3] so for [WebP or AVIF](doc:concepts/web-performance/image-optimization) you need an image service or CDN in front of the site.

## The header image starts late

The default theme sets the header image as a CSS background.[^1] You cannot give a background the loading priority that an `<img>` can have. If it is your largest element, tell the browser early, in the theme's `Head.html.twig`:

```twig
{% if page.data.image is defined and page.data.image is not empty %}
  <link rel="preload" as="image" fetchpriority="high"
        href="{{ FRONTEND_FILES_URL }}/Pages/images/1600x/{{ page.data.image }}">
{% endif %}
```

The address must be the same as in `Base.html.twig`, or the image is loaded twice.

## Every page is built again

Fork has no page cache. Each request runs the whole program,[^7] and the answer goes out marked `private, no-cache`,[^8] so a CDN does not keep it either. If the [server's first response](doc:concepts/web-performance/ttfb) is slow, better hosting and fewer modules on the page are the simple remedies.

Be careful with forcing a cache in Varnish or a CDN. Fork writes each visitor's [consent choices](doc:fork-cms/setup/add-scripts#consent) into the HTML.[^9] If you share one copy, the next visitor gets somebody else's answer. Pages with forms or a login must stay out of it as well.

## Fonts, debug mode and Nginx

- **Fonts.** The default theme loads two Google font families, one in five weights, from a stylesheet in the head.[^10] They can also shift text when they replace the fallback. Remove what you do not use, or [host the fonts yourself](doc:concepts/web-performance/font-loading#google-fonts-or-your-own-server).
- **Debug mode.** With it on, Fork does not minify CSS and JavaScript.[^11] It also [hides the site from Google](doc:fork-cms/troubleshoot/common-problems#the-site-has-disappeared-from-google).
- **Nginx.** Compression and a month of browser caching for images, CSS and scripts are set in `.htaccess`,[^12] which only Apache reads. For Nginx, the sample configuration in the documentation has rules for both.[^13] Check that yours does.

## Layout shift

For [layout shift](doc:concepts/web-performance/cls) in Fork, look at two places first: images without dimensions and the media library slider. The default theme's privacy dialog floats over the page[^14] and moves nothing.

### Images without dimensions

The blog templates and the media library widgets print `<img>` tags with no `width` or `height`,[^2][^15] so the text jumps when the picture arrives. Fork does not pass the size of a blog image to the template, so you have to reserve the space in your theme.

Copy the template from `src/Frontend/Modules/<Module>/Layout/` to the same place under `Modules/` in your theme. Fork looks in the theme first.[^16] Give the `<img>` a class of its own, here `blog-image`, and fixed proportions:

```css
.blog-image { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
```

Choose the proportions your editors really upload, because anything else is cropped. Clear the cache afterwards.

### The media library slider

This can be the largest shift on the site. The template prints all the images one under the other.[^15] Only when the script at the bottom of the page runs do they collapse into a single slide, and everything below moves up.

It then goes on. The slider starts by itself, and it changes its height to fit each slide.[^17] Images are scaled to fit within 1600 by 600 pixels and keep their own proportions,[^18] so mixed shapes make the page below move with every slide.

Hide all but the first slide until the script has run, and fix the height:

```css
.widget-media-library-slider .widget-body:not(.slick-initialized) > div + div { display: none; }
.widget-media-library-slider img { width: 100%; aspect-ratio: 8 / 3; object-fit: cover; }
```

We wrote these rules from the source of 5.12.3 and have not run them on a live site. Uploading images that all have the same shape helps in any case.
