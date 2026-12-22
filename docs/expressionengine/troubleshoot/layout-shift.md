---
title: Layout shift (CLS)
summary: "A file field prints only an address, so images have no size unless the template asks for it. Use the field as a tag pair and print its width and height."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.expressionengine.com/latest/fieldtypes/file.html
    quotes:
      - "In its most basic form, a File field can be used as a single tag that simply outputs the URL of the file"
      - "The width of the image (in pixels) if applicable."
      - "{width:small}"
      - "In this case the filename will be used to create the alt parameter."
      - "{news_image wrap=\"image\"}"
      - "processed image width"
      - "Keep image ratio (yes/no)"
      - "The title assigned to the file."
      - '<img src="{url}" width="{width}" height="{height}" />'
  - url: https://docs.expressionengine.com/latest/control-panel/file-manager/upload-directories.html
    quotes:
      - "Setting both the height and the width to 200 would result in an image that is no higher or wider than 200 pixels."
      - "The resize type will determine whether the image is constrained (resized) or cropped to the specified dimensions."
      - "Constrain or Crop"
  - url: https://docs.expressionengine.com/latest/fieldtypes/rte.html
    quotes:
      - "The width of the image, whether it was specified in the style or width HTML attributes"
      - "everything but the images will be removed from the content"
  - url: https://docs.expressionengine.com/latest/advanced-usage/front-end/frontend.html
    quotes:
      - "By default, edit links are added into the HTML right before where the field tag is called"
      - "Users must be: a) logged-in on the front-end of the site"
order: 4
---

ExpressionEngine adds no markup to your design, so layout shift comes from the templates. The usual cause is an image without a size. [Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the measurement and the causes that every site shares, such as fonts and ads.

## Print the size with the image

Used as a single tag, a file field gives only the address of the file.[^1] Templates written that way look like this and shift:

```html
<img src="{news_image}" alt="{title}">
```

Use the field as a tag pair, which also knows the dimensions:[^1]

```html
{news_image}
  <img src="{url}" width="{width}" height="{height}" alt="{title}">
{/news_image}
```

Inside the pair, `{title}` is the title of the file and not of the entry.[^1] Check that editors give files a useful one.

Then let the image scale without losing its shape:

```css
img { max-width: 100%; height: auto; }
```

The shortcut `{news_image wrap="image"}` does not help. It writes an image tag with no size, and uses the file name as the alternative text.[^1]

## Match the size to the version you show

If the upload directory makes smaller versions, ask for the size of the same version. With one called `small`:[^1]

```html
{news_image}
  <img src="{url:small}" width="{width:small}" height="{height:small}" alt="{title}">
{/news_image}
```

Mixing `{url:small}` with a plain `{width}` gives the numbers of the original. If the version is cropped, the browser reserves the wrong shape.

## Do not type the numbers yourself

`{news_image:resize width="400" height="300"}` does not promise a 400 by 300 image. It keeps the original proportions by default, so a tall photo comes out narrower. Use it as a pair and print the real result:[^1]

```html
{news_image:resize width="400" height="300"}
  <img src="{url}" width="{width}" height="{height}" alt="">
{/news_image:resize}
```

For a grid of cards you want one shape for all. In the upload directory's settings, choose **crop** and not **constrain**. Constrain only guarantees that an image is no larger than the numbers you enter.[^2]

## Images inside rich text

The template cannot add a size to an image that an author placed in a rich text field. ExpressionEngine reads width and height from whatever the author's HTML contains.[^3] Look at the page source for `<img` tags without them. Fix the entries, or move important images into a file field.

## Shifts that only staff see

Front-end editing adds an edit icon before each field for logged-in users who may edit it.[^4] The icons push content around, and visitors never see them. Measure in a private window.

The samples follow the documentation. Replace `news_image` with the short name of your field.
