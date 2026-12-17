---
title: Add scripts and tags
summary: "Paste site-wide code into Site Header HTML under Settings > Content > Pages, or add it to one page from the editor."
status: reviewed
checked: 2026-12-16
sources:
  - https://knowledge.hubspot.com/website-and-landing-pages/use-code-snippets-with-hubspot-content
  - https://knowledge.hubspot.com/website-pages/integrate-google-analytics-with-hubspot-content
  - https://knowledge.hubspot.com/domains-and-urls/ssl-and-domain-security-in-hubspot
  - https://developers.hubspot.com/docs/cms/start-building/introduction/developer-environment/website-settings
order: 1
---

## Every page on a domain

You need the **Website settings** permission.

1. Click the settings icon in the top bar.
2. Go to **[[fact:hubspot-cms#site_code_path]]**.
3. Pick a domain, or **Default settings for all domains**.
4. Paste the code into **Site Header HTML** (head) or **Site Footer HTML** (end of body), then save.

```html
<script async src="https://example.com/tag.js"></script>
```

A domain uses either the defaults or its own code. If you click **Override default settings** for a domain, code in the defaults no longer reaches it. This is the usual reason a tag runs on one domain and not another.

Code set for all domains, or for the domain your quotes use, also runs on sales quotes.

## One page, post or article

You need edit and publish permission. Open the content in the editor, open the **Settings** menu, choose **Advanced**, and use **Head HTML** or **Footer HTML** under **Additional code snippets**. Blog posts and knowledge base articles have no footer field.

## One blog

In settings, go to **Content > Blog**, select the blog and open the **Templates** tab. Listing pages and posts have separate header fields.

## Templates

Coded templates print header and footer code through `{{ standard_header_includes }}` and `{{ standard_footer_includes }}`. If a template lacks them, code pasted in settings does not appear on its pages.

## What to watch for

- **Plan.** The fields you get depend on your subscription and the content type. HubSpot's Google Analytics instructions, for example, require Marketing Hub Professional or Enterprise to put code in a domain's header.
- **Consent.** Do not assume that HubSpot's cookie banner controls code you paste. HubSpot says it cannot control a Google Analytics tag added this way. Make the script check consent itself.
- **Content-Security-Policy.** You turn this header on under **Content > Domains & URLs > Actions > Update domain security settings > Security headers**. With **Enable nonce** ticked, HubSpot adds the nonce to its own scripts and to scripts it hosts, so a script from another host can be blocked. Try the report-only version first.

## Check that it is live

Publish, open the page in a private window, and search the page source for the script's address.
