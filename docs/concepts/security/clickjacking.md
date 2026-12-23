---
title: "Clickjacking"
group: "Headers"
order: 5
terms: ["clickjacking"]
summary: "Stop other sites from framing your pages with frame-ancestors, and keep previews and visual editors working."
status: proven
checked: 2026-12-22
sources:
  - url: https://cheatsheetseries.owasp.org/cheatsheets/Clickjacking_Defense_Cheat_Sheet.html
    quotes:
      - "also known as UI redress attacks"
      - "This setting is recommended unless a specific need has been identified for framing."
      - "The same rule also applies to the Content Security Policy (CSP) directive frame-ancestors, which must be configured as an HTTP Response Header, not in a <meta> tag."
      - "Cookies marked SameSite=Strict or SameSite=Lax are withheld from cross-site iframe requests."
      - "DoubleClickjacking uses separate windows and requires additional safeguards for sensitive actions."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
    quotes:
      - "these attacks depend on embedding the target site in a site controlled by the attacker"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors
    quotes:
      - "A policy that declares default-src 'none' still allows the resource to be embedded by anyone."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Frame-Options
    quotes:
      - "Modern browsers that encounter response headers with this directive will ignore the header completely."
      - "The document can only be embedded if all ancestor frames have the same origin as the page itself."
  - url: https://www.w3.org/TR/CSP3/
    quotes:
      - "In order to allow backwards-compatible deployment, the frame-ancestors directive overrides the"
  - url: https://experienceleague.adobe.com/en/docs/target/using/experiences/vec/troubleshoot-composer/troubleshooting-issues-related-to-the-visual-experience-composer-vec
    quotes:
      - "Such blocking includes frame-ancestors CSP directives"
      - "The site does not allow itself to be opened in an iFrame."
      - "The Adobe Target Visual Editing Helper extension for Google Chrome can also be used"
  - url: https://storyblok.com/faq/setting-content-security-policy-http-header
    quotes:
      - "The website’s CSP might block clients from loading pages inside an <iframe>."
---

Clickjacking, or UI redressing,[^1] is loading your page in an invisible frame on somebody else's site, so that visitors click your buttons without knowing it. The attack depends on being able to frame you.[^2] One header prevents that:

```text
Content-Security-Policy: frame-ancestors 'none'
```

OWASP recommends `'none'` unless you have a reason to be framed.[^1] Use `'self'` if your own site frames its pages, and list each outside address that needs access.

## Mistakes that leave the page open

- **Relying on `default-src`.** `frame-ancestors` has no fallback. A policy with `default-src 'none'` still lets anybody frame the page.[^3]
- **Using a `<meta>` tag.** Neither `frame-ancestors` nor `X-Frame-Options` works there.[^1]
- **`X-Frame-Options: ALLOW-FROM`.** Modern browsers ignore the whole header if they see this value,[^4] so you have no protection at all.

`X-Frame-Options` is the older header and knows only two useful values, `DENY` and `SAMEORIGIN`. Where both are present, an enforced `frame-ancestors` wins.[^5] You can keep the old header for old browsers without breaking the exceptions in the new one.

`SameSite` cookies add a second layer. With `Lax` or `Strict`, a framed copy of your page does not get the visitor's login.[^1] See [cookie security flags](doc:concepts/security/insecure-cookies). Neither measure stops double-clickjacking, which uses separate windows. OWASP says sensitive actions need extra safeguards against that.[^1]

## What it does to marketing tools

Tags are not affected. They run inside your page, and this header only decides who may put your page inside theirs.

Tools that show your site inside their own interface are affected:

- Adobe Target's visual editor cannot open a site that refuses to be framed. Adobe names `frame-ancestors` and `X-Frame-Options` among the causes, and offers a Chrome extension that gets round it for the person who edits.[^6]
- Content systems with a live preview, such as Storyblok, load your page in a frame and need their address in `frame-ancestors`.[^7]

Other visual testing tools and heatmaps that draw on top of a live page can fail in the same way. The usual sign is a blank panel, while the site itself works.

If there is no such extension, add the vendor's address to `frame-ancestors` instead of removing the protection. If only staff need it, allow it on the preview or staging host and keep production closed. Do not open the login, account and checkout pages for an editor.

If you offer something meant to be embedded, such as a booking form or a player, give it its own path with its own policy. A visit inside such a frame is also measured differently, because your cookies there are [third-party cookies](doc:concepts/tracking/cookie-deprecation).
