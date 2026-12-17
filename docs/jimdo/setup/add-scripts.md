---
title: Add scripts and tags
summary: Only Jimdo Creator accepts code, under Settings → Edit Head; the Jimdo Website Builder allows no custom code at all.
status: imported
sources:
  - https://support.jimdo.com/hc/de/articles/50475367517073-Eigenen-Code-oder-externe-Widgets-im-Jimdo-Website-Builder-einf%C3%BCgen
  - https://support.jimdo.com/hc/de/articles/50475369210385-Welches-Jimdo-Produkt-verwendest-du-Creator-oder-Website-Builder
  - https://matomo.org/faq/new-to-piwik/how-do-i-install-matomo-analytics-tracking-code-in-a-jimdo-website/
  - https://docs.simpleanalytics.com/install-simple-analytics-on-jimdo-creator
  - https://www.iubenda.com/en/help/10777-cookie-solution-jimdo-integration-guide
order: 1
---

Find out which Jimdo product the site uses. One takes code and the other does not.

| | Creator | Website Builder (once called Dolphin) |
|---|---|---|
| Editor address | `cms.e.jimdo.com` | `builder.e.jimdo.com` |
| Free site address | `jimdofree.com` or `jimdoweb.com` | `jimdosite.com` |
| Custom code | Yes | **No** |

## Website Builder

Jimdo states that you cannot add HTML, CSS, JavaScript, iframes or embed codes. That rules out Google Tag Manager and any tool without a built-in connection. Guides that mention an embed or HTML block for "Dolphin" contradict Jimdo's own help page.

What you can connect by entering an ID or an account:

- [Google Analytics](doc:jimdo/with/google-analytics)
- [Facebook for Business, including the Meta Pixel](doc:jimdo/with/meta-ads)
- Google Ads conversion tracking, at **Marketing → Google Ads**

If you need anything else, the choice is a new site in Creator or another platform. Jimdo's help pages describe no way to convert one product into the other.

## Creator

Jimdo's own Creator help could not be opened for checking. These steps come from three tool vendors who agree on them.

**Every page**

1. Open the site for editing and click **Menu → Settings → Edit Head**.
2. Paste the code below whatever is already there, and save.

```html
<script async src="https://example.com/tag.js"></script>
```

The field is reported to need a paid plan.

**One page**

1. Hover over the content and click **Add Element → More Elements and Add-ons**.
2. Choose the HTML element, paste the code and save.

Keep a copy of the head code outside Jimdo. There is no version history to fall back on that we could confirm.

## Check that it is live

Open the site in a private window, accept the cookie banner, view the source and search for the address. In the editor you may not see what visitors see.
