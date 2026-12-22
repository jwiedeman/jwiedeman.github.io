---
title: Install
summary: Put one copy of your site's tracking code in the head of every page, by Google Tag Manager, the npm package or by hand, allow Hotjar's hosts in your security policy, then check it in debug mode.
status: proven
checked: 2026-12-22
sources:
  - url: https://contentsquare.com/hotjar/
    quotes:
      - "It's no longer possible to create a new account on Hotjar."
  - url: https://raw.githubusercontent.com/hotjar/hotjar-js/main/README.md
    quotes:
      - "You can find your site ID on [this page](https://insights.hotjar.com/site/list) just before your site name."
      - "yarn add @hotjar/browser"
      - "Hotjar.init(siteId, hotjarVersion);"
      - "const hotjarVersion = 6;"
      - "script-src *.hotjar.com 'nonce-rAnDoM';"
      - "frame-src *.hotjar.com;"
      - "Initializing with `nonce` option"
  - url: https://raw.githubusercontent.com/hotjar/hotjar-js/main/src/utils.ts
    quotes:
      - "h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)}"
      - "'https://static.hotjar.com/c/hotjar-','.js?sv='"
      - "Hotjar is not available, make sure init has been called."
      - "script.innerText = scriptText;"
      - "const isDebug = opts?.debug || false;"
      - "hjdebug:${isDebug}"
  - url: https://planet4.greenpeace.org/manage/data-analytics/hotjar/implement-hotjar/
    quotes:
      - "Click the tag icon & select Hotjar Tracking Code from the list."
      - "Enter your Hotjar Site ID into the text field."
  - url: https://script.hotjar.com/modules.3b00393d397cfe9dd0bd.js
    quotes:
      - "Multiple Hotjar tracking codes were detected on this page. Tracking will not work as expected."
      - '_hjSettings.wsHost="ws.hotjar.com"'
      - 'host:"in.hotjar.com"'
      - 'surveyImagesHost:"survey-images.hotjar.com"'
      - 'identifyEndpoint:"https://identify.hotjar.com"'
      - 'surveyImpressionsEndpoint:"https://surveystats.hotjar.io/hit"'
      - 'askUrl:"https://ask.hotjar.io/"'
      - 'e&&("1"===e||"true"===e?hj.debug.on(!0):hj.debug.off())'
      - 'DEBUG_FLAG:new u({key:"hjDebug",ttlSeconds:0})'
      - 'void 0===_hjSettings.hjdebug&&(_hjSettings.hjdebug="true"==='
      - "Web Socket opened."
      - "Included in session/CC sample? "
      - "You have set includedInSessionSample to true."
      - "tracking code has been properly installed on this page."
      - "The tracking code you are trying to verify does not match the one installed on this page."
  - url: https://static.hotjar.com/c/hotjar-14.js?sv=6
    quotes:
      - 'window.hjBootstrap("https://script.hotjar.com/"'
      - "For security reasons, Hotjar only works over HTTPS."
      - 'new RegExp("bot|google|headless|baidu|bing'
      - "Hotjar not launching due to suspicious userAgent:"
order: 1
---

New Hotjar accounts can no longer be created,[^1] so these steps are for an account you already have.

## 1. Get the site ID

Each site has its own numeric ID, shown before its name on [[fact:hotjar#sites_page]].[^2] Copy the full tracking code from your account if you can. With a placeholder ID it reads like this, taken from Hotjar's npm package:[^3]

```html
<script>
  (function(h,o,t,j,a,r){
    h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
    h._hjSettings={hjid:1234567,hjsv:6};
    a=o.getElementsByTagName('head')[0];
    r=o.createElement('script');r.async=1;
    r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
    a.appendChild(r);
  })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
</script>
```

We have not run this against a live Hotjar site. The `h.hj` line creates a queue, so `hj()` calls made before the script finishes loading run later.

## 2. Put it on every page

Use one method only. With two copies on a page the script warns that "Tracking will not work as expected".[^5]

| Method | How |
|---|---|
| Google Tag Manager | Add a tag, choose **Hotjar Tracking Code** from the list, enter the site ID and fire it on all pages[^4] |
| Site builder | Paste the code where your builder accepts scripts for the head. The steps are in the picker on this page |
| Template | Paste the code inside `<head>` of the template every page uses |
| JavaScript app | Install `@hotjar/browser` and call `Hotjar.init(siteId, 6)` once at startup[^2] |

The npm package has no queue before `init`. A call such as `Hotjar.event()` made earlier fails with "Hotjar is not available, make sure init has been called" and is lost.[^3]

## 3. Allow it through your Content Security Policy

If your site sends a CSP header, a blocked connection means recordings never arrive. Hosts named in Hotjar's code include `static.hotjar.com` and `script.hotjar.com` for scripts,[^6] `ws.hotjar.com` for the recording stream, and `in`, `identify` and `survey-images` on `hotjar.com` plus `surveystats` and `ask` on `hotjar.io`.[^5] Wildcards cover them:

```text
script-src  https://*.hotjar.com https://*.hotjar.io 'nonce-RANDOM'
connect-src https://*.hotjar.com https://*.hotjar.io wss://*.hotjar.com
img-src     https://*.hotjar.com
frame-src   https://*.hotjar.com
```

The `frame-src` line comes from the npm package's README.[^2] We derived the rest from the script and have not tested the policy. Add it to your existing directives, then load a page with a survey and allow whatever the console still reports, such as styles or fonts.

The loader is an inline script, even when the npm package writes it, so it needs a nonce or `'unsafe-inline'`. Pass the nonce as `Hotjar.init(siteId, 6, { nonce: 'RANDOM' })`.[^2]

## 4. Check it

1. Open your site with `?hjDebug=1` added to the address and watch the browser console. Debug mode is kept in a session cookie, so it stays on as you browse. `?hjDebug=0` turns it off.[^5] With the npm package the cookie is ignored, because `init` sets debug mode itself:[^3] add the parameter to every page you load, or pass `{ debug: true }`.
2. Look for `Web Socket opened`, which means data can flow.
3. Look for `Included in session/CC sample?`. If it says `false`, this visit was [sampled out](doc:hotjar/reference/limits#sampling) and no recording will appear. Adding `?hjIncludeInSessionSample=1` in a new session forces it in. That switch is in the script but we found no documentation for it.[^5]

Hotjar's own verification opens your site in a window and reports either that the code is properly installed or that it does not match the site you are checking.[^5]

Two things make a correct install look broken. Hotjar will not start on plain HTTP, including `http://localhost`. It also refuses browsers whose user agent contains words such as `bot` or `headless`, so automated tests never record.[^6]

Next: [set up masking](doc:hotjar/setup/masking), then [single-page apps](doc:hotjar/setup/single-page-apps) if your site uses client-side routing.
