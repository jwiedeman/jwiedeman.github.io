---
title: Slow loading (LCP)
summary: "Header and blog images are sent at the size they were uploaded, and every page is built from scratch. Start with the images."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Themes/Fork/Core/Layout/Templates/Base.html.twig
    quotes:
      - "style=\"background-image: url('{{ FRONTEND_FILES_URL }}/Pages/images/source/{{ page.data.image }}');\""
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Themes/Fork/Modules/Blog/Layout/Templates/Index.html.twig
    quotes:
      - 'src="{{ FRONTEND_FILES_URL }}/Blog/images/source/{{ item.image }}"'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Core/Engine/FormImage.php
    quotes:
      - "$this->moveFile($path . '/source/' . $filename);"
      - "$this->isAllowedExtension(['jpg', 'jpeg', 'gif', 'png'], BackendLanguage::err('JPGGIFAndPNGOnly'));"
  - url: https://docs.fork-cms.com/documentation/detail/module-guide/generate-thumbnails-based-on-folder
    quotes:
      - "Use 720x as foldername to generate an image where the width will be 720px, the height will be calculated based on the aspect ratio."
      - "bin/console forkcms:thumbnails:generate --folder=Users/avatars"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Common/EventListener/ResponseSecurer.php
    quotes:
      - "'private', 'no-cache',"
      - "'Cache-Control' => implode(', ', $cacheControl),"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/index.php
    quotes:
      - "$response = $kernel->handle($request);"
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
      - "AddOutputFilterByType DEFLATE text/html"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Console/Thumbnails/GenerateThumbnailsCommand.php
    quotes:
      - "$this->folder = $folder; $this->files = $this->findFilesInFolder($folder);"
      - "return FRONTEND_FILES_PATH . DIRECTORY_SEPARATOR . $folder;"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/ForkCMS/Utility/Thumbnails.php
    quotes:
      - '// check if we need to upscale the image to be able to crop it'
      - '$image = $this->imagine->open($forSourceFile);'
  - url: https://docs.fork-cms.com/documentation/detail/installation/webservers
    quotes:
      - 'gzip_comp_level 6;'
      - '# Set expires headers for files that don''t change often and are served regularly'
order: 3
---

The [largest element](doc:concepts/web-performance/lcp) on a Fork page is usually a picture, and Fork sends two important kinds at the size they were uploaded: the header image of a page[^1] and blog images.[^2] The upload is stored as it is, in a folder called `source`,[^3] and the default templates point to that folder. A photo straight from a phone goes to every visitor.

## Get smaller images without a plugin

Fork makes smaller copies by itself if you give it a folder to put them in. The name of the folder is the size: `720x` means 720 pixels wide with the height to match.[^4]

1. Create the folder next to `source`, for example `src/Frontend/Files/Blog/images/900x/`, and let the web server write to it. For header images use `src/Frontend/Files/Pages/images/1600x/`.
2. Make copies of the images already uploaded:

   ```bash
   php bin/console forkcms:thumbnails:generate --folder=src/Frontend/Files/Blog/images --env=prod
   ```

   Run it again for `src/Frontend/Files/Pages/images` if you made a folder there. Start it in the root folder of the site and give the whole path. The documentation shows a short one, `--folder=Users/avatars`,[^4] but the code uses what you type as it is, and from the root folder there is no such path.[^11] Without `--folder` the command asks, and then the short path is right.[^11]

3. In your theme, change `/source/` to `/900x/` in the blog templates, and to `/1600x/` in `Base.html.twig` for the header.
4. [Clear the cache](doc:fork-cms/troubleshoot/common-problems#template-changes-do-not-show).

Look at the copies before you do step 3. The code enlarges an image that is smaller than the folder name asks for, and it has no step that turns a photo upright.[^12] A phone photo that relies on its rotation mark can therefore come out sideways. Turn it in an image editor and upload it again.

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

Fork has no page cache. Each request runs the whole program,[^6] and the answer goes out marked `private, no-cache`,[^5] so a CDN does not keep it either. If the [server's first response](doc:concepts/web-performance/ttfb) is slow, better hosting and fewer modules on the page are the simple remedies.

Be careful with forcing a cache in Varnish or a CDN. Fork writes each visitor's [consent choices](doc:fork-cms/setup/add-scripts#consent) into the HTML.[^7] If you share one copy, the next visitor gets somebody else's answer. Pages with forms or a login must stay out of it as well.

## Smaller things

- **Fonts.** The default theme loads two Google font families, one in five weights, from a stylesheet in the head.[^8] Remove what you do not use, or [host the fonts yourself](doc:concepts/web-performance/font-loading#google-fonts-or-your-own-server).
- **Debug mode.** With it on, Fork does not minify CSS and JavaScript.[^9] It also [hides the site from Google](doc:fork-cms/troubleshoot/common-problems#the-site-has-disappeared-from-google).
- **Nginx.** Compression and a month of browser caching for images, CSS and scripts are set in `.htaccess`,[^10] which only Apache reads. For Nginx, the sample configuration in the documentation has rules for both.[^13] Check that yours does.
