---
title: Layout shift (CLS)
summary: "In our tests of Google Sites, fonts moved the page and embeds did not. Use one common font and check the published page on a phone."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - "so when the web font loads, the text block and the surrounding content shift"
      - "platforms offering embeds don't always reserve space for their widgets, which causes layout shifts when they finally load"
  - url: https://newsitesguide.pjrprojects.co.uk/issues/fonts-issues
    quotes:
      - "Google Fonts are served as web fonts as part of every Google Sites page."
      - "These fonts are licensed to Google for use on Google’s domains, but do not work with custom URLs."
      - "it is possible for that one non-available font to affect the display of other fonts in that page"
  - url: https://web.dev/articles/cls
    quotes:
      - "To provide a good user experience, sites should strive to have a CLS score of 0.1 or less."
order: 4
---

Most Google Sites pages barely move. We loaded 12 pages from seven public sites in Edge in December 2026, at phone size on a slowed connection. Eleven scored under the 0.1 that counts as good for [layout shift](doc:concepts/web-performance/cls),[^3] and ten were at 0.02 or less.

## Fonts caused the shifts we saw

The two worst pages, both from the same site, scored 0.14 and 0.09. We loaded them again in two ways:

| | Page 1 | Page 2 |
|---|---|---|
| As published | 0.14 | 0.09 |
| With font files blocked | 0 | 0 |
| With code embeds blocked | 0.14 | 0.09 |

Sites serves Google Fonts as web fonts.[^2] The text first appears in a substitute font, and when the real one arrives, lines wrap differently and everything below moves.[^1] The more text above an item, the further it moves, and narrow phone screens make it worse. Page 1 scored 0.06 at desktop width.

You cannot add code to preload a font or adjust the substitute, so the choice of font is the only control:

- Use one font family for the whole site, set in the theme. Each extra family is another file to wait for.
- Pick one that looks like Arial or Roboto. The closer the shapes, the fewer lines wrap differently.
- On a custom domain, avoid fonts that are not in Google Fonts. They do not load there, and one of them can upset the other fonts on the page.[^2]

## Leave the embeds alone

The usual advice is to blame embeds, because many platforms do not reserve space for them.[^1] Sites appears to. In the page source we inspected, a Drive embed had an empty box of the right shape waiting for it, and blocking the code embeds changed nothing in the table above.

## Check it

Test the published address, not the editor or the preview. In Chrome, open DevTools, choose **Performance**, record a reload at phone width, and look at the layout shifts. If the moved items are paragraphs and headings, it is the font.
