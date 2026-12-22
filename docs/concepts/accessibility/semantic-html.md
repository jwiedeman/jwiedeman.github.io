---
title: "Semantic HTML"
group: "Reading and content"
order: 7
terms: ["semantic HTML"]
summary: "Which HTML elements carry meaning to a screen reader, and what you have to rebuild if you use a div."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "standard HTML controls already meet this success criterion when used according to specification"
      - "Information, structure, and relationships conveyed through presentation can be programmatically determined"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/failures/F42
    quotes:
      - "A link created in this manner cannot be tabbed to from the keyboard"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/failures/F59
    quotes:
      - "Generic elements such as div and span do not have any predefined roles."
      - "the assistive technology may not have the necessary information to describe and interact with the control"
  - url: https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/
    quotes:
      - "Unlike native HTML form elements, browsers do not provide keyboard support for graphical user interface (GUI) components that are made accessible with ARIA"
  - url: https://www.w3.org/TR/html-aria/
    quotes:
      - "If not a descendant of an article, aside, main, nav or section element"
      - "role=region if the section element has an accessible name"
      - "A form is not exposed as a landmark region unless it has been provided an accessible name."
  - url: https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/
    quotes:
      - "If a specific landmark role is used more than once on a page, provide each instance of that landmark with a unique label."
      - "Screen readers exploit landmark roles to provide keyboard navigation to important sections of a page."
      - "will be announced by a screen reader as Site Navigation Navigation"
  - url: https://webaim.org/projects/screenreadersurvey11/
    quotes:
      - "only 3.4% use this as a primary method for finding information on a lengthy web page"
      - "28.3% of respondents indicate that they always or often use landmarks when they are present"
  - url: https://html.spec.whatwg.org/multipage/text-level-semantics.html
    quotes:
      - "so long as there is no interactive content within (e.g., buttons or other links)"
  - url: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
    quotes:
      - "Ensure interactive controls are not nested as they are not always announced by screen readers"
      - "Ensure the document has a main landmark"
  - url: https://webaim.org/projects/million/
    quotes:
      - "A <main> element or main landmark was present on 46.1% of home pages"
  - url: https://www.w3.org/TR/html-aam-1.0/
    quotes:
      - "complementary role if the aside element has an accessible name. Otherwise, generic role."
---

Use the element that is named for the job: `<button>` for an action, `<a href>` to go somewhere, `<nav>`, `<main>` and headings for structure. The browser then tells assistive technology what each thing is. A `<div>` tells it nothing.[^3]

This page covers controls and page regions. [Headings](doc:concepts/accessibility/heading-structure), [tables](doc:concepts/accessibility/table-structure) and [form labels](doc:concepts/accessibility/form-labels) have their own pages.

## A div button is four jobs

Standard HTML controls already meet WCAG 4.1.2 when used as specified.[^1] A `<div>` with a click handler does not. The Tab key cannot reach it,[^2] and a screen reader may not know that it is a control.[^3] To match a `<button>` you would add a role, a `tabindex`, key handlers and a disabled state yourself, because ARIA supplies no keyboard support.[^4]

```html
<!-- Fails 2.1.1 and 4.1.2 -->
<div class="btn" onclick="addToCart()">Add to cart</div>

<!-- Passes, and can look the same -->
<button type="button" class="btn" onclick="addToCart()">Add to cart</button>
```

Reset the look with CSS if that was the reason for the `<div>`:

```css
.btn { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
```

Link or button? If it has an address someone could open in a new tab, use a link. If it changes something on this page, use a button. An `<a>` without `href` is neither: see [keyboard navigation](doc:concepts/accessibility/keyboard-navigation).

Do not put a button inside a link, or a link inside a link. HTML forbids it,[^8] and the inner control may never be announced.[^9] Clickable cards with a "Save" icon are where this happens.

## Page regions

Screen readers offer keys to jump between regions, which ARIA calls landmarks.[^6] These elements create them, some only under a condition:[^5]

| Element | Landmark | Only when |
|---|---|---|
| `<main>` | Main | |
| `<nav>` | Navigation | |
| `<aside>` | Complementary | It is not inside `<article>`, `<aside>`, `<nav>` or `<section>`, or it has a name[^11] |
| `<header>` | Banner | It is not inside `<article>`, `<aside>`, `<main>`, `<nav>` or `<section>` |
| `<footer>` | Contentinfo | Same as `<header>` |
| `<section>` | Region | It has a name, such as `aria-labelledby` |
| `<form>` | Form | It has a name |

So wrapping parts of a page in plain `<section>` tags changes nothing for a screen reader. Name the few that deserve a jump point and leave the rest alone.

If a page has two `<nav>` elements, label each one. Leave out the word "navigation", because the screen reader adds it:[^6]

```html
<nav aria-label="Main">...</nav>
<nav aria-label="Breadcrumb">...</nav>
```

Get `<main>` right first. It is the target of the [skip link](doc:concepts/accessibility/skip-links), axe checks that it exists,[^9] and WebAIM found it on only 46.1% of a million home pages in 2026.[^10] Do not expect landmarks to replace headings. In WebAIM's 2026 survey, 28.3% of screen reader users said they use landmarks always or often, but only 3.4% turn to them first on a long page.[^7]

## Test it

Find click handlers on elements that are not controls. Attributes are easy to search for, and handlers added by script or a framework need a check with the Tab key:

```js
document.querySelectorAll('div[onclick], span[onclick], li[onclick], a:not([href])').forEach((e) => console.log(e));
```

Then press Tab through the page. Anything you can click but not reach is a fake control.
