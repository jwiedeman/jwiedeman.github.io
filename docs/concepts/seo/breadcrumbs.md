---
title: "Breadcrumb markup"
group: "Structured data"
order: 2
summary: "BreadcrumbList markup sets the trail shown in Google's desktop results. How to write it, and why it no longer shows on phones."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/appearance/structured-data/breadcrumb
    quotes:
      - "This feature is available on desktop in all regions and languages where Google Search is available."
      - "define a BreadcrumbList that contains at least two"
      - "We recommend providing breadcrumbs that represent a typical user path to a page, instead of mirroring the URL structure."
      - "for the top level path (your site's domain or host name), nor for the page itself"
      - "If item isn't included for the last item, Google uses the URL of the containing page."
      - "Position 1 signifies the beginning of the trail."
      - "you can specify multiple breadcrumb trails for a single page"
  - url: https://developers.google.com/search/blog/2025/01/simplifying-breadcrumbs
    quotes:
      - "continues to have two parts: the domain and breadcrumb."
      - "longer show breadcrumbs on mobile search results in all languages and regions"
      - "there's nothing you need to do, as we continue to support breadcrumb markup for use in desktop search results"
      - "The breadcrumb rich result report in Search Console continues on"
  - url: https://developers.google.com/search/docs/appearance/structured-data/sd-policies
    quotes:
      - "Don't mark up content that is not visible to readers of the page"
  - url: https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/
    quotes:
      - "Breadcrumb trail is contained within a navigation landmark region."
      - "The link to the current page has aria-current set to page."
---

Breadcrumb markup tells Google which trail to show beside your address in a search result, such as "Books › Science Fiction". It works on desktop only.[^1] Google dropped breadcrumbs from mobile results in January 2025, and phones now show just the domain. Existing markup needs no change.[^2]

So this is a small gain in search appearance. The visible links do more: they give visitors a way up from a deep page, and they are plain [internal links](doc:concepts/seo/internal-linking) to your category pages.

## Write the markup

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Shoes",
      "item": "https://www.example.com/shoes"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Running shoes",
      "item": "https://www.example.com/shoes/running"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Trail Runner 2"
    }
  ]
}
</script>
```

Google's rules for the list:[^1]

- It needs at least two items, and `position` counts from 1 at the start of the trail.
- Every item needs `name` and `item`, except that the last may leave out `item`. Google then uses the address of the page itself.
- Neither the home page nor the current page has to be in the list.

## Choose the trail

Follow the path a visitor would typically take, not the folders in the URL.[^1] A product at `/p/83712` can still sit under "Shoes › Running shoes".

A page that belongs to two categories can carry two `BreadcrumbList` blocks.[^1] For most shops one main category per product is simpler, because the visible trail must match: Google's general rules forbid markup for content readers cannot see.[^3] Generate the links and the JSON-LD from the same data so that they cannot disagree.

## Make the visible trail accessible

The W3C pattern puts the links inside a labeled navigation landmark and marks the link to the current page with `aria-current="page"`.[^4]

```html
<nav aria-label="Breadcrumb">
  <ol>
    <li><a href="/shoes">Shoes</a></li>
    <li><a href="/shoes/running">Running shoes</a></li>
    <li><a href="/shoes/trail-runner-2" aria-current="page">Trail Runner 2</a></li>
  </ol>
</nav>
```

## If the trail is wrong in results

Check on a desktop first; a missing trail on a phone is normal. Next, look for a second `BreadcrumbList` on the page. Google allows several trails on a page,[^1] but if a theme and an SEO plugin each add one, they may name different categories. Then test the live URL in the Rich Results Test and look at the breadcrumb report in Search Console, which Google kept when it changed the mobile results.[^2]
