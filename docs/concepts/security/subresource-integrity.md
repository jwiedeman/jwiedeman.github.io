---
title: "Subresource Integrity"
group: "Attacks and exposure"
order: 3
terms: ["Subresource Integrity"]
summary: "Pin a third-party file to an exact version with a hash, and why that does not work for analytics tags and tag managers."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Subresource_Integrity
    quotes:
      - "ensuring that the files your web application fetches have exactly the contents that you expect them to have"
      - "elements whose rel attribute value is stylesheet, preload, or modulepreload"
      - "you must include the crossorigin attribute in your markup"
      - "otherwise it will refuse to load the resource, and return a network error"
      - "openssl dgst -sha384 -binary | openssl base64 -A"
      - "the browser will validate the attribute if any of them match"
      - "the browser blocks requests with no-cors mode or without an integrity attribute from being made"
      - "the browser allows requests that violate the policy, but will report violations to the reporting endpoint"
      - "so a request like this will always fail"
  - url: https://sansec.io/research/polyfill-supply-chain-attack
    quotes:
      - "bootcdn.net and staticfile.net still inject malware"
      - "Both CDNs append obfuscated JavaScript to library files such as jQuery and ECharts."
      - "Desktop browsers and repeat downloads get clean copies, so a scan from one server sees nothing."
      - "in February this year, a Chinese company bought the domain and the Github account"
      - "The polyfill code is dynamically generated based on the HTTP headers"
      - "100K+ sites embed it using the cdn.polyfill.io domain"
      - "If your site loads files from these CDNs, host them yourself or use cdnjs."
  - url: https://experienceleague.adobe.com/en/docs/experience-platform/tags/client-side/sri
    quotes:
      - "the only way to make SRI work with a TMS is to update your embed code at the same time that you publish a new build"
      - "For many, this defeats the primary purpose of using a TMS in the first place."
      - "If you still wish to use SRI for your library builds, you must use self-hosting."
      - "It does not include any of the smaller files that may exist."
---

Subresource Integrity (SRI) lets you state the hash of a file next to its address. If the file that arrives does not match, the browser refuses to run it.[^1] It suits a fixed version of a library on a public CDN. It does not suit most analytics and advertising tags, because their vendors change the file at will.

```html
<script src="https://cdn.example.com/library-3.7.1.min.js"
  integrity="sha384-HASH"
  crossorigin="anonymous"></script>
```

It works on scripts and on `<link>` elements for stylesheets and preloads.[^1] Make the hash from a copy that you have checked:[^1]

```bash
cat library-3.7.1.min.js | openssl dgst -sha384 -binary | openssl base64 -A
```

## Why it is worth doing for libraries

In 2024 a new owner of `cdn.polyfill.io` used it to inject malware into the more than 100,000 sites that loaded a script from there. That file was generated to suit each browser,[^2] so no hash could have pinned it. Fixed library files are another matter, and they are attacked too. In December 2026 the security firm Sansec reported two CDNs, `bootcdn.net` and `staticfile.net`, that still add malicious code to common libraries such as jQuery. They do it only for some mobile visitors, so a scan from a server sees a clean file.[^2] A hash check runs in each visitor's browser and catches exactly this.

Hosting the file yourself is often simpler still, and Sansec advises it for those CDNs.[^2] You lose nothing in tracking, and there is one outside party fewer.

## Why not on tags

A tag manager works by changing the contents of its script when you publish. Each change produces a new hash. Adobe says the only way to combine the two is to update the embed code with every build, which for many defeats the purpose. With Adobe's tags you also have to host the library yourself, and the hash covers only the main file and not the smaller ones it loads.[^3]

The same reasoning applies to any tag served from an address without a version number. Pin it, and the day the vendor ships an update your data stops with no visible error on the page. A useful test: if the address contains an exact version, pin it. If not, use a [Content Security Policy](doc:concepts/security/csp-violations) and limit [where the tag runs](doc:concepts/security/script-injection).

Some vendors offer a versioned file or an npm package. That gives you control over updates, and also the duty to [install them](doc:concepts/security/dependency-vulnerabilities).

## When a pinned file will not load

- **`crossorigin` is missing.** For a file on another domain, the check then always fails.[^1]
- **The other server sends no [CORS](doc:concepts/security/cors-issues) permission.** The attribute asks, and the server still has to agree.
- **Something changes the file on the way**, such as an optimizer that minifies scripts. The hash is of the delivered content.

You may list two hashes of the same type. The file loads if either matches,[^1] which helps you switch versions without a gap.

## Requiring integrity everywhere

The header `Integrity-Policy: blocked-destinations=(script)` goes further and blocks every script file that has no `integrity` attribute.[^1] On a marketing site that includes the tag manager and everything it adds. Send `Integrity-Policy-Report-Only` first, which blocks nothing and reports what would have failed.[^1] It makes sense on a payment page with a handful of fixed scripts, and hardly anywhere else.
