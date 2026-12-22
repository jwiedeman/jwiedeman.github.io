---
title: Add scripts and tags
summary: "Paste site-wide code into Site Header HTML under Settings > Content > Pages, or add it to one page from the editor."
status: proven
checked: 2026-12-22
sources:
  - url: https://knowledge.hubspot.com/website-and-landing-pages/use-code-snippets-with-hubspot-content
    quotes:
      - "Website settings permission is required to add code snippets to all content hosted on a specific domain."
      - "Edit and Publish permission is required to add code snippets to specific pages, posts, or articles."
      - "In the left sidebar menu, navigate to Content > Pages."
      - "To apply the same code to all HubSpot-hosted content, select Default settings for all domains."
      - "click Override default settings in the Site Header HTML or Site Footer HTML section. Code added to the default settings will no longer apply to this domain's content."
      - "Header or footer HTML configured for all domains, or for a domain used for quotes, will appear on quotes as well as website content."
      - "In the content editor, click the Settings menu and select Advanced."
      - "In the Additional code snippets section of the dialog box, enter your code snippet into the Head HTML or Footer HTML field."
      - "the footer HTML field is not available for blog posts or knowledge base articles"
      - "Editing options for head and footer HTML vary by subscription and content type."
      - "instead, click Apply default settings"
  - url: https://knowledge.hubspot.com/website-pages/integrate-google-analytics-with-hubspot-content
    quotes:
      - "In the left sidebar menu, navigate to Content > Blog."
      - "Click the Templates tab."
      - "By default, the tracking code is applied to both the listing page and posts of the blog."
      - "click Use custom header HTML for blog posts"
      - "This feature is only available in Marketing Hub Professional and Enterprise and Content Hub accounts."
      - "a Google Analytics tracking code added via header HTML can't be controlled by the HubSpot consent banner"
  - url: https://knowledge.hubspot.com/website-and-landing-pages/add-the-google-tag-manager-code-to-hubspot-content
    quotes:
      - "Marketing Hub Professional or Enterprise or Content Hub Starter, Professional, or Enterprise are required to add the Google Tag Manager code to the header and footer HTML."
  - url: https://developers.hubspot.com/docs/cms/start-building/introduction/developer-environment/website-settings
    quotes:
      - "Any code added into the site header HTML field in Pages Settings will be included in the {{ standard_header_includes }} variable."
      - "Any code added into the site footer HTML field in Pages Settings will be included in the {{ standard_footer_includes }} variable."
      - "Typically this is a good place for adding tracking codes and other scripts that are"
  - url: https://knowledge.hubspot.com/privacy-and-consent/set-up-a-consent-banner-with-the-new-editor
    quotes:
      - "HubSpot cannot automatically block cookies from scripts you manually place on the page."
  - url: https://developers.hubspot.com/docs/api-reference/cookie-banner/cookie-banner-api
    quotes:
      - "you can use the privacy consent listener API to install the script when the visitor has consented to its cookies"
      - "_hsp.push(['addPrivacyConsentListener', (consent) => {"
      - "if (consent.categories.advertisement) {"
      - "consent.categories.analytics"
      - "consent.categories.functionality"
  - url: https://knowledge.hubspot.com/domains-and-urls/ssl-and-domain-security-in-hubspot
    quotes:
      - "A Content Hub Starter, Professional or Enterprise subscription is required to turn on additional security settings"
      - "Click the Actions dropdown menu and select Update domain security settings."
      - "To allow <script> elements to execute only if they contain a nonce attribute matching the randomly-generated header value, select the Enable nonce checkbox."
      - "HubSpot automatically generates a random value on each request for all scripts from HubSpot and all scripts hosted on HubSpot."
      - "Policy directives won't be enforced, but the effects will be monitored"
order: 1
---

Google Analytics and Google Tag Manager have their own settings, which obey HubSpot's cookie banner. Use those before pasting code: see [Google Analytics](doc:hubspot-cms/with/google-analytics) and [Google Tag Manager](doc:hubspot-cms/with/google-tag-manager).

## Every page on a domain

You need the **Website settings** permission.[^1] HubSpot's Tag Manager instructions say the header and footer fields require Marketing Hub Professional or Enterprise, or any paid Content Hub plan.[^3]

1. Click the settings icon in the top bar.
2. Go to **[[fact:hubspot-cms#site_code_path]]**.
3. Pick a domain, or **Default settings for all domains**.
4. Paste the code into **Site Header HTML** or **Site Footer HTML**, then save.[^1]

```html
<script async src="https://example.com/tag.js"></script>
```

HubSpot suggests the footer for tracking code and anything else the page can do without.[^4] Use the header when the tool's own instructions call for it.

A domain uses either the defaults or its own code. Once you click **Override default settings** for a domain, code in the defaults no longer reaches it.[^1] If a tag runs on one domain and not another, look here first. **Apply default settings** undoes the override.[^1]

Code set for all domains, or for the domain your quotes use, also runs on sales quotes.[^1]

## One page, post or article

You need edit and publish permission. Open the content in the editor, choose **Settings > Advanced**, and use **Head HTML** or **Footer HTML** under **Additional code snippets**. Blog posts and knowledge base articles have no footer field.[^1] The fields you get depend on your plan.[^1] For pages, HubSpot's Google Analytics article lists Marketing Hub Professional and Enterprise and Content Hub accounts.[^2]

## One blog

In settings, go to **Content > Blog**, select the blog and open the **Templates** tab. Code in the listing page header also applies to posts, unless you click **Use custom header HTML for blog posts**, which gives posts a field of their own.[^2]

## Where the code comes out

Coded templates print these fields through `{{ standard_header_includes }}` and `{{ standard_footer_includes }}`.[^4] To make something run before the pasted header code, put it in the template above the first of these.

## What to watch for

- **Consent.** HubSpot cannot block cookies from scripts you paste.[^5] Load such a script from a consent listener instead, as below.
- **Content-Security-Policy.** Paid Content Hub plans can turn on this header under **Content > Domains & URLs > Actions > Update domain security settings > Security headers**. With **Enable nonce** ticked, only scripts carrying the nonce run, and HubSpot adds it only to its own scripts and those it hosts.[^7] A script from another host can therefore be blocked. Try the report-only version first, which logs violations without enforcing them.[^7]

This follows HubSpot's documented pattern for the consent listener. The categories are `analytics`, `advertisement` and `functionality`.[^6] We have not run it on a live site.

```html
<script>
  var _hsp = window._hsp = window._hsp || [];
  var exampleTagLoaded = false;
  _hsp.push(['addPrivacyConsentListener', function (consent) {
    if (!consent.categories.advertisement || exampleTagLoaded) return;
    exampleTagLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://example.com/tag.js';
    document.head.appendChild(s);
  }]);
</script>
```

## Check that it is live

Publish, open the page in a private window, and search the page source for the script's address. A script loaded by the consent listener is not in the source: accept the banner and look for it in the browser's Network panel.
