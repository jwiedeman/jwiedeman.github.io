---
title: Common problems
summary: "Unpublished sites, custom code that does not run, teammates who cannot publish, domain delays and features lost on a downgrade."
status: proven
checked: 2026-12-30
sources:
  - url: https://static-assets.strikinglycdn.com/webpack/1287.e71ffd214aab95e92d1c-site-bundle.js
    quotes:
      - 'If you disconnect your custom domain,[strong: for security reasons, your site will be unpublished.]'
      - "You'll need to republish your site to submit your custom code for review."
      - 'Team|If unchecked, this teammate can only save site as draft'
      - 'Please contact your site owner to grant you permission to publish site changes.'
      - 'Changes in domain settings usually take effect in a few hours, but can take up to 2 days.'
      - 'Premium features will then be removed from your sites, and this cannot be undone.'
      - 'Note: Store products and blog posts will not be restored!'
      - 'Editor|Restoring the site is only available for Pro users.'
      - 'Please wait until your custom domain SSL is complete before connecting to Google Search Console.'
      - 'You must publish your site before you can use Google Search Console.'
      - "You must [link:remove this site's password] before you can use Google Search Console."
      - 'If you disconnect your custom domain, all Digital Download products will be hidden automatically.'
  - url: https://www.strikingly.com/pricing
    quotes:
      - 'Restore historical version'
      - "if you're using any paid features, you'll have to remove those features or the associated sites before being able to cancel/downgrade"
      - 'You can upgrade or downgrade your plan tier or billing cycle anytime directly from the Pricing page.'
  - url: https://www.strikingly.com/content/blog/connect-google-search-console/
    quotes:
      - 'If your site has a custom domain, you can now submit it to Google Search Console'
      - 'Find this feature in Settings > Services.'
order: 1
---

Tracking and speed have their own pages: [events not firing](doc:strikingly/troubleshoot/events-not-firing), [slow loading](doc:strikingly/troubleshoot/slow-loading) and [layout shift](doc:strikingly/troubleshoot/layout-shift).

## The site went offline after a domain change

If the site uses custom code, disconnecting its domain unpublishes it. Publish it again, and Strikingly reviews the code before the site returns.[^1] When you move to a new domain, plan for that gap, or take the custom code out first. Digital Download products are hidden as well while no domain is connected.[^1]

## Custom code does nothing

The usual causes are a pending review, a free trial, or looking at the editor instead of the live site. See [add scripts](doc:strikingly/setup/add-scripts).

## A teammate's changes never appear

Permission to publish is a separate setting for each teammate. Without it, they can only save a draft, and the editor tells them to ask the site owner.[^1] The owner can [change the setting](doc:strikingly/admin/add-users#change-or-end-access).

## A new domain does not work yet

Strikingly says domain changes usually take a few hours and can take up to two days.[^1] Wait that long before you change the settings again.

## Google does not list the site

You can connect Google Search Console and submit a sitemap under **Settings > Services**, but only on a site with its own domain.[^3] The site also has to be published and must not have a password.[^1] If the connection fails on a new domain, wait until its SSL certificate is ready. That can take a few hours.[^1]

## You want an earlier version back

Restoring an older version of a site is a Pro feature. It does not bring back store products or blog posts.[^1] Copy important posts and product texts somewhere else before large edits.

## Features disappeared after a downgrade

When a plan ends, its features are removed from your sites, and Strikingly warns that this cannot be undone.[^1] Its pricing page says you must remove paid features yourself before you can cancel or downgrade.[^2] In both cases, save your custom code and store data first. You can change the plan or the billing cycle yourself on the Pricing page.[^2]
