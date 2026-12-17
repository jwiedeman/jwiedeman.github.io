---
title: Masking
summary: Hotjar hides typed input, long numbers and email addresses by default; you add data-hj-suppress to hide other content and data-hj-allow to reveal safe input fields.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.hotjar.com/hc/en-us/articles/36819956605329
  - https://help.hotjar.com/hc/en-us/articles/36820034730641
  - https://help.hotjar.com/hc/en-us/articles/36819965976977
  - https://help.hotjar.com/hc/en-us/articles/36819988791313
  - https://help.hotjar.com/hc/en-us/articles/36819965075473
  - https://help.hotjar.com/hc/en-us/articles/46691014447761
order: 3
---

Hotjar calls masking **suppression**. It happens in the visitor's browser before anything is sent, so suppressed content never reaches Hotjar. The other side of that: changing a setting does not clean up sessions already recorded. Set masking up before real visitors arrive.

## What is hidden without any work

| Content | Shown in recordings as |
|---|---|
| Anything typed into text fields | `***` (random length) |
| Number fields | `111` |
| Date fields | `01/01/1979` |
| Input placeholders | `***` |
| Numbers of [[fact:hotjar#digit_mask]], with or without separators | Always hidden, cannot be turned off |
| Numbers and email addresses in page text | Hidden by default, can be turned off |

## Site-wide settings

Open the site's settings (gear icon in [[fact:hotjar#sites_page]]) and go to **Data suppression**. You need the Admin permission.

- **Location information**: drop the visitor's country.
- **On-page content**: hide all text, images and video, for the whole site or for chosen pages. Images become hatched boxes of the same size.
- **On-page text**: hide all text.
- **On-page numeric text** and **On-page email addresses**: on by default.
- **Suppress keystroke data on allowed input fields**: on by default. It overrides `data-hj-allow` until you untick it.

## Hide one element

Add `data-hj-suppress` to the element, as an attribute or a class. It hides the element's text and images and everything inside it.

```html
<div data-hj-suppress>
  <p>Account number and balance</p>
  <img src="avatar.png" alt="">
</div>
```

This markup follows Hotjar's examples and was not tested against a live site. Inline `<svg>` elements cannot be suppressed. An SVG used as an image source can.

## Reveal an input field

Search boxes and quantity fields are often harmless and useful to see. Add `data-hj-allow` to each field, then untick **Suppress keystroke data on allowed input fields**. The attribute only works on `<input>` and `<textarea>`, and only on the element it is on; putting it on a parent does nothing.

Some fields stay hidden whatever you do: type `password` or `email`, fields whose `name` or `id` looks personal (for example `email`, `phone`, `address`, `zip`, `dob`, `cc`, `cvv`, `ssn`), and anything that looks like an email address or a long number.

## What masking does not cover

- **URLs.** Hotjar records page addresses. Personal data in a path or query string is captured.
- **Events and user attributes** you send yourself. Hotjar rejects email addresses and long numbers in events, but other values are your responsibility.

Accounts that move to Contentsquare keep their suppression settings and `data-hj-suppress` attributes. Contentsquare does not record keystrokes at all, even on allowed fields.
