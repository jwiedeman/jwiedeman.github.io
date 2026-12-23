---
title: Common problems
summary: "What to check when a Tilda site shows old content, a blank page, a security warning, missing leads or disabled features."
status: proven
checked: 2026-12-22
sources:
  - url: https://tilda.cc/en/answers/a/no-changes-en/
    quotes:
      - "If you are seeing an old version of a page, it means your browser is showing a saved version from a cache."
  - url: https://help.tilda.cc/not-working
    quotes:
      - "You did not publish the home page."
      - "You did not assign a home page for your website in the Site Settings."
      - "You activated an IP restriction in the Site Settings. Go to the Site Settings → Permissions → remove restrictions → save the changes."
  - url: https://help.tilda.cc/customdomain-errors
    quotes:
      - "The process of updating IP addresses in DNS takes from 3 to 24 hours on average."
      - "AAAA record keeps the Tilda website from working correctly. Delete it."
      - "Make sure that you have specified one A record each for the main domain and the WWW subdomain"
      - "Open Site Settings → Domain."
      - "this means that you have selected the \"Use HTTPS scheme in robots.txt, sitemap.xml, and canonical URL\" in the Site Settings and haven't configured HTTPS"
  - url: https://help.tilda.cc/https
    quotes:
      - "Check whether the DNSSEC option on the registrar's website is enabled. If it is, disable it."
      - "Disable the \"HTTP → HTTPS\" and \"WWW → without WWW\" redirects if you have enabled them before"
      - "Go to the Site Settings → SEO → HTTPS settings."
      - "Wait for 5-30 minutes."
      - "Disable the HTTPS and WWW schemes in \"robots.txt\""
      - "Once you export the project, the certificate won't work"
  - url: https://help.tilda.cc/forms-errors
    quotes:
      - "check the Error log in the Leads section of your website"
      - "This error is usually caused by transferring the page from another project."
      - "This error can occur if no data collection services are assigned in the Content panel of the block with the form or the page was not re-published"
      - "The submitted data has been recognized as duplicate, so it cannot be sent to the data capture service."
  - url: https://tilda.cc/en/answers/a/leads-no-sending/
    quotes:
      - "By default, payment service integrations have the send data to data collection services only after payment option enabled."
      - "If the form is located in the header or footer, republish all website pages so the changes are applied correctly."
      - "This is usually caused by HTTP notifications not being configured in the payment service."
  - url: https://tilda.cc/en/answers/a/nonpayment-en/
    quotes:
      - "your website will be unpublished and the domain will be disconnected 5 days after your subscription expires"
      - "In 6 months, the website will be deleted automatically."
      - "All added posts will be deleted in 30 days with no recovery option."
      - "All added products will be deleted in 30 days with no recovery option."
      - "All data will be deleted in 30 days with no recovery option."
      - "it will be disabled"
  - url: https://help.tilda.cc/html
    quotes:
      - "In editing and preview modes, the code will appear as text only."
  - url: https://help.tilda.cc/header-footer
    quotes:
      - "publish all pages (not just the pages assigned as a header and footer)"
order: 1
---

## The live page shows old content

Publish the page, then reload. If it still looks old, your browser is showing a saved copy, so clear the cache or use a private window.[^1] If only some pages are old, you changed something shared, such as the header, footer or a site setting. Publish all pages, not only the header or footer page.[^9]

## Embedded code shows as text

That is normal in the editor and in preview. The code runs only on the [published page](doc:tilda/setup/add-scripts).[^8]

## Blank page with the Tilda logo

There are three causes:[^2]

- The home page is not published.
- No home page is chosen under **Site Settings → Home page**.
- An IP restriction is on. Remove it under **Site Settings → Permissions**.

## The domain does not open

Open **Site Settings → Domain**, where Tilda checks your DNS records and explains errors. You need one A record for the main domain and one for `www`. Delete any AAAA record, because Tilda does not work with it. DNS changes take 3 to 24 hours on average.[^3]

## "Connection is not secure"

Turn on the free certificate under **Site Settings → SEO → HTTPS settings**. Before you do, switch off DNSSEC at your registrar, and in Tilda the HTTP and `www` redirects and the HTTPS and `www` options for `robots.txt`. The certificate then takes 5 to 30 minutes.[^4]

If only visitors from search engines see the warning, the option to use HTTPS in `robots.txt`, the sitemap and canonical addresses is on, but HTTPS itself is not set up.[^3] An exported site needs its own certificate on your server.[^4]

## Leads do not reach your email, sheet or CRM

Look in **Leads → Error log** first.[^5] The first message below is the exception: the visitor sees it on the form.

| What you see | Cause and fix |
|---|---|
| "Data cannot be sent" | No receiver is selected in the form's **Content** panel, or the page was not republished[^5] |
| "Service belongs to another project" | The page was moved from another project. Select the receiver again and republish[^5] |
| "Double post data" | The same data was sent twice. Tilda keeps the copy in the log and does not pass it on[^5] |
| Nothing in the log, form in the header or footer | Republish all pages, not only the one you edited[^6] |
| Nothing in the log, cart order | By default Tilda passes orders on only after payment. If the money arrived but the order still waits for payment, turn on HTTP notifications at the payment service[^6] |

## Features stopped after a plan ended

The site is unpublished five days after the subscription ends and deleted after six months. If you move to the Free plan instead, custom code stops running. Products in the Catalog, posts in Feeds and data in the CRM are deleted after 30 days and cannot be restored.[^7] Export what you need before you downgrade.
