---
title: Add scripts and tags
summary: Put scripts in the root page template or a head contribution, and skip them when the page is opened inside the CMS.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.content.bloomreach.com/build/web-application/head-contributions
  - https://docs.content.bloomreach.com/build/web-application/add-google-analytics-tracking-to-your-site-and-the-cms
  - https://community.bloomreach.com/t/headcontribution-issue-on-freemarker-template/614
order: 1
---

In a site rendered by Bloomreach's delivery tier (HST), pages are assembled from components, and one root template prints the `<html>` element. A site-wide script goes there:

```html
<#if !hstRequest.requestContext.cmsRequest>
  <script async src="https://example.com/tag.js"></script>
</#if>
```

The condition matters. The CMS shows your real pages in its preview, and without the check every edit is recorded as a visit. `cmsRequest` is true when the page is opened through the CMS.

Changing a template is a development task: it needs a deployment or write access to the web files.

## From a component

A component lower in the tree can add to the head with a head contribution:

```html
<@hst.headContribution keyHint="example-tag" category="scripts">
  <script async src="https://example.com/tag.js"></script>
</@hst.headContribution>
```

- Wrap one element per contribution.
- `keyHint` prevents the same script from being added twice when several components ask for it. It is not documented as a way to set the order.
- `category` only labels the contribution. The root template has to print that category, or the script never appears:

```html
<@hst.headContributions categoryIncludes="scripts"/>
```

If other contributions are printed in the head, exclude the category there with `categoryExcludes="scripts"`.

## Headless sites

When a separate front end reads content through the delivery API, templates and head contributions are not used. The script belongs in that front end. Leave it out of the preview there too.

## Caching and policy

Component output and whole pages can be cached, so do not print visitor-specific values into a script. If your site sends a Content-Security-Policy, add the script's host there; the preview also needs the CMS host in `frame-ancestors`.

## Check that it works

Open the live site and look for `tag.js` in the Network panel. Then open the same page in the CMS and confirm that it is absent.
