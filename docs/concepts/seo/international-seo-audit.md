---
title: "International audit"
group: "Start here"
order: 5
summary: "Check a site that serves several countries or languages: addresses, redirects, detected language, duplicates and country signals, with hreflang last."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
    quotes:
      - "Google recommends using different URLs for each language version of a page rather than using"
      - "HTTP requests without setting Accept-Language in the request header."
      - "Avoid automatically redirecting users from one language version of a site to a"
      - "Consider adding hyperlinks to other language versions of a page."
      - "Google uses the visible content of your page to determine its language."
      - "avoiding side-by-side translations"
      - "Can only target a single country"
      - "Clear geotargeting"
      - "Low maintenance (same host)"
      - "Easy separation of sites"
      - "Separation of sites harder"
      - "URL-based segmentation difficult"
      - "Google treats some ccTLDs (such as"
      - "this list may change"
      - "include local addresses and phone numbers on the pages, the use of local language"
      - "it is not a definitive signal"
      - "Google ignores locational meta tags"
      - "pick a preferred version and use the"
      - "This can improve your page rankings in the target country, but at the"
      - "Don't use IP analysis to adapt your content."
      - "Most, but not all, Google crawls originate"
      - "Users might not recognize geotargeting from the URL alone"
  - url: https://developers.google.com/search/docs/specialty/international/locale-adaptive-pages
    quotes:
      - "Google might not crawl,"
      - "it like you would treat any other user from that country."
      - "specify the same rules in each locale"
  - url: https://www.seroundtable.com/google-search-console-international-targeting-too-gone-34133.html
    quotes:
      - "Sep 22, 2022"
      - "the ability to target search results to specific countries using Search Console country targeting was determined to have little value for the ecosystem, and is no longer supported"
  - url: https://developers.google.com/search/docs/crawling-indexing/canonicalization
    quotes:
      - "Different language versions of a single page are considered duplicates only if the primary"
      - "use both canonicalization and hreflang"
  - url: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
    quotes:
      - "URLs that are part of hreflang clusters."
---

Work in this order. Each step can hide the problems in the next, and the tags most audits begin with come last.

## 1. Does every version have its own address?

Google recommends a separate address for each language, not one address that changes with cookies or browser settings. Its crawler sends no `Accept-Language` header, and most of its crawling comes from the United States.[^1] A page that adapts to the visitor may therefore be crawled in one version only.[^2]

Test with a plain request, which also sends no language header:

```bash
curl -sIL https://example.com/de/ | grep -iE "^(HTTP|location)"
```

The German address should answer 200 and stay German.

## 2. Is anyone redirected by location?

Google advises against automatic redirects between language versions and against using IP addresses to adapt content, because crawlers and people can both be kept from versions they need.[^1] A site that sends every American visitor to `/us/` also sends most of Googlebot there.

Suggest the other version in a banner instead, and put plain links to all versions on every page. If a country must be blocked for legal reasons, treat Googlebot from that country like any other visitor from there.[^2] Robots rules should be the same in every version.[^2]

## 3. Does Google see the right language?

Google judges the language by the visible text and ignores the `lang` attribute and the address for this purpose. Use one language per page, navigation included, and avoid translations side by side.[^1]

Look for templates that were translated around untranslated text. Google counts those pages as duplicates, while a full translation is not a duplicate.[^4]

## 4. Does the address structure fit the business?

| Structure | For | Against |
|---|---|---|
| `example.de` | Clear country signal[^1] | One country only, and more to buy and run[^1] |
| `de.example.com` | Easy to set up, sites stay separate[^1] | People may not know if "de" means a language or a country[^1] |
| `example.com/de/` | Easy to set up, one host, little upkeep[^1] | The same doubt about "de", and sites are harder to separate[^1] |
| `example.com?loc=de` | | Not recommended by Google[^1] |

Folders suit most companies that run one site with one team. A country domain is worth its cost where the business is separate too, with its own stock, prices and staff. Do not move an established site only to change structure: every address changes, and a move carries its own risk.

Not every country ending is a country signal. Google treats some as generic, among them `.ai`, `.co`, `.io`, `.me` and `.tv`, and does the same with `.eu` and `.asia`. It says the list may change.[^1]

## 5. Are there country signals on the page?

Google also looks at local addresses and phone numbers, local language and currency, links from local sites, and a Business Profile. Server location can count too, but is not decisive. Location meta tags such as `geo.position` are ignored.[^1]

There is no switch for this. Search Console once let you assign a site to a country, and Google withdrew that in 2022 as being of little value.[^3] Targeting one country can also cost you visibility in others,[^1] so a site that sells everywhere in one language should not pretend to be local.

## 6. Do versions in one language compete?

US, UK and Australian pages in English are often near copies. Google says to use both canonical tags and hreflang for regional versions in one language.[^4] If the same German text is on `example.de` and `example.com/de/`, choose the preferred one and mark it with a canonical tag as well as hreflang.[^1]

When Google picks among duplicates by itself, it prefers pages that belong to an hreflang group.[^5] A regional page left out of the group is the likely one to vanish. Ask whether a version with the same text, price and currency needs to exist at all.

## 7. Are the hreflang tags valid?

Check codes, return links and canonical conflicts last, on the addresses that passed the steps above. The rules and a script are on the [hreflang](doc:concepts/seo/hreflang-issues) page.
