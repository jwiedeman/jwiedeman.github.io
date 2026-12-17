---
title: Masking
summary: Fullstory treats each element as Exclude, Mask or Unmask, set with CSS classes or rules in Settings; the account's privacy mode decides the starting point, and Private by Default masks all text until you unmask it.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.fullstory.com/hc/en-us/articles/360044349073
  - https://help.fullstory.com/hc/en-us/articles/34807885576215
  - https://help.fullstory.com/hc/en-us/articles/4408633932439
order: 3
---

All rules run on the visitor's device. Excluded and masked content is never sent to Fullstory, whether the rule comes from your code or from Settings. Rules only affect new sessions.

## Three treatments

| | Exclude | Mask | Unmask |
|---|---|---|---|
| Content | Nothing captured | Replaced by placeholder blocks of the same size, color and length | Captured |
| Clicks and changes | Not captured | Captured | Captured |
| In replay | Grey striped box | Wireframe | As the visitor saw it |
| Images | Removed | Cannot be masked on the web; use Exclude | Shown |
| Children | All excluded; cannot be overridden | Masked, but a child can be unmasked | Unmasked |

Masking still shows how long a value was. For fields where even the length says too much, such as an account balance, or where a click reveals something, such as a medical-condition checkbox, use Exclude. When two rules match an element, the stricter one wins.

## Privacy modes

The mode is chosen when the account is set up and shown at the top of [[fact:fullstory#privacy_path]].

| Mode | Starting point |
|---|---|
| **Full Capture** | Everything captured except what you mask or exclude |
| **Form Privacy** | Default for accounts created from 10 November 2021: inputs, text areas, selects and editable content are masked; radio buttons and checkboxes are excluded |
| **Private by Default** | No text captured anywhere until you unmask it. Turned on by asking Fullstory support |

Moving an existing account to Private by Default can break segments and funnels that match on text, because that text is no longer captured.

## Set rules in code

Add a class to the element. Fullstory recommends this over Settings, because rules travel with your components.

```html
<div class="fs-exclude">Card number and CVV</div>
<section class="fs-mask">
  <h2 class="fs-unmask">Shipping address</h2>
  <p>12 Example Street</p>
</section>
```

The markup follows Fullstory's documented classes and has not been tested against a live account. `.fs-block` is the old name for `.fs-exclude` and still works. Three more classes work with the [consent API](doc:fullstory/setup/consent): `.fs-exclude-without-consent`, `.fs-mask-without-consent` and `.fs-unmask-with-consent`.

## Set rules in Settings

In [[fact:fullstory#privacy_path]], **Element Privacy Rules → Create Rule**, enter a CSS selector, pick Exclude, Mask or Unmask, and a scope: preview sessions only, live sessions only, both, or inactive. Testing a rule on preview sessions first avoids exposing data by mistake. Admins only.

Selectors may use classes, IDs, element types, descendant and child combinators and attribute matches. Sibling combinators, `:not()`, `:is()`, `:nth-child()`, `*` and comma-separated lists are not supported.

## Beyond elements

The same page has tabs for **URL Privacy Rules** (block parts of page addresses), **Network Privacy Rules** (which request and response bodies may be captured), **Header Privacy Rules** (extra headers beyond a safe default list) and a setting to discard visitors' IP addresses after processing.
