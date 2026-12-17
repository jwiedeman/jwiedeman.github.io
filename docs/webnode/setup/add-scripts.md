---
title: Add scripts and tags
summary: On Standard, Profi or Business plans, paste code in the HTML header or footer field under Website Settings.
status: reviewed
checked: 2026-12-16
sources:
  - https://webnode.freshdesk.com/en/support/solutions/articles/101000430790-how-to-add-html-code-into-the-site-header
  - https://webnode.freshdesk.com/en/support/solutions/articles/101000430775-how-to-add-html-code
  - https://webnode.freshdesk.com/en/support/solutions/articles/101000430797-how-to-restrict-html-code-according-to-cookie-settings
order: 1
---

1. In the editor, click **Settings** and open [[fact:webnode#header_code_path]].
2. Paste the script. If something is already there, add yours below it:

   ```html
   <script async src="https://example.com/tag.js"></script>
   ```

3. Click **Save**, then publish.

## Plans

| Where | Plan |
|---|---|
| Header or footer, all pages | Standard, Profi or Business |
| Header, one page | Standard, Profi or Business, and a project created after 26 June 2023 |
| HTML element in the page body | Any premium plan, for projects created after 26 June 2023 |

The free plan has none of these.

## One page

Click **Pages**, select the page, expand **SEO page settings**, and paste into **Custom HTML header code**. For a widget inside the page, add an **HTML** element to a section.

## Cookie consent

Webnode can hold code back until the visitor accepts a cookie category. Wrap the code, in the header field or an HTML element:

```html
{IF_ACCEPTED_MARKETING_COOKIES}
<script async src="https://example.com/tag.js"></script>
{/IF_ACCEPTED_MARKETING_COOKIES}
```

The other two are `{IF_ACCEPTED_FUNCTIONAL_COOKIES}` and `{IF_ACCEPTED_PERFORMANCE_COOKIES}`. Code without a wrapper runs for everyone, whatever they chose.

## Check that it works

HTML you add is not shown in the editor. Open the published site in a private window, answer the cookie bar, and look for `tag.js` in the Network panel.
