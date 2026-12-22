---
title: "Dark mode"
group: "Site health"
order: 10
summary: "Dark mode does not affect ranking. The parts that touch search are your logo, swapped images and text that exists in only one theme."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.searchenginejournal.com/googles-john-mueller-speaks-on-seo-for-dark-mode-websites/331261/
    quotes:
      - "With regards to SEO that's absolutely not a problem."
      - "October 20, 2019"
      - "I don't think dark mode would be a ranking factor."
      - "the way you implement things in CSS doesn't affect how we would pick things up for indexing"
  - url: https://developers.google.com/search/docs/essentials/spam-policies
    quotes:
      - "placing content on a page in a way solely to manipulate search engines and not to be easily viewable by human visitors"
      - "Using white text on a white background"
  - url: https://developers.google.com/search/docs/appearance/structured-data/organization
    quotes:
      - "Make sure the image looks how you intend it to look on a purely white background"
  - url: https://developers.google.com/search/docs/appearance/google-images
    quotes:
      - "Google can find images in src attribute of <img> element (even when it's a child of other elements, such as the <picture> element)."
      - "Google doesn't index CSS images."
  - url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme
    quotes:
      - "Indicates that user has notified that they prefer an interface that has a light theme, or has not expressed an active preference."
      - "A user indicates their preference through an operating system setting (e.g., light or dark mode) or a user agent setting."
  - url: https://developers.google.com/search/docs/crawling-indexing/javascript/fix-search-javascript
    quotes:
      - "To test how Google crawls and renders a URL, use the Rich Results Test or the URL Inspection Tool in Search Console."
---

Adding dark mode does not help or harm your position in Google. John Mueller of Google called it "absolutely not a problem" for SEO in an October 2019 hangout, as reported by Search Engine Journal, and did not think it would be a ranking factor.[^1]

## It is not hidden text

A common worry is that text which matches its background in one theme will count as spam. White text on a white background is indeed one of Google's examples, but the policy covers content placed solely to manipulate search engines.[^2] A color mistake in one theme has no such purpose. It is still a page some visitors cannot read, so check [contrast](doc:concepts/accessibility/color-contrast) in both themes.

## What to check for search

**The logo.** A white logo made for a dark header vanishes on a white page. Google asks that the `logo` in your Organization markup look right on a purely white background.[^3] Point the markup at the dark-on-light version, whatever the site header shows.

**Images that change with the theme.** Google finds images through the `src` of the `<img>`, including inside `<picture>`, and does not index CSS background images.[^4] Put the version you want in image search in `src`, and offer the dark one as a `<source>`:

```html
<picture>
  <source srcset="/chart-dark.png" media="(prefers-color-scheme: dark)">
  <img src="/chart-light.png" alt="Monthly orders, January to June" width="800" height="450">
</picture>
```

The `media` query follows the setting of the operating system or browser,[^5] not a theme switch on your own site. If you offer a switch, a script has to change the image too.

**Text that exists in only one theme.** Swap colors with CSS and keep a single copy of the text. If a script loads different content per theme, a crawler may see only one version.

## Which theme does Googlebot see?

Google does not say, in any page we found. By definition, `prefers-color-scheme: light` also matches a visitor who has expressed no preference,[^5] so light is the likely case for a crawler. Make the light theme complete, and if you need to know for a certain page, look at how Google renders it in Search Console's URL Inspection tool.[^6]
