---
title: "Link text"
group: "Reading and content"
order: 3
summary: "How to write links that make sense out of context, and what counts as context when they do not."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "The purpose of each link can be determined from the link text alone or from the link text together with its programmatically determined link context"
      - "A mechanism is available to allow the purpose of each link to be identified from link text alone"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html
    quotes:
      - "Assistive technology has the ability to provide users with a list of links that are on the web page."
      - "the same sentence, paragraph, list item, or table cell as the link, or in the table header cell"
      - "If the description follows the link, there can be confusion"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/failures/F63
    quotes:
      - "Because the link is not in the same paragraph as the lead sentence, the user cannot easily discover what the link will let the user read more about."
  - url: https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/
    quotes:
      - "resulting in a name for the link of Read more... 7 ways you can help save the bees"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html
    quotes:
      - "Both aria-label and aria-labelledby take precedence in the name calculation, overriding the visible text"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/failures/F89
    quotes:
      - "This failure condition occurs when a link contains only non-text content, such as an image, and that link cannot be identified by an accessible name."
  - url: https://www.w3.org/WAI/WCAG22/Techniques/html/H2
    quotes:
      - "putting the text and image together in one a element and providing null alternative text on the image"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/general/G201
    quotes:
      - "This technique is advisory."
      - "it is not necessary to meet the requirements of any particular success criterion"
      - "All about Knitting (opens in new window)"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/general/G183
    quotes:
      - "then the contrast ratio between the link text and the static text must be at least 3:1"
  - url: https://webaim.org/projects/million/
    quotes:
      - "15.2% of pages had ambiguous link text"
      - "Empty links 46.3%"
  - url: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
    quotes:
      - "Ensure links have discernible text"
      - "Ensure that links with the same accessible name serve a similar purpose"
  - url: https://developer.chrome.com/docs/devtools/accessibility/reference
    quotes:
      - "The Accessibility tab is where you can view the accessibility tree, ARIA attributes, and computed accessibility properties of DOM nodes."
---

Name the destination in the link itself: "Compare hosting plans", not "click here". Screen readers can list all the links on a page without the text around them,[^2] and a list of ten "Read more" entries is no use to anyone.

## "Read more" does not always fail

WCAG has two rules. 2.4.4 (Level A) accepts a vague link if its context explains it. 2.4.9 (Level AAA) wants the link text to do the work alone.[^1] At Level AA, the usual [legal target](doc:concepts/compliance/wcag-accessibility), the question is whether the context counts.

Context counts when it is in the same sentence, paragraph, list item or table cell as the link, or in the header of its table cell.[^2] A "Read more" in its own paragraph under a teaser is a documented failure, even though it looks attached.[^3] Context works best before the link, because people who read in order reach it first.[^2]

## Fix a card with "Read more"

The simplest fix is to make the headline the link and drop the extra one:

```html
<article>
  <h2><a href="/bees">7 ways to help save the bees</a></h2>
  <p>Bees are disappearing rapidly. Here is what you can do.</p>
</article>
```

If the design must keep "Read more", build its name from the link and the heading. A screen reader then gets both:[^4]

```html
<h2 id="bees">7 ways to help save the bees</h2>
<p>Bees are disappearing rapidly. Here is what you can do.</p>
<p><a id="bees-more" href="/bees" aria-labelledby="bees-more bees">Read more</a></p>
```

An `aria-label` also works, but it replaces the visible text.[^5] Start it with the same words that are on the screen, or people who use voice control may not be able to activate the link by saying what they see. [ARIA labels](doc:concepts/accessibility/aria-labels#keep-the-visible-words) covers that rule.

## Icon links and double links

A link that holds only an icon or image needs a name, from the image's `alt` or from an `aria-label`. Without one it fails 2.4.4 and 4.1.2.[^6]

When a product photo and its title go to the same page, wrap both in one `<a>` and give the photo `alt=""`.[^7] Two links side by side mean two stops with the Tab key and the same name twice.

## New tabs

A warning such as "(opens in new window)" in the link text is good practice. The W3C lists it as advice, and no success criterion requires it.[^8]

## Links inside a paragraph

Underline them. If color is the only difference between a link and the text around it, the two colors need a contrast of at least 3:1 with each other,[^9] on top of the usual [contrast with the background](doc:concepts/accessibility/color-contrast).

## Test it

axe reports links with no text. Its check for links that share a name but go to different places belongs to its AAA rules.[^11] Neither one judges whether the words are any good, so read the list yourself:

```js
console.table([...document.links].map((a) => ({
  text: a.getAttribute('aria-label') || a.textContent.trim() || a.querySelector('img')?.alt || '(empty)',
  href: a.href,
})));
```

This is an approximation: it ignores `aria-labelledby`, for example. In Chrome's Elements panel, the Accessibility tab shows the computed name of the selected link.[^12]

In WebAIM's 2026 scan of a million home pages, 46.3% had an empty link and 15.2% had vague ones such as "click here" or "more".[^10]
