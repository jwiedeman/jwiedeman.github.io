---
title: "Web app manifest"
group: "Progressive web apps"
order: 1
terms: ["web app manifest"]
summary: "The JSON file that gives an installed website its name, icon and window: which fields matter, how changes reach people, and why browsers ignore it."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
    quotes:
      - "If the PWA has more than one page, every page must reference the manifest in this way."
      - "Chromium-based browsers, including Google Chrome, Samsung Internet, and Microsoft Edge, require that the manifest includes the following members"
      - "icons must contain a 192px and a 512px icon"
      - "prefer_related_applications must be false or not present"
      - "display and/or display_override"
      - "Chrome for desktop and Android, Safari for desktop, and Edge for desktop also support users installing any website as an app, whether or not it has a manifest file."
  - url: https://webkit.org/blog/17333/webkit-features-in-safari-26-0/
    quotes:
      - "By default, every website added to the Home Screen opens as a web app."
      - "If you define your icons in the manifest, they're used."
      - "Giving users a web app experience simply no longer requires a manifest file."
  - url: https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/
    quotes:
      - "apple-touch-icon will take precedence over the Manifest-declared icons"
      - "will create and display a monogram icon using the first letter of the site's name"
  - url: https://web.dev/articles/maskable-icon
    quotes:
      - "In Android, these icons are resized on a white background."
      - "icon with a radius equal to 40% of the icon width"
      - "We don't recommend using multiple purposes for maskable icons."
  - url: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/id
    quotes:
      - "It keeps the app's identity stable if its start_url changes. If the manifest does not include an id, the browser uses the app's start_url as the id."
      - "it treats that manifest as a description of a distinct application"
  - url: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/scope
    quotes:
      - "When users navigate to pages outside the app's scope, they still experience the app-like interface, but browsers display UI elements like the URL bar"
      - "the effective scope will be set to the start_url value after removing its filename, query, and fragment"
  - url: https://developer.chrome.com/blog/improvements-to-web-app-updates
    quotes:
      - "What changed in Chrome 144?"
      - "While most manifest updates are applied right away, app icons and names"
      - "This lets users review and apply these specific changes at their own convenience."
      - "limited update checks to once per day"
      - "To trigger an icon update, developers are now required to modify either the metadata or the icon URL."
      - "Chrome now automatically applies icon updates that show less than a 10% difference"
      - "This allowance is throttled to once per day to prevent potential abuse."
  - url: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest
    quotes:
      - "Browsers generally support manifests with other appropriate extensions like .json"
      - "If the manifest requires credentials to fetch, the crossorigin attribute must be set to use-credentials, even if the manifest file is in the same origin as the current page."
  - url: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/icons
    quotes:
      - "The browser's ability to fetch an icon image is governed by the Content Security Policy (CSP) of the manifest's owner document, specifically by the img-src directive."
      - "If src is relative, the path is resolved relative to the manifest file's URL."
  - url: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/display
    quotes:
      - "If not specified, the default value browser is used."
  - url: https://developer.chrome.com/docs/devtools/progressive-web-apps
    quotes:
      - "the Manifest tab displays an Installability section describing the error"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/manifest-src
    quotes:
      - "If this directive is absent, the user agent will look for the default-src directive."
      - "Resources of this type may be loaded if they match any of the given source expressions."
---

A manifest with everything the Chromium browsers ask for:

```json
{
  "id": "/",
  "name": "Example Outdoor Store",
  "short_name": "Example",
  "start_url": "/",
  "scope": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#14532d",
  "icons": [
    { "src": "/icons/192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icons/maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

Link it from every page, not only the home page:[^1]

```html
<link rel="manifest" href="/app.webmanifest">
<link rel="apple-touch-icon" href="/icons/apple-180.png">
```

## Who needs which fields

Chrome, Edge and Samsung Internet treat a site as an installable app only if the manifest has a `name` or `short_name`, icons of 192 and 512 pixels, a `start_url` and a `display` value. `prefer_related_applications` must be absent or false. In desktop Chrome and Edge and in Chrome on Android, users can still install any site themselves, with no manifest at all.[^1] A missing `display` counts as `browser`, an ordinary tab.[^10]

On iPhone and iPad nothing is required. Since iOS 26, any site added to the Home Screen opens as a web app by default, with or without a manifest. The manifest still supplies the icon if it has one.[^2] An `apple-touch-icon` in the HTML wins over the manifest's icons. With neither, iOS draws the first letter of the site's name.[^3]

## Fields that go wrong

**`id`** is what the browser uses to recognize the app. Without it, the `start_url` serves as the identity. If you later change the `start_url`, the browser takes the result for a different app.[^5] Set `id` from the start. If the app is already out without one, use the current `start_url` as the `id`, so that existing installs still match.

**`scope`** defaults to the folder of the `start_url`. Outside it, the browser shows an address bar inside the app window.[^6] A checkout or login on another host will trigger that.

**Maskable icons** are for Android, which places an ordinary icon on a white background. Keep the logo within a circle whose radius is 40% of the icon's width. Supply it as a separate file: the combined value `"any maskable"` gives a logo that looks too small wherever no mask is applied.[^4]

## When a change reaches installed apps

Chrome 144 changed the rules.[^7] Most fields now apply right away. A new name or icon waits until the user accepts it under **Review app update** in the app's menu, and the user can ignore it. Icon changes that differ by less than 10% go through without asking, once a day at most.

Chrome no longer compares the image files at every check. If you replace an icon but keep its address, nothing happens, so give the new file a new name or change its entry in the manifest.[^7] Older guides describe a daily check. That limit is gone.[^7] The announcement does not treat desktop and Android separately, so test a change on both.

## When the browser ignores the manifest

Open DevTools, then **Application > Manifest**. An Installability section there names the errors.[^11] Common causes:

- **The page is behind a login or staging password.** Browsers fetch the manifest without credentials. Add `crossorigin="use-credentials"` to the link tag, even on the same host.[^8]
- **A content security policy blocks it.** It must allow the file under `manifest-src`, or `default-src` if that is absent,[^12] and the icons under `img-src`.[^9]
- **The icon paths are wrong.** Relative paths start from the manifest's own address, not from the page.[^9]
- **The server returns an HTML error page** at that address, often from a catch-all route. Open the manifest URL directly to see.

The `.json` extension works as well as `.webmanifest`.[^8]
