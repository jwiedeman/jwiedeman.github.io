---
title: "Stale previews"
group: "Link previews"
order: 6
summary: "How long networks keep an old title or image, how to refresh it, and which posts never change."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/documentation/sharing/webmasters/getting-started/change-link
    quotes:
      - "updating your link metadata automatically every 30 days"
      - "You can force a refresh using the"
      - "Once it has passed that threshold, the title cannot be changed."
      - "This can be changed until it has 50 user interactions"
      - "Make a Graph API call using this endpoint"
      - "interfere with the `scrape` parameter"
      - "it will continue to display the old data"
  - url: https://developers.facebook.com/documentation/sharing/best-practices
    quotes:
      - "more often than the standard 24 hour update period"
  - url: https://developers.facebook.com/documentation/sharing/webmasters/faq
    quotes:
      - "the original share will continue to show to old image unless you refresh it in the post"
      - "Refresh share attachment"
      - "make sure that you do not remove the old image from your site, as then existing shares will show this white area"
  - url: https://developers.facebook.com/documentation/sharing/webmasters/images
    quotes:
      - "We cache all images referenced"
      - "Use a new URL for the new image"
      - "When content is shared for the first time"
      - "will scrape and cache the metadata from the URL shared"
  - url: https://www.linkedin.com/help/linkedin/answer/a6233775
    quotes:
      - "You can use the Post Inspector as a tool to refresh the URL."
      - "The preview for any existing posts with this URL will remain the same."
      - "Confirm that the preview window shows the correct content."
  - url: https://arquivo.pt/noFrame/replay/20240809194310/https://developer.x.com/en/docs/twitter-for-websites/cards/guides/getting-started
    quotes:
      - "Content is cached by Twitter for 7 days after a link to a page with card markup has been published in a Tweet."
  - url: https://arquivo.pt/noFrame/replay/20231125005627/https://developer.twitter.com/en/docs/twitter-for-websites/cards/guides/troubleshooting-cards
    quotes:
      - "Images referenced in a Card are also cached based on URL."
      - "adding placeholder value parameters to the end of your URL"
      - "It may be possible to use the following technique to refresh the cache"
      - "Take the same URL and runs it through bit.ly"
  - url: https://api.slack.com/robots
    quotes:
      - "Responses to these requests are cached globally across the service for around 30 minutes."
  - url: https://docs.discord.com/developers/link-previews/overview.md
    quotes:
      - "Discord caches previews for about 30 minutes."
      - "share the URL with a new query string, such as `?v=2`"
      - "which shows how Discord reads a URL, including which tags it picked up and which layout it chose"
  - url: https://help.pinterest.com/en/business/article/rich-pins
    quotes:
      - "It may take up to 24 hours for the content from your site to sync to your rich Pin."
  - url: https://developers.facebook.com/documentation/sharing/webmasters/getting-started/versioned-link
    quotes:
      - "All links that specify the same canonical URL are treated as the same resource"
  - url: https://gihyo.jp/article/2022/08/twitter-card-validator-preview-removal
    quotes:
      - "Card ValidatorにページのURLを単純に入力することでTwitterカードの情報を更新できていたが、この方法は現在使えなくなったようだ"
  - url: https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/
    quotes:
      - "please check all the requirements above are met"
---

Networks store a link's title and image when it is shared; Facebook does so on the first share.[^4] After you change the tags, a network keeps showing the old version until its copy expires or you ask for a new one. Refreshing usually helps new posts only.

## How long, and how to refresh

| Network | Stored for | Refresh |
|---|---|---|
| Facebook | Up to 30 days[^1] | [Sharing Debugger](https://developers.facebook.com/tools/debug/), or a Graph API call[^1] |
| LinkedIn | Not published | [Post Inspector](https://www.linkedin.com/post-inspector/): enter the URL and check the preview[^5] |
| X | 7 days, in documentation since removed[^6] | No tool. Share the URL through a link shortener[^7] |
| Slack | About 30 minutes[^8] | Wait |
| Discord | About 30 minutes[^9] | Add a query string such as `?v=2`. The [Embed Debugger](https://discord.com/developers/embeds) shows what Discord reads[^9] |
| Pinterest Rich Pins | Up to 24 hours to sync[^10] | Wait |

Facebook contradicts itself: another of its pages speaks of a standard 24-hour update.[^2] Do not wait to find out which is right; use the debugger.

X's Card Validator used to refresh a card when you entered the address. The Japanese publisher Gihyo reported in August 2022 that this no longer seemed to work.[^12] WhatsApp's documentation says only to check the tags again when a preview is missing. It mentions neither a lifetime nor a refresh tool.[^13]

## Refresh in the right order

1. Clear your own page cache and CDN first. Otherwise the network fetches the old page again and stores it for another full period.
2. Confirm the new tags are in the served HTML. [Open Graph tags](doc:concepts/social-sharing/open-graph) has the command.
3. If the picture changed, give it a new file name. Facebook[^4] and X[^7] store images by address, so a new picture at the old address may never be fetched.
4. Run the debugger or inspector.
5. Share the link in a private post or chat and look.

Leave the old image file online. Facebook posts that still use it show a white box once it is gone.[^3]

For many pages, script the Facebook step with `POST /?id={url}&scrape=true` on the Graph API. The address in `id` must be URL-encoded.[^1]

## Posts that are already out

- **Facebook:** old posts keep the old preview. To update one, open the menu on the post and choose **Refresh share attachment**.[^3] The title is fixed once the link has 50 interactions.[^1]
- **LinkedIn:** existing posts never change.[^5] Delete the post and share again if the error matters.

So check the preview before a launch, not after it. A wrong headline on a popular Facebook post is permanent.

## Changing the URL instead

A meaningless parameter makes a new address, which a network has not stored. Discord recommends it.[^9] Twitter's guide suggested running the address through bit.ly, with a changed parameter for each new test, and said only that this may work.[^7]

It does less on Facebook, which groups links by `og:url`.[^11] If that tag still points to the plain address, `?v=2` leads back to the same stored entry. Use the debugger there.

The parameter also reaches your analytics. Use a test value on test posts, and plain or campaign-tagged links in public.
