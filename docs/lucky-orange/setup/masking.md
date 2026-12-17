---
title: Masking
summary: Lucky Orange always replaces typed input with asterisks and blocks card and social security numbers; add the lo-sensitive class to scramble other content, or turn on Scramble Text for the whole site.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.luckyorange.com/libraries/browser/privacy-tools
  - https://help-preview.luckyorange.com/article/414-what-is-sensitive-content-and-how-does-lucky-orange-protect-it
  - https://help-preview.luckyorange.com/article/290-how-to-use-text-scrambling
  - https://help-preview.luckyorange.com/article/407-why-do-asterisks-show-in-session-recordings
  - https://help-preview.luckyorange.com/article/342-what-information-does-lucky-orange-collect-about-my-visitors
  - https://help-preview.luckyorange.com/article/341-how-to-adjust-visitor-ip-address-display-and-storage-settings
order: 3
---

All masking happens in the browser before data is sent.

## Always hidden

- Every keystroke in `<input>` and `<textarea>`, shown as asterisks. This applies even to harmless fields such as search, and cannot be disabled.
- Credit card numbers and social security numbers.

Everything else on the page is captured as HTML, including text, images and console logs. A confirmation page that repeats the customer's address, for example, is recorded in full unless you act.

## Hide parts of the page

Add the class `lo-sensitive` (or `losensitive`) to an element. Its text is scrambled and its images blanked, for the element and all its children.

```html
<div class="order-summary lo-sensitive">
  <p>Shipping to 12 Example Street</p>
  <p class="lo-not-sensitive">Estimated delivery: 3 days</p>
</div>
```

`lo-not-sensitive` (or `lonotsensitive`) reverses it for a child, but never unmasks keystrokes, card numbers or social security numbers. The markup follows Lucky Orange's developer guide and was not tested against a live site.

## Scramble the whole site

Account Owners and Admins can open [[fact:lucky-orange#privacy_path]] and switch on **Scramble Text**. Every text node is replaced with random letters before sending, keeping word lengths, punctuation and styling, so "Thank you" might replay as "Qyggn jdh". Scrambling is random and cannot be undone. Use `lo-not-sensitive` to let safe text such as navigation through.

## IP addresses

By default Lucky Orange hashes visitors' IP addresses, so you can search by IP but it never sees or shows the address. **Display and store visitor IP** in [[fact:lucky-orange#privacy_path]] changes that; Lucky Orange suggests taking legal advice first.

## What masking does not reach

URLs and UTM parameters, page titles, custom user data and event metadata you send are stored as given. Do not put personal data in them unless you mean to.
