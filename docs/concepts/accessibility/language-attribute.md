---
title: "Page language"
group: "Reading and content"
order: 4
summary: "Set lang on the html element, mark passages in other languages, and pick the right tag."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "The default human language of each web page can be programmatically determined."
      - "except for proper names, technical terms, words of indeterminate language, and words or phrases that have become part of the vernacular"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html
    quotes:
      - "Screen readers can load the correct pronunciation rules."
      - "the default text-processing language is the language which is used most"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html
    quotes:
      - "The text of each link is the name of the language, in that language. The language of each link is indicated via a lang attribute."
      - "changes in the natural language of content are not exposed to assistive technologies in these cases"
      - "auditors can therefore not solely rely on the spoken output from assistive technologies"
      - "the French word for car, voiture would be pronounced voyture by a speech synthesizer that uses English as its default language"
      - 'lang="zh-hant"'
  - url: https://html.spec.whatwg.org/multipage/dom.html
    quotes:
      - "specifies the primary language for the element's contents and for any of the element's attributes that contain text"
      - "Its value must be a valid BCP 47 language tag"
  - url: https://www.w3.org/International/questions/qa-html-language-declarations
    quotes:
      - "Use of meta elements in the HTML page for declaring language is not recommended."
      - "the in-page language declaration always overrides the HTTP information"
      - "Instead, move the attribute containing text in a different language to another element"
  - url: https://www.w3.org/International/questions/qa-choosing-language-tags
    quotes:
      - "you should only use a region subtag if it contributes information needed in a particular context"
      - "the region subtag in ja-JP is unlikely to be useful"
      - "Thus for Mandarin Chinese you would use zh, not cmn"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/html/H57
    quotes:
      - "reflects the primary language used by the web page"
  - url: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
    quotes:
      - "Ensure every HTML document has a lang attribute"
      - "Ensure the lang attribute of the &lt;html&gt; element has a valid value"
  - url: https://webaim.org/projects/million/
    quotes:
      - "Missing document language 13.5%"
---

Put a `lang` attribute on the `<html>` element, set to the language most of the page is written in:

```html
<html lang="en">
```

A screen reader uses it to load the right pronunciation rules.[^2] Without it, or with the wrong value, French can be read out with English sounds.[^3] WCAG 3.1.1 requires it at Level A.[^1]

## A valid tag can still be wrong

A scanner checks that `lang` is there and is a valid tag.[^8] That is not enough to pass, because the value also has to match the language of the page.[^7] A typical fault is a translated site whose template still says `lang="en"` on every version. Open one page in each language and look:

```js
document.documentElement.lang
```

In WebAIM's 2026 scan, 13.5% of a million home pages had no language set.[^9]

The attribute on `<html>` is the one that counts. The W3C advises against declaring the language in a `<meta>` element, and the attribute overrides the HTTP `Content-Language` header.[^5]

## Mark passages in another language

WCAG 3.1.2 (Level AA) asks for the same on any passage or phrase in a different language. Names, technical terms and borrowed words that have become part of the main language are exempt.[^1]

```html
<p>The motto is <span lang="fr">liberté, égalité, fraternité</span>.</p>
```

A language switcher needs it on every entry. Write each language's name in that language, and mark it:[^3]

```html
<ul>
  <li><a href="/de/" lang="de" hreflang="de">Deutsch</a></li>
  <li><a href="/fr/" lang="fr" hreflang="fr">Français</a></li>
</ul>
```

`lang` covers the element's text attributes too.[^4] If a link has an English `title` and Spanish text, put `lang="es"` on a `<span>` inside the link and not on the link.[^5]

`lang` describes the text on this page and `hreflang` the page being linked to. For search engines, see [hreflang](doc:concepts/seo/hreflang-issues).

## Choose the tag

Values follow a standard called BCP 47.[^4] Keep them short:[^6]

- `en`, `de`, `ja` are enough in most cases. Add a region, as in `en-GB`, only when the difference matters. `ja-JP` adds nothing.
- Use `zh` for Mandarin Chinese and not the more exact `cmn`. Add the script where it matters, as in `zh-Hant` for traditional characters.[^3]

## Test by reading the code

Listening to a screen reader can mislead you here. When it reads from its own list of links, the language change inside a link is lost, and the page is not at fault. The W3C tells auditors to check the markup and not to go by the speech alone.[^3]
