---
title: "Image sizes"
group: "Link previews"
order: 5
summary: "One share image that works on every network, the published limits behind it, and where a second image causes trouble."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/documentation/sharing/webmasters/images
    quotes:
      - "The minimum allowed image dimension is 200 x 200 pixels."
      - "The size of the image file must not exceed 8 MB."
      - "Use images that are at least 1200 x 630 pixels for the best display on high resolution devices."
      - "If your image is smaller than 600 x 315 px, it will still display in the link page post, but the size will be much smaller."
      - "Try to keep your images as close to 1.91:1 aspect ratio as possible to display the full image in Feed without any cropping."
      - "The crawler has to see an image at least once before it can be rendered."
      - "so that it can render the image immediately without having to asynchronously download and process it"
  - url: https://www.linkedin.com/help/linkedin/answer/a521928
    quotes:
      - "Minimum image dimensions: 1200 (w) x 627 (h) pixels"
      - "Max file size: 5 MB"
      - "Recommended ratio: 1.91:1"
      - "Images less than 401 pixels wide display as a thumbnail image."
  - url: https://arquivo.pt/noFrame/replay/20240809102239/https://developer.x.com/en/docs/twitter-for-websites/cards/overview/summary-card-with-large-image
    quotes:
      - "Images for this Card support an aspect ratio of 2:1 with minimum dimensions of 300x157 or maximum of 4096x4096 pixels."
      - "Images must be less than 5MB in size. JPG, PNG, WEBP and GIF formats are supported."
  - url: https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/
    quotes:
      - "This image should be under 600KB in size. Image should be 300px or more in width with 4:1 width/height or less aspect ratio."
  - url: https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages.md
    quotes:
      - "Images should be at least 900 pixels in width."
      - "is limited to 10 MB"
      - "Avoid text in preview images."
  - url: https://docs.discord.com/developers/link-previews/overview.md
    quotes:
      - "Supported formats are `.png`, `.gif`, `.jpg`, `.jpeg`, `.webp`, and `.avif`."
      - "Without them, Discord fetches the image to measure it."
      - "Two or more `og:image` tags produce a gallery. At most 4 images are shown."
      - "They are not read for `og:image:url`, `og:image:secure_url`, or `twitter:image:src`"
  - url: https://help.pinterest.com/en/business/article/pinterest-product-specs
    quotes:
      - "We recommend using a 2:3 aspect ratio, or 1000 x 1500 pixels."
      - "might get cut off in people's feeds"
  - url: https://developers.facebook.com/documentation/sharing/webmasters
    quotes:
      - "MIME type of the image. One of `image/jpeg`, `image/gif` or `image/png`"
  - url: https://developers.facebook.com/documentation/sharing/webmasters/faq
    quotes:
      - "we try to center the image around faces that we can detect"
      - "Images smaller than 600 x 315 pixels but larger than 200 x 200 pixels will be rendered with a small, square image."
  - url: https://api.slack.com/robots
    quotes:
      - "we will fetch that file as well to check validity and extract other metadata"
---

Make one image of 1200 x 630 pixels, save it as JPEG or PNG under 600 KB, and use it everywhere. It is inside every size and weight limit in the table below. Only its shape differs slightly from the 2:1 that X asks for. The size comes from Facebook and LinkedIn, the weight from WhatsApp.

## Published limits

| Network | Size | Shape | File |
|---|---|---|---|
| Facebook[^1] | 1200 x 630 advised, 200 x 200 minimum | 1.91:1 | 8 MB |
| LinkedIn[^2] | 1200 x 627 minimum | 1.91:1 | 5 MB |
| X, large card[^3] | 300 x 157 to 4096 x 4096 | 2:1 | 5 MB; JPG, PNG, WEBP, GIF |
| WhatsApp[^4] | 300 wide minimum | No wider than 4:1 | 600 KB |
| Apple Messages[^5] | 900 wide advised | Not stated | 10 MB for all resources together |
| Discord[^6] | Not stated | Not stated | PNG, GIF, JPG, WEBP, AVIF |

X's row comes from an archived copy, because [X has removed its card documentation](doc:concepts/social-sharing/twitter-cards). Slack says it fetches the image to check that it is valid, but gives no size limits.[^10]

JPEG and PNG are the safe formats. Facebook's list of `og:image:type` values has only JPEG, GIF and PNG,[^8] so a site that converts every image to WebP or AVIF should leave this one alone.

## What happens below the limit

Facebook and LinkedIn shrink a small image instead of dropping it. Facebook shows anything under 600 x 315 as a small square, down to its 200 x 200 minimum,[^9] and LinkedIn shows a thumbnail below 401 pixels wide.[^2] If your previews look like this, check whether the template puts a logo or a thumbnail in `og:image`.

## Cropping

A 1.91:1 image loses about 15 pixels at the top and the bottom if X trims it to 2:1. Facebook shows it whole.[^1] It crops other shapes, and tries to center on faces it detects.[^9] Keep logos and words away from the edges.

Better, keep words out altogether. Apple advises against text in preview images because the display size varies.[^5] The title has its own tag.

## State the width and height

The first person to share a new page on Facebook may see no picture, because Facebook has not fetched the image yet. `og:image:width` and `og:image:height` let Facebook draw it at once.[^1] Discord otherwise has to download the image to measure it. It reads the dimensions only when they follow a plain `og:image` or `twitter:image` tag, not `og:image:url` or `og:image:secure_url`.[^6]

## Do not add a second image for Pinterest

Pinterest recommends 2:3 for Pins, or 1000 x 1500 pixels.[^7] Adding a tall picture as a second `og:image` changes other previews: Discord turns two or more into a gallery.[^6] Put the tall image in the page itself, where people can save it, and keep one `og:image`.

For the pictures inside the page, see [Images](doc:concepts/web-performance/image-optimization).
