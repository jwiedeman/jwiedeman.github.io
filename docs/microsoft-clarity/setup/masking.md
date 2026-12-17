---
title: Masking
summary: Clarity always masks typed input and drop-downs; choose Strict, Balanced or Relaxed for the rest of the page, then override single elements with CSS selectors or data-clarity-mask and data-clarity-unmask.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-api
  - https://learn.microsoft.com/en-us/clarity/faq
order: 3
---

Masking happens in the visitor's browser. Masked content is never sent to Clarity, and a change applies only to new recordings, within about an hour. Nothing recorded earlier can be masked afterwards. Only project Admins can change masking.

## Always masked

Text typed into input fields and the choice in drop-down menus are masked in every mode. You cannot unmask them.

## Choose a mode

In [[fact:microsoft-clarity#masking_path]], under **Masking mode**:

| Mode | Masks |
|---|---|
| **Strict** | All page content |
| **Balanced** (default) | What Clarity judges sensitive, including numbers and email addresses |
| **Relaxed** | Nothing beyond inputs and drop-downs |

Masked characters show as ▫ for digits and ▪ for letters, or • in Strict mode and for elements you mask explicitly.

## Mask or unmask one element

Two ways, both of which apply to the element and everything inside it and override the mode:

- In [[fact:microsoft-clarity#masking_path]], **Mask by element → Add element**, enter a CSS selector such as `.account-summary` or `#address`, and choose mask or unmask. No code change is needed.
- In your HTML, add `data-clarity-mask="true"` or `data-clarity-unmask="true"`. Setting either to `"false"` does nothing; use the other attribute.

```html
<section class="account-summary" data-clarity-mask="true">
  <h2>Balance</h2>
  <p>4,210.55</p>
</section>
```

The markup follows Microsoft's examples and has not been tested against a live project. A rule on a child overrides its parent: unmask an `h1` inside a masked block and the heading shows while the rest stays hidden.

## Mask URL parameters

Page addresses are recorded in full unless you mask them. Under **URL parameter masking → Add parameter**, list parameter names, one per line, such as `email` or `token`. Clarity then replaces their values.

- Names are case-sensitive and must match the URL exactly, including any encoding.
- Up to 50 parameters, each name up to 128 characters.
- Only parameter values are masked, not paths. `/users/jane@example.com/` stays visible.
- Masking applies to the page URL. Clarity's FAQ says referrer URLs and the URLs of clicked links are not masked.

## What masking does not reach

- **CSS.** Content in style sheets and `<style>` tags is never masked. Do not put personal data there.
- **Your own API calls.** Custom tags and event names are sent as you write them. Custom user IDs are hashed, but the optional friendly name is not.
