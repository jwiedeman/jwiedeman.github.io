---
title: Google Analytics on Google Sites
summary: "The Analytics setting takes an ID and nothing else. It counts page views and scrolls, but custom events and anything inside an embed are out of reach."
status: proven
checked: 2026-12-22
sources:
  - url: https://it.umn.edu/services-technologies/how-tos/google-sites-configure-google-analytics
    quotes:
      - "Click on the Settings icon by the Publish button."
      - "Select Analytics in the left-hand column of the Settings pop-up window."
      - "Paste your Google Analytics Measurement ID in the box to the right. This will automatically enable the analytics toggle switch."
      - "It can take up to 24 hours for Google Analytics to detect your tracking code."
  - url: https://www.steegle.com/google-sites/how-to/analytics
    quotes:
      - "Use the Publish button to make the changes live."
      - "Enter your custom URL if you have one and if not the sites.google.com published URL"
      - "Copy the Measurement ID (not the code)"
  - url: https://www.steegle.com/google-sites/how-to/insert-custom-code
    quotes:
      - "Sites displays the embedded code in an iframe"
  - url: https://alicekeeler.com/2022/11/02/google-sites-do-not-move-pages/
    quotes:
      - "be aware this changes the URL structure and breaks your links!!"
  - url: https://knowledge.workspace.google.com/admin/sites/google-sites-requirements
    quotes:
      - "The following additional hosts using HTTPS (port 443): sites.google.com www.google-analytics.com"
  - url: https://www.steegle.com/google-sites/how-to/verify-search-console
    quotes:
      - "Choose to verify with Google Analytics (normally this happens automatically)"
---

1. In Google Analytics, create a web data stream. Use your custom address if the site has one, otherwise the published `sites.google.com` address.[^2]
2. Copy the Measurement ID (`G-XXXXXXXXXX`), not the code.[^2]
3. In the site editor, click the **Settings** gear next to **Publish** and choose **Analytics**.[^1]
4. Paste the ID. The switch turns itself on.[^1]
5. Click **Publish**. The setting is not live before that.[^2]

Data can take up to 24 hours to appear.[^1]

## What is measured

We watched the requests on three public sites in December 2026:

- Each click on a link inside the site loads a new page and sends one `page_view`. Sites is not a [single-page app](doc:google-analytics/setup/single-page-apps), so do not look for a history setting.
- Scrolling to the end of a page sent the `scroll` event on two of the three.
- Most links to other websites are rewritten to go through `www.google.com/url`. We did not manage to record an outbound click, so test yours. If one arrives, expect it to carry that address.

## What is not measured

**Custom events and parameters.** The setting takes an ID and has no other fields. You cannot send an event from an embed either, because the embed is a separate frame[^3] and cannot reach the tag on the page.

**Anything inside an embed.** Clicks in a form, calculator or embedded document do not reach your property. A Google Form that visitors complete looks like a page where nothing happened. Count the responses in the form.

**Tag Manager and other tools.** There is [no place to install them](doc:google-sites/setup/add-scripts).

## Keep the history together

Moving or renaming a page changes its address,[^4] and Analytics reports by address. The old and the new one appear as two pages, and nothing joins them. Note the date when you do it.

## Intranets

An office network that filters traffic must allow `www.google-analytics.com` as well as `sites.google.com`,[^5] or colleagues can read the site without being counted. In our test the tag itself came from `www.googletagmanager.com`, so allow that too. Every visitor is an employee, so check your organization's policy before you turn this on.

## A side benefit

The Analytics setting is also the simple way to verify a `sites.google.com` address in Search Console. Add the published address without the page name at the end, and verify with Google Analytics.[^6]
