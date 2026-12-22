---
title: "External links"
group: "Links"
order: 5
summary: "How to review the links from your site to others: which need rel attributes, what each value means, and what to look for."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links
    quotes:
      - "Mark links that are advertisements or paid placements (commonly called paid links) with the sponsored value."
      - "We recommend marking user-generated content (UGC) links, such as comments and forum posts, with the ugc value."
      - "Use the nofollow value when other values don't apply"
      - "For regular links that you expect Google to fetch and parse without any qualifications, you don't need to add a rel attribute."
      - "You may specify multiple rel values as a space- or comma-separated list."
      - "Links marked with these rel attributes will generally not be followed."
      - "the linked pages may be found through other means"
  - url: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
    quotes:
      - "using external links can help establish trustworthiness (for example, citing your sources)"
      - "only when you don't trust the source, and not for every external link on your site"
  - url: https://developers.google.com/search/blog/2019/09/evolving-nofollow-new-ways-to-identify
    quotes:
      - "are treated as hints about which links to consider or exclude within Search"
      - "links on your site that were created as part of advertisements, sponsorships or other compensation agreements"
      - "Using sponsored is preferred, but nofollow is acceptable."
      - "There's no wrong attribute except in the case of sponsored links."
  - url: https://developers.google.com/search/docs/essentials/spam-policies
    quotes:
      - "It's not a violation of our policies to have such links as long as they are qualified"
      - "Buying or selling links for ranking purposes"
      - "Sites that violate our policies may rank lower in results or not appear in results at all."
      - "Hiding a link by only linking one small character"
  - url: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
    quotes:
      - "make sure every link that's posted by users has a nofollow or similar annotation automatically added by your CMS"
---

The first thing to check in outbound links is money: links that somebody paid for must be marked. Google allows paid links as long as they carry `rel="sponsored"` or `rel="nofollow"`. Unmarked, they are link spam, and a site that breaks the spam policies may rank lower or disappear from results.[^4]

This page covers links from your site to others. For links to your site, see [backlinks](doc:concepts/seo/backlinks-analysis).

## Which rel value to use

Google defines three values:[^1]

| Link | Mark it |
|---|---|
| You chose to cite it | Nothing. An ordinary link needs no `rel` |
| Advertisement, sponsorship, affiliate or other paid link | `sponsored` |
| Posted by a user in a comment, review or forum | `ugc` |
| You need to mention it but do not vouch for it | `nofollow` |

Values can be combined, as in `rel="ugc nofollow"`.[^1] Old `nofollow` tags on paid links can stay: Google prefers `sponsored` but accepts both.[^3] Google's announcement defines `sponsored` as covering advertising, sponsorship "or other compensation agreements",[^3] which is why affiliate links belong there.

Since 2019 Google has treated all three values as hints about which links to count, not commands.[^3] In practice it will generally not follow them.[^1] None of them hides the target page, which can still be found in other ways.[^1]

## Do not nofollow everything

Some sites add `nofollow` to every outbound link in the belief that links give ranking away. Google advises using it only where you do not trust the source, and says that linking out, for example to cite sources, can help establish trust.[^2] A plugin that marks every external link also hides the difference between a citation and an advertisement.

## What to look for

Crawl the site and export all external links with their `rel` value and the page they are on. Group them by domain, because a few dozen domains are easier to judge than thousands of links.

1. **Domains you do not recognize.** They may be old advertising deals, or links inserted by someone who broke into the site. Hidden ones may sit on a single character, a trick that Google names in its spam policies.[^4]
2. **Paid links without a mark.** Check sponsored posts, partner pages, the footer, and links added by an affiliate plugin.
3. **User content.** Your CMS should mark every link that users post.[^5] Test it by posting a comment.
4. **Domains that changed hands.** A link checker reports status 200, although the small shop you recommended is now a casino. Compare page titles or open the pages.
5. **[Broken links](doc:concepts/seo/broken-links)** and links that redirect to a home page.
6. **Scripts and widgets.** An embedded badge may bring its own link in the markup.

Sites that accept guest posts or run affiliate content should do this every few months. For a small site, once a year is enough.
