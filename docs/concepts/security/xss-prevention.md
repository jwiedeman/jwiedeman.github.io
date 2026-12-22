---
title: "Cross-site scripting (XSS)"
group: "Attacks and exposure"
order: 1
terms: ["XSS"]
summary: "How visitor input turns into running code, where tracking code opens the door, and the defenses in order of value."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS
    quotes:
      - "The code can then do anything that the site's own code can do"
      - "Accepting some input that could have been crafted by an attacker"
      - "This kind of attack is sometimes called stored or persistent XSS"
      - "Most modern templating engines automatically perform output encoding."
      - "This is a backup defense"
  - url: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
    quotes:
      - "When a server template inserts string data into an inline script, use an encoder documented for both the JavaScript string and the enclosing HTML script."
      - "There are many different output encoding methods because browsers parse HTML, JS, URLs, and CSS differently."
      - "When an application needs to accept user-authored HTML, use a maintained HTML sanitizer."
      - "an application that protects 99 places and misses one is still vulnerable"
      - "dangerouslySetInnerHTML without sanitizing the HTML"
  - url: https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html
    quotes:
      - "The most fundamental safe way to populate the DOM with untrusted data is to use the safe assignment property textContent."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
    quotes:
      - "Forbids JavaScript from accessing the cookie"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Trusted_Types_API
    quotes:
      - "Since February 2026, this feature works across the latest devices and browser versions."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
    quotes:
      - "then the browser will only allow your site to pass trusted types to injection sinks"
  - url: https://support.optimizely.com/hc/en-us/articles/4410289675149
    quotes:
      - "Because Optimizely Experimentation cannot apply experiment changes without this ability, do not include this directive in your policy."
---

Cross-site scripting (XSS) happens when a page takes text that an outsider can influence and puts it into the page in a way that the browser runs as code.[^1] The code then has every right your own scripts have: it can read the page, change a form or act as the signed-in visitor.[^1]

The text can come from the address bar, a search box, a comment or a product review. If it is saved and shown to others, one submission reaches every visitor.[^1]

This page is about holes in your own code. Malicious code that arrives through a vendor or a hijacked account is [script injection](doc:concepts/security/script-injection).

## Where tracking code opens the hole

Marketing code is often written outside the normal review, and it handles exactly the values an attacker controls.

**Data layers printed by the server.** A template that writes the search term or a product name into an inline script is a classic case:

```html
<script>
  dataLayer.push({ event: 'search', search_term: '{{ query }}' });
</script>
```

Most template engines encode for HTML automatically,[^1] but this value sits in JavaScript, which has different rules.[^2] The value needs an encoder made for a JavaScript string inside an HTML script.[^2] Plain JSON encoding is not enough if it leaves `</script>` intact, because that closes the block. A safer pattern keeps the value out of script altogether:

```html
<div id="search-data" data-term="{{ query }}"></div>
<script>
  dataLayer.push({ event: 'search', search_term: document.getElementById('search-data').dataset.term });
</script>
```

**Personalization from the URL.** A script that greets visitors by a campaign parameter, or fills a headline from `utm_campaign`, must write with `textContent`, which does not run code.[^3] With `innerHTML` it is a hole that anyone can use by sending a link.

**Custom HTML tags.** A tag manager variable that holds a URL parameter or form value is visitor input. Placed in a Custom HTML tag that builds markup, it carries the same risk as on the page, and no code scanner will see it. Read such values in script and write them as text.

## Defenses, in order of value

1. **Let the framework escape output**, and look for the exceptions. Every place counts: OWASP points out that protecting 99 and missing one leaves you vulnerable.[^2] In React, search for `dangerouslySetInnerHTML`.[^2]
2. **Sanitize when you must accept HTML**, with a maintained library and not your own pattern.[^2]
3. **Add a [Content Security Policy](doc:concepts/security/csp-violations).** MDN calls it a backup defense for the case that the first one fails.[^1]
4. **Mark session cookies `HttpOnly`**, so that scripts cannot read them.[^4] Injected code can still act on the page as the visitor. See [cookie security flags](doc:concepts/security/insecure-cookies).

## Trusted Types and testing tools

Since February 2026, all current browsers support Trusted Types.[^5] With `require-trusted-types-for 'script'` in the policy, the browser refuses plain strings in risky functions such as `innerHTML`.[^6] It is aimed at the holes that arise in browser code, such as the headline example above.

It also stops tools that rewrite the page. Optimizely tells customers not to use the directive, because its experiments cannot be applied under it.[^7] Try it in report-only mode with all your tags running before you decide.
