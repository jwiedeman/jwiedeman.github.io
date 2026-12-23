---
title: "WhatsApp and Apple Messages"
group: "Link previews"
order: 3
summary: "What WhatsApp and Apple's Messages need from a page before they show a link with a picture."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/
    quotes:
      - "must appear within the first 300KB of the HTML"
      - "They should not be empty."
      - "is an absolute URL for an image used as the thumbnail for the link preview"
      - "This image should be under 600KB in size. Image should be 300px or more in width with 4:1 width/height or less aspect ratio."
      - "It is limited to 1 or 2 lines and 80 characters will suffice."
      - "in bold and in at most 2 lines"
      - "reverting to small link previews. However, this should not be relied on."
      - "On behalf of the sender, WhatsApp will crawl this URL"
      - "If a preview does not come up above the composer box after 10 seconds"
      - "WhatsApp crawls the web page via an HTTP GET request."
      - "Some examples of valid `User-Agent` header values: `WhatsApp/2.22.20.72 A`"
      - "header set to the language selected by the recipient, if any"
      - "Note that the language set by the recipient will also be seen by the recipient."
      - "If a preview does not show up in the expected large size, please check the image requirements above are met."
  - url: https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages.md
    quotes:
      - "as gray bubbles with the page title, domain, and small icon belonging to the linked web page"
      - "Images should be at least 900 pixels in width."
      - "Images less than 150 pixels in width may be ignored or presented as icons."
      - "The total size of associated resources (icons, images, and videos, etc) is limited to 10 MB."
      - "Avoid text in preview images."
      - "Clients shouldn't have to change the `User-Agent` header to receive useful metadata."
      - "Icons should be square, at least 108 pixels per side."
      - "use an `apple-touch-icon` instead"
      - "Link previews do not follow `meta` redirects"
      - "These recommendations are guidelines only."
  - url: https://phabricator.wikimedia.org/T295521
    quotes:
      - "Whatsapp which has a 300kb limit on byte size for images"
  - url: https://developers.facebook.com/documentation/sharing/webmasters/images
    quotes:
      - "The size of the image file must not exceed 8 MB."
---

WhatsApp builds its preview from the page's [Open Graph tags](doc:concepts/social-sharing/open-graph), with tighter limits than Facebook. If a link looks right on Facebook but arrives in WhatsApp without a picture, check the weight of the image first: WhatsApp asks for under 600 KB,[^1] and Facebook accepts 8 MB.[^4]

## What WhatsApp asks for

Meta documents these requirements:[^1]

| Item | Requirement |
|---|---|
| `<head>` | Within the first 300 KB of the HTML |
| `og:title`, `og:description`, `og:url` | Present and not empty |
| `og:title` | Shown on at most two lines |
| `og:description` | One or two lines; 80 characters is enough |
| `og:image` | Absolute URL, under 600 KB, at least 300 pixels wide, no wider than 4:1 |

You will still meet the older figure of 300 KB for the image, for example in Wikimedia's bug tracker.[^3] The current documentation says 600 KB. Staying under 300 KB costs little if the picture is a photo saved as JPEG.

A page that misses a requirement may get a small preview, or one built from other tags. Meta says not to rely on that.[^1]

## Test it without sending

Paste the link into a chat and wait. WhatsApp fetches the page on the sender's behalf, and the preview should appear above the message box within 10 seconds.[^1]

- **Nothing appears:** check that the tags are in the HTML the server sends, then the 300 KB position, then the firewall.
- **A small preview appears:** the image breaks one of the rules above.[^1]

Meta's page gives no way to refresh a preview, so to test a change, [use a different URL](doc:concepts/social-sharing/preview-caching).

## Let the crawler through

Requests come as an ordinary `GET` with a `User-Agent` such as `WhatsApp/2.22.20.72 A`, where the final letter stands for Android, iOS or web.[^1] A bot rule that only knows Facebook's crawler will miss it.

The request also carries an `Accept-Language` header, set to the recipient's language if there is one.[^1] A site that redirects or translates by that header can therefore preview in a language other than the one you expected. Give each language its own URL if that matters.

## Apple Messages

Messages shows a gray bubble with the title, domain and a small icon unless the page has Open Graph tags. Apple's guidance differs from WhatsApp's in these ways:[^2]

- The image should be at least 900 pixels wide. Below 150 pixels it may be ignored or shown as an icon.
- Icons, images and video together may total 10 MB.
- Text inside the image is discouraged, because it can become unreadable at small sizes.
- If you have no good image, provide a square `apple-touch-icon` of at least 108 pixels instead.
- Serve the same tags to every `User-Agent`. A site that sends tags only to crawlers it recognizes may leave Messages without them.
- `<meta>` redirects are not followed.

Apple calls these guidelines and says the limits may change. One image of 1200 x 630 pixels under 600 KB satisfies both apps.
