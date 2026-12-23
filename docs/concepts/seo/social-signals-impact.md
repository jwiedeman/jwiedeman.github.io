---
title: "Social signals"
group: "Links"
order: 8
summary: "Whether likes, shares and followers affect Google rankings, what Google has said and when, and how to measure social content in search."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.socialmediatoday.com/content/social-signals-are-not-seo-ranking-factor
    quotes:
      - "to the best of my knowledge we don't currently have any signals like that in our web search ranking algorithms"
      - "in 2010 Google spokesperson Matt Cutts released this video confirming that Twitter and Facebook links were, at that time, used as SEO signals"
  - url: https://www.searchenginejournal.com/ranking-factors/social-signals-rankinng-factor/
    quotes:
      - "In 2015, John Mueller, a search advocate at Google, said that social signals do not directly help in organic rankings."
      - "No effect on SEO. Like ads, like social media."
      - "Links in most social posts are nofollowed."
  - url: https://developers.google.com/search/blog/2019/09/evolving-nofollow-new-ways-to-identify
    quotes:
      - "We'll generally treat them as we did with nofollow before and not consider them for ranking purposes."
  - url: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
    quotes:
      - "you can also encourage people to discover your content by promoting your site"
  - url: https://developers.google.com/search/docs/monitor-debug/analyze-social-video-content
    quotes:
      - "your audience can also find your content when they search with Google"
      - "If you already claimed your Search profile, all of your verified accounts are automatically added as properties in Search Console."
      - "This information is also available for your TikTok, Instagram, X, or YouTube content."
      - "give it a few days to collect data"
      - "add and verify each of your accounts individually in Search Console"
      - "platform properties only show how your content performs on Google; they don't track views inside the platform itself"
      - "Compare URLs containing the word /p/ to URLs containing the word /reels/."
  - url: https://developers.google.com/search/blog/2026/07/platform-properties-social-video-guide
    quotes:
      - "Wednesday, July 29, 2026"
      - "Today, platform properties are globally available to everyone."
---

Likes, shares and follower counts do not raise a page's position in Google, by every statement we found from Google since 2014. Social posts matter to search in other ways: they can appear in results themselves, and they put your work in front of people who may link to it.

## What Google has said

These statements come from trade press reports, not from Google's documentation. We found nothing on likes or shares in its guide to ranking systems.

| Year | Statement |
|---|---|
| 2010 | Matt Cutts confirmed that links on Twitter and Facebook were used as signals at that time[^1] |
| 2014 | Cutts said that, to the best of his knowledge, Google had no signals such as follower or like counts in its ranking[^1] |
| 2015 | John Mueller said that social signals do not directly help rankings[^2] |
| 2021 | Mueller, asked about email clicks: "No effect on SEO. Like ads, like social media."[^2] |

Articles that still claim an effect often rest on the 2010 statement, or on studies that found shared pages ranking well. A page that people like will gather shares and links alike, so the correlation says nothing about the cause.

## Links in posts

Links in most social posts carry `nofollow`, according to Search Engine Journal.[^2] Google treats that as a hint, but says that it generally does not use such links for ranking.[^3] Posting your own links at volume is therefore not link building.

## What social activity does for search

- **People find your work.** Google's starter guide names promotion as a way to help people discover a site.[^4] Some of them write articles, newsletters or forum answers with ordinary links.
- **Posts rank on their own.** People can find TikTok, Instagram, X and YouTube content through a Google search.[^5] For a search on your brand name, your profiles are worth keeping current.
- **People search for you later.** Someone who saw a video may type your name into Google next week. You will see it as [brand traffic](doc:concepts/seo/brand-vs-nonbrand-traffic), not as social traffic.

None of this needs a target for likes. The preview shown when your page is shared does matter for clicks: set it with [Open Graph tags](doc:concepts/social-sharing/open-graph).

## Measure social posts in Search Console

Search Console can report on your TikTok, Instagram, X and YouTube accounts as well as on your website.[^5] Google calls these platform properties, and announced their worldwide release in July 2026.[^6]

Add and verify each account separately, then allow a few days for data. If you have claimed a Search profile on Google, its verified accounts are added for you.[^5] The reports cover only how posts perform on Google. Views inside the app are not included.[^5] To compare formats on Instagram, compare addresses containing `/p/` with those containing `/reels/`.[^5]

This is the most direct way to see whether social content earns search traffic. If your videos already appear for questions that your site does not answer, those queries are a list of pages to write.
