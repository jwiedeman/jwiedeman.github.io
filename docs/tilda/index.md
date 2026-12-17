---
title: Tilda
summary: A hosted site builder that assembles pages from ready-made blocks, with a free-form editor called Zero Block.
status: imported
---

Tilda is used for landing pages, small business sites, portfolios and small shops. You stack blocks, fill them in and publish. Zero Block gives designers full control over a single block. It needs no developer, and offers no server-side code. Large catalogs, complex logins or custom back-end logic need another platform.

## How publishing works

Tilda builds each page when you publish it. Changes to site settings, including scripts, reach a page only after it is published again. Forgetting to republish every page is the most common reason that a tag works on some pages only. See [add scripts and tags](doc:tilda/setup/add-scripts).

Visitors get a full page load on each click.

## Tracking built into Tilda

- **Analytics fields.** Site Settings has fields for Google Analytics and Google Tag Manager. Use each tool once: in its field, or in your own code.
- **Virtual page views.** Forms, and buttons or pop-ups if you switch it on, report as views of addresses that start with `/tilda/`. See [Google Analytics on Tilda](doc:tilda/with/google-analytics).
- **Own statistics.** Tilda has its own visitor report. Its numbers differ from Google Analytics because each counts in its own way, and blockers affect them differently.

## Form data

Tilda receives form submissions and passes them on to the services you connect, such as email, Google Sheets, a CRM or a webhook. If a page is exported and hosted elsewhere, check that its forms still work before you rely on them.
