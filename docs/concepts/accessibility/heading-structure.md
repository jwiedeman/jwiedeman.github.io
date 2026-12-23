---
title: "Heading structure"
group: "Reading and content"
order: 2
summary: "How to choose heading levels, what WCAG requires of headings and what is only advice."
status: proven
checked: 2026-12-22
sources:
  - url: https://webaim.org/projects/screenreadersurvey11/
    quotes:
      - "Navigate through the headings on the page 1191 67.8%"
      - "88.3% of respondents find heading levels very or somewhat useful."
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "Information, structure, and relationships conveyed through presentation can be programmatically determined or are available in text."
      - "Headings and labels describe topic or purpose."
      - "Section headings are used to organize the content."
  - url: https://www.w3.org/WAI/WCAG22/Techniques/failures/F2
    quotes:
      - "Using CSS to style the p element to look like a heading"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/failures/F43
    quotes:
      - "The address does not identify a new section of the document, however, so it should not be marked as a heading."
  - url: https://html.spec.whatwg.org/multipage/sections.html
    quotes:
      - "have a heading level that is less than, equal to, or 1 greater than lead's heading level"
      - "If a document has one or more headings, at least a single heading within the outline should have a heading level of 1."
      - "A document can contain multiple top-level headings"
  - url: https://www.w3.org/WAI/tutorials/page-structure/headings/
    quotes:
      - "Skipping heading ranks can be confusing and should be avoided where possible"
      - "It is ok to skip ranks when closing subsections"
      - "In fixed sections of the page, for example in sidebars, the heading ranks should not change depending on the ranks in the content area."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/headingoffset
    quotes:
      - "This feature is not Baseline because it does not work in some of the most widely-used browsers."
      - "increases the computed heading level of the heading elements inside the element it is set on"
  - url: https://developer.mozilla.org/en-US/blog/h1-element-styles/
    quotes:
      - "<h1> will no longer adapt its style based on surrounding sectioning elements"
      - "From March 31, 2025, Firefox is rolling out changes"
  - url: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
    quotes:
      - "Ensure the order of headings is semantically correct | Moderate | cat.semantics, best-practice"
      - "Ensure that the page, or at least one of its frames contains a level-one heading"
  - url: https://webaim.org/projects/million/
    quotes:
      - "Skipped heading levels were present on 41.8% of all pages"
---

Use one `<h1>` for the subject of the page, `<h2>` for its sections, `<h3>` inside those, and never pick a level for its font size. Screen reader users jump from heading to heading. In WebAIM's 2026 survey, 67.8% said that is the first thing they do to find something on a long page, and 88.3% found the level numbers useful.[^1]

## What fails WCAG and what does not

Two rules matter at Level A and AA:[^2]

- **1.3.1 Info and Relationships (A).** Text that looks like a heading must be marked up as one. A paragraph made big and bold with CSS is a documented failure.[^3] So is the reverse: a heading tag used to make an address stand out.[^4]
- **2.4.6 Headings and Labels (AA).** The headings you have must describe what follows.

Requiring headings for every section is 2.4.10, which is Level AAA.[^2]

Skipped levels are a gray area. The W3C's tutorial says to avoid them where possible,[^6] and axe files its heading order check under best practice, not under a WCAG level.[^9] The HTML standard is stricter: a heading may be at most one level deeper than the one before it, so an `<h2>` followed by an `<h4>` is invalid HTML.[^5] Fix skips, but do not report them as certain WCAG failures.

Going back up is fine. An `<h2>` can follow an `<h4>` when a new section starts.[^6]

## One h1 or several

The HTML standard asks for at least one level 1 heading and allows several.[^5] One is still easier to follow. Two old habits cause trouble here:

- **An `<h1>` in every `<section>`.** Browsers used to shrink these to look like lower levels, but in 2025 they began to remove that styling.[^8] Each one is still a level 1 heading.
- **The logo as `<h1>` on every page.** It makes the main heading the same everywhere. Give the tag to the page's own title.

## Reused components

A card that hard-codes `<h3>` skips a level as soon as it sits directly under an `<h1>`. Pass the level in as a setting:

```jsx
function Card({ level = 3, title, children }) {
  const Heading = `h${level}`;
  return (
    <article>
      <Heading className="card-title">{title}</Heading>
      {children}
    </article>
  );
}
```

HTML now has a `headingoffset` attribute that shifts every heading inside an element. It does not work in all major browsers yet, so do not depend on it.[^7]

Sidebars and footers are an exception. Keep their levels the same on every page, even if that leaves a gap after the main content.[^6]

## Test it

List the outline in the browser console and read it as a table of contents:

```js
document.querySelectorAll('h1,h2,h3,h4,h5,h6,[role="heading"]').forEach((h) => {
  const level = Number(h.getAttribute('aria-level')) || Number(h.tagName[1]) || 2;
  console.log(' '.repeat(level * 2) + level + ' ' + h.textContent.trim());
});
```

It should make sense without the text between. The list includes hidden headings, such as those in a closed menu. Then look at the page for bold lines that act as headings and are missing from the list, which this script cannot find. Expect skips: WebAIM found them on 41.8% of a million home pages in 2026.[^10]
