---
title: "X (Twitter) cards"
group: "Link previews"
order: 2
summary: "Which twitter: tags are still worth adding, what X falls back to, and what can be relied on now that X has removed the documentation."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.x.com/en/docs/twitter-for-websites/cards/overview/markup
    quotes:
      - "Build, analyze, and innovate with X's real-time global data."
  - url: https://docs.x.com/x-for-websites/post-button/overview
    quotes:
      - "A Card may appear for a shared URL."
  - url: https://arquivo.pt/noFrame/replay/20240809102333/https://developer.x.com/en/docs/twitter-for-websites/cards/overview/markup
    quotes:
      - "If an og:type, og:title and og:description exist in the markup but twitter:card is absent, then a summary card may be rendered."
      - "Title of content (max 70 characters)"
      - "Description of content (maximum 200 characters)"
      - "Images must be less than 5MB in size. JPG, PNG, WEBP and GIF formats are supported. Only the first frame of an animated GIF will be used. SVG is not supported."
      - "Maximum 420 characters."
      - "og:image:alt"
  - url: https://arquivo.pt/noFrame/replay/20240809194310/https://developer.x.com/en/docs/twitter-for-websites/cards/guides/getting-started
    quotes:
      - "The card type, which will be one of \"summary\", \"summary_large_image\", \"app\", or \"player\"."
      - "it first checks for the Twitter-specific property, and if not present, falls back to the supported Open Graph property"
      - "Twitter's parser will fall back to using property and content"
      - "If a page with card markup is blocked, no card will be shown."
      - "If more than one twitter:card value exists in the page, the \"last\" one in sequence will take priority."
      - "Images or media attached to Tweets will have precedence over any card attached to a URL."
      - "@username for the website used in the card footer."
      - "@username for the content creator / author."
  - url: https://arquivo.pt/noFrame/replay/20240809102239/https://developer.x.com/en/docs/twitter-for-websites/cards/overview/summary-card-with-large-image
    quotes:
      - "features a large, full-width prominent image alongside a tweet"
      - "aspect ratio of 2:1 with minimum dimensions of 300x157 or maximum of 4096x4096 pixels"
      - "iOS, Android: Not displayed"
      - "Photo Cards were deprecated and mapped to Summary Cards with Large Image."
      - "Gallery Cards were deprecated and mapped to Summary Cards with Large Image."
  - url: https://techcrunch.com/2024/01/03/x-briefly-brought-back-headlines-to-link-previews-but-theyre-gone-again
    quotes:
      - "Musk first talked about removing headlines from URL preview cards in August"
      - "In October, the social network implemented the change."
      - "is showing headlines on link preview images again on the web"
      - "showing the title in tiny text on top of the image of the URL card"
  - url: https://gihyo.jp/article/2022/08/twitter-card-validator-preview-removal
    quotes:
      - "Card Validatorからプレビュー機能を削除したことを告知した"
      - "投稿前に現在の表示を確認することを勧めている"
  - url: https://arquivo.pt/noFrame/replay/20231125005627/https://developer.twitter.com/en/docs/twitter-for-websites/cards/guides/troubleshooting-cards
    quotes:
      - "The most common cause is that the image specified via the twitter:image tag is not publicly accessible on the web."
      - "Twitter uses the User-Agent of Twitterbot"
---

If a page already has [Open Graph tags](doc:concepts/social-sharing/open-graph), X needs one more line to show a large image:

```html
<meta name="twitter:card" content="summary_large_image" />
```

X has taken its card documentation offline. The old addresses now open the front page of its developer site,[^1] although a page about the Post button still says a card may appear for a shared link.[^2] The details below come from copies archived in 2023 and 2024. Treat them as the last published rules, not a current promise.

## What X reads

The parser looks for a `twitter:` tag first and uses the matching Open Graph tag if there is none. It also accepts `property` in place of `name`.[^4] The table shows the limits.[^3]

| Tag | Falls back to | Limit |
|---|---|---|
| `twitter:card` | If missing, a small `summary` card may appear when `og:type`, `og:title` and `og:description` exist | |
| `twitter:title` | `og:title` | 70 characters |
| `twitter:description` | `og:description` | 200 characters |
| `twitter:image` | `og:image` | Under 5 MB; JPG, PNG, WEBP or GIF, no SVG, first frame only for animations |
| `twitter:image:alt` | `og:image:alt` | 420 characters |

Repeat a value in `twitter:` form only when X should get something different. Two copies of the same title are two things to forget to update.

`twitter:site` and `twitter:creator` name the accounts of the website and the author.[^4] They have no Open Graph equivalent.[^3]

## Card types

There were four: `summary`, `summary_large_image`, `app` and `player`.[^4] For articles and products, choose the large image. Its image should be 2:1, from 300 x 157 up to 4096 x 4096 pixels.[^5] An ordinary 1.91:1 share image is close enough, as [Image sizes](doc:concepts/social-sharing/image-dimensions) explains.

Old templates may still ask for `photo` or `gallery`. X retired both and mapped them to the large image card.[^5]

## The headline may not be visible

X removed headlines from link cards in October 2023. In January 2024 they came back on the web as small text laid over the image, according to TechCrunch.[^6] X's last published reference said that the iOS and Android apps do not show the description.[^5] So the image and the post's own words have to make sense without the title. We found no later statement from X about the layout.

## Preview before posting

Twitter removed the preview from its Card Validator in August 2022 and told developers to paste the link into the post composer instead, the Japanese publisher Gihyo reported.[^7] Do that, look at the card, and discard the draft.

If no card appears:

1. Check that robots.txt and the firewall let `Twitterbot` in. A blocked page gets no card.[^4]
2. Open the image address in a private window. An image that is not public was the most common cause of a missing picture.[^8]
3. Look for a second `twitter:card` tag. The last one on the page wins.[^4]
4. Remove any photo attached to the post. Attached media takes precedence over a card.[^4]
5. If the card is only out of date, see [Stale previews](doc:concepts/social-sharing/preview-caching).
