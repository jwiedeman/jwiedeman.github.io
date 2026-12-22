---
title: Layout shift (CLS)
summary: On Carrd, check inline embeds first, because the builder never shows the space they will take. Then fonts and section changes.
status: proven
checked: 2026-12-22
sources:
  - url: https://carrd.com/docs/building/embedding-custom-code
    quotes:
      - "the embed element will not actually output anything in the builder so you'll need to publish the site to see it in action"
      - "Inline to insert your code exactly where the embed appears on the site"
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - "platforms offering embeds don't always reserve space for their widgets, which causes layout shifts when they finally load"
      - "If you can't reserve space for injected content, we recommend placing it later on the page to reduce the impact on its CLS."
      - "so when the web font loads, the text block and the surrounding content shift"
  - url: https://carrd.com/docs/building/embedding-iframes
    quotes:
      - "Set Type to IFRAME."
      - "Adjust Width and Height as needed."
      - "Ignore: Ignores aspect ratio, giving the IFRAME a fixed height while shrinking its width to fit the display when needed."
      - "Strict: Maintains aspect ratio, proportionally shrinking both the IFRAME's width and height"
      - "but with a little slack given to its height to improve the viewing experience on mobile screens"
  - url: https://carrd.com/docs/sites/serving-fonts-locally
    quotes:
      - "Requires Pro Standard or higher"
      - "Carrd also offers a number of custom fonts served via the high performance Google Fonts API"
      - "Under Options, check Serve fonts locally."
      - "in addition to providing the usual selection of web safe fonts"
  - url: https://web.dev/articles/cls
    quotes:
      - "Layout shifts that occur within 500 milliseconds of user input will have the hadRecentInput flag set, so they can be excluded from calculations."
order: 4
---

An **Embed** element outputs nothing in the builder.[^1] You cannot see how much room a widget will take, or that it pushes the page down when it arrives, until you publish. So measure [layout shift](doc:concepts/web-performance/cls) on the published site, and start with the embeds.

## Give code embeds a height

An embed with **Type** set to **Code** and **Style** set to **Inline** puts your code in the middle of the page.[^1] Many widgets do not reserve their space before they load.[^2] Do it for them, by wrapping the snippet:

```html
<div style="min-height: 420px">
  <!-- paste the widget's code here -->
</div>
```

Take the number from the finished widget on a phone and on a desktop. If they differ, use a `<style>` block with a media query in the same embed. If the height cannot be known, place the widget low on the page, where it moves less.[^2]

## Use the IFRAME type when you can

If the widget gives you a plain address, set the embed's **Type** to **IFRAME** instead. It has **Width** and **Height** settings, so the space is known in advance. **Aspect Ratio** decides what happens on phones:[^3]

| Setting | On a small screen | Good for |
|---|---|---|
| **Ignore** | Height stays, width shrinks | Forms, calendars |
| **Strict** | Both shrink in proportion | Video |
| **Flexible** | In proportion, with some extra height | Maps, mixed content |

## Fonts

Carrd serves its custom fonts through Google Fonts.[^4] Text can reflow when a web font replaces the fallback.[^2] Two ways to reduce it:

- Choose a web safe font for large headings. Nothing is downloaded, so nothing swaps.
- On Pro Standard or higher, click **Publish**, open **Settings**, check **Serve fonts locally** and publish.[^4] This saves a connection to another server. It can shorten the swap but does not prevent it.

## Section changes

Opening a section swaps most of what is on screen, but that usually follows a click, and shifts within half a second of a click can be left out of the score.[^5] A widget inside the section that arrives later than that still counts, so give it a height too.
