---
title: "Focus indicators"
group: "Seeing and moving"
order: 2
summary: "How to style keyboard focus so it is visible on any background and not hidden behind a sticky header."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "Any keyboard operable user interface has a mode of operation where the keyboard focus indicator is visible."
      - "When a user interface component receives keyboard focus, the component is not entirely hidden due to author-created content."
      - "is at least as large as the area of a 2 CSS pixel thick perimeter"
      - "has a contrast ratio of at least 3:1 between the same pixels in the focused and unfocused states"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/failures/F78
    quotes:
      - ":focus {outline: none}"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/css/C45
    quotes:
      - "browsers always show these styles when a user is navigating using the keyboard, but will generally not show them as a result of a mouse/pointer interaction"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
    quotes:
      - "the visual focus indicator for a component must have sufficient contrast against the adjacent background when the component is focused, except where the appearance of the component is determined by the user agent"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/css/C40
    quotes:
      - "As long as the two indicator colors have a contrast ratio of at least 9:1 with each other, at least one of the two colors is guaranteed to meet 3:1 contrast with any solid background color."
      - "User agents commonly suppress the box-shadow property in forced-color modes"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
    quotes:
      - "Typical types of content that can overlap focused items are sticky footers, sticky headers, and non-modal dialogs."
      - "such as a cookie banner, will fail this success criterion if it entirely obscures a component receiving focus"
      - "Ways of passing include making the banner modal so the user has to dismiss the banner before navigating through the page, or using scroll padding"
  - url: https://www.w3.org/TR/css-overflow-3/
    quotes:
      - "content is clipped to its padding box"
---

Give everything that takes focus one strong outline, and let the browser decide when to show it:

```css
:focus-visible {
  outline: 2px solid #f9f9f9;
  outline-offset: 0;
  box-shadow: 0 0 0 4px #193146;
}
```

This is the W3C's two-color pattern: a light ring inside a dark one. If the two colors have a contrast of at least 9:1 with each other, one of them always reaches 3:1 on any solid background.[^5] These two reach 12.7:1, so the same rule works on a white page and a dark footer. Over a photo or gradient you still have to look.

## What WCAG requires

| Criterion | Level | Requirement |
|---|---|---|
| 2.4.7 Focus Visible | AA | A visible indicator when someone uses the keyboard[^1] |
| 1.4.11 Non-text Contrast | AA | 3:1 between a custom indicator and the color next to it. The browser's own indicator is exempt[^4] |
| 2.4.11 Focus Not Obscured | AA | The focused element is not completely hidden by other content[^1] |
| 2.4.13 Focus Appearance | AAA | At least the area of a 2px outline, with 3:1 between the focused and unfocused state[^1] |

2.4.13 is not needed for AA conformance, but it is a good design target because it gives a size.

## Mistakes that hide the outline

- **`:focus { outline: none }` with nothing in its place.** This is a documented failure of 2.4.7.[^2] Look for it in reset stylesheets and component libraries.
- **Hiding it because it shows on mouse clicks.** Use `:focus-visible` instead. Browsers always apply it for keyboard users and generally not after a click. Text fields are an exception and show it either way.[^3]
- **`box-shadow` alone.** Browsers commonly drop shadows in forced-colors modes such as Windows high contrast. Keep a real `outline`, or add `outline: 2px solid transparent` next to the shadow.[^5]
- **A parent with `overflow: hidden`.** It clips its content at its own edge,[^7] so an outline that reaches past that edge is cut off. Use a negative `outline-offset` there.

## Sticky headers and cookie banners

A focused link can sit under a sticky header, a cookie banner or a chat window. If it is covered completely, the page fails 2.4.11.[^6] Reserve the space, so that the browser scrolls focused elements clear of it:

```css
html {
  scroll-padding-top: 5rem;     /* height of the sticky header */
  scroll-padding-bottom: 8rem;  /* height of the banner, while it is open */
}
```

For a banner, the other fix is to make it modal, so that people answer it before they reach the page.[^6]

## Test it

Press Tab from the top of the page to the bottom and back up with Shift + Tab. Going backward matters, because that is when elements slide under a sticky header. You should always be able to point at the focused element. Repeat on the darkest section of the page, and with the cookie banner still open.

To see what has focus when nothing shows, run this in the console and keep tabbing:

```js
document.addEventListener('focusin', (e) => console.log(e.target));
```
