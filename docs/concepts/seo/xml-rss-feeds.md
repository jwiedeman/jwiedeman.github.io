---
title: "RSS and Atom feeds"
group: "Crawling and indexing"
order: 5
summary: "What an RSS or Atom feed adds to an XML sitemap, how to submit one, and the mistakes that show readers old posts as new."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
    quotes:
      - "If your CMS generates an RSS or Atom feed, you can submit the feed's URL as a sitemap."
      - "keep in mind that this feed only provides information on"
      - "Google accepts RSS 2.0 and Atom 1.0 feeds."
      - "it can only provide information about videos, not images or news"
      - "WebSub to broadcast your"
      - "changes to search engines, including Google."
  - url: https://developers.google.com/search/blog/2014/10/best-practices-for-xml-sitemaps-rssatom
    quotes:
      - "Thursday, October 16, 2014"
      - "XML sitemaps are downloaded less frequently than RSS/Atom feeds."
      - "For optimal crawling, we recommend using both XML sitemaps and RSS/Atom feeds."
      - "In order for Google to not miss updates, the RSS/Atom feed should have all updates in it since"
      - "or an existing page meaningfully changed, add the URL and the"
      - "submitting sitemaps or feeds does not guarantee the indexing of those URLs"
      - "Don't set the last modification time to the current time whenever the sitemap or feed is"
  - url: https://www.rssboard.org/rss-specification
    quotes:
      - "When present, an aggregator may choose to use this string to determine if an item is new."
      - "Its value is a date, indicating when the item was published."
      - "isPermaLink is optional, its default value is true."
      - "All elements of an item are optional, however at least one of title or description must be present."
      - "All date-times in RSS conform to the Date and Time Specification of RFC 822"
  - url: https://www.rfc-editor.org/rfc/rfc4287
    quotes:
      - "element MUST NOT change. Put another way, an atom:id element"
      - "atom:entry elements MUST contain exactly one atom:id element."
      - "atom:entry elements MUST contain exactly one atom:title element."
      - "atom:entry elements MUST contain exactly one atom:updated element."
      - "atom:entry elements MUST contain one or more atom:author elements"
      - "atom:entry elements that contain no child atom:content element"
      - "\"date-time\" production in"
  - url: https://www.rssboard.org/rss-autodiscovery
    quotes:
      - "The link must be placed within a web page's head element"
      - "publishers should identify feeds with full URLs"
  - url: https://www.w3.org/TR/websub/
    quotes:
      - "Hubs then distribute new and updated content to subscribers"
      - "A conforming publisher MUST advertise topic and hub URLs"
---

A feed lists what is new. An [XML sitemap](doc:concepts/seo/sitemap-issues) lists everything. Google accepts both as sitemaps, and a feed that your content system already produces costs nothing to submit.[^1]

## What a feed adds for search

In 2014 Google recommended using both, because it downloads feeds more often than large sitemaps.[^2] That post is old, but its current guide still accepts RSS 2.0 and Atom 1.0.[^1] Submit the feed's address in Search Console like any sitemap.

Know the limits:

- A feed usually holds only recent addresses, so it cannot replace the sitemap.[^1]
- As a sitemap, it can describe videos but not images or news.[^1]
- It guarantees no indexing.[^2]

A small site with a few posts a month has little to gain. A site that publishes many times a day has more to gain, and also a trap: if 50 posts appear between two visits and the feed holds 10, the others are missed. The feed should hold everything since Google's last download.[^2]

## Faster than waiting for a visit

WebSub lets a feed announce its own changes. The feed names a hub, your system tells the hub when something is new, and the hub passes it on to subscribers.[^6] Google lists it as a way to tell search engines, itself included, about changes in RSS and Atom feeds.[^1] It takes two links in the feed, one to the hub and one to the feed itself, and a system that notifies the hub.

## RSS or Atom

| | RSS 2.0 | Atom 1.0 |
|---|---|---|
| Required in each item | A title or a description, nothing else[^3] | An ID, a title and an updated date. An author unless the feed names one, and a link if there is no content[^4] |
| Date format | RFC 822: `Tue, 22 Dec 2026 09:30:00 GMT`[^3] | RFC 3339: `2026-12-22T09:30:00Z`[^4] |
| Marks an item as unique | `guid`, optional[^3] | `id`, required and permanent[^4] |
| Date of a later edit | None, only `pubDate`, the date of publication[^3] | `updated`[^4] |

Either is fine. Atom is stricter and can say that an old post changed.

## Mistakes that annoy subscribers

**Changing the ID.** Feed readers may use the `guid` to decide if an item is new.[^3] If it is the post's address, then a move to a new domain or a new URL pattern makes every old post look new. Use a value that never changes. In Atom that is a rule: the ID must stay the same when the feed is moved or republished.[^4]

**An ID that is not a link.** RSS assumes the `guid` is a working address unless told otherwise.[^3] For any other value write `<guid isPermaLink="false">post-1482</guid>`.

**Dates set to now.** Do not use the time the feed was generated as the date of its items.[^2]

## Let readers find it

Put a link in the `<head>` of your pages, with the full address of the feed:[^5]

```html
<link rel="alternate" type="application/rss+xml" title="Example blog" href="https://example.com/feed.xml">
```
