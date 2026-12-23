---
title: "Mobile redirects"
group: "Pages on phones"
order: 3
summary: "How to run or retire a separate mobile site such as m.example.com without losing pages from Google or sending visitors to the wrong place."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing
    quotes:
      - "Google recommends Responsive Web Design because it's the easiest design pattern to implement and maintain."
      - "Google uses the mobile version of a site's content"
      - "If different URLs redirect to the same URL (for example, to the home page on mobile devices) after your domain is enabled for mobile-first indexing, all these pages will be missing from the index."
      - "The desktop URL is always the canonical, and the mobile version is the alternate of that URL."
      - "If a page on your desktop site serves normal contents and your mobile site's version of that page serves an error page, this page will be missing from the index."
      - "includes a link element that points to itself as the canonical URL, followed by another link element that points to the mobile version"
      - "Most of the time, URL fragments are not indexable"
      - "Use the same robots meta tags on the mobile and desktop site."
      - "this configuration relies on the user-agent and Vary HTTP headers to redirect users to the device-appropriate version of the site"
      - "must point to mobile URLs, and similarly desktop URL hreflang must point to desktop URLs."
  - url: https://www.rfc-editor.org/rfc/rfc9110
    quotes:
      - "(e.g., 200, 203, 204, 206, 300, 301, 308, 404, 405, 410, 414, and 501 in this specification) can be reused by a cache with heuristic expiration"
      - "all other status codes are not heuristically cacheable"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Vary
    quotes:
      - "Including a Vary header ensures that responses are separately cached based on the headers listed in the Vary field."
  - url: https://developers.google.com/search/docs/crawling-indexing/301-redirects
    quotes:
      - "The 301 and 308 status codes mean that a page has permanently moved to a new location."
      - "Only use JavaScript redirects if you can't do server-side or meta refresh redirects."
  - url: https://developers.google.com/search/docs/essentials/spam-policies
    quotes:
      - "Showing desktop users a normal page while redirecting mobile users to a completely different spam domain"
      - "Hackers might inject malicious code to your website that redirects some users to harmful or spammy pages. The kind of redirect sometimes depends on the referrer, user agent, or device."
      - "there is no redirect when you visit the same URL directly from a browser"
---

A site with one responsive design needs no mobile redirect. Google recommends that design as the easiest to build and maintain.[^1] Redirects by device matter only if you still run a separate mobile site, usually on `m.example.com`, or are closing one.

## If you keep a separate mobile site

Google indexes the mobile version of a site.[^1] So a fault that only phone users see can remove pages from search for everybody. Its guide for separate URLs comes down to these rules:[^1]

- **Match page to page.** `example.com/boots` goes to `m.example.com/boots`. If many desktop pages redirect phones to the mobile home page, all of them drop out of the index.
- **No errors on the mobile side.** If the desktop page works and its mobile version returns an error, the page is dropped too. Where no mobile version exists, do not redirect.
- **No fragments.** Addresses such as `m.example.com/#/boots` mostly cannot be indexed.
- **Same content rules.** Use the same robots meta tags on both versions. A `noindex` left on the mobile site counts.
- **Link the pairs.** The desktop page is always the canonical one. In each language, `hreflang` on a mobile page points to mobile addresses, and on a desktop page to desktop addresses. The canonical tags for a pair are below.

On the desktop page:

```html
<link rel="canonical" href="https://example.com/boots">
<link rel="alternate" media="only screen and (max-width: 640px)" href="https://m.example.com/boots">
```

On the mobile page, only the link back:

```html
<link rel="canonical" href="https://example.com/boots">
```

## Stop caches from mixing up devices

A redirect that depends on the device must not be stored and replayed to other devices. Two things prevent that:

- Send it as a 302. Caches may keep a 301 on their own judgment, but not a 302, unless the response has explicit cache headers.[^2]
- Add `Vary: User-Agent`, which tells caches to store a separate copy for each value of that header.[^3] Put it on the normal desktop response as well as on the redirect.

Check how your CDN treats `Vary`. If it ignores the header, desktop visitors can be sent to the mobile site. Either turn off caching for these addresses or have the CDN sort visitors by device itself.

## Close a mobile site

1. Make the main site responsive and confirm that it has everything the mobile pages had.
2. Remove the rule that sends phones to the mobile site. Leaving it in place while adding the next one creates a loop.
3. Redirect each mobile address to its own desktop address with a 301 or 308, which mean a permanent move.[^4] Do it on the server. Google advises JavaScript redirects only when nothing else is possible.[^4]
4. Remove the `rel="alternate"` links to the mobile site.
5. Keep the mobile hostname and its certificate running, because old links and bookmarks still point there.

On Apache, in the `.htaccess` file of a mobile host that uses the same paths (an example, not run on a live server):

```apache
RewriteEngine On
RewriteCond %{HTTP_HOST} ^m\.example\.com$ [NC]
RewriteRule ^(.*)$ https://example.com/$1 [R=301,L,NE]
```

In analytics, expect visits to move from one hostname to the other. Remove the mobile hostname from filters and cross-domain settings only after its traffic has died down.

## Test it

Request a deep page as each device and read the status and `Location` lines:

```bash
curl -sI -A "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile" https://example.com/boots
curl -sI -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" https://example.com/boots
```

Expect one hop at most. For longer ones see [redirect chains](doc:concepts/seo/redirect-chains).

## Phones sent to a site you do not know

If only phone visitors land on a strange domain, suspect a hacked site or a bad advertising script. Injected redirects can depend on the device or on arriving from a search result, so they may not show when you type the address yourself. Google treats sending mobile users to a different spam domain as a violation of its spam policies.[^5] Test with a phone, from a search result, and start by checking recently changed files and [third-party scripts](doc:concepts/web-performance/third-party-scripts).
