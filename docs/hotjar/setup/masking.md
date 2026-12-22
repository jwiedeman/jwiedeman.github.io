---
title: Masking
summary: Hotjar hides typed input, long numbers and email addresses by default; you add data-hj-suppress to hide other content and data-hj-allow to reveal safe input fields.
status: proven
checked: 2026-12-22
sources:
  - url: https://script.hotjar.com/modules.3b00393d397cfe9dd0bd.js
    quotes:
      - "return N(Math.max(1,e.length+p()))"
      - 'password:function(){return N()},number:function(){return N(16,"1")}'
      - "return new Date(2839968e5).toISOString().substring(0,t)"
      - 'INPUT:{attrs:["value","placeholder"]},TEXTAREA:{attrs:["value","placeholder"]}'
      - "f=/([+(]{0,2}\\d[-_ ()/]{0,4}){9,}/"
      - "hj.settings.anonymize_digits&&t&&t.length&&(t=t.replace(l,R)),t=t.replace(g"
      - "hj.settings.anonymize_emails&&(t=t.replace(d,R))"
      - 'void 0!==e.attributes["data-hj-suppress"]'
      - 'e.className.indexOf("data-hj-suppress")>-1'
      - 'for(;e&&!y(e);){if(W(e))return!0;e=v(e)}return!1'
      - "static/app/img/suppressed.png"
      - 'hj.settings.recording_capture_keystrokes&&(e.attributes&&void 0!==e.attributes["data-hj-whitelist"]'
      - 'var r="TEXTAREA"===e.tagName||"INPUT"===e.tagName&&!L(e);return r&&B(e)'
      - 'o=["password","email","hidden"]'
      - 's=["address","address1","address2"'
      - 'e.replace(/[\s_-]+/g,"").toLocaleLowerCase()})).some((function(e){return s.indexOf(e)>-1}))'
      - 'r=["button","reset","submit"]'
      - 'pageInfo:{url:e,urlMD5'
      - 'if(c.f.get()||hj.settings.suppress_all)return!0;if(hj.settings.suppress_text)return'
      - '"tracked-features",{tag:{feature:"data-hj-allow"},extraTags:{inputType:e.attributes.type}}),G(e)):r||z(e)'
      - 'INPUT_CHOICE_CHANGE,{value:r,selector:n'
      - 'r=t.is(":checked")'
      - "F=[U,q,function(e){return m(C(e))},function(e){return j(C(e))}]"
  - url: https://documentation.consenter.eu/tools-configuration/hotjar
    quotes:
      - "Organisation Settings → Site Settings → Data suppression"
      - "masked client-side in the visitor's browser before any session data is transmitted"
      - "all images and videos masked client-side before transmission"
      - "keystroke data, numeric sequences, and email address patterns are automatically suppressed"
      - "country of origin suppressed; no location data stored"
  - url: https://docs.contentsquare.com/en/web/personal-data-handling/
    quotes:
      - "are never collected — they are replaced by bullets before the HTML is sent"
order: 3
---

Hotjar calls masking **suppression**. It happens in the visitor's browser before anything is sent.[^2] Sessions recorded before you change a setting were sent under the old one, so set masking up before real visitors arrive.

## What is hidden without any work

Read from Hotjar's script:[^1]

| Content | Sent to Hotjar as |
|---|---|
| Text typed into fields, and placeholders | Asterisks |
| Password fields | 16 asterisks |
| Number fields | A row of sixteen `1`s |
| Date fields | 1 January 1979 |
| Numbers of [[fact:hotjar#digit_mask]] in page text, even with spaces, hyphens, brackets or slashes between | Asterisks, whatever your settings |
| Other numbers, and email addresses, in page text | Asterisks while those settings are on, as they are by default[^2] |

Masked words keep their approximate length: each becomes a run of asterisks one shorter or one longer than the original.[^1] Where the length itself gives something away, hide the whole area another way.

## Site-wide settings

They are under **Organisation Settings → Site Settings → Data suppression**. You can drop the visitor's country, hide all text, or hide all text, images and videos.[^2]

## Hide one element

Add `data-hj-suppress` to the element, as an attribute or a class. It covers everything inside the element too, except what is typed into an input you have [allowed](#reveal-an-input-field). Images are replaced by a placeholder of the same size.[^1]

```html
<div data-hj-suppress>
  <p>Account number and balance</p>
  <img src="avatar.png" alt="">
</div>
```

This sample was not tested against a live site.

## Reveal an input field

Search boxes and quantity fields are often harmless and useful to see. Two things are needed: `data-hj-allow` on the field itself, and keystroke capture switched on for the site. The attribute works only on `<input>` and `<textarea>`; on a parent element it does nothing. The older `data-hj-whitelist` still works. If the site hides all text, that setting wins and the field stays hidden.[^1]

Some fields stay hidden whatever you do:[^1]

- Fields of type `password`, `email` or `hidden`.
- Fields whose content looks like an email address or a number of 9 or more digits.
- Fields whose `name` or `id` is on a built-in list, such as `email`, `phone`, `address`, `zip`, `dob`, `cc`, `cvv` or `ssn`.

Do not lean on that list. It needs an exact match once spaces, hyphens and underscores are removed: `first_name` is caught, `customer_phone` is not. It only matters for fields you have allowed, so allow them one at a time.

## What masking does not cover

- **URLs.** The script records the page address as it is.[^1] Personal data in a path or query string is captured, so keep it out of URLs.
- **Checkboxes and radio buttons.** Whether each one is ticked is sent, along with a selector that identifies it.[^1]
- **User attributes** you send yourself.

After a move to Contentsquare, allowed fields go dark: its tag never collects form field values.[^3]
