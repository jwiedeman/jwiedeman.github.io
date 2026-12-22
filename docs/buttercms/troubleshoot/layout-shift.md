---
title: Layout shift (CLS)
summary: The ButterCMS API gives you an image's address but not its size. Ask the image CDN for the width and height, or crop to a size you choose.
status: proven
checked: 2026-12-22
sources:
  - url: https://buttercms.com/docs/core-concepts/field-types/media-field
    quotes:
      - "without alt text: string (URL to asset in Media Library CDN)"
      - "with alt text: object with two key-value pairs: url and alt"
  - url: https://www.filestack.com/docs/api/processing/
    quotes:
      - "You can use the imagesize task to get information about the width and height of the given image"
  - url: https://buttercms.com/docs/api/image-api/image-transformations
    quotes:
      - "ButterCMS integrates with Filestack to provide powerful image transformation capabilities through URL parameters."
      - "Resize and crop to exact dimensions"
      - "Stretch to exact dimensions (may distort)"
  - url: https://buttercms.com/docs/create-content/creating-editing-content/fields-basics/wysiwyg-editor
    quotes:
      - "Paste the video URL (YouTube or Vimeo)."
      - "Copy the tweet embed code from Twitter."
  - url: https://buttercms.com/docs/build-your-app/rendering-complex-field-types/embedding-forms
    quotes:
      - "style={{ minHeight: form_height || 500 }}"
order: 4
---

A media field in ButterCMS returns only the image's URL, or the URL and alt text if you ask for it.[^1] There is no width or height, so a simple template prints an `<img>` without them, and the text below jumps when the picture loads. [CLS](doc:concepts/web-performance/cls) explains how to find which element moved.

## Crop to a size you choose

This is the simplest fix where the design has a fixed shape, such as a card or a banner. With `fit:crop` the image comes back at exactly the size you ask for,[^3] so you know what to write in the tag:

```html
<img
  src="https://cdn.buttercms.com/resize=width:800,height:450,fit:crop/FILE_ID"
  width="800" height="450" alt="..."
  style="width: 100%; height: auto"
>
```

A smaller original is enlarged to fit: a 423-pixel test image that we requested at 800 by 450 came back at 800 by 450. Avoid `fit:scale`, which can distort the picture.[^3]

## Ask for the real size

When the picture must keep its own shape, look the size up. Butter's image URLs are processed by Filestack,[^3] which has an `imagesize` task that returns the width and height as JSON.[^2] Butter's documentation does not mention it, but it worked on `cdn.buttercms.com` when we tried it on 22 December 2026:

```js
async function imageSize(url) {
  const id = url.split('/').pop();
  const res = await fetch(`https://cdn.buttercms.com/imagesize/${id}`);
  if (!res.ok) return null;
  return res.json(); // { height: 600, width: 1440 }
}
```

Call it on the server or during the build, and store the answer with the page. In the browser it would arrive too late to help. Because Butter does not document it, handle `null`: fall back to a CSS `aspect-ratio` on the container.

## Images and embeds inside rich text

Rich text arrives as finished HTML. Look at the `<img>` tags in the `body` field of a real post. If they have no width and height, add them on the server with the function above before you print the HTML.

Editors can also insert YouTube and Vimeo videos, and paste a tweet's embed code.[^4] A tweet grows after its script runs, so give its container a `min-height` in your CSS. For videos, `aspect-ratio: 16 / 9` on the iframe is enough.

Embedded forms do the same. If you use a component for them, give it a number field for the height, as Butter's own example does. That example reserves 500 pixels when the field is empty.[^5]

## Sections that arrive late

If the browser fetches a page's sections from the API, the footer is drawn first and then pushed down. Fetch on the server so that the sections are in the first HTML. The same change [makes the page faster](doc:buttercms/troubleshoot/slow-loading#fetch-on-the-server-and-ask-for-less).
