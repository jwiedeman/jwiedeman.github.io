---
title: Events not firing
summary: On a moved Zyro site, check the cookie banner first; with it off, Hostinger's builder loads no tracking at all.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.hostinger.com/support/6491116-hostinger-ai-builder-manual-mode-how-to-add-a-cookie-banner/
    quotes:
      - "If no consent is given, or the banner is not enabled, no tracking is loaded by default."
      - "Analytics (e.g., Hotjar)"
      - "Marketing (e.g., Meta Pixel)"
      - "Integrations are only loaded based on the visitor's choice."
      - "The new banner will appear to visitors after you republish your site."
      - "Use a third-party consent tool, such as Cookiebot, when you need consent options the built-in cookie banner doesn't offer."
  - url: https://www.hostinger.com/changelog/cookie-banner-with-granular-consent-options
    quotes:
      - "Apr 17, 2026"
      - "Hotjar, Meta Pixel, and Amplitude tracking will only load when visitors give explicit consent."
  - url: https://www.hostinger.com/support/6448915-hostinger-website-builder-how-to-connect-google-analytics/
    quotes:
      - "For tracking scripts to work properly, make sure that a cookie banner is enabled on your website."
      - "It's also important to update your website once any code or ID is added, edited, or removed from the integrations settings"
      - "the first reports arrive 24 hours after successfully integrating Google Analytics into your website"
      - "For now, both types of properties are supported"
      - "stopped processing data on July 1, 2023"
      - "you should see at least one visitor (yourself) there"
  - url: https://www.hostinger.com/support/6445594-hostinger-ai-builder-manual-mode-how-to-integrate-custom-code/
    quotes:
      - "Changes made by custom code are visible in the website's preview mode and online, not within the editor."
      - "tags go to the end of <body>"
      - "Add the data-render-head attribute to a <script> tag if it needs to load from <head> specifically."
  - url: https://support.hostinger.com/en/articles/6816041-website-builder-how-to-check-the-website-s-traffic
    quotes:
      - "The Analytics tool collects data through Cloudflare CDN and doesn't use any cookies or third-party integrations."
      - "It shows total sessions, including search engine bots and internal traffic"
      - "Traffic data from August 4–12, 2026, is unavailable"
order: 2
---

Zyro sites now run on Hostinger AI Builder, so that is what has to be debugged. These checks are for its manual mode. Start with the banner, because it can silence every built-in integration at once.

## The cookie banner is off, or nobody accepted

Hostinger's builder loads its built-in integrations only after a visitor agrees. If the banner is switched off, it does not track everyone: it loads no tracking.[^1] Hostinger's Google Analytics instructions say the same thing, that a banner must be enabled for tracking scripts to work.[^3]

Hostinger announced the current banner on 17 April 2026.[^2] Sites with an older banner get the new one the next time they are republished.[^1] If a site's numbers fell after an unrelated edit in 2026, compare the drop with the date of that publish.

To fix it, turn on the cookie banner in the website settings and update the site. Then open the live site in a private window, accept, and look for the request. Analytics and marketing are separate choices: Hotjar counts as analytics and Meta Pixel as marketing,[^1] so one can work while the other stays silent.

If you use Cookiebot or another consent tool, Hostinger has you add it as custom code.[^1] It does not say whether such a tool can release the built-in fields. Test that on the live site. If the fields stay silent, load the tags through the consent tool and empty the fields so nothing loads twice.

## The change was never published

An ID or snippet added under Integrations does nothing until you update the website.[^3] The editor cannot be used as a test either, because custom code runs only in preview and on the live site.[^4]

## The script runs too late

Pasted scripts go to the end of `<body>` unless they carry `data-render-head`.[^4] An inline snippet elsewhere on the page that calls `gtag()` or `fbq()` can therefore run before the function exists, and the console shows "gtag is not defined". Add the attribute to every `<script>` tag in the base snippet. [Add scripts and tags](doc:zyro/setup/add-scripts) shows the form.

## The ID is from Universal Analytics

An old site may still hold a `UA-` ID. Hostinger's field accepts it, but Universal Analytics stopped processing data on 1 July 2023.[^3] Replace it with a `G-` measurement ID.

## It works, but the reports are empty

Hostinger tells users to expect the first Google Analytics reports after 24 hours. Use the Realtime report to check sooner: with the site open in another tab, you should see yourself.[^3]

## Hostinger's own numbers are higher

The builder's Analytics panel counts through Cloudflare, without cookies, so consent does not affect it. Its total sessions include search engine bots and your own visits.[^5] Expect it to read higher than Google Analytics. That gap is not a fault in your tags. The panel also has no traffic data for 4 to 12 August 2026.[^5]

For causes that are not specific to this builder, see [events not firing](doc:concepts/tracking/events-not-firing) in general.
