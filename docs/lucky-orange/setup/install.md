---
title: "Install and set up"
summary: Add the one-line lo.js script with your site ID just before the closing head tag on every page, or use the official Tag Manager template; allow it in your Content Security Policy and run Check Tracking Code Status.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.luckyorange.com/libraries/browser
    quotes:
      - '<script async defer src="https://tools.luckyorange.com/core/lo.js?site-id=YOUR-SITE-ID"></script>'
      - "NPM Package Coming soon."
      - "window.localStorage.setItem('debug', '*')"
      - "Setting this will begin logging [LO] prefixed messages to your browser's console."
  - url: https://help-preview.luckyorange.com/article/272-how-to-place-your-tracking-code-standard-copy-paste
    quotes:
      - "Click on the code icon in the upper right corner."
      - "You can copy the code that displays within the “Install Lucky Orange” card."
      - "Click View Details to open up the information drawer, including your tracking code."
      - "Paste your tracking code into your page’s source file just before the closing </head> tag."
      - "you may have to paste the tracking code into the <head> of each page you want to track"
  - url: https://help-preview.luckyorange.com/article/278-how-to-install-in-shopify
    quotes:
      - "Once confirmed: Onboarding will continue Lucky Orange will begin tracking visitor sessions"
      - "Even if the toggle is already enabled, you must click Save for Shopify to apply the change."
      - "If you publish a new theme, you’ll need to: Open the new theme’s editor Enable the Lucky Orange app embed"
  - url: https://help-preview.luckyorange.com/article/274-how-to-install-in-google-tag-manager
    quotes:
      - "You will only want to use our official template created by Lucky Orange."
      - "Paste your Lucky Orange Site ID into the tag field"
      - "Select the All Pages trigger."
  - url: https://developers.luckyorange.com/libraries/browser/content-security-policy
    quotes:
      - "connect-src https://*.luckyorange.com https://pubsub.googleapis.com wss://*.visitors.live"
      - "script-src https://tools.luckyorange.com https://lucky-orange-public.storage.googleapis.com"
      - "worker-src blob:"
      - "The googleapis.com directive is used as fallback in the rare event our own data ingestion pipeline is unavailable."
      - "You do not need to add this if you do not plan to use our heatmap tool."
      - "wss://realtime.luckyorange.com/mqtt"
  - url: https://help-preview.luckyorange.com/article/284-how-to-check-if-lucky-orange-was-installed-correctly
    quotes:
      - "Click the Check Tracking Code Status button below the tracking code."
      - "This will only be available to Account Owners and Admins."
      - "Tracking code not detected: Copy the tracking code"
      - "No URL provided: First add your URL and re-verify installation"
      - "Click + Add under “Site URL”"
  - url: https://help-preview.luckyorange.com/article/541-how-to-use-the-lucky-orange-chrome-extension
    quotes:
      - "This could be because you've reached your monthly session limit."
      - "A warning status means tracking for your URL has been blocked."
      - "Tracking Status: Error (red) - This means your tracking code is properly placed, but you are no longer tracking sessions."
  - url: https://help-preview.luckyorange.com/article/460-what-platforms-aren-t-compatible-with-lucky-orange
    quotes:
      - "GoDaddy Third-party JavaScript not supported"
      - "Accelerated mobile pages (AMP) Third-party JavaScript does not have access to the DOM"
      - "Google Sites Third-party JavaScript not supported"
      - "Notion Third-party JavaScript not supported"
      - "Etsy Third-party JavaScript not supported"
      - "Canva Third-party JavaScript not supported"
      - "Flutter Third-party JavaScript not supported"
      - "Sharepoint Lucky Orange isn't compatible"
      - "Tumblr Code can be installed but Tumblr’s Content Security Policy settings prevent tracking"
      - "Library animations prevent Lucky Orange from displaying click data correctly."
      - "Lucky Orange doesn’t currently support Shadow DOM"
      - "iOS/Android apps Lucky Orange is currently only compatible with websites and web-based apps"
      - "Cordova Lucky Orange is currently only compatible with websites and web-based apps"
      - "Electron Lucky Orange is currently only compatible with websites and web-based apps"
      - "Ionic Lucky Orange is currently only compatible with websites and web-based apps"
  - url: https://help-preview.luckyorange.com/article/540-2026-product-updates
    quotes:
      - "Improved Shadow DOM and Web Component compatibility"
      - "Session Recording playback enhancements - 3/12/26"
  - url: https://help-preview.luckyorange.com/article/388-how-to-find-your-site-id
    quotes:
      - "The site ID is typically a combination of letters and numbers."
      - "Look at the second column for Site ID."
order: 1
---

To install Lucky Orange, paste its one-line `lo.js` script, with your site ID, just before `</head>` on every page.[^2]

## 1. Get the code

Account Owners and Admins can copy it from three places: the code icon at the top right, the **Install Lucky Orange** card on **Overview**, and **Settings → Sites → View Details**.[^2] It is one line:[^1]

```html
<script async defer src="https://tools.luckyorange.com/core/lo.js?site-id=YOUR-SITE-ID"></script>
```

`YOUR-SITE-ID` is a placeholder, and we have not run this sample. The real ID is usually a mix of letters and numbers, listed in **Settings → Sites**.[^10]

## 2. Add it to every page

Paste the line just before `</head>`. In a shared template once is enough; hand-coded pages each need it.[^2] The picker on this page shows the steps for each site builder. The npm package for browsers is still marked "coming soon".[^1]

**Google Tag Manager:** use the template called Lucky Orange by Lucky Orange, not the unofficial one listed beside it. Paste in your site ID and choose the **All Pages** trigger.[^4]

**Shopify:** the app adds the script through an app embed. During onboarding, click **Save** in the theme editor even if the switch already looks on, then go back to Lucky Orange and click **Confirm Setup**; tracking does not start before that. A new theme needs the embed switched on and saved again.[^3]

## 3. Content Security Policy

If your site sends a [Content Security Policy](doc:concepts/security/csp-violations), add these:[^5]

| Directive | Add |
|---|---|
| `script-src` | `https://tools.luckyorange.com` and, for heatmaps, `https://lucky-orange-public.storage.googleapis.com` |
| `connect-src` | `https://*.luckyorange.com https://pubsub.googleapis.com wss://*.visitors.live` |
| `worker-src` | `blob:` |

If live chat, surveys, announcements or live visitors still fail, add `wss://realtime.luckyorange.com/mqtt` to `connect-src`. The `pubsub.googleapis.com` entry is a fallback for when Lucky Orange's own collection is down, so leaving it out does no visible harm until that day.[^5]

## 4. Check it

Click the code icon, then **Check Tracking Code Status**. Besides success it can say **Tracking code not detected**, or **No URL provided**, which means the site has no address in its settings yet. Add one under **Site URL** and check again.[^6]

The Chrome extension shows more. Its red status means the script is in place but sessions are not being tracked, for example because the monthly limit is used up. Yellow means tracking for that address has been blocked.[^7]

To see what the script is doing, run `localStorage.setItem('debug', '*')` in the browser console and reload. Its messages start with `[LO]`.[^1]

## Where it does not work

Lucky Orange lists these as incompatible:[^8]

- AMP pages
- Native iOS and Android apps, Cordova, Ionic, Electron and Flutter
- Hosted platforms that block outside scripts, including GoDaddy, Google Sites, Notion, Etsy and Canva
- SharePoint
- Tumblr, which accepts the code but whose security policy stops the tracking
- Pages animated with GSAP, where click data is displayed wrongly

Sites built on Shadow DOM, such as those using Lit or Polymer, are on that list as unsupported.[^8] The March 2026 release notes report improved Shadow DOM and web component compatibility in recordings,[^9] so run a trial on your own pages.
