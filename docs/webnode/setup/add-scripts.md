---
title: Add scripts and tags
summary: On Standard, Profi or Business plans, paste code in the HTML header or footer field under Website Settings.
status: proven
checked: 2026-12-22
sources:
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430790-how-to-add-html-code-into-the-site-header
    quotes:
      - "Adding HTML code to the header is possible only with the premium plan Standard, Profi or Business packages (for just one page of header this applies to projects created after 26/06/2023)."
      - "Go to Website Settings and find the HTML header/footer on the right and paste the code into the prepared window. Then click Save and publish the changes."
      - "If you add additional code into the header, just paste it below the existing one."
      - "Click on the selected page in the left column and expand the SEO page settings. Scroll down and paste the code into the prepared Custom HTML header code"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430775-how-to-add-html-code
    quotes:
      - "Adding HTML code to the body of the website is a premium feature available with any premium package (this applies to projects created after 26/06/2023)."
      - "Position your mouse in the section so that the plus button for adding new content appears."
      - "In the content bubble, click the circle for more options, then click on HTML."
      - "You will only be able to see the HTML added in the published version of your website, not directly in the editor."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430797-how-to-restrict-html-code-according-to-cookie-settings
    quotes:
      - "The code to be restricted must be defined by one of the following tags"
      - "This procedure also applies to HTML codes that you have inserted in the page header."
      - "{IF_ACCEPTED_MARKETING_COOKIES}"
      - "{IF_ACCEPTED_FUNCTIONAL_COOKIES}"
      - "{IF_ACCEPTED_PERFORMANCE_COOKIES}"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430772-how-to-add-cookie-consent
    quotes:
      - "In the Website Settings section, click on Cookie bar management."
      - "Click the Show cookie consent bar button to turn on the toolbar."
      - "Once you have activated the cookie bar, Google Consent Mode v2 will also be active."
order: 1
---

1. In the editor, click **Settings** and open [[fact:webnode#header_code_path]].[^1]
2. Paste the script. If something is already there, add yours below it:[^1]

   ```html
   <script async src="https://example.com/tag.js"></script>
   ```

3. Click **Save**, then publish.[^1]

## Plans

| Where | Plan |
|---|---|
| **HTML header/footer** field, all pages | Standard, Profi or Business[^1] |
| Header, one page | Standard, Profi or Business[^1] |
| HTML element in the page body | Any paid plan[^2] |

For the last two rows, Webnode says the rule applies to projects created after 26 June 2023.[^1][^2] It does not say what older projects may do, so look for the field in yours.

## One page

Click **Pages**, select the page, expand **SEO page settings**, and paste into **Custom HTML header code**. Then publish.[^1]

For a widget inside the page, point at a section and click the plus button. Open the circle with more options and choose **HTML**.[^2]

## Cookie consent

Webnode can hold code back until the visitor accepts a cookie category. Wrap the code, in the header field or in an HTML element:[^3]

```html
{IF_ACCEPTED_MARKETING_COOKIES}
<script async src="https://example.com/tag.js"></script>
{/IF_ACCEPTED_MARKETING_COOKIES}
```

The other two are `{IF_ACCEPTED_FUNCTIONAL_COOKIES}` and `{IF_ACCEPTED_PERFORMANCE_COOKIES}`.[^3] Wrap every script that needs consent, each in the category it belongs to.

The wrappers act on the visitor's answer in the cookie bar, so turn the bar on under **Website Settings → Cookie bar management** with **Show cookie consent bar**.[^4] This also switches on Google Consent Mode v2.[^4]

## Check that it works

The editor does not show HTML you added.[^2] Open the published site in a private window, answer the cookie bar, and look for `tag.js` in the Network panel. Then repeat it and refuse the cookies: a wrapped script should not load.
