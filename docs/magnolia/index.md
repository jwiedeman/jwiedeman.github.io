---
title: Magnolia
summary: A Java content management system from Magnolia International, with a free Community Edition and a paid edition called DX Core.
status: proven
checked: 2026-12-22
recheck: 2027-09-01
sources:
  - url: https://docs.magnolia-cms.com/product-docs/administration/license/
    quotes:
      - 'Free, open-source GPLv3 license.'
      - 'The Community Edition has fewer features than DX Core and is limited to one receiver.'
      - 'Each instance of DX Core requires a license.'
  - url: https://docs.magnolia-cms.com/product-docs/administration/instances/
    quotes:
      - 'Editors publish content from the author instance to public instances.'
      - 'Author and public instances run identical software.'
      - 'The differences are configuration and security only.'
      - 'Magnolia is distributed as two web-applications: author and public.'
  - url: https://docs.magnolia-cms.com/support/release-support-and-life-cycle/
    quotes:
      - 'Product updates for previous major versions of Magnolia are available to Magnolia DX Core customers only'
      - 'We don’t make product updates for the Community Edition of previous major versions.'
      - 'Magnolia 6.3 September 4, 2024 September 2026 September 2027'
      - 'Magnolia 6.2 March 27, 2020 September 2026 September 2027'
      - 'Magnolia 6.4 November 12, 2025'
      - 'At least 2 years after the next major release'
      - 'x.y denotes the major version'
      - 'During this phase, we provide only security fixes.'
  - url: https://docs.magnolia-cms.com/product-docs/administration/certified-stack/
    quotes:
      - 'The build base for Magnolia 6.4.'
      - 'Magnolia 6.4 is a Jakarta EE 10 web application, certified on Tomcat 10.1.x.'
      - 'Tomcat 11 isn’t certified.'
  - url: https://docs.magnolia-cms.com/product-docs/
    quotes:
      - 'DX Core: Our self-hosted offering'
      - 'DX Cloud: Our Platform-as-a-Service (PaaS) offering'
  - url: https://docs.magnolia-cms.com/product-docs/developing/light-development-in-magnolia/
    quotes:
      - 'A light module is simply a directory on the file system that contains YAML definition files, FreeMarker template scripts, and other resource files of any type.'
      - 'Magnolia picks up any changes to the files right away without a restart'
  - url: https://docs.magnolia-cms.com/graphql/
    quotes:
      - 'GraphQL can’t retrieve content from the Pages or Stories apps.'
      - 'Multi-experience support Bundled: DX Core'
      - 'If you need the full rendered content of a page or story in one call, use the REST Delivery endpoint instead.'
  - url: https://docs.magnolia-cms.com/product-docs/developing/templating/template-scripts/rendering-context-objects/
    quotes:
      - 'content = wrapWithHTMLEscapingWrapper(content);'
      - 'In a page template, current node is the page node (mgnl:page).'
  - url: https://docs.magnolia-cms.com/product-docs/developing/templating/template-scripts/templating-functions/cmsfn/
    quotes:
      - 'Removes escaping of HTML on properties in a content map.'
      - 'Checks whether content is requested on the public instance.'
      - 'Retrieves the language currently used.'
  - url: https://freemarker.apache.org/docs/ref_builtins_string.html
    quotes:
      - 'Escapes the string with the escaping rules of JavaScript language string literals'
  - url: https://freemarker.apache.org/docs/dgui_template_exp.html
    quotes:
      - 'an error will occur and abort the template processing if you try to access a missing variable'
  - url: https://docs.magnolia-cms.com/product-docs/modules/list-of-modules/cache-modules/cache-core/
    quotes:
      - 'The server cache stores responses on public instances only.'
  - url: https://docs.magnolia-cms.com/product-docs/modules/list-of-modules/personalization-module/
    quotes:
      - 'Personalization Bundled: DX Core'
  - url: https://docs.magnolia-cms.com/product-docs/modules/list-of-modules/marketing-tags-module/
    quotes:
      - 'The Marketing Tags module is a DX Core module.'
  - url: https://docs.magnolia-cms.com/product-docs/modules/list-of-modules/workflow-module/
    quotes:
      - 'Edition DX Core'
---

Magnolia renders pages itself from templates, or feeds content to a separate front end. It is a Java web application, so unless you buy the hosted version, somebody has to run an application server, a database and at least two instances, author and public.[^2] That suits organizations with Java developers and several sites. It is heavy for one small site.

## Editions

The Community Edition is free under the GPLv3, has fewer features and can publish to only one public instance. Every DX Core instance needs a license.[^1] Personalization, the Marketing Tags app and the approval workflow are DX Core modules.[^13][^14][^15] DX Core is self-hosted; DX Cloud is Magnolia's hosted platform.[^5]

The edition also decides how long you get fixes. Magnolia updates the Community Edition only for the current major version; older majors get updates for DX Core customers only.[^3] Magnolia counts 6.3 and 6.4 as different majors,[^3] so a Community site on 6.3 is already without updates.

| Version | Released | Active support until | Security fixes until |
|---|---|---|---|
| 6.4 | November 2025 | At least two years after the next major version | Same |
| 6.3 | September 2024 | September 2026 | September 2027 |
| 6.2 | March 2020 | September 2026 | September 2027 |

The dates are from Magnolia's life cycle page.[^3] Version 6.4 is built on Java 17 and certified on Tomcat 10.1, not Tomcat 11.[^4]

## Author and public instances

Editors work on an **author** instance and publish to one or more **public** instances, which visitors see. Both run the same software and differ only in configuration and security.[^2] A tag without a check therefore also runs while editors work. [Add scripts and tags](doc:magnolia/setup/add-scripts) shows the check.

## How pages are built

A page template combines a YAML definition with a FreeMarker script. Both can live in a light module, which is a plain directory of files. Magnolia picks up changes to those files without a restart or a Java build.[^6]

When Magnolia is headless, the front end reads content over REST or, with DX Core, GraphQL. Tracking belongs in that front end. GraphQL cannot return content from the Pages app, so use the REST delivery endpoint for pages.[^7]

## Data layer in a page template

Two things break a data layer here. FreeMarker aborts the template when a value is missing, so give each one a default with `!`.[^11] And Magnolia HTML-escapes the properties of `content` before the template sees them,[^8] so a title such as "Q&A" reaches your reports as `Q&amp;A`. `cmsfn.decode` removes that escaping;[^9] `?js_string` then makes the value safe inside a JavaScript string.[^10]

```html
[#if cmsfn.publicInstance]
[#assign page = cmsfn.decode(content)]
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  'page_title': '${(page.title!"")?js_string}',
  'page_category': '${(page.pageCategory!"")?js_string}',
  'language': '${cmsfn.language()}'
});
</script>
[/#if]
```

This sample was written from the documentation and not run on a Magnolia instance. `pageCategory` is an example: add such a field to the page dialog first, and give editors a fixed list, or reports fill with variations.

Keep visitor data out of the block. Public instances cache the finished page,[^12] so one visitor's values could be shown to others.
