---
title: Layout shift (CLS)
summary: ProcessWire prints no image height unless you ask for it. That is true of the image render() method and of pictures inserted in the text editor.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/core/Pageimage.php
    quotes:
      - "$markup = \"<img src='{url}' alt='{alt}' />\";"
      - "'width', 'height', 'hidpiWidth', 'hidpiHeight',"
      - '@property-read int $height Height of image, in pixels.'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/Inputfield/InputfieldTinyMCE/plugins/pwimage.js
    quotes:
      - "if(width > 0 && $img.attr('data-nosize') != '1') $insertElement.attr('width', width);"
      - "var $insertElement = $('<img />').attr('src', src).attr('alt', alt);"
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/Inputfield/InputfieldCKEditor/plugins/pwimage/plugin.js
    quotes:
      - "if(width > 0 && $img.attr('data-nosize') != '1') $insertHTML.attr('width', width);"
  - url: https://processwire.com/docs/start/templates/
    quotes:
      - "ProcessWire's core framework never outputs markup"
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric. ProcessWire has no themes that could cause it: the HTML comes from your own template files.[^4] Two of its features do write image tags for you, and both leave out the height.

## Images printed with render()

`$image->render()` prints only an address and an alt text.[^1] The browser cannot reserve room, so the text jumps when the picture arrives. Give it markup with the size included:

```php
<?= $image->render("<img src='{url}' alt='{alt}' width='{width}' height='{height}'>", ['width' => 800]) ?>
```

`{width}` and `{height}` are filled in with the size of the resized file.[^1] If you write the tag yourself, use `$img->width` and `$img->height` from the same resized image, not from the original.

Then let images shrink on small screens without being stretched:

```css
img { max-width: 100%; height: auto; }
```

## Images inside text

When an editor inserts a picture, both text editors that come with ProcessWire write a `width` but no `height`: TinyMCE[^2] and the older CKEditor.[^3] A width alone does not tell the browser how tall the picture is, so every picture in an article can push the text down.

Add the height when the page is printed. This goes in the template file in place of `<?= $page->body ?>`. We have not run it against a live site, so try it on a copy first.

```php
<?php
echo preg_replace_callback('/<img\b[^>]*>/i', function($m) use($config) {
  $tag = $m[0];
  if(preg_match('/\sheight=/i', $tag)) return $tag;
  if(!preg_match('/\ssrc="([^"?]+)/i', $tag, $src)) return $tag;
  if(strpos($src[1], $config->urls->files) !== 0) return $tag;
  $size = @getimagesize($config->paths->files . substr($src[1], strlen($config->urls->files)));
  if(!$size) return $tag;
  $width = preg_match('/\swidth="(\d+)"/i', $tag, $w) ? (int) $w[1] : $size[0];
  $height = round($width * $size[1] / $size[0]);
  $add = isset($w[1]) ? " height=\"$height\"" : " width=\"$width\" height=\"$height\"";
  return '<img' . $add . substr($tag, 4);
}, $page->body);
```

It works out the height from the file on disk and leaves pictures from other sites alone. It reads each file on every visit, so use it with the [page cache](doc:processwire/troubleshoot/slow-loading#cache-whole-pages).

## Everything else

Embedded videos, cookie banners and web fonts shift a ProcessWire page as they do any other. The [concept page](doc:concepts/web-performance/cls) and the page on [web fonts](doc:concepts/web-performance/font-loading) have the fixes.
