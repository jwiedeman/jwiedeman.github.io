---
title: Layout shift (CLS)
summary: Decap saves an image's path but not its width or height, so the template has to find them. Where uploads are stored decides whether it can.
status: proven
checked: 2026-12-22
sources:
  - url: https://decapcms.org/docs/widgets/image/
    quotes:
      - "The path to the image file will be saved to the field as a string."
      - "allowing image files (jpg, jpeg, webp, gif, png, bmp, tiff, svg) only"
  - url: https://raw.githubusercontent.com/decaporg/decap-cms/main/packages/decap-cms-editor-component-image/src/index.js
    quotes:
      - "toBlock: ({ alt, image, title }) =>"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img
    quotes:
      - "This aspect ratio is used to reserve the space needed to display the image, reducing or even preventing a layout shift"
  - url: https://gohugo.io/content-management/page-resources/
    quotes:
      - "Page resources are files in a page bundle, global resources are files in the assets directory, and remote resources are files on a remote server."
  - url: https://decapcms.org/docs/hugo/
    quotes:
      - "media_folder: static/img"
      - "static files that don't need to be processed by the build commands live in the static/ directory"
  - url: https://decapcms.org/docs/collection-folder/
    quotes:
      - "the following configuration will result in media files being saved in the same directory as the entry, and the image field being populated with the relative path to the image"
  - url: https://gohugo.io/methods/resource/width/
    quotes:
      - "This works with global resources, page resources, and remote resources."
      - "Returns the width of the given image resource."
  - url: https://docs.astro.build/en/guides/images/
    quotes:
      - "Files in the public/ directory are always served or copied into the build folder as-is, with no processing."
      - "Images stored in the public/ folder are never optimized."
      - "infers image dimensions to avoid Cumulative Layout Shift (CLS)"
  - url: https://www.11ty.dev/docs/plugins/image/
    quotes:
      - "Easily add width and height attributes for proper aspect ratio to reduce layout shift."
  - url: https://decapcms.org/docs/configuration-options/
    quotes:
      - "Image transformations apply to JPEG, PNG, and WebP files uploaded directly through Decap CMS."
      - "Decap CMS center-crops the source image to that ratio"
      - "If you provide width without height, Decap CMS calculates the height from aspect_ratio or from the original image ratio."
      - "If an image can't be processed, Decap CMS uploads the original and shows a warning."
  - url: https://github.com/decaporg/decap-cms/releases/tag/decap-cms%403.16.0
    quotes:
      - "Support browser image transformations"
  - url: https://gohugo.io/functions/reflect/isimageresourcewithmeta/
    quotes:
      - "New in v0.157.0"
      - "Use this function before calling the Width, Height, or Meta method on an image resource."
      - "SVG true false false"
order: 4
---

An image field in Decap saves one thing: the path to the file, as text.[^1] An image that an editor puts in the body becomes plain Markdown with a path, alt text and title.[^2] Neither records a width or height. Browsers need those two numbers to [keep space free](doc:concepts/web-performance/cls) before the image arrives,[^3] so your site generator has to read them from the file.

## Store uploads where the generator can read them

Decap's guides put uploads in the static folder, such as `static/img` for Hugo.[^5] Generators copy that folder as it is, without processing it.

**Hugo** finds image sizes only for files in a page's own folder, in `assets/`, or on a remote server.[^4] The simplest fix is to save each upload next to its entry:[^6]

```yaml
collections:
  - name: posts
    label: Posts
    folder: content/posts
    create: true
    path: '{{slug}}/index'
    media_folder: ''
    public_folder: ''
    fields:
      - { label: Title, name: title, widget: string }
      - { label: Cover, name: image, widget: image, required: false }
      - { label: Body, name: body, widget: richtext }
```

The template can then ask the image for its size:[^7]

```go-html-template
{{ with .Params.image }}
  {{ with $.Resources.Get . }}
    {{ if reflect.IsImageResourceWithMeta . }}
      <img src="{{ .RelPermalink }}" width="{{ .Width }}" height="{{ .Height }}" alt="">
    {{ else }}
      <img src="{{ .RelPermalink }}" alt="">
    {{ end }}
  {{ end }}
{{ end }}
```

The check matters because Hugo cannot read a size from an SVG file, and editors can pick one.[^1] It needs Hugo 0.157 or later.[^12] We have not run this template on a live site. Images in the body need the same treatment in a Hugo image render hook.

**Astro** never processes files in `public/`. For images under `src/`, its `<Image />` component fills in the dimensions.[^8]

**Eleventy** has an image plugin that adds width and height when it builds the page.[^9]

Changing the folders affects new uploads only. Move the old files, and correct the paths in old entries, yourself.

## Or make every upload the same shape

Since version 3.16, Decap can resize and crop images in the editor's browser before saving them.[^11] Give a field a fixed width and ratio, and the template can use fixed numbers:

```yaml
- label: Cover
  name: image
  widget: image
  media_processing:
    enabled: true
    width: 1200
    aspect_ratio: 3x2
```

Decap crops from the center, so every cover is then 1200 by 800,[^10] and the template can say `width="1200" height="800"`. It works for JPEG, PNG and WebP files uploaded through Decap. GIF and SVG files, images already in the repository and images that could not be processed keep their own size,[^10] so set `object-fit: cover` in the CSS as well.
