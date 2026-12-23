---
title: "WAI-ARIA"
group: "Accessibility"
order: 5
terms: ["WAI-ARIA"]
summary: "Which ARIA specifications apply, which rules can fail a conformance check, and what adding ARIA does not do."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/WAI/standards-guidelines/aria/
    quotes:
      - "WAI-ARIA 1.2 was published as a completed W3C Recommendation on 6 June 2023."
      - "new roles: suggestion, comment, mark"
      - "new attributes: aria-description, aria-braillelabel, aria-brailleroledescription"
  - url: https://www.w3.org/TR/wai-aria-1.3/
    quotes:
      - "W3C Working Draft 04 June 2026"
      - "It is inappropriate to cite this document as other than a work in progress."
  - url: https://www.w3.org/TR/html-aria/
    quotes:
      - "W3C Recommendation 11 August 2026"
      - "This specification defines the authoring rules (author conformance requirements) for the use of Accessible Rich Internet Applications (WAI-ARIA) 1.2"
      - "It is NOT RECOMMENDED for authors to set the ARIA role and aria-* attributes to values that match the implicit ARIA semantics"
      - "with the exception of focusable elements and the body element"
      - "Authors MUST NOT specify aria-label or aria-labelledby on elements with implicit WAI-ARIA roles which cannot be named."
      - "span role=generic Any role, though generic SHOULD NOT be used. Naming Prohibited"
      - "Authors MUST NOT use the aria-checked attribute on input type=checkbox elements."
  - url: https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/
    quotes:
      - "No ARIA is better than Bad ARIA"
      - "Unlike HTML input elements, ARIA roles do not cause browsers to provide keyboard behaviors or styling."
      - "Testing assistive technology interoperability is essential before using code from this guide in production."
      - "some ARIA features are not supported in any mobile browser"
      - "it covers up, or overrides, the original semantics or content"
  - url: https://www.w3.org/TR/wai-aria-1.2/
    quotes:
      - "When native semantics for a given feature become available, it is appropriate for authors to use the native feature and stop using WAI-ARIA for that feature."
      - "there are no changes in the DOM, only in the accessibility tree"
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "the name and role can be programmatically determined; states, properties, and values that can be set by the user can be programmatically set"
  - url: https://webaim.org/projects/million/
    quotes:
      - "82.7% of the one million home pages used ARIA"
      - "Home pages with ARIA present had significantly more errors (59.1 on average) than pages without ARIA (42 on average)."
      - "This does not necessarily mean that ARIA introduced these errors (these pages were also more complex)"
      - "22% of those ARIA menus introduced accessibility barriers"
---

WAI-ARIA is the W3C's set of `role` and `aria-*` attributes that tell screen readers what a custom control is and what state it is in. Use version 1.2, the current Recommendation from June 2023.[^1] Use it only where HTML has no element for the job: the specification itself says to switch to the native feature once one exists.[^5]

ARIA is a means, not a goal. [WCAG](doc:concepts/compliance/wcag-accessibility) 4.1.2 requires that software can read the name, role and state of every control.[^6] A plain `<button>` does that already, and ARIA is how a custom widget gets there. For labeling problems on a live page, see [ARIA labels and roles](doc:concepts/accessibility/aria-labels).

## Which document answers what

| Document | Status | Use it for |
|---|---|---|
| WAI-ARIA 1.2 | Recommendation, 6 June 2023[^1] | What each role, state and property means |
| ARIA in HTML | Recommendation, 11 August 2026[^3] | Which attributes are allowed on which HTML element |
| ARIA Authoring Practices Guide | Guide, not a standard | Expected keyboard behavior and example widgets |
| WAI-ARIA 1.3 | Working draft, 4 June 2026[^2] | What is coming, such as roles for comments and suggestions, and braille labels[^1] |

## Rules a checker can fail you on

These come from ARIA in HTML:[^3]

- Do not put `aria-hidden="true"` on the `body` or on anything that can take focus. A keyboard user would land on a control that a screen reader does not announce.
- Do not put `aria-label` or `aria-labelledby` on elements whose role cannot be named, such as a plain `<div>` or `<span>`.
- Do not use `aria-checked` on a real checkbox. The browser already reports its state.

Repeating what HTML already says, as in `<button role="button">`, is not recommended but is mostly harmless clutter.[^3]

## A role changes the announcement, nothing else

Adding a role changes what assistive technology is told. It does not change the page's DOM[^5] or add keyboard behavior or styling.[^4] This is announced as a button, but the keyboard cannot reach or press it:

```html
<div role="button">Place order</div>
```

To finish it you would need `tabindex="0"`, handlers for Enter and Space, and a focus style. The native element has all of that:

```html
<button type="button">Place order</button>
```

ARIA also overrides. An `aria-label` on a link replaces the link text for screen reader users,[^4] so a label that is out of date or left untranslated hides correct text from the people who depend on it.

## More ARIA often means more errors

WebAIM's 2026 scan of a million home pages found ARIA on 82.7% of them. Pages with ARIA averaged 59.1 detected errors and pages without it 42. WebAIM notes that this does not prove ARIA caused them, since those pages were also more complex. Of the ARIA menus it found, 22% created a barrier.[^7] A site navigation is a list of links in a `<nav>`, and rarely needs `role="menu"`.

Test the example widgets before you ship them. The guide says that its code does not work around gaps in browsers and screen readers, and that some ARIA features work in no mobile browser.[^4]
