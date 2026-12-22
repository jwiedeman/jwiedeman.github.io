---
title: Layout shift (CLS)
summary: "Layout shifts Spree fixed in its Next.js storefront in December 2026, how to tell if your copy still has them, and which changes of your own bring them back."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/spree/storefront/pull/399
    quotes:
      - 'commented Dec 18, 2026'
      - 'Scrolling is not input, so each load added 0.6–0.8 to CLS.'
      - 'the footer jumped into view and then back down'
      - 'Account navigations measured 0.13 and 0.33 before and 0 after.'
      - 'the express checkout buttons were client-only and pushed the form down as they appeared'
      - 'CLS from 0.12 to 0'
      - 'Load-time shift on a guest checkout fell from about 0.03 to 0.002 locally.'
      - 'Added e2e/layout-shift.spec.ts'
  - url: https://spreecommerce.org/docs/developer/storefront/nextjs/customization
    quotes:
      - 'git merge upstream/main'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/components/products/ProductCard.tsx
    quotes:
      - 'relative aspect-square w-full overflow-hidden bg-muted'
  - url: https://nextjs.org/docs/app/api-reference/components/font
    quotes:
      - 'A boolean value that sets whether an automatic fallback font should be used to reduce Cumulative Layout Shift. The default is true.'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/components/layout/DocumentShell.tsx
    quotes:
      - 'import { Inter_Tight } from "next/font/google";'
  - url: https://raw.githubusercontent.com/spree/spree-rails-storefront/main/storefront/app/helpers/spree/fonts_helper.rb
    quotes:
      - '&display=swap"'
  - url: https://spreecommerce.org/docs/developer/core-concepts/data-privacy
    quotes:
      - 'Cookie consent belongs to your storefront, not to Spree.'
order: 4
---

For how the score works, see [Cumulative Layout Shift](doc:concepts/web-performance/cls). On the Next.js storefront, first check how old your copy is. Spree fixed four shifts on December 18, 2026, and the storefront is your own code, so you have them only if you created or updated the project since.

## The four shifts Spree fixed

All four, with the numbers Spree measured, are in one pull request:[^1]

| Where | What moved | CLS before |
|---|---|---|
| Category, collection and seller listings | Infinite scroll inserted products above the count and footer. Scrolling is not input, so each load counted | 0.6 to 0.8 per load |
| Account pages | The footer jumped up, then back down, on each navigation | 0.13 and 0.33 |
| Checkout | Express payment buttons appeared late and pushed the form down | About 0.03, in a local test |
| Order confirmation | The layout drew two columns, then one | 0.12 |

The listing shift is easy to miss, because a lab test loads the page and never scrolls. To check your copy, open a category, scroll to the end and watch whether the footer jumps. The file `e2e/layout-shift.spec.ts` also came with the fix,[^1] so if it is missing, you do not have the fix.

To get the fixes, [merge Spree's repository](doc:spree-commerce/troubleshoot/slow-loading#merge-the-december-2026-fixes) into yours.[^2]

## Changes that bring shifts back

- **Fonts.** The storefront loads Inter Tight through `next/font`,[^5] which also prepares a fallback font to reduce the shift when the real one arrives.[^4] A font added with a `<link>` tag or by Tag Manager gets no such fallback. Load yours through `next/font` in `DocumentShell.tsx`.
- **Product cards.** The image sits in a square box that holds its place before the file loads.[^3] If you replace the card, keep a fixed shape around the image.
- **Things you add.** Cookie consent is left to you,[^7] so any banner is your own code or a Tag Manager tag. Place it over the page, not above the header.

## Rails storefront (Spree 5)

Its Google fonts load with `display=swap`,[^6] so text appears in a fallback font and is redrawn when the real one arrives. If lines wrap differently in the two, the page moves. Choose a theme font close in width to the fallback, or see [font loading](doc:concepts/web-performance/font-loading) for other ways.
