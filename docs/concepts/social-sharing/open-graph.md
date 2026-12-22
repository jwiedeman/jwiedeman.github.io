---
title: "Open Graph tags"
group: "Link previews"
order: 1
terms: ["Open Graph"]
summary: "The meta tags that set the title, text and image of a shared link, and the reasons a network ignores them."
status: proven
checked: 2026-12-22
sources:
  - url: https://ogp.me/
    quotes:
      - "The four required properties for every page are"
      - "The canonical URL of your object that will be used as its permanent ID in the graph"
      - "A one to two sentence description of your object."
      - "If the page specifies an og:image it should specify og:image:alt."
      - "The first tag (from top to bottom) is given preference during conflicts."
      - "Put structured properties after you declare their root tag."
      - "Any non-marked up webpage should be treated as og:type website."
      - "The Open Graph protocol was originally created at Facebook"
      - "These are globally defined objects that just don't fit into a vertical"
  - url: https://developers.facebook.com/documentation/sharing/webmasters
    quotes:
      - "uses internal heuristics to make a best guess about the title, description, and preview image for your content"
      - "The title of your article without any branding such as your site name."
      - "This should be the undecorated URL, without session variables, user identifying parameters, or counters."
  - url: https://www.linkedin.com/help/linkedin/answer/a521928
    quotes:
      - "Below are the og: tags that must exist and their correct format"
      - "<meta property='og:description' content='Description that will show in the preview'/>"
  - url: https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/
    quotes:
      - "mark-ups must be inside the"
      - "They should not be empty."
      - "must appear within the first 300KB of the HTML"
  - url: https://api.slack.com/robots
    quotes:
      - "Specifically, we are looking for oEmbed and Twitter Card / Open Graph tags."
      - "We do not currently honor robots.txt files."
      - "Slackbot-LinkExpanding 1.0"
  - url: https://docs.discord.com/developers/link-previews/overview.md
    quotes:
      - "No code is executed, so tags added by a client-side script after load are never seen."
      - "`player`, `summary_large_image`, and `photo` change the layout."
      - "you'll see text with a small image"
      - "At most 50 MB of data returned."
      - "must finish within 10 seconds"
      - "Two or more `og:image` tags produce a gallery."
      - "The response must be a 2xx."
  - url: https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages.md
    quotes:
      - "nor run JavaScript; metadata must be available directly on the linked page."
      - "The main resource located at the previewed link is limited to 1 MB."
      - "Use `og:site_name` for the site name instead."
  - url: https://nextjs.org/docs/app/api-reference/functions/generate-metadata
    quotes:
      - "For HTML-limited bots that can't execute JavaScript (e.g. facebookexternalhit)"
  - url: https://developers.facebook.com/documentation/sharing/webmasters/web-crawlers
    quotes:
      - "Any Open Graph properties need to be listed before the first 1 MB of your website or app, or it will be cutoff."
      - "within a few seconds or Facebook will be unable to display the content"
      - "might bypass robots.txt when performing security or integrity checks"
      - "facebookexternalhit/1.1"
  - url: https://arquivo.pt/noFrame/replay/20231125005627/https://developer.twitter.com/en/docs/twitter-for-websites/cards/guides/troubleshooting-cards
    quotes:
      - "Twitter's crawler has a limit of 2 MB for page responses."
      - "Twitterbot implements Google's robots.txt specification."
  - url: https://developers.facebook.com/documentation/sharing/webmasters/faq
    quotes:
      - "All URLs must be absolute as they represent the canonical location of a resource"
  - url: https://developers.facebook.com/documentation/sharing/webmasters/getting-started/versioned-link
    quotes:
      - "All links that specify the same canonical URL are treated as the same resource"
      - "The sharing details that Facebook uses are the ones at the final link in the redirect chain."
---

Open Graph tags are `<meta>` elements in the page's `<head>` that tell a network which title, text and image to show when someone shares the link. The protocol came from Facebook, and it requires four properties on every page: `og:title`, `og:type`, `og:image` and `og:url`.[^1] Without tags, Facebook guesses from the page.[^2]

## The set to ship

The protocol treats `og:description` as optional,[^1] but LinkedIn lists it among the tags that must exist,[^3] and WhatsApp wants the title, description and URL present and not empty.[^4] So ship five, plus the image details:

```html
<meta property="og:title" content="How to repair a bicycle tube" />
<meta property="og:description" content="Find the hole, patch it and refit the tire in 15 minutes." />
<meta property="og:type" content="article" />
<meta property="og:url" content="https://example.com/repair-tube" />
<meta property="og:image" content="https://example.com/img/repair-tube-1200x630.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Hands pressing a patch onto a bicycle tube" />
<meta property="og:site_name" content="Example Cycles" />
<meta name="twitter:card" content="summary_large_image" />
```

- **Title:** leave the site name out.[^2] Apple gives the same advice and points to `og:site_name` for the brand.[^7]
- **Type:** a page without markup counts as `website`.[^1] Use `article` for posts. Shops use `product`, which is not among the types the protocol defines[^1] but is what [Pinterest reads](doc:concepts/social-sharing/pinterest-rich-pins).
- **Image:** put width, height and alt text after the `og:image` they describe.[^1] [Image sizes](doc:concepts/social-sharing/image-dimensions) has the numbers.
- **`twitter:card`:** not only for X. Discord shows a small image unless this tag asks for the large layout.[^6]

## `og:url` can replace your tags with another page's

Facebook treats every link with the same `og:url` as one resource, sharing one title, image and set of counts. If `og:url` points at a different page, Facebook follows it and uses the details it finds there.[^12] A template that puts the home page's address in `og:url` therefore gives every article the home page's preview. Use the page's own address without session or tracking parameters.[^2]

## Why the tags are there but the preview is not

**They are added by JavaScript.** Discord runs no code,[^6] Apple's Messages does not run JavaScript,[^7] and the Next.js documentation lists Facebook's crawler among the bots that cannot.[^8] Tags set by a client-side script or a tag manager show up in your browser's inspector, but these crawlers never see them. They have to be in the HTML the server sends.

**They come too late in the page, or the page is too big or slow.** Large inline styles and scripts above the tags push them past the limit.

| Reader | Documented limit |
|---|---|
| WhatsApp | The `<head>` must fall within the first 300 KB of HTML[^4] |
| Facebook | Tags before the first 1 MB, content served within a few seconds[^9] |
| Apple Messages | Page of 1 MB[^7] |
| X | Page of 2 MB, in documentation X has since taken down[^10] |
| Discord | 50 MB, and 10 seconds for the whole fetch including images[^6] |

**The crawler is blocked.** Behind a login, a firewall challenge or a staging password, the crawler gets an error or the wrong page. Discord needs a 2xx response.[^6] Robots.txt works differently in each. X obeyed it in the last documentation we could find,[^10] Slack ignores it,[^5] and Facebook says it may bypass it for security checks.[^9] If a firewall is the cause, allow `facebookexternalhit`,[^9] `Slackbot-LinkExpanding`[^5] and the others you care about.

**The addresses are relative.** Facebook requires absolute URLs for `og:url` and `og:image`.[^11]

**There are two sets.** A theme and an SEO plugin often each print tags. The protocol gives the first one preference,[^1] while Discord turns two or more `og:image` tags into a gallery.[^6] Remove one set.

## Check what the crawler receives

Read the raw HTML, not the browser's inspector:

```bash
curl -s -A "facebookexternalhit/1.1" https://example.com/repair-tube | grep -ioE '<meta[^>]*(og:|twitter:)[^>]*>'
```

If the tags are there and the preview is still wrong, the network is probably showing [a stored copy](doc:concepts/social-sharing/preview-caching).
