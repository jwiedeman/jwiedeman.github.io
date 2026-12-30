---
title: Google Analytics on Webflow
summary: Webflow's native field works on free plans, routes through Google tag gateway and sends store events. Pasted code does not use the gateway.
status: proven
checked: 2026-12-30
sources:
  - url: https://webflow.com/integrations/google-analytics
    quotes:
      - "Go to Site settings > Integrations tab > Google Analytics. Some Webflow help pages label this area Apps & Integrations."
      - "Webflow accepts GA4 measurement IDs, which start with G-, GT-, AW-, or GTM- and are case sensitive."
      - "This integration needs no paid Site or Workspace plan, while any other custom code does."
      - "traffic proxied through it does not count toward your site's bandwidth allocation"
      - "With Webflow Ecommerce enabled, the integration sends ecommerce events such as viewed product and purchased product."
      - "Webflow recommends placing the GA4 Google tag in only one location to avoid duplicate tracking scripts"
      - "GA4 enhanced measurement also offers form_start and form_submit events, so turn off form interactions if you want one lead count."
      - "In the form Settings panel, choose a static page or enter a URL, such as a thank-you page."
      - "a consent management platform such as Cookiebot sets the Consent Mode defaults before the Google tag loads"
  - url: https://webflow.com/blog/google-tag-gateway-now-on-webflow
    quotes:
      - "Simply republish your site to automatically activate Google tag gateway."
      - "The automated gateway is only available on Webflow hosting."
      - "Under the Google tag section, click Settings, paste your tag ID, give it a descriptive name, and click Save changes."
      - "should not be removed if you still use these snippets"
      - "Google tag gateway to verify your status is listed as \"Active\""
  - url: https://webflow.com/integrations/google-ads
    quotes:
      - "A tag added this way also gets Google tag gateway, which routes measurement through your own domain once you republish."
      - "Google lists custom code implementations as incompatible with the gateway for now."
  - url: https://webflow.com/integrations/google-site-tools-for-webflow
    quotes:
      - "Go to Site settings > Apps & Integrations > Google Analytics, delete the ID, click Save, then Publish."
      - "Until you publish, both tags keep firing."
      - "Putting it in this field and in the site head code doubles the tracking."
  - url: https://developers.webflow.com/browser/reference/consent-management.md
    quotes:
      - "These consent management endpoints apply only to Webflow Analyze and Optimize features."
  - url: https://developers.webflow.com/data/v2.0.0-beta/reference/site-configuration/google-tag-manager/upsert.md
    quotes:
      - "Existing tags not referenced in the request are preserved. A site may have a maximum of 25 tags total."
      - "Accepts G-, GT-, AW-, and DC- prefixes."
---

Use the native field unless you need to change the tag's configuration in code. It works without a paid plan,[^1] it goes through [Google tag gateway](doc:google-tag-manager/setup/google-tag-gateway), and it sends store events. Pasted code gets no gateway.[^3] For tags added by the Google site tools app we could not confirm it either way.

1. Open **[[fact:webflow#integrations_path]]**. Some Webflow help pages call it **Integrations**.[^1]
2. Under **Google tag**, click **Settings**, paste the measurement ID and give it a name.[^2] IDs are case sensitive.[^1]
3. Click **Save changes**, then publish.

## What you get

**The gateway.** Measurement traffic goes through your own domain and does not count toward site bandwidth.[^1] An integration from before the gateway needs one republish to switch on. Exported or self-hosted sites do not get it. To confirm it runs, look for the status **Active** under **Admin → Google tag gateway** in the Google tag's settings.[^2]

**Store events.** With Webflow Ecommerce on, Webflow sends events such as product viewed and product purchased.[^1] It names no checkout-start, shipping or payment event, so plan your own code for a checkout funnel. Before you rely on the revenue, place a test order and compare it with GA4.

## What it does not do

**Forms.** A lead needs its own event. Send the form to a thank-you page, set in the form's **Settings** panel, and measure that page. GA4's own form events can count the same lead again, so turn off form interactions in enhanced measurement if you do this.[^1]

**Consent.** Webflow's own consent functions cover only its Analyze and Optimize products, not GA4.[^5] For GA4 you need a consent platform that sets the [Consent Mode](doc:google-analytics/setup/consent) defaults before the Google tag loads.[^1] Test it with both answers.

## Double counting

Webflow recommends keeping the tag in one place.[^1] Look for the same ID in these four:

- the native field
- a gtag snippet in **Custom code**, which doubles the tracking[^4]
- a Google Analytics tag inside a [Tag Manager container](doc:webflow/with/google-tag-manager)
- the Google site tools app. After you install it, delete the old ID from the native field and publish. Until then both tags fire[^4]

When you move from pasted code to the native field, delete only the part that loads the tag and sets the ID. Keep event snippets you still use, such as form conversions.[^2]

For many sites, Webflow's beta Data API can add tag IDs. It keeps the IDs already there, so a script that adds a new one does not remove the old one. The limit is 25 per site. It lists the prefixes `G-`, `GT-`, `AW-` and `DC-`, so do not count on it for a `GTM-` container.[^6]
