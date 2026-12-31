---
title: Masking
summary: Clarity always masks typed input and drop-downs; choose Strict, Balanced or Relaxed for the rest of the page, then override single elements with CSS selectors or data-clarity-mask and data-clarity-unmask.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking
    quotes:
      - "Masked content is never captured or transmitted to Clarity."
      - "Changes to masking settings affect new recordings and could take up to one hour to be reflected. Masking changes can't be applied retroactively."
      - "Only project admins can change masking modes or add and remove masking elements."
      - "Input fields are masked in all masking modes, and this behavior can't be customized."
      - "Drop-down menus are also masked in all masking modes."
      - "Go to Settings -> Masking."
      - "Strict: Masks all page content."
      - "Balanced: Masks content Clarity identifies as sensitive, including numbers and email addresses."
      - "Relaxed: No content is masked. Input fields and drop-down menus remain masked."
      - "The default mode is Balanced."
      - "Digits: ▫ Letters: ▪ Strict mode or explicit masking: •"
      - "Under Mask by element, select Add element."
      - "The setting also applies to the selected element's children in the DOM."
      - "This setting overrides the masking settings in Clarity."
      - "the H1 selector overrides that setting and unmasks the H1 content"
      - "In the URL parameter masking section, select Add parameter."
      - "URL parameter names are case-sensitive."
      - "enter each parameter name on a separate line"
      - "preserving any URL encoding"
      - "Each parameter name can contain up to 128 characters."
      - "You can configure up to 50 URL parameters for masking."
      - "It doesn't mask arbitrary portions of a URL, such as URL paths"
      - "Clarity doesn't mask content in stylesheets or <style> tags."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-api
    quotes:
      - "Setting data-clarity-mask to false has no effect. To unmask content, use data-clarity-unmask."
      - "Setting data-clarity-unmask to false has no effect. To mask content, use data-clarity-mask."
  - url: https://learn.microsoft.com/en-us/clarity/faq
    quotes:
      - "For URLs, Masking only applies to page URL."
      - "Clicked URLs (the URLs that are captured when a user clicks on the page)."
      - "Contact Clarity support to request URL parameter masking."
  - url: https://unpkg.com/clarity-js@0.8.78/src/data/variable.ts
    quotes:
      - "log(variable, values);"
      - "log(Constant.UserHint, [output.userHint]);"
      - "By default, hash custom userId using SHA256 algorithm on the client to preserve privacy"
  - url: https://unpkg.com/clarity-js@0.8.78/src/core/scrub.ts
    quotes:
      - "Do not redact information if the token contains a currency symbol"
      - "Check for digits in the current word"
      - "Check for @ sign anywhere within the current word"
  - url: https://unpkg.com/clarity-js@0.8.78/src/layout/constants.ts
    quotes:
      - 'MaskTextList = ["address", "password", "contact"]'
  - url: https://unpkg.com/clarity-js@0.8.78/src/data/metadata.ts
    quotes:
      - "dimension.log(Dimension.PageTitle, title);"
      - "document && document.title ? document.title : Constant.Empty"
order: 3
---

By default, Microsoft Clarity masks form fields, drop-downs, and numbers and email addresses in page text. It does not mask names, other ordinary text or amounts with a currency symbol.[^1][^5] Masked content is never sent to Clarity. A change applies only to new recordings and can take up to an hour, and nothing recorded earlier can be masked afterwards. Only project Admins can change masking.[^1]

## Always masked

Text typed into input fields and the choice in drop-down menus are masked in every mode. You cannot unmask input fields.[^1]

## Choose a mode

In [[fact:microsoft-clarity#masking_path]], under **Masking mode**:[^1]

| Mode | Masks |
|---|---|
| **Strict** | All page content |
| **Balanced** (default) | What Clarity judges sensitive, including numbers and email addresses |
| **Relaxed** | Nothing beyond inputs and drop-downs |

Balanced leaves gaps. In the published library, it hides a word only if the word contains a digit or an `@`, and it leaves a word with a currency symbol alone, so `$4,210.55` stays readable.[^5] Text inside elements whose class contains `address`, `password` or `contact` is hidden too.[^6] Names, streets and messages elsewhere are recorded. If logged-in pages show those, mask them yourself or use Strict.

In a recording, masked digits show as ▫ and letters as ▪, or as • in Strict mode and for elements you mask explicitly.[^1]

## Mask or unmask one element

There are two ways. Both apply to the element and everything inside it, and both override the mode:[^1]

- In [[fact:microsoft-clarity#masking_path]], **Mask by element → Add element**, enter a CSS selector such as `.account-summary` or `#address`, and choose mask or unmask. No code change is needed.
- In your HTML, add `data-clarity-mask="true"` or `data-clarity-unmask="true"`. Setting either to `"false"` does nothing; use the other attribute.[^2]

```html
<section class="account-summary" data-clarity-mask="true">
  <h2>Balance</h2>
  <p>4,210.55</p>
</section>
```

The markup follows Microsoft's examples and has not been tested against a live project. A rule on a child overrides its parent: unmask an `h1` inside a masked block and the heading shows while the rest stays hidden.[^1]

## Mask URL parameters

Under **URL parameter masking → Add parameter**, list the names of parameters whose values Clarity should hide, one per line, such as `email` or `token`.[^1] The FAQ still tells you to ask support for this;[^3] the masking page documents the setting.

- Names are case-sensitive and must match the URL exactly, including any encoding.[^1]
- You can add 50 parameters, each name up to 128 characters.[^1]
- Only parameter values are masked, not paths.[^1] `/users/jane@example.com/` stays visible.
- The FAQ says masking applies to the page URL only, not to referrers or the addresses of clicked links.[^3]

The lasting fix is to keep [personal data out of URLs](doc:concepts/consent-and-privacy/pii-exposure).

## What masking does not reach

- **CSS.** Content in style sheets and `<style>` tags is never masked.[^1]
- **The page title.** The library sends it as written.[^7] Keep names and order numbers out of `<title>`.
- **Your own API calls.** The library sends custom tag values, and the friendly name in `identify`, as you write them. Only the custom user ID is hashed.[^4]
