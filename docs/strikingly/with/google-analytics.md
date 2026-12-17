---
title: Google Analytics on Strikingly
summary: "The built-in field also covers blog posts and sends form and button events, so remove any tag from custom code."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.strikingly.com/hc/en-us/articles/15275247898395-Using-Google-Analytics-with-Strikingly-GA4
  - https://support.strikingly.com/hc/en-us/articles/214364518-Using-Google-Analytics-Event-Tracking
  - https://support.strikingly.com/hc/en-us/articles/214364008-Google-Analytics-for-Simple-Blog
  - https://support.strikingly.com/hc/en-us/articles/115000104001-Custom-Code-for-Blog-Posts
---

In the site editor, go to **Settings > Show Advanced > Services**, paste the Measurement ID (`G-XXXXXXXXXX`) in the Google Analytics field, save and publish.

## What you get

Strikingly sends page views, form submissions and button clicks on its own. Its help page describes the events with both old Universal Analytics names (`EmailCollected`, `ButtonClick`) and other ones (`Site.contactForm.submit`, `Site.button.click`). Check in Analytics which names arrive from your site before you mark one as a key event.

The field covers blog posts too. Custom code does not: the site's header and footer code is not used on posts.

## Limits

- **Several forms look the same.** If a site has two or more forms, Strikingly says you cannot tell which one was sent.
- **One-page sites report few page views.** Menu links scroll to a section instead of loading a page.
- **Old sample code does nothing.** The custom event example in Strikingly's help uses `_gaq` and `ga`, which belonged to earlier versions of Analytics.

## Avoid counting twice

Strikingly tells you to remove any Google Analytics code from **Custom Code** when you use the field. With both, page views are doubled.

If the field still holds an ID that starts with `UA-`, it collects nothing. Replace it.
