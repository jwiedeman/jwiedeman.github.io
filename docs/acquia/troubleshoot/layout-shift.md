---
title: Layout shift (CLS)
summary: "Most shift on an Acquia site is ordinary Drupal. Two add-ons are worth checking: Sitewide Alert banners and the Wingify testing script."
status: proven
checked: 2026-12-22
sources:
  - url: https://git.drupalcode.org/project/sitewide_alert/-/raw/3.1.2/README.md
    quotes:
      - 'By default, alerts load via JavaScript after the page loads.'
      - 'You want to eliminate Cumulative Layout Shift (CLS) when alerts appear'
      - 'appear until the external cache expires.'
  - url: https://git.drupalcode.org/project/sitewide_alert/-/raw/3.1.2/src/Form/SitewideAlertConfigForm.php
    quotes:
      - 'Render alerts server-side (reduces layout shift) - Experimental'
      - 'Automatically Update (Refresh) Alerts'
      - 'the browser will periodically check and display any added, removed, or updated alerts'
      - 'Adding, editing, or removing an alert will invalidate cached pages site-wide.'
  - url: https://git.drupalcode.org/project/sitewide_alert/-/raw/3.1.2/config/install/sitewide_alert.settings.yml
    quotes:
      - 'refresh_interval: 15'
      - 'automatic_refresh: true'
      - 'server_side_render: false'
  - url: https://git.drupalcode.org/project/acquia_vwo/-/raw/1.1.1/src/Service/Context/PageContext.php
    quotes:
      - "hide_element='body'"
      - 'opacity:0 !important'
  - url: https://git.drupalcode.org/project/acquia_vwo/-/raw/1.1.1/src/Form/SettingsForm.php
    quotes:
      - 'A/B Test Download Timeout'
      - 'If no settings arrive within this period, your original page will be displayed without tests. Default: 2000 ms.'
  - url: https://help.wingify.com/hc/en-us/articles/59219044586265-Why-Do-I-Notice-a-Page-Flicker-When-the-Wingify-Test-Page-is-Loading
    quotes:
      - 'When the tag manager is set to Asynchronous code, your visitors might see a flicker in the variations loaded.'
      - 'Ensure that the Wingify code snippet is added to the header of the web page.'
      - 'If you add large-sized images to the variation, the images may take some time to download on the page.'
      - 'JS code changes causing the page to flicker'
  - url: https://docs.acquia.com/service-offerings/acquia-products-and-supporting-software-end-life-schedule
    quotes:
      - 'All existing Acquia Personalization customers are advised to begin planning their migration to Conversion Optimization powered by Wingify'
  - url: https://www.drupal.org/api-d7/node.json?field_project_machine_name=acquia_lift
    quotes:
      - 'Acquia Lift has reached End of Life'
      - 'After Jan 31st 2026, Personalization will no longer be available.'
order: 4
---

Acquia's hosting does not move anything on the page. Images without dimensions, late fonts and content that BigPipe fills in are the usual reasons, and the [Drupal page on layout shift](doc:drupal/troubleshoot/layout-shift) covers them. Check these add-ons too.

## Sitewide Alert

This Drupal module shows announcement banners across the site. It fetches them with JavaScript after the page has loaded,[^1] so a banner at the top pushes everything below it down.

You can turn on **Render alerts server-side (reduces layout shift) - Experimental**[^2] at `/admin/config/sitewide_alerts`. The banner is then part of the page. The price is that Varnish stores it with the page, so a new alert may not appear until the stored copies expire or are purged.[^1] Every change to an alert also clears Drupal's stored pages for the whole site.[^2] Do this only if [automatic purging](doc:acquia/troubleshoot/slow-loading#store-pages-longer-and-purge-them) works, and not if the banner is for emergencies.

If you keep the default, reserve the banner's height in CSS on pages where an alert is running.

While you are there, look at **Automatically Update (Refresh) Alerts**. It is on by default and makes every open page ask the server again every 15 seconds.[^3] Acquia [counts such requests as traffic](doc:acquia/troubleshoot/common-problems#views-do-not-match-analytics).

## Conversion Optimization (Wingify)

Acquia's testing tool changes the page in the visitor's browser. If the change comes after the page is visible, the visitor sees the original first and then a jump.

The Acquia-Wingify Connect module prevents this by making the whole page invisible until the test is ready.[^4] It waits at most two seconds by default, then shows the original page. The setting is **A/B Test Download Timeout**.[^5] A longer wait means fewer jumps but a longer blank page for people on slow connections, so the default is a reasonable place to stay.

If you see jumps anyway, check how the script is loaded. Wingify's list of causes starts with loading it asynchronously through a tag manager and placing it at the end of the page instead of in the header. Test variations that use custom JavaScript or large images can jump too.[^6]

## Old Personalization code

Acquia Personalization, earlier called Lift, has been retired,[^8] and Acquia sends its customers to Conversion Optimization.[^7] If your theme still has empty slots or styles for it, remove them. They reserve space for content that will not come.

## Test the page visitors get

Measure signed out, because the Drupal toolbar shifts the page for editors only. If you have just fixed a template, [clear Varnish](doc:acquia/troubleshoot/common-problems#a-change-does-not-show) first, or you will measure the old page.
