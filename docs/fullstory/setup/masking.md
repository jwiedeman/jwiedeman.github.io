---
title: Masking
summary: Fullstory treats each element as Exclude, Mask or Unmask, set with CSS classes or rules in Settings; form fields are masked from the start, and Private by Default masks all text until you unmask it.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.fullstory.com/hc/en-us/articles/360044349073
    quotes:
      - "Excluded and masked content never leaves the user's device, whichever approach you use."
      - "This placeholder text blob will retain the size, color, and character length of the original text."
      - "it is impossible to Mask or Unmask the child of an excluded element"
      - "Events that target excluded elements (click or change, for example) are ignored entirely."
      - "Interaction events targeting masked elements (such as click or change) are captured."
      - "specific children of a masked element can be Unmasked"
      - "Images cannot be masked when capturing data on web sessions."
      - "The least privilege/most stringent rule (in code or in app) will always take precedence."
      - "rectangles containing diagonal grey and white stripes"
      - "fields like account balance are good candidates for upgrading from Mask to Exclude"
      - "the best course of action would be to exclude the checkboxes themselves"
      - "Private by Default can be turned on via request to our Support team."
      - "may cause issues with pre-existing segments, event funnels, or Conversions funnels that are based on text elements"
      - "The code-first approach to managing element data capture rules is Fullstory's recommended approach."
      - ".fs-exclude replaces the deprecated (yet still currently supported) class .fs-block"
      - ".fs-exclude-without-consent .fs-mask-without-consent .fs-unmask-with-consent"
      - "Clicking the Create Rule button"
      - "simply a less brittle and more future-proof approach"
      - "Rules set to this scope will only function within Preview sessions recorded by an Admin."
      - "Element Data Capture Rules DO NOT support the following CSS selectors"
      - "Grouping (OR): a, b"
      - "If your account was created on or after November 10, 2021"
      - "no text is captured or sent outside the user's browser unless it is explicitly allowlisted as safe to capture"
  - url: https://help.fullstory.com/hc/en-us/articles/34807885576215
    quotes:
      - "In the top right of privacy settings, you'll see Your Privacy Mode"
      - "Full Capture Form Privacy Private by Default"
      - "specifying how their request and response bodies should or should not be captured"
      - "By default, Fullstory captures a set of safe headers"
      - "Requires an Admin role."
      - "will only be present for accounts that were created after this functionality was implemented"
  - url: https://help.fullstory.com/hc/en-us/articles/4408633932439
    quotes:
      - "Form Privacy is automatically enabled for all Fullstory accounts."
      - "Form Privacy cannot be disabled in Fullstory Free accounts."
      - "Mask <input> elements."
      - "Configurable in all paid plans."
      - "Admins can click Opt out of Form Privacy Rules"
      - 'Exclude <input type="checkbox">.'
      - 'Exclude <input type="radio">.'
      - "Mask [contenteditable]."
      - "Element Exclusion rules will not unmask elements if you have Form Privacy enabled"
      - "Check the Add exception selectors checkbox"
      - "only simple selectors (like .search-bar) are supported"
      - "you must add the exception selector to both of the following rules"
      - "It's important that unwanted information that may appear outside of form elements are manually masked or excluded."
  - url: https://help.fullstory.com/hc/en-us/articles/360020622514
    quotes:
      - "the contents of an iframe cannot be masked by adding a class of .fs-mask to the iframe"
  - url: https://help.fullstory.com/hc/en-us/articles/14314063803671
    quotes:
      - "The default rule cannot be modified."
      - "This includes the query params password, token, jwt, and code as well as the hash property #access_token."
      - "new or updated rules do NOT work retroactively"
      - "it might take up to 15 minutes for this new rule to take effect"
      - "we will not be able to fetch them for use in recreating the user's experience in session playback"
  - url: https://help.fullstory.com/hc/en-us/articles/360032522134
    quotes:
      - "in order to capture Request/Response Bodies, you will need to enable Network Allowlisting"
  - url: https://help.fullstory.com/hc/en-us/articles/360045926353
    quotes:
      - "By default, IP addresses are discarded in Fullstory."
      - "will actively discard them once sessions are completely processed (always within 30 days of capture)"
order: 3
---

All rules run on the visitor's device. Excluded and masked content never leaves it, whether the rule comes from your code or from Settings.[^1]

## Three treatments

| | Exclude | Mask | Unmask |
|---|---|---|---|
| Content | Nothing captured | Text replaced by blocks of the same size, color and length | Captured |
| Clicks and changes | Not captured | Captured | Captured |
| In replay | Grey and white striped box | Wireframe | As the visitor saw it |
| Images | Removed | Cannot be masked on the web; use Exclude | Shown |
| Elements inside it | All excluded, with no way to override | Masked, but any of them can be unmasked | Captured, unless a stricter rule matches |

When two rules match an element, the stricter one wins.[^1]

Masking still shows how long a value was and what was clicked. Use Exclude where that says too much, such as an account balance or a checkbox for a medical condition.[^1]

## Privacy modes

The top right of [[fact:fullstory#privacy_path]] shows the mode chosen when the account was set up.[^2]

| Mode | Starting point |
|---|---|
| **Full Capture** | Listed as a mode, but the privacy settings article does not say what it does[^2] |
| **Form Privacy** | Inputs, text areas, selects and editable content are masked. Radio buttons and checkboxes are excluded[^3] |
| **Private by Default** | No text is captured anywhere until you unmask it. Ask Fullstory Support to turn it on[^1] |

Form Privacy is on automatically. Admins on paid plans can opt out of it; the free plan cannot.[^3] Accounts older than November 2021 may not have these rules at all, so look for them under **Element Privacy Rules** and ask Fullstory to add them if they are missing.[^1][^2] It covers form fields only. Names and email addresses printed elsewhere, such as on an order confirmation page, are captured unless you mask them.[^3]

Moving an existing account to Private by Default can break segments and funnels that match on text.[^1]

## Set rules in code

Add a class to the element. Fullstory recommends this over Settings, because CSS selectors break more easily.[^1]

```html
<div class="fs-exclude">Card number and CVV</div>
<section class="fs-mask">
  <h2 class="fs-unmask">Shipping address</h2>
  <p>12 Example Street</p>
</section>
```

The markup follows Fullstory's documented classes and has not been tested against a live account. `.fs-block` is the old name for `.fs-exclude` and still works. Three more classes work with the [consent API](doc:fullstory/setup/consent#capture-some-elements-only-with-consent): `.fs-exclude-without-consent`, `.fs-mask-without-consent` and `.fs-unmask-with-consent`.[^1]

A class on an `<iframe>` does not mask what is inside it. Mask the elements in the framed page, or exclude the iframe.[^4]

## Set rules in Settings

In [[fact:fullstory#privacy_path]], open **Element Privacy Rules** and click **Create Rule**. You must be an Admin.[^2] Enter a CSS selector, choose Exclude, Mask or Unmask, and set a scope. The scope **Preview Sessions Only** lets you try a rule on yourself first, which matters most for Unmask.[^1]

Selectors can use classes, IDs, element types, attributes, and child or descendant combinators. Sibling combinators, `:not()`, `:is()`, `:nth-child()`, `*` and comma-separated lists do not work.[^1]

## Unmask a form field

An ordinary Unmask rule does nothing to a field that Form Privacy masks. Add an exception instead:[^3]

1. Open **Element Privacy Rules → Form Privacy Rules** and click the rule that masks the field, such as `input`.
2. Tick **Add exception selectors** and enter a simple selector, such as `.search-bar`. Combined ones such as `.nav .search-bar` are not supported.
3. For a checkbox or radio button, add the same exception to the generic `input` rule too.

## Beyond page elements

| Data | Default | Where to change it |
|---|---|---|
| Page addresses | The values of `password`, `token`, `jwt` and `code` are blocked, as is `#access_token`[^5] | **URL Privacy Rules**. You can add rules, but not edit or delete the default one |
| Request and response bodies | Not captured until you allow specific ones[^6] | **Network Privacy Rules** |
| Request and response headers | A set Fullstory considers safe[^2] | **Header Privacy Rules** |
| IP addresses | Discarded once the session is processed, within 30 days[^7] | **General Privacy Settings** |

URL rules can take 15 minutes to apply and never change what was already recorded. A rule that is too broad can also block your stylesheet addresses, and replays then look broken.[^5] To remove something already captured, see [Delete data](doc:fullstory/admin/delete-data#if-sensitive-data-was-captured).
