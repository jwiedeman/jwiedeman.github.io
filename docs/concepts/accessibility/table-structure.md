---
title: "Data tables"
group: "Reading and content"
order: 6
summary: "The markup that lets a screen reader say which row and column a cell belongs to."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/WAI/WCAG22/Techniques/html/H51
    quotes:
      - "Screen readers speak header information that changes as the user navigates the table."
  - url: https://www.w3.org/WAI/WCAG22/Techniques/failures/F91
    quotes:
      - "This failure occurs when data tables do not use header elements (th) or other appropriate table mark-up"
  - url: https://html.spec.whatwg.org/multipage/tables.html
    quotes:
      - "the cell's scope attribute is in the Auto state, the cell is not a column header, and there are no data cells in any of the cells covering slots with x-coordinates x .. x+width-1"
      - "Tables must not be used as layout aids."
      - "a simple rearrangement of the table so that the headers are on the top and left sides removes the need for an explanation"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/html/H63
    quotes:
      - "For simple tables that have the headers in the first row or column, it is sufficient to simply use the th elements without scope."
      - "Some users may find it easier to work with several simple tables than one more complex table."
  - url: https://www.w3.org/WAI/WCAG22/Techniques/html/H39
    quotes:
      - "using the caption element allows screen reading software to navigate directly to the caption for a table"
      - "Although WCAG 2 does not prohibit the use of layout tables"
  - url: https://www.w3.org/WAI/tutorials/tables/irregular/
    quotes:
      - "This can be done by setting the scope attribute of the header cell to the value colgroup."
      - "the scope attribute of header cells spanning rows has to be set to rowgroup"
      - "the rows must be grouped"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/html/H43
    quotes:
      - "when the relationships are too complex to be identified using the th element alone or the th element with the scope attribute"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/html/H73
    quotes:
      - "The summary attribute is obsolete in the HTML Living Standard."
  - url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/display
    quotes:
      - "In some browsers, changing the display value of a <table> element to block, grid, or flex will alter its representation in the accessibility tree."
  - url: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
    quotes:
      - "Ensure elements that have scrollable content are accessible by keyboard in Safari"
      - "Ensure that each non-empty data cell in a &lt;table&gt; larger than 3 by 3 has one or more table headers"
      - "They are disabled by default in axe-core and the axe browser extensions."
  - url: https://www.w3.org/WAI/ARIA/apg/practices/hiding-semantics/
    quotes:
      - "Suppressing table semantics of tables used for layout"
  - url: https://webaim.org/projects/million/
    quotes:
      - "181,188 (19%) of the tables had valid data table markup."
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "Information, structure, and relationships conveyed through presentation can be programmatically determined"
      - "data tables (not individual cells)"
  - url: https://github.com/GoogleChrome/lighthouse/blob/main/core/gather/gatherers/accessibility.js
    quotes:
      - "'td-has-header': {enabled: true}"
---

Mark every header cell with `<th>`, say with `scope` whether it heads a row or a column, and give the table a `<caption>`:

```html
<table>
  <caption>Shipping rates by weight</caption>
  <thead>
    <tr>
      <th scope="col">Weight</th>
      <th scope="col">Standard</th>
      <th scope="col">Express</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Up to 1 kg</th>
      <td>$5</td>
      <td>$12</td>
    </tr>
    <tr>
      <th scope="row">1 to 5 kg</th>
      <td>$9</td>
      <td>$20</td>
    </tr>
  </tbody>
</table>
```

When someone moves through this cell by cell, the screen reader speaks each header that changes.[^1] Moving right from "$5" gives "Express, $12". With `<td>` for every cell the listener hears only numbers. That fails WCAG 1.3.1 (Level A), however bold the first row looks.[^2]

## Always write scope

The W3C says a simple table with headers in the first row or column does not need `scope`.[^4] Write it anyway. Without it the browser has to work out the direction, and the HTML standard's rule has a trap: a `<th>` counts as a row header only if there are no `<td>` cells in its column.[^3] An empty `<td>` in the top left corner is enough to break that.

## Headers that cover several rows or columns

Use `scope="colgroup"` or `scope="rowgroup"`. Each needs a real group to point at: a `<colgroup>` for the columns, or a `<tbody>` around the rows.[^6]

```html
<table>
  <caption>Units by region</caption>
  <col>
  <colgroup span="2"></colgroup>
  <colgroup span="2"></colgroup>
  <tr>
    <td rowspan="2"></td>
    <th colspan="2" scope="colgroup">North</th>
    <th colspan="2" scope="colgroup">South</th>
  </tr>
  <tr>
    <th scope="col">Made</th><th scope="col">Sold</th>
    <th scope="col">Made</th><th scope="col">Sold</th>
  </tr>
  <tr>
    <th scope="row">Lamps</th>
    <td>500</td><td>430</td><td>610</td><td>580</td>
  </tr>
</table>
```

If a table is too irregular for that, each cell can list the `id` of its headers in a `headers` attribute.[^7] First try to split it. Several simple tables are easier for some people than one complex one,[^4] and `headers` lists break quietly when someone adds a column.

Put any explanation in the caption or in the text before the table. The old `summary` attribute is obsolete.[^8]

## Mistakes that remove the table

- **`display: block`, `flex` or `grid` on `<table>` for small screens.** In some browsers this changes what the table is in the accessibility tree,[^9] so a screen reader may no longer treat it as a table. Safer is a scrolling wrapper, since WCAG lets data tables scroll sideways:[^13]

  ```html
  <div role="region" aria-labelledby="rates" tabindex="0" style="overflow-x: auto">
    <table><caption id="rates">Shipping rates by weight</caption>...</table>
  </div>
  ```

  The `tabindex="0"` lets keyboard users scroll it. axe has a rule for this, aimed at Safari.[^10]
- **Tables for layout.** WCAG allows them,[^5] but the HTML standard forbids them.[^3] If you inherit one, as in an email template, add `role="presentation"`[^11] and use no `<th>` or `<caption>`.

## Test it

Do not count on a scanner. axe's check for data cells without a header is experimental and off by default in the axe extension, and it covers only tables larger than 3 by 3.[^10] Lighthouse does turn it on.[^14] Look at the first row and first column of each table in the inspector, and confirm that they are `<th>`. In WebAIM's 2026 scan only 19% of tables had valid data table markup.[^12]
