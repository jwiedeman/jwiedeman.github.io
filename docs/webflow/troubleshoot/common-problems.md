---
title: Common problems
summary: Changes that do not go live, scripts that break, a plan that upgraded itself, and other faults particular to Webflow, with the cause and the fix.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.webflow.com/data/docs/working-with-the-cms/publishing.md
    quotes:
      - "Live content with unpublished changes held in draft."
      - "Content is in a draft state and has never been published."
      - "publishToWebflowSubdomain: true"
  - url: https://webflow.com/integrations/google-tag-manager
    quotes:
      - "custom code goes live only after you publish"
  - url: https://community.webflow.com/discover-share/post/webflow-custom-code-map-where-each-of-the-5-code-boxes-lands-and-6-wwuO1Pt3JzJf5GS
    quotes:
      - "the snippet brought its own <html>, <head> or <body> tags, or a tag isn't closed"
      - "Prettify in the code editor flags syntax errors."
      - "the site already loads jQuery 3.5.1, and importing another version can conflict"
  - url: https://webflow.com/pricing
    quotes:
      - "Two consecutive months over the limit triggers an automatic plan upgrade."
      - "forms will stop working"
      - "50 form submissions"
      - "2 static pages"
      - "Accept file uploads from site visitors through forms. Max file size: 10 MB."
  - url: https://webflow.com/updates/client-seats
    quotes:
      - "the legacy Editor will no longer be available starting August 4, 2026"
      - "your legacy Editor users will be assigned the Content Editor role by default"
      - "All client seat users must have a Webflow account."
  - url: https://webflow.com/integrations/google-site-tools-for-webflow
    quotes:
      - "Elements an app added stay on your site, and custom code it added is removed the next time you publish"
      - "One field holds one token, so on a shared site any user can overwrite another user's verification."
  - url: https://webflow.com/webflow-way/seo/site-level-seo
    quotes:
      - "Otherwise the canonical URLs for all of your site’s subpages will include double slashes"
      - "you should remove the global canonical tag URL in your Site settings to prevent duplicate tags"
  - url: https://webflow.com/updates/single-page-publishing
    quotes:
      - "Global changes are flagged so you know if style or component modifications were made on other pages in the Designer and will take effect on the next full-site publish."
  - url: https://webflow.com/updates/per-page-css
    quotes:
      - "Custom code or embedded HTML that relies on user-defined CSS classes may not render properly when per page CSS is enabled."
  - url: https://university.webflow.com/resources/checklists/build-and-launch-checklist
    quotes:
      - "Prevent search engines from indexing the Webflow staging subdomain so visitors are directed toward your intended production URLs."
order: 1
---

Tracking and speed have their own pages: [events not firing](doc:webflow/troubleshoot/events-not-firing), [slow loading](doc:webflow/troubleshoot/slow-loading) and [layout shift](doc:webflow/troubleshoot/layout-shift).

## A change is not on the live site

- **You published to the wrong place.** The `webflow.io` address and each of your own domains are separate targets.[^1]
- **The CMS item is a draft.** A live item can hold unpublished changes while visitors still see the old version. An item that was never published can also sit in draft.[^1] Publish the item itself, not only the site.
- **You published one page.** On plans with single-page publishing, changes to shared styles and components wait for the next full publish.[^8]
- **It is custom code.** Saving is not enough. It goes live when you publish.[^2]

## Pasted code broke the page

The snippet probably brought its own `<html>`, `<head>` or `<body>` tag, or left a tag open. The **Prettify** button in the code editor points out syntax errors.[^3]

If a jQuery plugin fails, look for a second copy of jQuery. Webflow already loads one, and another version can conflict.[^3] If pasted HTML lost its styles, check whether someone turned on **Per page CSS**.[^9]

## The plan changed or a limit stopped you

- **The site moved to a higher plan by itself.** On paid plans this happens after two months in a row over the bandwidth limit.[^4] Large videos and uncompressed images are the first things to check.
- **A free site hits a wall.** The Starter plan has 2 static pages and 50 form submissions.[^4]
- **A file upload is refused.** The limit is 10 MB for each file, on plans that have the feature.[^4]

## A client can no longer edit

The old Editor was switched off on August 4, 2026. Its users were moved to free seats, as Content editors by default. They need a Webflow account of their own.[^5] If one was missed, [invite them again](doc:webflow/admin/add-users).

## Something remains after removing an app

Page elements that the app added stay until you delete them. Its scripts go at the next publish, not when you uninstall.[^6]

## Forms do nothing on an exported site

Exported code has no form handling behind it.[^4] Point the form at another form service, or keep that page on Webflow.

## Search engines show the wrong address

- **The `webflow.io` copy is indexed.** Webflow's launch checklist says to keep search engines off the staging address.[^10] Do it before the first publish.
- **Canonical addresses contain `//`.** The global canonical URL in **Site settings** ends in a slash. Remove the slash.[^7]
- **Two canonical tags on a page.** Someone added one by hand while the global setting is on. Use one of the two.[^7]
- **Search Console lost its verification.** The field holds a single code, so a colleague's code replaces yours.[^6] Agree on one owner, or verify through DNS.
