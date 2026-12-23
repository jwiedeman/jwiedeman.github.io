---
title: "Automated internal links"
group: "Links"
order: 2
summary: "How link suggestion tools choose pages, which kinds of automatic linking are safe, and how to check the result."
status: proven
checked: 2026-12-22
sources:
  - url: https://yoast.com/developer-blog/linking-suggestions-a-look-behind-the-scenes/
    quotes:
      - "we limit the number of words in the query to the 20 most used ones"
      - "When you save a post, page or term, its prominent words get added to the index."
      - "the more often a word occurs on your site, the less overall weight it gets when generating internal linking suggestions"
      - "the words ‘cats’ and ‘cat’ both collapse to the word form ‘cat’"
      - "use the internal linking indexing tool on the Yoast SEO tools page of your website"
      - "We decided to use a commonly used one, the cosine similarity measure."
  - url: https://yoast.com/features/internal-linking-suggestions/
    quotes:
      - "This tool suggests related content while you're writing and you can just copy (or drag) this link into your text right away."
      - "Get this feature and much more for your WordPress site with the Yoast SEO Premium plugin!"
  - url: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
    quotes:
      - "resist the urge to cram every keyword that's related to the page that you're linking to"
      - "Don't chain up links next to each other"
      - "Links are also crawlable when you use JavaScript to insert them into a page dynamically as long as it uses the HTML markup shown above."
  - url: https://sbert.net/examples/sentence_transformer/applications/semantic-search/README.html
    quotes:
      - "Semantic search can also perform well given synonyms, abbreviations, and misspellings, unlike keyword search engines that can only find documents based on lexical matches."
---

Let software find candidate links and let a person place them. Tools are good at noticing that two pages share a subject, which people forget as a site grows. They cannot tell whether a reader would want the link at that point in the text.

## Three kinds of automation

| Kind | What it does | Use it |
|---|---|---|
| Suggestions in the editor | Lists related pages while someone writes | Yes. An editor decides |
| Related-content block | A template prints a few links under each article or product | Yes, if the matching is good |
| Keyword replacement | Turns every "jacket" on the site into a link to one page | Rarely. It ignores context |

Keyword replacement goes wrong in predictable ways. It links the same word many times on a page, uses a phrase that means something else in that sentence, and keeps doing so after the target page is gone. Google's advice on link text is to write naturally, not to force keywords into links, and not to put links side by side.[^3]

If you must use it, allow one link per target on each page. Skip headings and existing links, never link a page to itself, and keep the rules in one list that somebody owns.

## How a suggestion tool matches pages

Yoast SEO Premium, a WordPress plugin, shows suggestions that you copy or drag into the text.[^2] Its developers described the method in 2020, which shows what to expect from tools of this kind:[^1]

1. It takes the 20 most used words of the current post, treating forms such as "cat" and "cats" as one.
2. It compares them with the stored words of every other post, using cosine similarity.
3. It gives less weight to words that appear all over the site, so "SEO" says little on a blog about SEO.

That explains the usual complaints. Very short posts have too few words to match. Two pages that cover one subject in different vocabulary do not find each other. A post is indexed when it is saved, so older posts are missing until you save them again or run the plugin's internal linking indexing tool.[^1]

Tools based on embeddings compare meaning instead of words, so they cope better with synonyms.[^4] With either method the closest matches can be near-duplicates, and those pages may need merging rather than linking.

## Build a related block that helps

- Match on something real, such as category plus shared attributes, before falling back to text similarity.
- Prefer pages that have few links pointing to them. Otherwise the block keeps feeding the popular pages.
- Leave out redirected, `noindex` and out-of-stock pages.
- Store the choice. A block that changes on every load gives crawlers a different site each time.
- Print ordinary `<a href>` links. Google can crawl links added by JavaScript, but only if they use that markup.[^3]

## Check the result

Crawl the site before and after. Compare the number of pages with no internal links, and the clicks needed to reach your main pages. Then read 20 of the new links in place. If you would not have added them by hand, the threshold is too low.

[Internal links](doc:concepts/seo/internal-linking) covers which pages to link to first.
