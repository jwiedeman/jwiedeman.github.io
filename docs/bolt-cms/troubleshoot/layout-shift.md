---
title: Layout shift (CLS)
summary: Bolt's thumbnail filter prints an address without dimensions, and without fit='crop' the picture may not have the size you asked for.
status: proven
checked: 2026-12-22
applies_to: Bolt 6
sources:
  - url: https://github.com/bolt/core/blob/6.1.10/src/Twig/ImageExtension.php
    quotes:
      - "public function thumbnail($image, ?int $width = null, ?int $height = null, ?string $location = null, ?string $path = null, ?string $fit = null, ?int $quality = null): string"
      - "return $this->thumbnailHelper->path($filename, $width, $height, $location, $path, $fit, $quality);"
      - "$path = $this->assets->getUrl($filename, 'files');"
      - "return $image->getLinkedMedia($this->mediaRepository);"
  - url: https://github.com/bolt/themes/blob/HEAD/base-2021/listing.twig
    quotes:
      - '<img src="{{ record|thumbnail(400, 300, fit="crop") }}">'
  - url: https://github.com/bolt/project/blob/HEAD/config/bolt/config.yaml
    quotes:
      - "quality: 80 cropping: crop"
      - "theme: base-2021"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Controller/ImageController.php
    quotes:
      - "'fit' => $raw[2] ?? $this->config->get('general/thumbnails/default_cropping', 'default'),"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Utils/ThumbnailHelper.php
    quotes:
      - "$quality = (int) $this->config->get('general/thumbnails/quality');"
      - "return implode('×', array_filter([$width, $height, $quality, $fit, $location]));"
  - url: https://glide.thephpleague.com/4.0/api/size/
    quotes:
      - "contain: Default. Resizes the image to fit within the width and height boundaries without cropping, distorting or altering the aspect ratio."
      - "crop: Resizes the image to fill the width and height boundaries and crops any excess image data."
      - "The resulting image will match the width and height constraints without distorting the image."
  - url: https://github.com/thephpleague/glide/blob/4.2.1/src/Manipulators/Size.php
    quotes:
      - "return 'contain'; }"
  - url: https://github.com/bolt/themes/blob/HEAD/base-2021/record.twig
    quotes:
      - 'style="height: 32em;"'
      - 'class="absolute left-0 top-0 w-full h-full z-0 object-cover"'
  - url: https://github.com/bolt/themes/blob/HEAD/base-2021/partials/_master.twig
    quotes:
      - "https://fonts.googleapis.com/css?family=Source+Sans+Pro:400,700"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Entity/Media.php
    quotes:
      - "public function getWidth(): ?int"
      - "public function getHeight(): ?int"
  - url: https://github.com/bolt/themes/blob/HEAD/base-2021/css/base-2021.css
    quotes:
      - "img{height:auto;max-width:100%}"
order: 4
---

In Bolt, look at the images first. [Layout shift](doc:concepts/web-performance/cls) in general has its own page. This one covers what Bolt's templates do.

## Add the dimensions yourself

The `thumbnail` filter returns only an address, not an `<img>` tag.[^1] The template has to supply `width` and `height`, and Bolt's own theme does not. The listing page of `base-2021`, the default theme of a new project,[^3] prints this:[^2]

```twig
<img src="{{ record|thumbnail(400, 300, fit="crop") }}">
```

The browser learns the height only when the file arrives, and the text below moves. In your copy of the theme, write:

```twig
{% if record|image %}
  <img src="{{ record|thumbnail(400, 300, fit='crop') }}"
       width="400" height="300"
       alt="{{ (record|image).alt|default(record|title) }}">
{% endif %}
```

The theme's CSS sets `height: auto` on images,[^11] so they still shrink on a phone. The browser takes the shape from the two attributes. In a theme of your own, add that rule.

The large picture at the top of a single item is not a cause. It sits in a box with a fixed height.[^8]

## Say crop, or the size is only a maximum

`thumbnail(400, 300)` without `fit` does not promise a picture of 400 by 300. In Bolt 6.1.10, that call makes the picture fit inside the box and keep its own shape. A square original comes out as 300 by 300, and `width="400" height="300"` is then wrong.

The settings file suggests otherwise, because it says `cropping: crop`.[^3] The code never uses that line for this. It reads a setting with another name, `default_cropping`, and only if the address has no third part.[^4] Bolt always puts the quality there,[^5] so `80` is taken as the crop mode. The image library does not know that mode and falls back to `contain`.[^6][^7] We found this by reading the source, not by a test. To check your own site, compare the real size of a thumbnail with the numbers in its address.

Always pass `fit='crop'` when the layout needs an exact size. The result then matches both numbers.[^6]

## Images that must not be cropped

For logos or portraits, take the shape from the original. The `media` filter finds the stored details of an image field, with its width and height:[^1][^10]

```twig
{% set photo = record|image %}
{% set info = photo ? photo|media : null %}
{% if photo %}
  <img src="{{ photo|thumbnail(800, 800) }}"
       {% if info %}width="{{ info.width }}" height="{{ info.height }}"{% endif %}
       alt="{{ photo.alt|default('') }}">
{% endif %}
```

The numbers are those of the original, which is fine: the browser needs the ratio, and CSS sets the size on screen. Limit the width in CSS, or a large original will be stretched to it. Images that were never registered as media have no details, hence the check. We did not run this sample.

`showimage(image, 400, 300)` does print `width` and `height`, but it links the original file, however large.[^1] Use it only for small images.

## Fonts and injected content

`base-2021` loads Source Sans Pro from Google without a `display` setting.[^9] Host the font with the theme and give it a matching fallback, as described under [fonts](doc:concepts/web-performance/font-loading).

An extension can [insert HTML at the top of the body](doc:bolt-cms/setup/add-scripts#with-a-project-extension) on every page. A banner added there by script pushes the whole page down. Give it a fixed place over the page, or reserve its height in the template.
