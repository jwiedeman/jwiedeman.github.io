---
title: "Skip links"
group: "Seeing and moving"
order: 4
summary: "A working skip link, when WCAG requires one, and why one in ten is broken."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "A mechanism is available to bypass blocks of content that are repeated on multiple web pages."
  - url: https://webaim.org/techniques/skipnav/
    quotes:
      - "This does not necessarily require that a skip link be present."
      - "neither of these techniques are highly useful for sighted keyboard users absent a screen reader"
      - "Some techniques, such as hiding the skip link with CSS display:none or the hidden attribute, will remove the link from keyboard navigation"
      - "we prefer Skip to main content"
      - "In most cases, a single skip link is sufficient."
      - "For pages that have very few navigable items preceding the main content, a skip link may not be necessary at all."
  - url: https://www.w3.org/WAI/WCAG22/Techniques/general/G1
    quotes:
      - "links that are visible only when they have focus can meet this success criterion"
      - "Check that a link is the first focusable control on the web page."
      - "Check that after activating the link, the keyboard focus has moved to the main content."
  - url: https://html.spec.whatwg.org/multipage/browsing-the-web.html
    quotes:
      - "Move the sequential focus navigation starting point to target."
  - url: https://webaim.org/projects/million/
    quotes:
      - "17.1% of home pages had a skip link present"
      - "One out of every ten skip links were broken-either they were hidden in a way that made them inaccessible or the link target was not present in the page."
  - url: https://webaim.org/projects/screenreadersurvey11/
    quotes:
      - "Frequent usage of skip links (those who selected Always or Often) increased from 31.2% in 2021 to 37.7% in 2026."
      - "skip links provide distinct benefits for sighted keyboard users"
  - url: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
    quotes:
      - "Ensure all skip links have a focusable target"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html
    quotes:
      - "A link above the list enables users to skip the filters and get to the product results quickly."
---

A skip link is the first link on the page. It jumps past the menu to the content, so that keyboard users do not press Tab through forty links on every page.

```html
<body>
  <a class="skip-link" href="#main">Skip to main content</a>
  <header>...</header>
  <main id="main" tabindex="-1">...</main>
</body>
```

```css
.skip-link {
  position: absolute;
  left: 1rem;
  top: 0;
  z-index: 1000;
  padding: 0.75rem 1rem;
  background: #101820;
  color: #fff;
  transform: translateY(-120%);
}
.skip-link:focus { transform: none; }
main:focus { outline: none; }
```

It may stay out of sight until it has focus.[^3] `tabindex="-1"` lets `<main>` take focus itself. Browsers that follow the HTML standard continue from the target even without it,[^4] but axe checks for a target that can take focus,[^7] and it costs nothing.

## Is it required?

WCAG 2.4.1 (Level A) asks for some way past repeated blocks.[^1] It does not have to be a skip link. According to WebAIM, a `<main>` element, or an `<h1>` where the content starts, is enough to pass. Both help people with a screen reader and do little for someone who can see the page and uses only a keyboard, so WebAIM recommends the link as well.[^2]

It gets used. In WebAIM's 2026 survey, 37.7% of screen reader users said they use skip links always or often.[^6] If only a link or two come before your content, you can leave it out.[^2]

## Why they break

WebAIM's 2026 scan found a skip link on 17.1% of a million home pages, and one in ten did not work. It names two causes, the first two here.[^5] The others are worth checking too:

- **Hidden with `display: none` or `hidden`.** That takes it out of the keyboard order as well.[^2] Move it off screen, as above.
- **The target is missing.** A template has the link and one page type lacks `id="main"`. Check the home page, a product page, search results and the 404 page.
- **It is not first.** A cookie banner or chat widget placed at the top of the body comes before it.
- **It appears under a sticky header.** Give it a higher `z-index`.
- **A single-page app's router takes over `#main`.** Handle the click yourself and call `document.getElementById('main').focus()`.

## One is enough

A single link is enough on most pages.[^2] A second one earns its place before a long block inside the content. The W3C's example is a link that skips the filters in a shop and goes to the product list.[^8]

## Test it

Load the page and press Tab once. The link should appear. Press Enter, then Tab again. Focus should now be on the first control inside the content.[^3] If it goes back to the menu, the target is wrong.
