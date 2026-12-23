---
title: "Layout shift (CLS)"
summary: "Image fields print no width or height unless the template adds them, and fonts linked with relative addresses fail in generated stylesheets."
status: proven
checked: 2026-12-22
applies_to: CMS Made Simple 2.2
sources:
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/internal/class.CMS_Content_Block.php
    quotes:
      - "$out = \"<img src=\\\"$img\\\"\";"
      - "foreach( $tagparms as $key => $val ) {\n                        $out .= \" $key=\\\"$val\\\"\";"
      - "$val = trim($val);\n                        if( !$val ) continue;"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/plugins/function.page_image.php
    quotes:
      - "$out = \"<img src=\\\"$val\\\"\";"
      - "if( !isset($params['alt']) ) $params['alt'] = $orig_val;"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/lang/tags/en_US.php
    quotes:
      - "This plugin is deprecated and will be removed from the core at a later date."
      - "Width of the image within the page. Defaults to true size."
      - "Therefore any images, or other tags that require a url should use the [[root_url]] tag to force it to be an absolute url."
      - "The smarty delimiters have been changed from the CMSMS standard { and } to [[ and ]]"
      - "Because the cached files are generated in the tmp/cache directory of the CMSMS installation, the CSS relative working directory is not the root of the website."
      - "Optionally output a full image tag, if the property value is not empty."
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/modules/News/templates/orig_summary_template.tpl
    quotes:
      - "<img src=\"{$entry->file_location}/{$field->value}\"/>"
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - "Always include width and height size attributes on your images and video elements. Alternatively, reserve the required space with CSS aspect-ratio or similar."
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/plugins/function.image.php
    quotes:
      - "$size = @getimagesize($gCms->config['image_uploads_path'].'/'.$params['src']);"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/plugins/function.cms_stylesheet.php
    quotes:
      - "$stylesheet = '<!-- cms_stylesheet error: '.$e->GetMessage().' -->';"
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric and how to find which element moves. In CMS Made Simple, start with the image tags, because none of the current ones adds a size.

## Image tags print no size

A browser needs `width` and `height` on an image, or a CSS `aspect-ratio`, to keep its place free while it loads.[^5]

| Tag | Prints a size? |
|---|---|
| `{content_image block='...'}` | Only what you add to the tag[^1] |
| `{page_image tag=true}` | Only what you add to the tag[^2] |
| `{image src='...'}` | Yes, it measures the file,[^6] but the tag is deprecated[^3] |
| An image field in the News sample template | No[^4] |

If every image in a field has the same shape, put that shape in the template. Both tags pass extra attributes to the `<img>`:[^1][^2]

```smarty
{content_image block='hero' width='1600' height='900' class='hero' alt='Our workshop'}
```

```css
.hero { width: 100%; height: auto; }
```

Give the image a real description. `{content_image}` drops attributes with an empty value, so `alt=''` never reaches the page.[^1]

If editors choose images of different shapes, reserve a box of one shape and let the image fill it. The braces in a stylesheet need no `{literal}`, because Smarty uses `[[` and `]]` there:[^3]

```css
.news-image { aspect-ratio: 16 / 9; width: 100%; object-fit: cover; }
```

For News, copy the summary template in Design Manager and add a class like this one to the `<img>`.

Images inside the page text are up to the editor. Search the page source for `<img` tags without a width, and ask editors to leave the size fields filled in.

## Fonts that never arrive

Stylesheets from Design Manager are written to `tmp/cache`, so a relative address in them starts from that folder and not from the site root. The same rule that breaks a background image breaks a font: the file returns 404 and the text stays in the fallback font. Use `[[root_url]]`:[^3]

```css
@font-face {
  font-family: "Example";
  src: url("[[root_url]]/uploads/fonts/example.woff2") format("woff2");
  font-display: swap;
}
```

With the address fixed, the font does load, and the swap itself can move text. [Font loading](doc:concepts/web-performance/font-loading) explains how to match the fallback.

## The whole page appears unstyled

If a page has no working stylesheet, look for `cms_stylesheet error` in its source. The tag prints the reason there as a comment, such as a design with no stylesheets attached, and shows nothing to the visitor.[^7]
