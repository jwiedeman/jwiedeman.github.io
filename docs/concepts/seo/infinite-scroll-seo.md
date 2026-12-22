---
title: "Infinite scroll"
group: "Crawling and indexing"
order: 10
summary: "Why items below the first load can be invisible to Google, and the numbered pages an endless list or Load more button needs underneath."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading
    quotes:
      - "Google Search does not interact with your page."
      - "IntersectionObserver API and a polyfill"
      - "Give each chunk its own persistent, unique URL."
      - "Ensure that the content shown on each URL remains the same every time it's loaded in a browser."
      - "Avoid using relative elements like ?date=yesterday in these URLs."
      - "Link sequentially to the individual URLs so that search engines can discover the URLs in a"
      - "primary visible element for the user, update the displayed URL using the"
      - "Check the rendered HTML to make sure your content is in the rendered HTML"
  - url: https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading
    quotes:
      - "Google's crawlers don't \"click\" buttons and generally don't"
      - "Can't handle very large numbers of results"
      - "Uses a single page for all content"
  - url: https://www.seroundtable.com/google-scroll-events-or-click-to-load-more-buttons-31387.html
    quotes:
      - "GoogleBot will use a super tall viewport, like really tall, and Google then gives the page time to load the content that would be visible"
      - "May 10, 2021"
      - "GoogleBot tends not to watch out for a scroll event or a click to load more button"
  - url: https://developers.google.com/search/blog/2014/02/infinite-scroll-search-friendly
    quotes:
      - "Some of the information may be outdated"
      - "No overlap: Each item is listed only once in the paginated series"
      - "Verify that pages that are out-of-bounds in the series return a 404 response"
      - "example.com/fun-items?lastid=567"
      - "Any user action that resembles a click or actively turning a page."
---

Google does not scroll a page or click its buttons.[^1] [^2] An endless list therefore needs a second way in: ordinary [numbered pages](doc:concepts/seo/pagination-seo) with their own addresses, linked in sequence. Visitors get the scroll, crawlers get the links.

## What Google may see anyway

Some endless lists seem to work without this. Google renders pages in a very tall window and gives them time to load whatever would be visible in it, John Mueller of Google explained in 2021, as reported by Search Engine Roundtable.[^3] A list that loads its next items with `IntersectionObserver` can therefore show Google a few batches. A list that waits for a scroll event usually shows only the first.[^3]

Do not rely on those extra batches. We found no figure from Google for how many load, and every item found that way belongs to one long page.

## Build the pages underneath

1. Give each batch its own lasting address, such as `/shoes?page=3`. It must open directly and show the same content every time. Google warns against relative addresses such as `?date=yesterday`.[^1]
2. Link each page to the next with an `<a href>`.[^1] For a "Load more" button, make the button that link and let the script intercept the click:

   ```html
   <a href="/shoes?page=3" class="load-more">Load more</a>
   ```

3. As a new batch becomes the main thing on screen, change the address with the History API, so that a visitor can refresh, share or link to that spot.[^1]
4. Return a 404 status for pages past the end, and list each item only once in the series. Both come from Google's 2014 guide, which it now marks as possibly outdated.[^4]

For step 3, `history.replaceState` avoids filling the Back button with every batch. Google's older guide prefers `pushState` where the visitor does something like turning a page, such as pressing "Load more".[^4]

## New items shift the pages

In a list sorted by newest, one new post pushes an item from page 2 to page 3. The batches are then never quite stable, and a visitor who is scrolling may see an item twice. An address that starts from a fixed item, such as `?lastid=567`, avoids both. Google's older guide accepts that form.[^4] It has a cost: you lose direct links to page 10.

## When not to use it

Google's comparison notes that infinite scroll and "Load more" keep everything on one page and cannot handle very large lists.[^2] Infinite scroll also pushes the footer out of reach. For a catalog where people compare items and come back, numbered pages alone are simpler and need none of the above.

## Test it

Turn JavaScript off and try to reach the last item by links alone. Then check the first page with URL Inspection in Search Console and look for your items in the rendered HTML.[^1] Do the same for an address from the middle of the series.
