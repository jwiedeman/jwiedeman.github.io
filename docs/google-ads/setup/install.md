---
title: Install
summary: Put the Google tag with your AW- ID on every page, through Tag Manager, a site builder field or code, and turn on auto-tagging. Conversions are added on top of this base tag.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/google-ads/answer/7548399
  - https://support.google.com/google-ads/answer/12216424
  - https://support.google.com/google-ads/answer/3095550
  - https://support.google.com/google-ads/answer/7521212
  - https://support.google.com/google-ads/answer/9978556
  - https://support.google.com/tagmanager/answer/17079602
order: 1
---

Google Ads measures results with the same Google tag that Google Analytics uses. The tag goes on every page, so that it can store the click ID when someone lands from an ad. A [conversion](doc:google-ads/setup/track-events) then fires on the page or action you want to count.

## 1. Check auto-tagging

Open [[fact:google-ads#auto_tagging_path]] and make sure **Tag the URL that people click through from my ad** is ticked. It is on by default in new accounts. Without it, there is no [click ID](doc:google-ads/reference/click-ids) for the tag to store, and conversions cannot be matched to ads.

## 2. Find your tag ID

Your tag ID looks like `AW-XXXXXXXXX`. Google Ads shows it, with the snippet, when you create your first website conversion action under [[fact:google-ads#conversions_path]]. Every conversion action in one Ads account shares the same base tag.

## 3. Add the tag

Use exactly one of these.

| Your site | Do this |
|---|---|
| Uses Google Tag Manager | Add a Google Ads destination tag with the conversion ID, fired on **Initialization - All Pages**. Steps in [Google Tag Manager: the Google tag](doc:google-tag-manager/setup/google-tag). Google's own help points GTM users here, and suggests GTM over code when you have both |
| Has a site builder or shop field for Google Ads | Paste the ID there. Do not also add code |
| Already has a Google tag for GA4 or another Ads account | Reuse it. Add your `AW-` ID to that tag rather than pasting a second snippet; then you only need the conversion event code |
| None of these | Copy the snippet Google Ads gives you into the `<head>` of every page |

The page snippet is the same as the one for Google Analytics, with your `AW-` ID in place of the `G-` ID. Its two forms, and the content security policy entries it needs, are on [Google Analytics: install](doc:google-analytics/setup/install). Do not repeat them here; one copy of the snippet on the page is enough for every Google product.

## What the 2026 change means for Ads

Google is turning every Google tag, including `AW-` tags, into a Tag Manager container. Snippets issued since then have no `gtag('config', ...)` line. Google says existing tags keep behaving the same way on the page. In practice:

- An older snippet with `gtag('config', 'AW-XXXXXXXXX')` still works. There is no need to replace it.
- Settings that used to go into `config`, such as turning off ad personalization or setting a cookie domain, now belong in the tag's settings in Tag Manager, or in `gtag('set', ...)` before the tag loads.
- If a site loads a `GTM-` container and also an `AW-` tag, the conversions can be counted twice. Keep one.
- Google's own Google Ads help still describes `config` commands for adding a second account. Treat that as the legacy way.

[Google Tag Manager: the Google tag](doc:google-tag-manager/setup/google-tag#what-the-2026-merge-means) covers the merge in full.

## Tag Manager needs one more thing

Tag Manager containers without a Google tag or Google Ads destination tag on every page need a **Conversion Linker** tag on all pages. It is what writes the click ID cookie. With a base tag on every page, GTM no longer needs it.

## 4. Check it

1. Click one of your own ads, or add `?gclid=test` to a landing page URL. Accept advertising cookies if your banner asks.
2. In your browser's developer tools, look for a cookie named `_gcl_aw` on your domain. (The fake-`gclid` shortcut is common practice but not documented by Google, and we have not tested it.)
3. Open [Tag Assistant](https://tagassistant.google.com) and confirm that one Google tag with your `AW-` ID loads on every page.

Google Ads can take up to 48 hours to change a tag's status after you install or fix it.

## Who should hold the keys

Make at least two people Admin in Google Ads. Google warns that with a single administrator you can lose control of your tags if that person leaves. See [roles](doc:google-ads/admin/roles).
