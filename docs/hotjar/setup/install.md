---
title: Install
summary: Copy the site's tracking code from Hotjar and put it in the head of every page, through Google Tag Manager, a platform field, the npm package or by hand, then verify it.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.hotjar.com/hc/en-us/articles/36819972345105
  - https://help.hotjar.com/hc/en-us/articles/36820058585873
  - https://help.hotjar.com/hc/en-us/articles/36819989669905
  - https://help.hotjar.com/hc/en-us/articles/36820026388881
  - https://help.hotjar.com/hc/en-us/articles/36819957176721
  - https://github.com/hotjar/hotjar-js
  - https://contentsquare.com/hotjar/
order: 1
---

New Hotjar accounts can no longer be created, so these steps apply to an account you already have. Each site in the account has its own tracking code; use the one for the site you want to record.

## 1. Copy the code

1. Open [[fact:hotjar#sites_page]].
2. Next to the site, click **Install tracking code**, then **Copy**.

The code is a short loader. With a placeholder site ID it reads like this (taken from Hotjar's own npm package; copy the real one from your account rather than this):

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

`1234567` stands for your site ID. We have not run this snippet against a live Hotjar site. The `h.hj` line creates a queue, so `hj()` calls made before the script finishes loading are kept and run later.

## 2. Put it on every page

Use one method only. Two copies of the code send duplicate data.

| Method | How |
|---|---|
| Google Tag Manager | In **Install tracking code**, choose **Install with Google Tag Manager** and let Hotjar publish a tag to your container. It only offers this if it detects a container. Otherwise add the Hotjar tag from GTM's template list, or a Custom HTML tag with the code, fired on all pages |
| Site builder | Paste the code where your builder accepts scripts for the head of every page. The steps for each builder are in the picker on this page |
| Template | Paste the code inside `<head>` of the template that every page uses |
| JavaScript app | `npm install @hotjar/browser`, then call `Hotjar.init(siteId, 6)` once at startup. This is the only package Hotjar maintains |

Pages without the code are not recorded, and a visitor who lands on one ends the session.

## 3. Allow it through your Content Security Policy

If your site sends a CSP header, the script loads but cannot connect, and recordings never arrive. Hotjar's minimum allowances are:

| Directive | Add |
|---|---|
| `script-src` | `https://static.hotjar.com https://script.hotjar.com 'unsafe-inline'` |
| `connect-src` | `https://*.hotjar.com https://*.hotjar.io wss://*.hotjar.com` |
| `img-src` | `https://static.hotjar.com https://script.hotjar.com https://survey-images.hotjar.com` |
| `font-src` | `https://script.hotjar.com` |
| `style-src` | `https://static.hotjar.com https://script.hotjar.com 'unsafe-inline'` |

The npm package accepts a `nonce` option if you would rather not allow `'unsafe-inline'` for scripts. Accounts that move to Contentsquare also load from `t.cs.hotjar.io`; see [Moving to Contentsquare](doc:hotjar/admin/move-to-contentsquare).

## 4. Check it

1. In the site list, click **View tracking code → Verify installation**. A new window opens your site and reports **Installation successful** or the problem.
2. Or open your site with `?hjDebug=1` added to the address and watch the browser console. A line reading `WEBSOCKET: Web Socket opened` means data can flow.
3. Browse for at least 30 seconds and click or scroll. Sessions shorter than that, or with no activity, are dropped by default. Recordings can take up to an hour to appear.

Hotjar does not run on plain HTTP pages, including `http://localhost`. Test on HTTPS.

## Where it cannot go

Hotjar needs to run its own script in your page. It does not work on AMP pages, in native mobile or desktop apps, or on hosted platforms that forbid custom JavaScript, such as Google Sites and Notion.

Next: [set up masking](doc:hotjar/setup/masking), then [single-page apps](doc:hotjar/setup/single-page-apps) if your site uses client-side routing.
