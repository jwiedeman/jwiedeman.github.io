---
title: Layout shift
summary: Cosmic leaves image dimensions out of normal object responses. Ask for width and height, or set the shape yourself.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.cosmicjs.com/docs/api/objects
    quotes:
      - "This is handy for getting media size, dimensions, alt text, metadata, etc."
      - "Available only on the Cosmic JavaScript SDK."
      - ".options({ media: { props: 'alt_text,width,height' } })"
  - url: https://www.cosmicjs.com/docs/api/media
    quotes:
      - "Image width in pixels. Available for images only."
      - "Image height in pixels. Available for images only."
  - url: https://raw.githubusercontent.com/cosmicjs/cosmic-sdk-js/main/src/utils/addFullMedia.ts
    quotes:
      - "return Promise.all(response.map((item) => processItem(item)));"
      - "name: { $in: filenames },"
  - url: https://docs.imgix.com/apis/rendering/size/fit
    quotes:
      - "Resizes the image to fit within the width and height boundaries without cropping or distorting the image."
      - "The default value is clip."
  - url: https://www.cosmicjs.com/docs/api/rich-text
    quotes:
      - "It stores markdown prose interleaved with {{shortcode}} tokens"
      - "you provide a React component per Object type"
order: 4
---

The shift comes from your front end, but Cosmic has a part in one common cause: an image field in an object gives you addresses and no size, unless you ask.[^1] Without a width and height, the browser cannot save space for the picture. [CLS](doc:concepts/web-performance/cls) covers the causes that are the same everywhere, such as fonts and banners.

## Ask for the dimensions

Cosmic stores the width and height of every image.[^2] The JavaScript SDK adds them to the response when you ask. The REST API has no such option.[^1]

```js
const { object: post } = await cosmic.objects
  .findOne({ type: 'posts', slug: 'hello-world' })
  .props(['title', 'slug', 'metadata'])
  .options({ media: { props: 'alt_text,width,height' } });

const image = post.metadata.image;
// image.imgix_url, image.width, image.height, image.alt_text
```

Put both numbers on the `<img>` tag and let CSS scale it with `height: auto`. The numbers describe the original file. That is fine after a resize by width alone, because the shape stays the same.

If you call the REST API directly, query the media endpoint for the file names and match the results yourself. The SDK does the same thing behind the scenes.[^3]

## Lists of cards

On a list, the SDK makes one extra request for each object that has media.[^3] For cards, it is cheaper to pick one shape and crop everything to it:

```html
<img src="https://imgix.cosmicjs.com/FILE_NAME.jpg?w=600&h=400&fit=crop&auto=format,compress"
     width="600" height="400" alt="">
```

Keep `fit=crop`. The default, `clip`, fits the image inside the box without cropping,[^4] so a tall photo comes back narrower than 600 pixels and the numbers on the tag are wrong.

## Images and embeds inside rich text

A rich text field is markdown with block tokens,[^5] and a markdown image has no place for a width or height. If editors put pictures in the text, set a size when you render them, or give editors a media field or an embedded object instead. For an embedded object you supply the component that draws it,[^5] so you control the space it takes.

## Content that loads late

If the page fetches from Cosmic in the browser, everything below the placeholder moves when the answer arrives. Fetch on the server or at build time, as described under [slow loading](doc:cosmic/troubleshoot/slow-loading).
