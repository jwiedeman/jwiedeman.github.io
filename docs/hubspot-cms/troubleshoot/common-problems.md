---
title: Common problems
summary: Page returns 404, changes do not appear, publishing fails, domain or certificate stuck. The usual HubSpot cause of each and how to fix it.
status: proven
checked: 2026-12-22
sources:
  - url: https://knowledge.hubspot.com/website-pages/troubleshoot-content-issues
    quotes:
      - "Changes may not save if the content is open in multiple browser tabs or on multiple devices at the same time."
      - "Copy any content updated since the last save."
      - "a module in the content has an empty required field. The message doesn't name the field, so check each module."
      - "Check modules marked with a red indicator first."
      - "If another page, post, or URL redirect uses the same URL, you may not be able to publish. A generic error may display in the content editor, such as Something went wrong. Please try refreshing."
      - "a generic error can have causes other than a redirect. If no redirect matches the URL, contact HubSpot Support."
      - "Edit the redirect to select Disable redirect when a page exists at the requested URL."
      - "Confirm no broken URL redirects use this URL as the Original URL."
      - "Verify the content has been published in HubSpot."
      - "Confirm CNAME records in the network's internal DNS configuration match the records in HubSpot."
      - "Changes to locked modules and global modules apply automatically to existing content, but changes to other modules don't."
      - "In the content editor, make a small edit to the content (e.g., add a space)."
      - "toggle the Prevent editing in content editors switch on"
      - "If HubSpot Support or the HubSpot Status page confirms an ongoing incident"
      - "Search for the redirect that matches the URL of your page or blog post, including wildcard patterns"
      - "On a mobile device, turn off Wi-Fi to use your cellular data network."
  - url: https://developers.hubspot.com/docs/cms/start-building/introduction/developer-environment/troubleshooting
    quotes:
      - "debug mode isn't supported on system pages, such as 404 and password pages"
      - "Without serving cached files."
      - "Errors and warnings, such as HubL function limits or missing files."
      - "the HubSpot CMS prevents publishing templates that have fatal errors"
  - url: https://developers.hubspot.com/docs/cms/best-practices/testing-staging-performance/overview
    quotes:
      - "Syntax errors can prevent HubSpot from being able to minify a file."
      - "This can result in a short delay before you see the .min.js version of your file being served on live pages."
      - "you should not add minified code directly to the design manager"
  - url: https://knowledge.hubspot.com/domains-and-urls/troubleshoot-ssl-certificate-errors
    quotes:
      - "Usually, provisioning completes within four hours."
      - "Confirm there are no AAAA records for HubSpot-connected hostnames."
      - "Confirm the root domain has only the two A records set to the exact IP addresses shown in HubSpot."
      - "This error occurs when the domain or its parent domain has a Certificate Authority Authorization (CAA) record that doesn't include Google Trust Services."
      - "if this error has been present for more than 30 days, SSL will not automatically provision after updating the CAA record"
  - url: https://knowledge.hubspot.com/domains-and-urls/root-domain-not-loading-over-https
    quotes:
      - "This occurs when the root domain has not been connected in HubSpot."
      - "Connect the root domain as a redirect domain."
  - url: https://knowledge.hubspot.com/email/troubleshoot-your-email-sending-domain
    quotes:
      - "In most cases, DNS changes propagate within five hours, but full global propagation can take up to 48 hours."
      - "Some domain providers will add a root domain to your CNAME records by default."
      - "If you see a Cloudflare TIME_1 error after five hours, this generally means Cloudflare is blocking requests"
  - url: https://knowledge.hubspot.com/website-pages/restore-a-previous-version-of-content
    quotes:
      - "If you need to restore a deleted page, blog post, or email, contact HubSpot Support."
order: 1
---

If several things break at once, look at HubSpot's status page before changing anything. During an incident there is nothing to fix on your side.[^1]

## Publishing and editing

| What you see | Likely cause | Fix |
|---|---|---|
| "Something went wrong. Please try refreshing" when you publish | Another page or a redirect already uses the URL. The message does not say so, and it can have other causes | In **Settings > Content > Domains & URLs > URL Redirects**, search for the address, wildcard rules included. Delete the rule, narrow it, or select **Disable redirect when a page exists at the requested URL**. If nothing matches, contact support |
| "One of your modules has incorrect information" | A required field is empty, and the message does not name it | Open the modules with a red mark first |
| Changes are not saved | The same page is open in another tab, or on another device | Copy your new text, close the duplicates and reload the editor |
| A page is gone | Someone deleted it | Ask HubSpot Support to restore it[^7] |

The first three rows come from HubSpot's content troubleshooting guide.[^1]

## A page returns 404

Check that it is published and that the address matches exactly. Then look for a redirect that has this URL as its original address.[^1] If it fails only on the office network, try a phone with Wi-Fi off. If that works, the likely cause is the office's internal DNS. Ask your IT team to compare its CNAME records with the ones in HubSpot.[^1]

## Changes do not appear on the live site

**You edited a template.** Changes to global and locked modules reach existing pages by themselves. Changes to other modules do not.[^1] To control a module from the template, turn on **Prevent editing in content editors** for it in the design manager.[^1]

**A global change is missing on one page.** Add a space to the page and click **Update**, which makes HubSpot render it again.[^1]

**You edited CSS or JavaScript.** HubSpot minifies the file again after each change, and serves the full version in the meantime. A syntax error can stop minification. Files that are already minified should not go into the design manager.[^3]

To see the page without cached files, add `?hsDebug=true` to its address. HubSpot also prints errors and warnings, such as missing files, at the bottom of the page source. This does not work on 404 and password pages.[^2]

## Domain and certificate

DNS changes usually arrive within five hours but can take 48.[^6] A certificate normally follows within four hours of connecting the domain.[^4] If either is stuck:

- **The record was doubled.** Some DNS providers add your domain to the name by themselves, which turns `www.example.com` into `www.example.com.example.com`. Enter only `www`.[^6]
- **There are extra records.** HubSpot asks for no AAAA records, and only its two A records on the root domain.[^4]
- **A CAA record blocks it.** HubSpot's certificates come from Google Trust Services. If you have CAA records, add `0 issue "pki.goog"`. If the error is more than 30 days old, correcting the record is not enough and you have to contact support.[^4]
- **Cloudflare shows a TIME_1 error after five hours.** Cloudflare is blocking the request. Waiting longer will not help.[^6]

If `www` works and the bare domain loads without HTTPS, the root domain was never connected. Connect it as a redirect domain.[^5]

## Tracking and speed

See [events not firing](doc:hubspot-cms/troubleshoot/events-not-firing), [slow loading](doc:hubspot-cms/troubleshoot/slow-loading) and [layout shift](doc:hubspot-cms/troubleshoot/layout-shift).
