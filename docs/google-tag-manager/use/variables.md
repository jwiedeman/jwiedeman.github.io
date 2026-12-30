---
title: "Variables"
summary: "Use built-in values and create your own from the data layer, URL, cookies, page elements, lookup tables or code."
status: proven
checked: 2026-12-23
sources:
  - url: https://www.simoahava.com/analytics/variable-guide-google-tag-manager/
    quotes:
      - "is used to denote a helper function that your tags, triggers, and other variables can invoke to retrieve values from"
      - "I find it a bit odd that they're not all activated by default"
      - "there's absolutely no harm in them being available for use"
      - "If you do specify a query key, only the value of this key is returned"
      - "The return value for the URL type you specified in the Component Type selection"
      - "If no DOM Element with the given ID or CSS selector is found, the variable returns the null value."
      - "the value lookup is always exact match and case-sensitive"
      - "If you don't specify a Default Value, the variable will return the undefined value if no match is made."
      - "it's best to store it as a Constant variable instead"
      - "you might find yourself creating infinite loops, pushing stuff into dataLayer multiple times, or severely hurting page performance"
      - "when you change a variable name, all references to the variable are automatically updated"
      - "If no such global variable exists, the undefined value is returned instead."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/measure-spa-gtm
    quotes:
      - "In your workspace, navigate to Variables. Under Built-In Variables, click Configure."
  - url: https://web.dev/articles/tag-best-practices
    quotes:
      - "Keep variable usage to a minimum, as they are continually evaluated by the tag manager."
  - url: https://www.analyticsmania.com/post/custom-javascript-variable-in-google-tag-manager/
    quotes:
      - "select Variables from the left-side navigation and click \"New\" under User-Defined Variables"
      - "The Custom JavaScript variable requires you to use an anonymous function."
      - "This function also must return something."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
    quotes:
      - "Forbids JavaScript from accessing the cookie"
  - url: https://www.simoahava.com/analytics/the-regex-table-variable-in-google-tag-manager/
    quotes:
      - "When a pattern matches, the respective output is returned and processing of the table stops."
      - "If you check Full Matches Only, then all patterns must match the entire input."
      - "If you check Ignore Case, patterns are matched regardless of case."
      - "Google Tag Manager will not warn you of errors in the regular expression"
  - url: https://www.simoahava.com/analytics/format-value-option-in-google-tag-manager-variables/
    quotes:
      - "When you create or modify any variable in GTM, you now see a new option at the bottom of the configuration screen."
      - "This lets you change the case of the string output of the variable to either lowercase or UPPERCASE."
      - "you can now have undefined values fall back to strings or the returned value of other variables"
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "Preview mode needs to resolve the variables at least once per message pushed into dataLayer."
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - "they will evaluate to undefined in the presence of a CSP unless the 'unsafe-eval' directive is given"
      - "Custom Templates are the recommended alternative to Custom JavaScript variables."
  - url: https://www.analyticsmania.com/post/google-tag-manager-debug-mode/
    quotes:
      - "The variable was not available in the Data Layer at the time the event occurred, or the Data Layer Variable name in GTM has a typo."
      - "Data Layer keys are case-sensitive."
  - url: https://www.analyticsmania.com/post/optimized-tagging-experience-in-gtm/
    quotes:
      - "A Lookup Table variable can choose a GA4 Measurement ID based on the website's hostname."
order: 3
---

A variable is a named value that GTM works out when it is needed.[^1] Write it as `{{Name}}`. If you rename one, GTM updates every reference, including those typed into code.[^1] The full lists are [built-in variables](doc:google-tag-manager/reference/built-in-variables) and [variable types](doc:google-tag-manager/reference/variable-types).

## Built-in variables

They are not all on at first.[^1] **Variables → Built-In Variables → Configure** enables the rest, such as Click URL or Scroll Depth Threshold.[^2] Google's web.dev guide advises keeping the number of variables low, because GTM keeps evaluating them.[^3] Simo Ahava sees no harm in having all the built-in ones on.[^1]

## Make your own

1. **Variables → User-Defined Variables → New**, then choose the type under Variable Configuration.[^4]
2. Prefer the sources in this order:

| Source | Type | Why this position |
|---|---|---|
| Data layer | Data Layer Variable | Set on purpose by your code |
| Address | URL | Stable. Can return the host, the path, the fragment or one query parameter[^1] |
| Cookie | 1st Party Cookie | Fine for simple values. Cannot read `HttpOnly` cookies, which are hidden from JavaScript[^5] |
| Global JavaScript | JavaScript Variable | Returns `undefined` once the site renames it[^1] |
| Page HTML | DOM Element | Returns `null` when a redesign removes the element[^1] |

3. Save with a name that shows the type, such as `DLV - ecommerce.value`.

## Transform without code

- **Lookup Table**: exact, case-sensitive match of one variable to an output.[^1] For example hostname to GA4 ID,[^11] so that staging data never reaches the live property.
- **RegEx Table**: the same with patterns, first match wins. **Full Matches Only** and **Ignore Case** change how strict it is. GTM does not warn you about a broken pattern, so test it in preview.[^6]
- **Format Value**, at the bottom of every user-defined variable: change case, or replace `undefined`, `null`, `true` and `false`.[^7] The [reference](doc:google-tag-manager/reference/variable-types#format-value) has the rest.
- **Constant**: one place for an ID used by many tags.[^1]

Decide what should happen when no row matches. Without a default, a miss returns `undefined`.[^1] For a destination lookup, avoid making the production ID the default.

### Route traffic by hostname

Use **Page Hostname** as the lookup input and replace the destinations below with your own IDs.[^11]

| Input | Intended destination |
|---|---|
| `www.example.com` | Production property |
| `shop.example.com` | Production property |
| `staging.example.com` | Test property |
| Any other hostname | No production hit |

Use a [trigger condition](doc:google-tag-manager/use/triggers#match-two-paths-on-one-host) to restrict the production tag to approved hosts. Test both a known host and an unlisted one in [Preview](doc:google-tag-manager/use/preview). A lookup returning `undefined` is a variable result, so check whether the tag actually fired as well.

## Custom JavaScript variables

An unnamed function that returns a value:[^4]

```javascript
function() {
  var price = {{DLV - price}};
  if (typeof price === 'number') {
    return isFinite(price) && price >= 0 ? price : undefined;
  }
  if (typeof price !== 'string') return undefined;
  var text = price.trim();
  if (!/^\$?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(text)) return undefined;
  var amount = Number(text.replace(/[$,]/g, ''));
  return isFinite(amount) ? amount : undefined;
}
```

Use this only for nonnegative amounts in a known format. Prefer a numeric price from the site. If you receive display text, this example expects US grouping and a decimal point. It passed 22 local JavaScript tests with the GTM variable replaced by test inputs. It has not run in a live container.

| Input | Output | Reason |
|---|---|---|
| `"$1,299.00"` | `1299` | Valid thousands separator |
| `"0"` | `0` | An explicit zero is a valid price |
| Empty string or `"sold out"` | `undefined` | No price was supplied |
| `"12,50"` | `undefined` | Removing the comma would turn 12.50 into 1250 |
| `"-12.00"` | `undefined` | Removing the sign would turn a negative amount positive |

The text `"1,299"` is ambiguous across locales. This example reads it as 1299. If the site switches formats by language, send the numeric amount directly instead of inferring the locale from punctuation.

- Do not use them to *do* anything, such as pushing to the data layer or writing a cookie. GTM may run a variable several times, which can repeat the push or start an endless loop.[^1] In preview it runs them at least once per data layer message.[^8]
- They return `undefined` on sites whose [security policy](doc:google-tag-manager/setup/content-security-policy) does not allow `unsafe-eval`. A [custom template](doc:google-tag-manager/use/templates) does not have that problem.[^9]
- If one needs more than a few lines, the logic belongs in the site's code or in a template.

## When a variable is `undefined`

Open [preview](doc:google-tag-manager/use/preview), select the event on which the tag fires, and read the **Variables** tab *for that event*. The usual causes are that the value is pushed later, or that the name is spelled differently, including upper and lower case.[^10] Also check whether it is nested deeper than the variable expects.
