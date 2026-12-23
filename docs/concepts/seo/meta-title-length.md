---
title: "Title tags"
group: "Page elements"
order: 1
summary: "How to write a title tag that search engines are likely to keep, why there is no character limit, and what makes them replace it."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/appearance/title-link
    quotes:
      - "While there's no limit on how long a <title> element can be, the title link is truncated in Google Search results as needed, typically to fit the device width."
      - "Make sure every page on your site has a title specified in the <title> element."
      - "consider including just your site name at the beginning or end of each <title> element"
      - "Google Search uses the following sources to automatically determine title links"
      - "Content in og:title meta tags"
      - "Text within links that point to the page"
      - "When part of the title text is missing."
      - "the <title> element didn't get updated to reflect the latest date"
      - "omits the season numbers, and it's not clear which page is for what season"
      - "it may use the first heading as the text for the title link"
      - "If Google detects a mismatch, it may generate a title link that better matches the primary content."
      - "Google may omit the site name from the title link, if it's repetitive with the site name that's already shown in the search result"
      - "which may take a few days to a few weeks"
      - "there's no reason to have the same words or phrases appear multiple times"
  - url: https://developers.google.com/search/blog/2021/09/more-info-about-titles
    quotes:
      - "title elements are now used around 87% of the time"
      - "A half-empty title often occurs when large sites use templates to craft titles for their web pages, and something is missing."
  - url: https://blogs.bing.com/webmaster/June-2014/How-Does-Bing-Choose-The-Title-For-My-Web-Page/
    quotes:
      - "Bing needs to fit titles in the available space so long titles might get truncated"
      - "OpenGraph annotations, or prominent text extracted from the page"
      - "If you embed OpenGraph, etc., make sure it is consistent with the title you want"
  - url: https://html.spec.whatwg.org/multipage/semantics.html
    quotes:
      - "There must be no more than one title element per document."
      - "for example in a user's history or bookmarks, or in search results"
---

Give every page one `<title>` that names what is on that page, with the distinguishing words first:

```html
<title>Waxed cotton trail jacket, men's - Acme</title>
```

Google sets no limit on its length. It cuts the displayed link to fit, typically to the width of the device.[^1] Bing may also shorten long titles.[^3] So a character count is only a rule of thumb: the cut depends on the screen, and a long title is not an error. Put the words that tell two results apart at the front, where a cut cannot reach them.

A title is also read away from its page, in browser history and bookmarks, and the HTML standard allows only one per document.[^4] [Page titles](doc:concepts/accessibility/document-title) covers what screen reader users need from it.

## What to put in it

- **The subject of this page, once.** Google sees no reason to repeat the same words or phrases in a title.[^1]
- **The detail that separates it from its neighbors**: size, city, season, year, model.
- **The site name at one end**, after a hyphen, colon or pipe. Google suggests keeping it to the name and saving any slogan for the home page.[^1]

## Why the search result shows something else

The title in a search result is chosen by the search engine. Besides `<title>`, Google draws on the main visible title, headings, `og:title`, other page text and the text of links pointing to the page.[^1] In September 2021 it said that it used the title element about 87% of the time.[^2] That is the last figure we found from Google itself.

These are the faults that Google says it may correct:[^1]

| Fault | Example | Fix |
|---|---|---|
| Half-empty | `\| Acme` | The template printed an empty field. Fall back to the heading |
| Out of date | "2025 admissions" above a page headed 2026 | Build the title and the heading from the same field |
| Repeated across a group | Every season of a show has the show's title | Add the part that varies |
| Does not match the content | A fixed list of products on a page whose stock changes | Name the category |
| Wrong language or script | English title on a Hindi page | Translate the title with the page |
| No clear main title | Several headings that look equally important | Make one stand out. Otherwise Google may use the first |

Half-empty titles often come from templates on large sites,[^2] so one fix can repair thousands of pages.

Not every change means a fault. Google may drop the site name when the result already shows it separately.[^1] Bing's description of its own system, from 2014, is similar: it may use Open Graph tags or prominent page text, and advises keeping `og:title` consistent with the title you want.[^3]

## Check and fix

Crawl the site, export the titles and sort them. Look for blanks, duplicates, and titles that begin with a separator. Then compare the title with the `<h1>` on your most visited pages.

After a fix, wait. Google has to crawl the page again, which can take from a few days to a few weeks.[^1]
