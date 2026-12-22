---
title: "Color contrast"
group: "Seeing and moving"
order: 1
terms: ["color contrast"]
summary: "The contrast ratios WCAG requires for text, controls and focus outlines, and how to test the cases scanners miss."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "The visual presentation of text and images of text has a contrast ratio of at least 4.5:1"
      - "Large-scale text and images of large-scale text have a contrast ratio of at least 3:1"
      - "The visual presentation of text and images of text has a contrast ratio of at least 7:1"
      - "The visual presentation of the following have a contrast ratio of at least 3:1 against adjacent color(s)"
      - "that are part of an inactive user interface component, that are pure decoration"
      - "Text that is part of a logo or brand name has no contrast requirement."
      - "with at least 18 point or 14 point bold"
      - "Color is not used as the only visual means of conveying information"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
    quotes:
      - "the computed values should not be rounded (e.g., 4.499:1 would not meet the 4.5:1 threshold)"
      - "placeholder text and text that is shown when a pointer is hovering over an object"
      - "sizes in points and CSS pixels is 1pt = 1.333px"
      - "It is a failure if no background color is specified when the text color is specified"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
    quotes:
      - "If a control has visible content (such as text or an icon), which helps users identify the presence of the control, then a border or other indication of the overall boundary of the hit area is not required"
      - "A standard text input with a grey border (#767676) and white adjacent color outside the component"
      - "This success criterion does not require that changes in color that differentiate between states of an individual component meet the 3:1 contrast ratio when they do not appear next to each other."
  - url: https://www.w3.org/WAI/WCAG22/Techniques/failures/F83
    quotes:
      - "check to see if the contrast between the text and the area of the image that is darkest (for dark text) or lightest (for light text) meets or exceeds that required"
  - url: https://webaim.org/projects/million/
    quotes:
      - "Low contrast text, below the WCAG 2 AA thresholds, was found on 83.9% of home pages"
      - "each home page had 34 distinct instances of low-contrast text"
  - url: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
    quotes:
      - "Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds"
  - url: https://developer.chrome.com/docs/devtools/accessibility/contrast
    quotes:
      - "expand the Contrast ratio section"
---

Body text needs a contrast ratio of at least 4.5:1 with its background. It is the failure found most often: WebAIM's 2026 scan found low contrast text on 83.9% of a million home pages, with 34 instances on the average page.[^5]

| What | Ratio | Criterion[^1] |
|---|---|---|
| Text | 4.5:1 | 1.4.3 (AA) |
| Large text: 24px and up, or bold from about 18.7px | 3:1 | 1.4.3 (AA) |
| Icons, input borders, focus outlines, chart parts you need to see | 3:1 | 1.4.11 (AA) |
| Text at the stricter level | 7:1, large text 4.5:1 | 1.4.6 (AAA) |

WCAG defines large as 18 point, or 14 point bold.[^1] One point is 1.333 CSS pixels.[^2] Disabled controls, decoration and logos are exempt.[^1]

Ratios are not rounded. 4.499:1 fails.[^2] That matters for gray on white: `#767676` comes to 4.54:1 and passes, while `#777777` comes to 4.48:1 and fails. On a light gray background of `#f5f5f5`, `#767676` drops to 4.17:1 and fails too. Most palettes break this way, with a gray that was checked on white and then used on a tinted card.

## What scanners miss

axe and similar tools compare text and background colors.[^6] Check these by hand:

- **Hover states and placeholder text.** Both need the full 4.5:1.[^2] A scanner sees only the state the page is in when it runs.
- **Text over photos.** Test the worst spot, which is the lightest part of the image for light text and the darkest part for dark text.[^4] A dark layer between the photo and the text makes this predictable.
- **A text color with no background color.** This is a failure, because the visitor's default background is unknown.[^2] Set both, at least on `body`.
- **The other theme.** Dark mode is a second set of colors and needs its own test.

## Controls and icons

1.4.11 covers whatever a person needs to see to find a control and know its state. A text field that is only an outline needs that outline at 3:1. The W3C shows `#767676` on white as a pass. A button with readable text needs no border at all.[^3]

Hover and normal colors do not have to contrast with each other.[^3] For focus outlines, see [focus indicators](doc:concepts/accessibility/focus-indicators).

Color alone cannot carry meaning either (1.4.1, Level A).[^1] A red border needs an error message or an icon with it. Links in a paragraph have [their own rule](doc:concepts/accessibility/link-purpose#links-inside-a-paragraph).

## Fix it in the palette

Fix the color once, where it is defined, and write down the background it was checked against:

```css
:root {
  --surface: #ffffff;
  --surface-tint: #f5f5f5;
  --text-muted: #6e6e6e; /* 5.10:1 on --surface, 4.68:1 on --surface-tint */
}
```

In Chrome DevTools, click the color swatch next to a `color` rule and expand the contrast ratio section. It shows whether the color passes and can suggest one that does.[^7]
