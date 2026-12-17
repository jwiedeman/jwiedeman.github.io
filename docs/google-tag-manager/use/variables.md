---
title: "Variables"
summary: "Use built-in values and create your own from the data layer, URL, cookies, page elements, lookup tables or code."
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
  - https://www.simoahava.com/analytics/variable-guide-google-tag-manager/
  - https://support.google.com/tagmanager/answer/7683056
  - https://support.google.com/tagmanager/answer/7683362
  - https://support.google.com/tagmanager/answer/9121006
  - https://support.google.com/tagmanager/answer/7182738
  - https://developers.google.com/tag-platform/security/guides/csp
  - https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
order: 3
---

A variable is a named value that GTM works out when it is needed. Write it as `{{Name}}`. The full lists are [built-in variables](doc:google-tag-manager/reference/built-in-variables) and [variable types](doc:google-tag-manager/reference/variable-types).

## Built-in variables

Only a few are on at first. **Variables → Built-In Variables → Configure** enables the rest, such as Click URL or Scroll Depth Threshold. Enable only what you use.

## Make your own

1. **Variables → User-Defined Variables → New → Variable Configuration**.
2. Choose the source. Prefer them in this order:

| Source | Type | Why this position |
|---|---|---|
| Data layer | Data Layer Variable | Set on purpose by your code |
| Address | URL | Stable. Can return the host, the path, the fragment or one query parameter |
| Cookie | 1st Party Cookie | Fine for simple values. Cannot read `HttpOnly` cookies |
| Global JavaScript | JavaScript Variable | Stops working if the site renames it |
| Page HTML | DOM Element | Returns `null` when a redesign removes the element |

3. Save with a name that shows the type, such as `DLV - ecommerce.value`.

## Transform without code

- **Lookup Table**: exact, case-sensitive match of one variable to an output. For example hostname to GA4 ID, so that staging data never reaches the live property.
- **RegEx Table**: the same with patterns, first match wins. By default a pattern must match the whole input and ignores case; both can be changed in its advanced settings.
- **Format Value**, at the bottom of every user-defined variable: change case, convert to a number, or replace `undefined`, `null`, `true` and `false`.
- **Constant**: one place for an ID used by many tags.

Set a default value on tables, so that a miss gives a result you chose.

## Custom JavaScript variables

An unnamed function that returns a value:

```javascript
function() {
  var price = {{DLV - price}};
  return price ? Number(String(price).replace(/[^0-9.]/g, '')) : undefined;
}
```

- Do not use them to *do* anything, such as pushing to the data layer or writing a cookie. GTM may run a variable several times, and in preview it runs all of them on every event.
- They return `undefined` on sites whose [security policy](doc:google-tag-manager/setup/content-security-policy) forbids `eval`.
- If one needs more than a few lines, the logic belongs in the site's code or in a [custom template](doc:google-tag-manager/use/templates).

## When a variable is `undefined`

Open [preview](doc:google-tag-manager/use/preview), select the event on which the tag fires, and read the **Variables** tab *for that event*. Look for three things: the value is pushed later, it is spelled differently, or it is nested deeper than the variable expects.
