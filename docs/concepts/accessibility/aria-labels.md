---
title: "ARIA labels and roles"
group: "Reading and content"
order: 8
terms: ["ARIA"]
summary: "How a control gets its name, when to use aria-label, and how a label can make a page worse."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "the name and role can be programmatically determined"
      - "For user interface components with labels that include text or images of text, the name contains the text that is presented visually."
      - "A best practice is to have the text of the label at the start of the name."
      - "status messages can be programmatically determined through role or properties such that they can be presented to the user by assistive technologies without receiving focus"
  - url: https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/
    quotes:
      - "It has the highest precedence when browsers calculate accessible names"
      - "aria-label hides descendant content from assistive technology users and replaces it with the value of aria-label"
      - "There are certain types of elements, such as paragraphs and list items, that should not be named with aria-label."
      - "When a user interface is translated into multiple languages, ensure that aria-label values are translated."
      - "Do NOT include a WAI-ARIA role name in the accessible name."
      - "the HTML title and placeholder attributes are used as last resort sources of content for accessible names"
      - "using the visible text for the accessible name simplifies maintenance"
      - "Edit John Doe, Delete John Doe, and Actions for John Doe would be better accessible names"
  - url: https://www.w3.org/TR/html-aria/
    quotes:
      - "Authors MUST NOT specify aria-label or aria-labelledby on elements with implicit WAI-ARIA roles which cannot be named."
  - url: https://www.w3.org/WAI/WCAG22/Techniques/failures/F96
    quotes:
      - "<button id=sitesearch aria-label=Find in this site>Go</button>"
      - "speech users may be unable to activate that control"
      - "Invisible link text disrupts visible label text string in accessible name"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA22
    quotes:
      - "Check that the container destined to hold the status message has a role attribute with a value of status before the status message occurs."
  - url: https://html.spec.whatwg.org/multipage/interaction.html
    quotes:
      - "Inert nodes generally cannot be focused, and user agents do not expose the inert nodes to accessibility APIs or assistive technologies."
  - url: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
    quotes:
      - "Ensure aria-hidden elements are not focusable nor contain focusable elements"
      - "Ensure buttons have discernible text"
  - url: https://webaim.org/projects/million/
    quotes:
      - "Empty buttons 30.6%"
  - url: https://developer.chrome.com/docs/devtools/accessibility/reference
    quotes:
      - "The Accessibility tab is where you can view the accessibility tree, ARIA attributes, and computed accessibility properties of DOM nodes."
---

Use `aria-label` for a control that has no visible words, such as an icon button. If there are visible words, use those, because hidden text goes stale when the design changes.[^2]

```html
<button type="button" aria-label="Close">
  <svg aria-hidden="true" viewBox="0 0 16 16"><path d="M2 2 14 14M14 2 2 14" stroke="currentColor"/></svg>
</button>
```

WCAG 4.1.2 (Level A) requires every control to have a name and role that software can read.[^1] For which ARIA document applies and what a validator can fail you on, see [WAI-ARIA](doc:concepts/compliance/wai-aria-standards).

## Which name wins

A browser takes the first of these that exists:[^2]

1. `aria-labelledby`, which points to text elsewhere on the page
2. `aria-label`
3. The element's own source: button or link text, `<label>`, `alt`
4. `title` or, on text fields, `placeholder`, as a last resort

The first two replace the third. `<a href="/plans" aria-label="More">Compare plans</a>` is announced as "More", and the good text is lost.[^2]

## Keep the visible words

If a control shows text, its name has to contain that text. This is WCAG 2.5.3 Label in Name (Level A), and it works best with the visible text first.[^1] People who use voice control say what they see. A button that shows "Go" with `aria-label="Find in this site"` may not react to "click Go".[^4]

```html
<!-- Fails -->
<button aria-label="Find in this site">Go</button>
<!-- Passes -->
<button aria-label="Go, search this site">Go</button>
```

Hidden words in the middle also break the match: "Download [gizmo] specification" does not contain "Download specification".[^4]

For repeated buttons in a list, add what they act on: "Edit John Doe", not five times "Edit".[^2]

## Where labels go wrong

- **On a plain `<div>`, `<span>` or `<p>`.** Those elements cannot take a name, and the specification forbids it.[^3] Put the text in the page, visually hidden if need be.
- **The role in the name.** "Close button" is read as "Close button button".[^2]
- **Translation.** An `aria-label` is text. Check that your translation tool covers attributes.[^2]
- **`aria-hidden="true"` on something that can take focus.** A keyboard user lands on a control that is never announced. axe reports it.[^7] It happens when a closed menu is only moved off screen. Put `inert` on it instead, which removes it from both the Tab order and the screen reader.[^6]

## Announce a change without moving focus

"Added to cart" or "12 results" has to reach a screen reader without taking focus. That is WCAG 4.1.3 (Level AA).[^1] The container, with its `role="status"`, must be on the page before the message goes into it:[^5]

```html
<div id="status" role="status" aria-atomic="true"></div>
<script>
  function announce(text) {
    document.getElementById('status').textContent = text;
  }
</script>
```

If a message is not spoken, check first whether your script creates the element and its text in one step.

## Test it

Select the control in Chrome's Elements panel and open the Accessibility tab, which shows the computed name and role.[^9] A scanner finds buttons with no name.[^7] Those are common: WebAIM found empty buttons on 30.6% of a million home pages in 2026.[^8] A scanner cannot tell you that a name is wrong, so listen to the main task once with a screen reader.
