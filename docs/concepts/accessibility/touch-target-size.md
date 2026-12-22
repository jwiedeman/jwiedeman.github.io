---
title: "Touch target size"
group: "Seeing and moving"
order: 5
summary: "WCAG asks for 24 by 24 pixels or enough space around a smaller control. How to measure it and fix icon rows."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "The size of the target for pointer inputs is at least 24 by 24 CSS pixels, except when:"
      - "The size of the target for pointer inputs is at least 44 by 44 CSS pixels except when:"
      - "if a 24 CSS pixel diameter circle is centered on the bounding box of each, the circles do not intersect another target or the circle for another undersized target"
      - "The function can be achieved through a different control on the same page that meets this criterion;"
      - "The target is in a sentence or its size is otherwise constrained by the line-height of non-target text;"
      - "The size of the target is determined by the user agent and is not modified by the author;"
      - "A particular presentation of the target is essential or is legally required for the information being conveyed."
  - url: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
    quotes:
      - "the same targets are only 20 by 20 CSS pixels, but have a 4 CSS pixel space between them"
      - "the targets are again 20 by 20 CSS pixels, but have no space between them – these fail the spacing exception"
      - "in this case 16 by 16 CSS pixels – it fails the criterion"
      - "this criterion is scoped to all pointer input modalities – not just touch, but also mouse, trackpad, stylus and others"
      - "when users zoom in, the CSS pixel size of elements does not change"
      - "The rounded corners do not leave sufficient space to draw a 24 by 24px square inside the target"
      - "in digital maps, the position of pins is analogous to the position of places shown on the map"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html
    quotes:
      - "the control is used frequently;"
      - "the result of the interaction cannot be easily undone;"
      - "or is near the edge of the screen;"
  - url: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
    quotes:
      - "These rules are disabled by default, until WCAG 2.2 is more widely adopted and required."
      - "Ensure touch targets have sufficient size and space"
  - url: https://github.com/GoogleChrome/lighthouse/blob/main/core/gather/gatherers/accessibility.js
    quotes:
      - "'target-size': {enabled: true}"
---

At Level AA a control must be at least 24 by 24 CSS pixels, or have enough empty space around it (2.5.8 Target Size, new in WCAG 2.2). The often quoted 44 by 44 is 2.5.5, which is Level AAA.[^1] The rule covers mouse and pen as well as touch.[^2]

## Smaller controls can still pass

Picture a circle 24 pixels wide, centered on each control that is too small. If the circle touches no other control, and no other small control's circle, it passes.[^1] The W3C's examples show how much a gap does:[^2]

| Controls | Result |
|---|---|
| Row of 20 by 20 icons, 4px apart | Pass |
| Row of 20 by 20 icons, touching | Fail |
| 16 by 16 zoom icon on top of a large linked image | Fail |

There are four more exceptions:[^1]

- Links in a sentence, such as a footnote number
- A control whose function is also available from a large enough one on the same page
- A control at the browser's default size, which you have not styled
- A layout that is essential or required by law. The W3C's example is pins on a map[^2]

Two things do not help. Zooming in does not change a size in CSS pixels. And a control of exactly 24 by 24 with rounded corners counts as too small, because a 24 pixel square no longer fits inside. It can still pass if it has enough space around it.[^2]

## Aim for 44 where a miss costs something

24 pixels is a floor. The W3C recommends larger controls when they are used often, are hard to undo or sit near the edge of the screen.[^3] That describes "Delete", "Pay", the menu button and the close button on a banner. Make those 44 by 44.

## Grow the control, not the icon

The clickable area is what counts, so padding or a minimum size is enough. The icon can stay small:

```css
.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
}
.icon-button svg { width: 20px; height: 20px; }

/* Lists of links: footers, filters, pagination */
.link-list a { display: inline-block; min-height: 24px; min-width: 24px; }
```

Put the size on the `<a>` or `<button>` itself. Padding on the `<li>` around it adds space but no clickable area.

For a checkbox, connect a [`<label>`](doc:concepts/accessibility/form-labels) to the box. The words then react to a click too.

## Test it

Lighthouse runs axe's target size check.[^5] The axe library has it off by default, along with the rest of its WCAG 2.2 rules,[^4] so a clean axe report may not have looked. This lists the small controls, for you to check against the exceptions:

```js
document.querySelectorAll('a[href], button, input:not([type="hidden"]), select, summary, [role="button"]').forEach((e) => {
  const r = e.getBoundingClientRect();
  if (r.width && (r.width < 24 || r.height < 24)) console.log(Math.round(r.width) + 'x' + Math.round(r.height), e);
});
```

Run it at phone width too, where rows of icons are squeezed together.
