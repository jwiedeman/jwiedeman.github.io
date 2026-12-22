---
title: "Open redirects"
group: "Attacks and exposure"
order: 7
summary: "How links on your domain that forward anywhere are abused, why click trackers are the usual culprit, and how to close them."
status: proven
checked: 2026-12-22
sources:
  - url: https://cwe.mitre.org/data/definitions/601.html
    quotes:
      - "The web application accepts a user-controlled input that specifies a link to an external site, and uses that link in a redirect."
  - url: https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html
    quotes:
      - "Because the server name in the modified link is identical to the original site, phishing attempts may have a more trustworthy appearance."
      - "Where possible, have the user provide short name, ID or token which is mapped server-side to a full target URL."
      - "This provides the highest degree of protection against the attack tampering with the URL."
      - "Do not use raw prefix or suffix matching"
      - "Compare the parsed scheme, canonical host, and effective port against an explicit allowlist"
  - url: https://www.mimecast.com/threat-intelligence-hub/google-redirect-abuse-powers-phishing-and-spam-delivery/
    quotes:
      - "they frequently pass domain reputation checks, URL rewrite policies, and user scrutiny"
  - url: https://developers.google.com/search/blog/2009/01/open-redirect-urls-is-your-site-being
    quotes:
      - "Systems to track clicks for affiliate programs, ad programs, or site statistics might be open as well."
      - "In some cases, login pages will redirect users back to the page they were trying to access."
      - "Spammers will generate links to make the redirects appear in search results"
      - "Consider signing your redirects."
      - "or spikes in traffic to redirect URLs on your site"
      - "This won't solve the problem completely, as attackers could still use your domain in email spam."
  - url: https://services.google.com/fh/files/misc/paralleltrackingworkshop.pdf
    quotes:
      - "https://example.tracker.com/?c_id=123&t_url={unescapedlpurl}"
  - url: https://datatracker.ietf.org/doc/html/rfc3986
    quotes:
      - "A relative reference that begins with two slash characters is termed a network-path reference"
---

An open redirect is an address on your site that forwards to whatever its parameter says (CWE-601):[^1]

```text
https://www.example.com/out?url=https://attacker.example
```

The link starts with your name, so people trust it,[^2] and so do filters. Mimecast, an email security company, describes the same trick with Google's own redirects: links on a trusted domain often get past reputation checks.[^3] Nothing on your site is broken into. Your reputation is what gets used.

## Marketing builds most of them

Google's list of redirects that spammers abuse includes systems that count clicks for affiliate programs, ads and site statistics, as well as login pages that send people back to where they were.[^4] Look for these:

- `/out?url=`, `/go?to=` and similar links that count outbound clicks
- Affiliate and partner redirects, often from a plugin
- Your own click tracker for ads, which takes the landing page as a parameter. An example in Google's own training material has this form: `https://example.tracker.com/?c_id=123&t_url={unescapedlpurl}`[^5]
- Login, logout, language and consent pages with `return`, `next` or `redirect`

Outbound clicks no longer need a redirect at all. A click event measures them in the browser, and the link can point straight to its destination. Remove the script if that was its only purpose.

## Close it

1. **Use an ID instead of an address.** `/go/spring-partner` looks up the destination in a table on your server. OWASP rates this as the strongest protection.[^2]
2. **For returns within your own site**, accept only a path and use your framework's function for local redirects. Checking that it starts with `/` is not enough, since `//attacker.example` is a valid reference to another host.[^6]
3. **If you must accept full addresses**, parse them and compare the scheme, host and port with a fixed list.[^2] Text comparisons fail: `https://www.example.com.attacker.example` begins with your address and belongs to someone else.
4. **If the destinations cannot be listed**, sign them. The server adds a signature when it creates the link and refuses any link without a valid one.[^4] This suits ad and email trackers.

```javascript
// Returns a safe address on this site, or the home page. Node.js or browser.
function safeReturn(value, origin) {
  try {
    const url = new URL(value, origin);
    return url.origin === origin ? url.href : origin + '/';
  } catch {
    return origin + '/';
  }
}
```

Blocking the script in `robots.txt` keeps the links out of search results, but does not stop their use in email.[^4]

## Signs of abuse

Google suggests watching for sudden traffic to redirect addresses.[^4] A tag-based tool such as Google Analytics will not show it, because a server redirect sends the visitor on before any tag loads. Look in the server or CDN logs, and search `site:example.com` for results that have nothing to do with you.

When you fix a redirect that campaigns still use, keep the parameters. A new version that drops `utm_` tags or click IDs closes the hole and loses the attribution. Test it with a real ad address.
