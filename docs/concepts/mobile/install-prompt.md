---
title: "Install prompt"
group: "Progressive web apps"
order: 3
summary: "How to offer installation of a web app in each browser, when Chrome allows the prompt, and what to do on iPhone, where a site cannot ask."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/install-criteria
    quotes:
      - "The web app is not already installed."
      - "The user needs to have clicked or tapped on the page at least once"
      - "The user needs to have spent at least 30 seconds viewing the page"
      - "Be served over HTTPS."
      - "prefer_related_applications must not be present, or be false"
  - url: https://blogs.windows.com/msedgedev/2026/12/10/making-the-web-a-better-place-to-discover-and-install-apps/
    quotes:
      - "It is now available by default in Edge and Chrome version 158 and later (or other Chromium-based browsers with matching versions), on Windows, macOS, Linux, and ChromeOS."
      - "installing apps via the navigator.install() API is subject to user permission, while the <install> button isn't"
      - "You can even add fallback content that links to the app instead if the browser doesn’t support the install element yet"
      - "The browser is responsible for the general appearance of the button and its content"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/install
    quotes:
      - "The app must have a manifest ID available, either in the manifest file id field, or provided in the <install> element's manifestId attribute."
      - "It won't function when embedded in an <iframe>."
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeinstallprompt_event
    quotes:
      - "The beforeinstallprompt event should only be used as a fallback for non-supporting browsers."
      - "This feature is not Baseline because it does not work in some of the most widely-used browsers."
  - url: https://github.com/mdn/browser-compat-data/blob/main/api/BeforeInstallPromptEvent.json
    quotes:
      - '"firefox": { "version_added": false }'
      - '"safari": { "version_added": false }'
  - url: https://github.com/mdn/browser-compat-data/blob/main/html/elements/install.json
    quotes:
      - '"firefox": { "version_added": false }'
      - '"safari": { "version_added": false }'
  - url: https://groups.google.com/a/chromium.org/d/msgid/blink-dev/dc40448e-61c3-468f-929c-b17bfa21771fn%40chromium.org
    quotes:
      - "WebKit opposes these entry points because it considers installation a user decision whose flow should begin in browser UI."
      - "Windows, Mac, Linux, and ChromeOS will be shipped first. Android will be supported later"
      - "Feature is available only in Chromium browsers for the foreseeable future."
  - url: https://webkit.org/blog/17333/webkit-features-in-safari-26-0/
    quotes:
      - "there are now zero requirements for “installability” in Safari"
      - "they can disable “Open as Web App” when adding to Home Screen"
  - url: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
    quotes:
      - "On iOS 16.4 and later, PWAs can be installed from the Share menu in Safari, Chrome, Edge, Firefox, and Orion."
      - "While not a requirement for a PWA to be installable, many PWAs use service workers to provide an offline experience."
      - "Safari supports Add to Dock (File > Add to Dock...) on macOS Sonoma (Safari 17) and later"
  - url: https://web.dev/articles/customize-install
    quotes:
      - "You can only call prompt() on the deferred event once."
      - "fires again, typically immediately after the userChoice property"
      - "you should listen for the appinstalled event, which fires whenever your PWA is installed, no matter what mechanism is used to install it"
      - "The CSS display-mode media query indicates how the PWA was launched"
---

There are three ways to put an install button on your own page, and none of them works on an iPhone.

| Method | Works in |
|---|---|
| `<install>` element | Chrome and Edge 158 and later on Windows, macOS, Linux and ChromeOS.[^2] Not Firefox or Safari[^6] |
| `navigator.install()` | The same.[^2] Chromium browsers only[^7] |
| `beforeinstallprompt` event | Chromium browsers. Not Firefox or Safari[^5] |

MDN now advises using the event only as a fallback for browsers without the newer two.[^4] The newer two came to computers first, and Android is to follow later,[^7] so keep the event for phones.

## The install element

```html
<install>
  <a href="/how-to-install">How to install this app</a>
</install>
```

The browser draws the button, and browsers without support show the link inside instead.[^2] It takes the app from the page's [manifest](doc:concepts/mobile/manifest), which must have an `id`, and it does not work in an iframe.[^3] The browser controls most of the button's look. `navigator.install()` lets you design your own, but then the user may face an extra permission question.[^2]

## The older event

Chrome fires `beforeinstallprompt` when its conditions are met. Keep the event, then use it when the visitor clicks your button. We have not tested this sample in a live app:

```js
let deferred;
const button = document.querySelector("#install");  // starts with the hidden attribute

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferred = event;
  button.hidden = false;
});

button.addEventListener("click", async () => {
  if (!deferred) return;
  const prompt = deferred;
  deferred = null;       // clear these first: a new event can arrive
  button.hidden = true;  // as soon as the visitor has answered
  prompt.prompt();
  const { outcome } = await prompt.userChoice;  // "accepted" or "dismissed"
  console.log(outcome);
});
```

Each event can prompt only once. After a refusal you must wait for a new one, which typically follows at once.[^10]

## When Chrome shows nothing

Google lists these conditions for the event:[^1]

- The app is not installed already. This is the usual reason on a developer's own machine.
- The visitor has clicked or tapped on the page at least once.
- The visitor has spent at least 30 seconds on it, now or earlier.
- The site uses HTTPS and has a complete manifest.
- The manifest does not set `prefer_related_applications` to true.

A [service worker](doc:concepts/mobile/service-worker) is no longer on the list, and MDN confirms that installation does not need one.[^9] Tutorials that tell you to add an empty one are out of date.

## iPhone, iPad and Mac

Safari has no install prompt, and none is likely soon: according to the Chromium team, WebKit opposes letting sites start the process.[^7] The user has to do it. On iOS that is **Share > Add to Home Screen**, which since iOS 16.4 also works from Chrome, Edge and Firefox.[^9] On a Mac it is **File > Add to Dock**.[^9]

Since iOS 26, every site can be added this way and opens as an app unless the user turns off **Open as Web App**.[^8] So the job on iOS is a short instruction with a picture of the Share button. Show it only to people who would gain something, such as [push notifications](doc:concepts/mobile/push-notifications), which on iOS require it.

## Count installs

Listen for `appinstalled`, which in Chrome fires however the app was installed.[^10] To separate visits in the app from visits in a tab, test `matchMedia("(display-mode: standalone)").matches` on load and send the result with your page view.[^10] Without that, visits from the app look like ordinary visits in your reports.
