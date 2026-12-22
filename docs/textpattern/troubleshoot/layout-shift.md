---
title: Layout shift (CLS)
summary: Since 4.9.1 the image tags leave out width and height unless you ask for them, and the supplied theme's image form omits them too.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/HISTORY.txt
    quotes:
      - "Changed: (Article)Image tags only output dimensions on demand."
      - "Changes in 4.9.1 (14 Feb 2026)"
  - url: https://docs.textpattern.com/tags/image
    quotes:
      - "The tag outputs the alt, width, and height attributes by default"
      - "Whether to display the full-size (0), custom thumbnail-size (1), or an automatically-sized (2) image"
      - "A width-to-height ratio, specified as two numbers separated by either x, : or ."
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/vendors/Textpattern/Tag/Syntax/Image.php
    quotes:
      - "'height' => '0',"
      - "'width' => '0',"
      - "$width = ($width == '' || $width === true ? (($colPrefix && $thumb_w) ? ${$colPrefix.'w'} : $w) : $width);"
      - "$out .= ' width=\"'.(int) $width.'\"';"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/publish/taghandlers.php
    quotes:
      - "$w = $width === true ? $w : $width;"
      - "$h = $height === true ? $h : $height;"
      - "$w = $width !== '' ? $width : 0;"
      - "($w ? ' width=\"' . (int) $w . '\"' : '') ."
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/setup/themes/four-point-nine/forms/misc/images.txp
    quotes:
      - "<img loading=\"lazy\" itemprop=\"url contentUrl\" src=\"<txp:image_url link='0' />\" alt=\"<txp:image_info type='alt' default='-' />\">"
      - "<meta itemprop=\"width\" content=\"<txp:image_info type=\"w\" />\">"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/vendors/Netcarver/Textile/Parser.php
    quotes:
      - "if (!$this->dimensionless_images && $this->isRelUrl($url)) {"
      - "$location = $this->getDocumentRootDirectory().ltrim($url, '\\/');"
      - "$img->height($size[1])->width($size[0]);"
order: 4
---

Images are the first thing to check, because Textpattern changed how it writes them. [Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the score and the other causes.

## Ask for the dimensions

Up to 4.9.0, `<txp:image />` and `<txp:article_image />` wrote `width` and `height` by themselves. Since 4.9.1, of February 2026, they do so only on demand.[^1] The manual still describes the old behavior.[^2] A template that was stable can therefore start to shift after an update.

Add both attributes without a value, and Textpattern fills in the stored size:[^3][^4]

```html
<txp:article_image width height />
<txp:image id="12" width height />
```

This works for images uploaded to Textpattern and chosen by ID. If the **Article image** field holds a web address, there is no stored size, and `<txp:article_image width height />` prints `width="1" height="1"`.[^4] Give numbers for those.

For a resized image, give the numbers. `thumbnail="2"` makes an automatic thumbnail, and `crop` sets its ratio:[^2]

```html
<txp:image id="12" thumbnail="2" width="800" height="450" crop="16x9" />
```

We read these from the 4.9.3 code and did not run them. Check the page source after the change. Add `img { max-width: 100%; height: auto; }` to the stylesheet so that sized images still shrink on phones.

## Fix the supplied theme

The 4.9 theme prints article images through a form named `images`. It writes a plain `<img>` with no dimensions, and puts the size in `<meta>` elements,[^5] which reserve no space. Open **Presentation > Forms > images** and add the size to both `<img>` elements:

```html
<img width="<txp:image_info type="w" />" height="<txp:image_info type="h" />"
  itemprop="url contentUrl" src="<txp:image_url link='0' />"
  alt="<txp:image_info type='alt' default='-' />">
```

This version also drops `loading="lazy"`, which [delays the main image](doc:textpattern/troubleshoot/slow-loading#stop-lazy-loading-the-article-image).

## Images inside article text

Textile adds dimensions to an image only if its address is relative and it finds the file under the web server's document root.[^6] A full `https://` address gets none, so images on a CDN or another domain shift. Use a relative address, or write the `<img>` in HTML with its size.
