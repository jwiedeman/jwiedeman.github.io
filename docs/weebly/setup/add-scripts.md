---
title: Add scripts and tags
summary: On a paid plan, use Settings → SEO → Header Code or Footer Code, then publish.
status: imported
sources:
  - https://swetrix.com/docs/weebly-integration
  - https://cookiechimp.com/docs/installation/weebly
  - https://squareup.com/help/us/en/article/6957-add-custom-tracking-code-to-your-website
order: 1
---

1. Open the site in the Weebly editor and go to **Settings → SEO**.
2. Paste the code in **Header Code**, which is added to the `<head>` of every page, or in **Footer Code**:

   ```html
   <script async src="https://example.com/tag.js"></script>
   ```

3. Save, then **Publish**. Nothing changes on the live site until you publish.

If the fields are missing, the site is on the free plan. Vendors that install this way say a paid plan is required.

## One page or the blog

Individual pages have their own header code under their SEO settings. Blog posts have a separate field, **Settings → Blog → Post header code**. An **Embed Code** element, dragged onto a page, runs where you place it and only on that page.

## Square Online is a different product

A site built in Square Online, the builder Square now recommends, does not have these fields. There the path is Square Dashboard → **Channels → Square Online → Settings → Tracking Tools → Add new code**, with a choice of head or end of body. Expect to add your code again if you move, because the Square Online site is built from scratch.

## Check that it works

Open the published address in a private window and look for `tag.js` in the Network panel, then repeat on a second page. The editor is not a reliable test.

Weebly's own help pages could not be read when this page was written, so the menu names come from other vendors' install guides.
