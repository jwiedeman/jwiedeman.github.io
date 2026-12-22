---
title: "hreflang"
group: "Crawling and indexing"
order: 7
terms: ["hreflang"]
summary: "The rules for hreflang tags, the mistakes that make Google ignore them, and how to check them now that Search Console does not."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/specialty/international/localized-versions
    quotes:
      - "Each language version must list itself as well as all other language versions."
      - "Alternate URLs must be fully-qualified, including the transport method (http/https)"
      - "Alternate URLs do not need to be in the same domain."
      - "If two pages don't both point to each other, the tags will be ignored."
      - "hreflang or the HTML lang attribute to detect the language of a"
      - "page; instead, we use algorithms to determine the language."
      - "The three methods are equivalent from Google's perspective"
      - "This is useful for non-HTML files (like PDFs)."
      - "in ISO 639-1 format"
      - "in ISO 3166-1 Alpha 2"
      - "such as es-419, aren't supported"
      - "You can't specify the country code by itself."
      - "en-GB: English language content, for users in the UK"
      - "be is the Belarusian language code"
      - "using EU, UN, or UK"
      - "part of the annotation"
      - "zh-Hans: Chinese (Simplified)"
      - "The hreflang value is case-insensitive"
      - "value is used when no other language/region matches the"
      - "count towards the URL limit for sitemaps."
      - "generic English (en) page for searchers in the US, UK, and all other English-speaking"
      - "you can omit some languages on some pages; Google will still process the ones that point to each other"
  - url: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
    quotes:
      - "make sure to specify a canonical page in the same language, or the best possible"
  - url: https://developers.google.com/search/docs/crawling-indexing/valid-page-metadata
    quotes:
      - "Once Google detects one of these invalid elements, it assumes the end of"
      - "rendering it invalid are"
  - url: https://www.seroundtable.com/google-search-console-international-targeting-too-gone-34133.html
    quotes:
      - "Sep 22, 2022"
      - "Google will continue to support and use hreflang tags on your pages."
      - "the international targeting tool in Search Console will be deprecated after September 22"
  - url: https://www.seroundtable.com/bing-hreflang-weak-signal-30099.html
    quotes:
      - "Sep 11, 2020"
      - "hreflang is indeed a far weaker signal than content-language at Bing"
      - "We are able to figure language(s) and markets from links and who is visiting your web sites."
  - url: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
    quotes:
      - "All supported formats limit a single sitemap to 50MB (uncompressed) or 50,000"
---

`hreflang` tells Google which pages are versions of each other for different languages or countries, so that it can show each searcher the right one. It does not tell Google what language a page is in. Google works that out from the text.[^1] To choose domains and folders for each market, start with the [international audit](doc:concepts/seo/international-seo-audit).

## The tags

Every version carries the same full set, including a line for itself:[^1]

```html
<link rel="alternate" hreflang="en" href="https://example.com/page">
<link rel="alternate" hreflang="en-GB" href="https://example.com/uk/page">
<link rel="alternate" hreflang="de" href="https://example.de/seite">
<link rel="alternate" hreflang="x-default" href="https://example.com/choose">
```

- Addresses must be complete, with `https://`. They may be on different domains.[^1]
- `x-default` is the fallback for people whose language you do not cover. It suits a language selector page best.[^1]
- With several regional versions of one language, also offer one for the language alone, such as `en`. It may be one of the regional pages.[^1]

## Codes

The first part is a language (ISO 639-1), and the optional second part a country (ISO 3166-1 alpha-2).[^1]

| Wrong | Right | Reason |
|---|---|---|
| `en-UK` | `en-GB` | The country code of the United Kingdom is GB. Google ignores the `UK` part[^1] |
| `be` for Belgium | `nl-BE`, `fr-BE`, `de-BE` | A country cannot stand alone. `be` means Belarusian[^1] |
| `es-419` for Latin America | `es`, or one tag per country | Region codes outside the ISO list are not supported[^1] |

For Chinese, `zh-Hans` and `zh-Hant` name the script. Upper or lower case makes no difference.[^1]

## Why Google ignores the tags

**No return link.** If two pages do not both point to each other, the tags are ignored.[^1] This is the usual result of adding a market to new pages only. The loss is limited to the pairs that do not match: Google still uses those that do.[^1]

**The canonical tag points to another language.** A German page whose canonical is the English page is asking not to be shown. Google asks for a canonical in the same language.[^2] Normally each version is its own canonical.

**The tags are not in the head.** An `<iframe>` or `<img>` inside the `<head>` makes Google assume that the head has ended, and everything after it is skipped.[^3] Snippets pasted into the head are the place to look. Put the hreflang tags above them.

**The addresses redirect or fail.** List the final address of each version, not one that redirects by country. An address that redirects or returns an error has no tags of its own to point back with.

## Head, header or sitemap

Google treats all three methods as equal and sees no benefit in using more than one.[^1]

- **HTML head:** the simplest, but 30 versions add 30 lines to every page.
- **HTTP `Link` header:** for PDFs and other files that are not HTML.[^1]
- **Sitemap:** one file to maintain, and no weight on the pages. Each version needs its own `<url>` entry that lists all versions. These lines do not count toward the limit of 50,000 addresses,[^1] but they do fill up the limit of 50 MB per file.[^6]

## Check the return links

Search Console used to report errors in its International Targeting report. Google retired that report in September 2022 and said it would go on supporting the tags.[^4] You now need a crawler or a script.

This one tests one page and all the versions it lists. It needs Node.js 18 or later, and we ran it against live multilingual sites in December 2026. It reads quoted tags in the HTML only, not headers or sitemaps.

```js
// node hreflang-check.mjs https://example.com/en/page
const start = process.argv[2];
const read = async (url) => {
  const res = await fetch(url, { redirect: 'manual' });
  if (res.status !== 200) return { status: res.status, urls: [] };
  const links = (await res.text()).match(/<link\b[^>]*>/gi) ?? [];
  const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*["']([^"']*)["']`, 'i'))?.[1].replaceAll('&amp;', '&');
  const urls = links.filter((t) => attr(t, 'hreflang') && attr(t, 'href')).map((t) => new URL(attr(t, 'href'), url).href);
  return { status: 200, urls };
};
const first = await read(start);
if (!first.urls.includes(new URL(start).href)) console.log('page does not list itself');
for (const url of new Set(first.urls)) {
  const page = await read(url);
  const ok = page.urls.includes(new URL(start).href);
  console.log(page.status !== 200 ? page.status : ok ? 'ok' : 'NO RETURN LINK', url);
}
```

A number in place of "ok" is a status code: that version redirects, is missing, or refuses scripts. Use the exact address from the tags as your starting point.

## Other search engines

Fabrice Canel of Bing called `hreflang` a far weaker signal there than `content-language`, according to a Search Engine Roundtable report on his 2020 tweets. He added that Bing works out languages and markets from links and from who visits.[^5] The `lang` attribute on the page serves browsers and screen readers: see [page language](doc:concepts/accessibility/language-attribute).
