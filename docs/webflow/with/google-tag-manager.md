---
title: Google Tag Manager on Webflow
summary: Webflow's Google tag field accepts a GTM- ID on any plan. Paste the container code only when you want it on some pages.
status: proven
checked: 2026-12-30
sources:
  - url: https://webflow.com/integrations/google-tag-manager
    quotes:
      - "Webflow's Google Analytics integration in site settings needs no paid plan, and its ID field accepts IDs that start with G-, GT-, AW- or GTM-."
      - "Choose custom code when the container should load on selected pages, or when the snippet must sit in a specific spot."
      - "Open the Add panel and add a Code Embed element as the first element inside the Body."
      - "Google's current web install is a single snippet placed high in the head, and sites on the older split snippet keep working."
      - "Without a redirect, the visitor stays on the same page and sees the success message, so no new page view exists to trigger on."
      - "If you set defaults with code instead, place it in the Head code field above the container snippet"
      - "The usual cause is one GA4 measurement ID loading twice"
  - url: https://webflow.com/blog/google-tag-gateway-now-on-webflow
    quotes:
      - "Connect your Google tag or Google Tag Manager inside Webflow today to automatically activate Google tag gateway"
      - "You can add multiple IDs if you use both Google tag Manager and Google Ads"
      - "Delete the legacy Google tag script snippets from both the <head> and <body> (noscript) sections, then click Save."
      - "Publish your changes to your .webflow.io staging domain to safely test your tracking before deploying it to your live site."
      - "Go to tagassistant.google.com, connect your staging URL"
  - url: https://webflow.com/integrations/google-site-tools-for-webflow
    quotes:
      - "which also means it does not depend on the paid custom code field"
      - "read and write on site forms and submissions, read and write on custom code, and read and write on site data and publishing"
      - "Google wants the <noscript> portion immediately after the opening <body> tag, and if it sits anywhere else verification through GTM fails."
      - "Site settings > SEO > Google site verification"
      - "so its Tag Manager script is stripped at your next publish instead"
  - url: https://webflow.com/integrations/google-ads
    quotes:
      - "A tag added this way also gets Google tag gateway, which routes measurement through your own domain once you republish."
      - "Google lists custom code implementations as incompatible with the gateway for now."
  - url: https://webflow.com/integrations/consent-pro
    quotes:
      - "Check for the GTM <noscript> tag and remove it, because it runs when JavaScript is off and Consent Pro cannot block it."
  - url: https://community.webflow.com/discover-share/post/webflow-custom-code-map-where-each-of-the-5-code-boxes-lands-and-6-wwuO1Pt3JzJf5GS
    quotes:
      - "Webflow gives you five places to paste custom code."
      - "before </head> on every page"
      - "before </body> on every page"
---

There are three ways to load a container. Use one.

| Method | Plan | Choose it when |
|---|---|---|
| **[[fact:webflow#integrations_path]] → Google tag**, paste the `GTM-` ID | Any, including free[^1] | Default. It goes through [Google tag gateway](doc:google-tag-manager/setup/google-tag-gateway),[^2] which pasted code does not.[^4] We could not confirm it for the app |
| Google site tools app, published by Webflow | No paid custom code needed[^3] | You also want GA4 and Search Console figures inside Webflow |
| Container code in **Custom code** | [Paid](doc:webflow/setup/add-scripts) | You want the container on some pages only[^1] |

The native field accepts more than one ID.[^2] Adding both the `GTM-` ID and the `G-` ID that the container already loads counts every page view twice.[^1]

## Moving from pasted code

Add the ID to the native field, then remove both halves of the old snippet: the head script and the `<noscript>` block. Publish to the `webflow.io` address first and check it there with Tag Assistant.[^2]

## If you paste the code

Google's current snippet is one piece, for **Head code**. Sites with the older two-piece version keep working.[^1] The settings have no field for the start of `<body>`,[^6] so for the older `<noscript>` part add a **Code Embed** as the first element inside the Body, and make it a component to reuse it on other pages.[^1] In the footer it is too late for Search Console verification through Tag Manager. If that is all you need it for, use Webflow's own field under **Site settings → SEO → Google site verification**.[^3]

Consent defaults set in code go in **Head code**, above the container.[^1] Consider leaving the `<noscript>` part out: the makers of the Consent Pro banner tell you to remove it, because it runs without JavaScript and their banner cannot hold it back.[^5]

## What the container does not receive

Webflow describes its store events for the [Google Analytics](doc:webflow/with/google-analytics) and [Meta](doc:webflow/with/meta-ads) fields. We found no documented data layer for Tag Manager, so plan to write those pushes yourself.

Webflow's forms do not load a new page. The visitor stays where they are and sees a success message, so a page view trigger has nothing to catch unless the form redirects.[^1] The [ways to track a form](doc:webflow/troubleshoot/events-not-firing#a-form-sends-no-event) are on the troubleshooting page.

## The site tools app

Have a Designer install it, because [Webflow's pages disagree](doc:webflow/admin/roles#who-can-touch-tracking) on whether a Marketer can. It asks for read and write access to forms, custom code, site data and publishing,[^3] which is more than a tag needs. If you remove it, the container keeps running until the next publish.[^3]
