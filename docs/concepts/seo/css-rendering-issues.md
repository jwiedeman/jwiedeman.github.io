---
title: "CSS and search"
group: "Crawling and indexing"
order: 18
summary: "Which CSS choices hide text or images from Google, which do not, and how to check what it rendered."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
    quotes:
      - "Google also uses the rendered HTML to index the page."
      - "WRS may ignore caching headers. This may lead WRS to use outdated JavaScript or CSS resources."
  - url: https://developers.google.com/search/docs/crawling-indexing/robots/intro
    quotes:
      - "or style files, if you think that pages loaded without these resources won't"
      - "or else Google won't do a good job of analyzing pages that depend on"
  - url: https://developers.google.com/search/docs/fundamentals/get-started-developers
    quotes:
      - "is not part of the DOM and Google Search ignores it at the moment"
      - "It's fine to use the content property for decorative content"
  - url: https://developers.google.com/search/docs/appearance/google-images
    quotes:
      - "Google doesn't index CSS images."
  - url: https://developers.google.com/search/docs/essentials/spam-policies
    quotes:
      - "Using CSS to position text off-screen"
      - "Setting the font size or opacity to 0"
      - "Accordion or tabbed content that toggle between hiding and showing additional content"
      - "Text that's only accessible to screen readers and is intended to improve the experience"
  - url: https://www.seroundtable.com/google-not-visible-content-33630.html
    quotes:
      - "Gary Illyes of Google said Google no longer assigns less importance to content or items that are not visible on the page"
      - "It just has to be in the HTML."
      - "Or in the immediate JavaScript."
  - url: https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing
    quotes:
      - "Instead of removing"
      - "content, consider moving content into accordions or tabs to save space."
  - url: https://www.seroundtable.com/googlebot-9000px-high-viewport-24727.html
    quotes:
      - "Googlebot renders with a very tall viewport, which skews some CSS (often images)."
  - url: https://developers.google.com/search/docs/crawling-indexing/javascript/fix-search-javascript
    quotes:
      - "To test how Google crawls and renders a URL, use the Rich Results Test or the URL Inspection Tool in Search Console."
      - "You can see loaded resources, JavaScript console output and exceptions, rendered DOM, and more information."
---

Google indexes a page from its rendered HTML.[^1] CSS that only changes how that HTML looks is rarely a search problem. It becomes one when the stylesheet holds the content, when Google cannot fetch the stylesheet, or when hiding is used to deceive.

## Content that exists only in the stylesheet

**Text in `::before` and `::after`.** Google ignores text set with the CSS `content` property, because it is not part of the page's DOM. Decoration is fine.[^3] Watch for prices, units, "New" labels and list numbers added this way.

**Background images.** Google does not index images set in CSS.[^4] A product photo or chart that should appear in [image search](doc:concepts/seo/image-seo) needs an `<img>` element.

## Text hidden behind tabs and accordions

Old advice said collapsed text counts for less. Gary Illyes of Google has said this is no longer so, as reported by Search Engine Roundtable: the text only has to be in the HTML, or in script that runs without fetching more data.[^6] For mobile layouts, Google itself suggests moving content into accordions or tabs instead of removing it.[^7]

The condition is that the text is already there. A tab that fetches its text only after a click is a different problem, covered in [JavaScript and search](doc:concepts/seo/javascript-seo#content-google-never-sees).

Hiding text to manipulate rankings is spam. Google's examples include text moved off-screen with CSS and text with a font size or opacity of 0. Accordions, tabs, sliders, tooltips and text for screen readers are listed as acceptable.[^5] So the usual "visually hidden" class for screen readers is safe when it does that job, and risky when it holds a paragraph of keywords.

## Stylesheets Google cannot fetch, or fetches old

Blocking style files in robots.txt is only safe if the page works without them. Google says it will not do a good job of analyzing pages that depend on blocked files.[^2] Look for old rules that block a theme, plugin or build folder.

Google's renderer may also ignore cache headers and use an outdated stylesheet.[^1] After a redesign, that can mean new HTML drawn with old CSS. Put a hash of the content in the file name, such as `main.2bb85551.css`, so that every change has a new address.

## Full-height sections look wrong in Google's screenshot

Google renders pages in a very tall window. John Mueller of Google described this in a 2017 tweet, reported by Search Engine Roundtable, and suggested a height of 9,000 pixels to imitate it.[^8] A hero section set to `100vh` stretches to fill such a window, so a screenshot may show little else. The text below it is still in the HTML that Google indexes. A `max-height` on the section stops the stretching.

## Check a page

Run the address through URL Inspection in Search Console, or the Rich Results Test for a site you do not control. Both show the rendered DOM and the resources that loaded.[^9] Search the rendered HTML for a sentence from each tab, and for any text you suspect comes from CSS. Judge by the HTML and not by the screenshot.

A slow stylesheet is a speed problem. See [render-blocking resources](doc:concepts/web-performance/render-blocking-resources) and [CSS optimization](doc:concepts/web-performance/css-optimization).
