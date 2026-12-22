---
title: Layout shift
summary: When a Tilda page jumps while loading, look at the fallback font setting, widgets in T123 blocks and Zero Blocks with automatic height.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.tilda.cc/fonts
    quotes:
      - "By default, the text on a website is displayed after the font file is loaded"
      - "This can cause brief flickering of text and resize of text elements"
      - "Site Settings → Fonts and Colors → Advanced"
  - url: https://help.tilda.cc/website-speed
    quotes:
      - "This feature is not enabled by default."
      - "System fonts, such as Arial or Georgia, are available on any computer."
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - "platforms offering embeds don't always reserve space for their widgets, which causes layout shifts when they finally load"
      - "layout shifts can be avoided by reserving the space for them in the initial layout"
      - "Both approaches can cause layout shifts."
      - "the text block and the surrounding content shift in the same way as for the visible font"
      - "Composited animations using translate can't impact other elements, and so don't count toward CLS."
  - url: https://help.tilda.cc/zero
    quotes:
      - "Fixed: You set the height manually, and it stays the same regardless of the content."
      - "Automatic (Auto): The height adjusts to fit the content."
      - "You can add text, images, shapes, buttons, vectors, videos, custom HTML code"
  - url: https://static.tildacdn.com/css/tilda-animation-1.0.min.css
    quotes:
      - "transition-property:opacity,transform"
      - "[data-animate-style=fadeinup]{-webkit-transform:translate(0,100px);transform:translate(0,100px)}"
  - url: https://help.tilda.cc/html
    quotes:
      - "In editing and preview modes, the code will appear as text only."
order: 4
---

We found no guidance from Tilda on [layout shift](doc:concepts/web-performance/cls). The causes below follow from how its settings work. Measure on the published page, because embedded code does not run in preview.[^6]

## The fallback font setting

By default, Tilda hides text until the font has loaded.[^1] If someone turned on the fallback font, text appears at once in a system font and is drawn again when yours arrives. Tilda itself warns that this can resize text elements.[^1] A heading that wraps to one line more then pushes down everything below it.

The setting is off unless you change it.[^2] It is under **Site Settings → Fonts and Colors → Advanced**.[^1] It is a trade:

| Choice | Text appears | Text can move |
|---|---|---|
| Default | Late | Yes, the blocks around it, when the font arrives |
| Fallback font on | At once | Yes |
| System font such as Arial or Georgia | At once | No |

A system font is already on the visitor's device,[^2] so it avoids both problems. Hiding the text does not prevent shifts. The browser still lays out the hidden text in a fallback font, so the blocks around it move in the same way when the real one arrives.[^3] If you must keep a brand font, choose a fallback of similar width.

## Widgets in T123 blocks

A review widget, map or booking form that loads through a script often has no height until it arrives, and then moves the blocks below it.[^3] Tilda cannot know the final height. Reserve it:

```html
<style>
  .widget-space { min-height: 640px; }
  @media (min-width: 980px) { .widget-space { min-height: 420px; } }
</style>
<div class="widget-space">
  <script async src="https://example.com/widget.js"></script>
</div>
```

Replace both numbers with the height the widget has once loaded, on a phone and on a desktop.

## Zero Block height

A Zero Block has a fixed height, or an automatic one that follows its content.[^4] With automatic height, content that arrives late can stretch the block and move the rest of the page. Use a fixed height for a block near the top that holds a widget or other late content. Check it at every screen size, because a fixed height does not grow when text wraps.

## Entrance animations are not the cause

Tilda's standard block animations fade elements in and move them with CSS `transform`.[^5] That kind of movement does not count as layout shift.[^3] It can still [delay the first screen](doc:tilda/troubleshoot/slow-loading#animation-on-the-first-screen).
