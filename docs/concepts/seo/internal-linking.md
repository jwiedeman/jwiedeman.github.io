---
title: "Internal links"
group: "Links"
order: 1
summary: "What makes an internal link count for Google, how links signal which pages matter, and where to add them first."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
    quotes:
      - "Generally, Google can only crawl your link if it's an <a> HTML element (also known as anchor element) with an href attribute."
      - "Links are also crawlable when you use JavaScript to insert them into a page dynamically as long as it uses the HTML markup shown above."
      - "<span href=\"https://example.com\">"
      - "Every page you care about should have a link from at least one other page on your site."
      - "There's no magical ideal number of links a given page should contain."
      - "Good anchor text is descriptive, reasonably concise, and relevant to the page that it's on and to the page it links to."
      - "the words before and after links matter"
      - "For images as links, Google uses the alt attribute of the img element as anchor text"
  - url: https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure
    quotes:
      - "As a general rule, the more links a page has to it within a site, the higher the relative importance of the page to other pages on your site."
      - "the number of links it needs to follow to reach a page"
      - "Googlebot generally doesn't try to submit searches into a search box as part of crawling a site."
      - "from category pages to sub-category pages, and finally from sub-category pages to all product pages"
  - url: https://developers.google.com/search/docs/appearance/ranking-systems-guide
    quotes:
      - "it continues to be part of our core ranking systems"
      - "understand how pages link to each other as a way to determine what pages are about"
  - url: https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links
    quotes:
      - "For links within your own site, use the robots.txt disallow rule."
      - "To prevent Google from indexing a page, allow crawling and use the noindex robots rule."
---

Link to every page you care about from at least one other page, using a real link and words that name the destination.[^1] Those links are how Google finds pages, works out what they are about, and judges which ones matter on your site.

Google can infer a page's relative importance from the number of links to it and the number of links it has to follow to get there. As a rule, more links within the site mean more importance.[^2] PageRank, much changed since Google's early days, is still one of its core ranking systems.[^3]

## Use links that a crawler can follow

Google can generally crawl a link only if it is an `<a>` element with an `href`.[^1]

| Code | Crawlable |
|---|---|
| `<a href="/jackets/">Jackets</a>` | Yes |
| The same tag, added to the page by JavaScript | Yes |
| `<span onclick="go('/jackets/')">Jackets</span>` | Not reliably |
| `<a onclick="go('/jackets/')">Jackets</a>` | Not reliably |
| A page reachable only through the search box | No. Googlebot generally does not submit searches[^2] |

This is the first thing to check on a site with a "Load more" button or a custom menu. Open the page's HTML and look for the `href`.

## Add links where they do the most

1. **Pages with none.** Find and fix [orphan pages](doc:concepts/seo/orphan-pages).
2. **Categories that leave products out.** Google recommends an unbroken path from menu to category, subcategory and every product.[^2] A category that shows only the first 24 items without [paginated links](doc:concepts/seo/pagination-seo) breaks it.
3. **Pages that earn money but sit deep.** Link to them from the home page, from popular articles and from related products.
4. **New pages.** Add links from older, related pages on the day of publishing. A new article usually links out to old ones, and nobody edits the old ones to link back.

Then fix internal links that go through a redirect or to a [missing page](doc:concepts/seo/broken-links).

Google gives no ideal number of links per page.[^1] The practical limit is the reader: when everything is linked, nothing is recommended.

## Write the link text for the destination

Good link text is descriptive, fairly short, and relevant to both pages. The words around the link count as well.[^1] "See our jacket care guide" is better than "read more", and better than "best waxed jacket care guide cheap". If an image is the link, its alt text serves as the link text.[^1]

Varying the text to look natural is unnecessary. Use the words that fit the sentence. What screen reader users need is covered in [link purpose](doc:concepts/accessibility/link-purpose).

## Do not add nofollow to your own links

To keep Google from fetching part of your own site, Google's advice is a [robots.txt](doc:concepts/seo/robots-txt) rule and not `nofollow`.[^4] The page can still be found through another link, so `nofollow` does not keep it out. Neither rule keeps a page out of search results: for that, allow crawling and use `noindex`.[^4]
