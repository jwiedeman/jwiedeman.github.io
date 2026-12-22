---
title: Common problems
summary: "Changes that do not appear, settings that seem to be missing, custom code that broke a site, and sites that refuse to load in a frame."
status: proven
checked: 2026-12-22
order: 1
sources:
  - url: https://developer.duda.co/reference/client-permissions-object
    quotes:
      - "Can republish a live site to make any editor changes live online."
      - "Can create, preview, restore, and delete site backup versions."
      - "Can add new flex sections to sites built with the Classic editor."
  - url: https://developer.duda.co/docs/partner-api-concepts-collections
    quotes:
      - "By default, Duda caches the data for an external collection to help with performance. By default, we cache a collection up to 2hrs."
      - "If you want to update the data in the site immediately, you can use one of the"
  - url: https://www.duda.co/product-updates/lighthouse-tips-improvements
    quotes:
      - "This process can take up to two minutes"
  - url: https://www.duda.co/product-updates/two-powerful-new-vibe-updates-form-integration-seo-ai-search-optimization
    quotes:
      - "Google Tag Manager"
      - "from the Optimization Center."
      - "The image alt text, internal, and external links tools are not yet available in the Optimization Center for Vibe projects."
  - url: https://www.duda.co/plans
    quotes:
      - "Code access Code export"
  - url: https://developer.duda.co/reference/site-backups-create-backup
    quotes:
      - "A site keeps up to 50 manual backups, plus up to 50 created automatically on publish."
  - url: https://developer.duda.co/reference/site-backups-restore-site
    quotes:
      - "Duda backs up the site automatically before the restore starts."
  - url: https://developer.duda.co/reference/sites-update-site.md
    quotes:
      - "Allowlisted parent origins when return_xframe_headers is true"
      - "When true, the site sends X-Frame-Options / frame-ancestors style restrictions."
  - url: https://developer.duda.co/docs/access-permissions
    quotes:
      - "For a Vibe site, requesting any permission outside the Vibe list"
      - "InvalidInput"
  - url: https://support.corksy.io/articles/7514782574-site-settings
    quotes:
      - "To enable your site to be embedded in an iframe on another site, click the Allow site to be loaded in an iframe toggle."
      - "To create a backup, in the left panel, click Settings, and then click Backup Site."
---

Tracking has its own page: [events not firing](doc:duda/troubleshoot/events-not-firing). So do [slow loading](doc:duda/troubleshoot/slow-loading) and [layout shift](doc:duda/troubleshoot/layout-shift).

## A change does not show on the live site

1. **Republish.** Edits stay in the editor until someone does.[^1] Saving is not enough.
2. **Wait two minutes.** Duda optimizes the site after each publish, which it said in 2019 can take up to two minutes.[^3]
3. **Open the public address in a private window.** This rules out your browser's cache and the preview address.
4. **Is it data from outside?** Content from an external collection, such as a connected database, is cached for up to two hours.[^2] It arrives late even though nothing is wrong. Duda's API has "revalidate" calls that refresh it at once.

If one page is right and another is wrong, compare the code on both before you suspect Duda's cache.

## A setting or button is missing

| Cause | How to tell |
|---|---|
| Wrong editor | Classic, Editor 2.0 and Vibe have different screens. In Vibe, Google tools are in the Optimization Center, and its image and link tools are not available yet[^4] |
| Plan | Duda's plan table ticks access to the site's HTML and CSS from Team upward and code export from Agency upward[^5] |
| Permission | Ask an administrator to compare your role with [the permission list](doc:duda/admin/roles) |

For a client who cannot find something, open the site with **View as client** first. It is quicker than asking for screenshots.

## Custom code broke the site

Restore a backup, then add the code again in smaller pieces. Duda makes a backup each time the site is published and keeps up to 50 of these, plus up to 50 you make yourself.[^6] The state before the last publish is therefore usually there, even if nobody planned for it.

Restoring is safe to try: according to the API reference, Duda first backs up the current state.[^7] A client needs the `BACKUPS` permission to do it.[^1]

Make a named backup under **Settings → Backup Site** before you touch site-wide code.[^10] On a site that is published often, 50 automatic ones do not go back very far.

## The site will not load inside another page

Heatmap tools, preview tools and some client portals show a site in a frame. A Duda site can be set to refuse this. The switch is **Allow site to be loaded in an iframe**, in the site's settings, according to a reseller's copy of the help text.[^10]

The refusal protects against [clickjacking](doc:concepts/security/clickjacking), so do not give it up for good to suit one tool. With API access you can be more exact: `return_xframe_headers` comes with a list of allowed domains.[^8]

## An API call to a Vibe site fails with InvalidInput

Vibe sites reject any client permission outside their short list with this error.[^9] Code that grants the same permissions to every site works on drag-and-drop sites and fails here. Check the site's `editor` value first.
