---
title: "Alt text"
group: "Reading and content"
order: 1
terms: ["alt text"]
summary: "What to write in an image's alt attribute, when to leave it empty, and why leaving it off is different."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "All non-text content that is presented to the user has a text alternative that serves the equivalent purpose"
      - "If non-text content is pure decoration, is used only for visual formatting, or is not presented to users, then it is implemented in a way that it can be ignored by assistive technology."
  - url: https://html.spec.whatwg.org/multipage/images.html
    quotes:
      - "replacing every image with the text of its alt attribute does not change the meaning of the page"
      - "never contain text that could be considered the image's caption, title, or legend"
      - "not repeat information that is already provided in the prose next to the image"
      - "has no textual content but contains one or more images, the alt attributes must contain text that together convey the purpose of the link or button"
      - "requiring a pointing device such as a mouse to cause a tooltip to appear"
      - "Relying on the title attribute is currently discouraged"
      - "part of a service to count page views, then the alt attribute must be the empty string"
      - "automated conformance checkers cannot distinguish phony alternative text from correct alternative text"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/html/H67
    quotes:
      - "Having a null alt attribute is not the same as having no alt attribute."
  - url: https://www.w3.org/WAI/WCAG22/Techniques/failures/F65
    quotes:
      - "Some Assistive Technologies attempt to compensate for the missing text alternatives by reading the file name of the image."
  - url: https://www.w3.org/WAI/tutorials/images/decision-tree/
    quotes:
      - "Use an empty alt attribute. See Decorative Images."
      - "Use the alt attribute to communicate the destination of the link or action taken."
      - "Use the alt attribute to include the text of the image."
      - "Include the information contained in the image elsewhere on the page."
      - "Use a brief description of the image in a way that conveys that meaning in the alt attribute."
  - url: https://webaim.org/projects/million/
    quotes:
      - "16.2% of all home page images (10.8 per page on average) had missing alternative text"
      - "45% of the images missing alternative text were linked images"
      - "10.8% of images with alternative text had questionable or repetitive alternative text"
  - url: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
    quotes:
      - "Ensure &lt;img&gt; elements have alternative text or a role of none or presentation"
      - "Ensure &lt;svg&gt; elements with an img, image, graphics-document or graphics-symbol role have accessible text"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
    quotes:
      - "The same image is used as a link on a university website with the text alternative International Campuses."
---

Write what you would put in the page if the image were not there. The HTML standard uses that test: swapping every image for its `alt` text should not change the meaning of the page.[^2] WCAG 1.1.1 (Level A) requires a text alternative for every image that carries meaning, and requires decorative images to be marked so that a screen reader can skip them.[^1]

## Choose by what the image does

The W3C's decision tree comes down to this:[^5]

| The image | `alt` |
|---|---|
| Is the only content of a link or button | Where the link goes or what the button does |
| Contains words that appear nowhere else | Those words |
| Is a simple photo or drawing that adds meaning | A brief description of that meaning |
| Is a chart or diagram | A short label, with the information itself in the page as text or a table |
| Repeats text beside it, or is decoration | Empty: `alt=""` |

Context decides, not the picture. The W3C gives the example of one world map: on a travel site it links to "International Travel", on a university site to "International Campuses", and each needs that wording.[^8]

```html
<!-- Link: say where it goes, not "logo" -->
<a href="/"><img src="logo.svg" alt="Acme home"></a>

<!-- The text already names the link, so the icon stays silent -->
<a href="/cart"><img src="cart.svg" alt=""> Cart</a>

<!-- Chart: label here, numbers in the page -->
<img src="q3.png" alt="Q3 sales by region. Figures in the table below.">

<!-- Inline SVG that carries meaning -->
<svg role="img" aria-label="In stock" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6"/></svg>
```

## Empty and missing are different

`alt=""` tells a screen reader that the image can be ignored. No `alt` at all tells it nothing.[^3] Some screen readers then read out the file name.[^4] A template that prints `alt` only when an editor filled it in therefore turns every blank field into an error. Print the attribute always.

Three more rules from the HTML standard:[^2]

- Do not use `alt` for the caption, title or legend, and do not repeat the sentence next to the image.
- Do not rely on `title`. Many browsers show it only on mouse hover.
- Tracking pixels need `alt=""`.

## Test it

A scanner finds missing attributes: axe checks `<img>` and also `<svg>` elements that have an image role.[^7] It cannot tell good text from filler, as the HTML standard itself says.[^2] After the scan, list every `alt` on the page and read it in place of its image. Paste this in the browser console:

```js
console.table([...document.images].map((i) => ({
  alt: i.getAttribute('alt'),       // null means the attribute is missing
  link: Boolean(i.closest('a, button')),
  src: i.currentSrc.split('/').pop(),
})));
```

Start with images inside links. In WebAIM's 2026 scan of a million home pages, 16.2% of images had no `alt`, and 45% of those were links. Another 10.8% of the images that did have text had something questionable, such as a file name or "image".[^6]

For images in search results, see [image search](doc:concepts/seo/image-seo).
