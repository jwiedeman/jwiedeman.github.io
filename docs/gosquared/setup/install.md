---
title: Install
summary: Copy the snippet with your project token from the Setup Guide, paste it before the closing head tag on every page, and run the installation check; single-page apps need automatic tracking turned off and manual track calls.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.gosquared.com/support/articles/8158364706-getting-started-with-gosquared-analytics
    quotes:
      - "head to the Setup Guide listed in the sidebar on the left of the screen"
      - "head to the first option: \"Install on your site\""
      - "You'll need to add it just before the closing </head> tag."
      - "_gs('set', 'anonymizeIP', true);"
      - "Run installation check"
      - "The checker will turn green if it successfully tracks a pageview"
      - "Ensure you don't have an ad blocker installed that might be preventing GoSquared from loading."
      - "Settings tab > Current Project > General > GoSquared Code Snippet"
  - url: https://www.gosquared.com/docs/javascript-tracking-code/configuration/
    quotes:
      - "Add your desired configuration options after the main Analytics code snippet"
      - "Whether to track data and load Live Chat on local pages/sites (using the file:// protocol, or on localhost)."
  - url: https://d1l6p2sc9645hc.cloudfront.net/gosquared.js
    quotes:
      - "z(t(aa,b),20)"
      - 'createElement("script")'
      - '["data","data2"]'
      - '.gosquared.com/"+l'
  - url: https://www.gosquared.com/support/articles/2116887-using-gosquared-with-content-security-policy
    quotes:
      - "script-src: https://d1l6p2sc9645hc.cloudfront.net https://*.gosquared.com"
      - "then GoSquared will work without any additional changes to your policy"
      - "This list is liable to change"
  - url: https://www.gosquared.com/docs/javascript-tracking-code/track-pageviews/
    quotes:
      - "_gs('your-project-token', false);"
      - "_gs('track', '/custom-path', 'Custom title');"
      - "window.location.href"
  - url: https://www.gosquared.com/support/articles/478214721-optimising-tracking-for-single-page-applications
    quotes:
      - "therefore the snippet will not normally detect updated movement"
      - "_gs(GSN-1234567-A, false);"
      - "This allows user feeds and Smart Group filters to update correctly"
order: 1
---

## 1. Copy the snippet

In GoSquared, open **Setup Guide** in the sidebar and choose **Install on your site**.[^1] The code contains your project token and looks like this:

```html
<script>
  !function(g,s,q,r,d){r=g[r]=g[r]||function(){(r.q=r.q||[]).push(
  arguments)};d=s.createElement(q);q=s.getElementsByTagName(q)[0];
  d.src='//d1l6p2sc9645hc.cloudfront.net/gosquared.js';q.parentNode.
  insertBefore(d,q)}(window,document,'script','_gs');

  _gs('GSN-123456-A');
  _gs('set', 'anonymizeIP', true);
</script>
```

Use the copy from your account; `GSN-123456-A` is a placeholder. The snippet GoSquared shows includes the `anonymizeIP` line.[^1] Keep it: without that line the tracker does not shorten IP addresses. See [Consent and privacy](doc:gosquared/setup/consent).

## 2. Add it to every page

Paste it just before `</head>` in a template that every page includes.[^1]

Put any [settings](doc:gosquared/reference/events#options) in the same script, straight after the token.[^2] The tracker sends the first page view about 20 milliseconds after it reads the token, so a setting added by a later script can miss it. That delay is in the code of version 6.9.1950, not in the documentation.[^3]

## 3. Check it

Load your site, go back to the Setup Guide and choose **Run installation check**. It turns green once a page view arrives.[^1] If it fails, turn off your ad blocker and check that the page has the right token. The snippet is also kept under **Settings → Current Project → General**.[^1]

Pages on `localhost` or `file://` are ignored until you add `_gs('set', 'trackLocal', true)`.[^2]

## Content security policy

For analytics without live chat, `script-src` needs `https://d1l6p2sc9645hc.cloudfront.net` and `https://*.gosquared.com`. A strict policy of the kind Google recommends needs no change. GoSquared warns that the list can change.[^4]

The wildcard matters even though the file comes from CloudFront. The tracker reports each page view by loading a script from `data.gosquared.com` or `data2.gosquared.com`,[^3] so allowing only the CloudFront host gives you a tracker that loads and sends nothing.

## Single-page apps

The tracker records one page view per page load and does not notice a view that changes without one.[^6] Turn automatic tracking off and record each view yourself:[^5]

```js
_gs('GSN-123456-A', false);               // no automatic page view
_gs('track');                             // current URL and title
_gs('track', '/pricing', 'Pricing');      // or a path and title you choose
```

Call `_gs('track')` from your router after each change, once the new title is set. Type the code rather than copying it from GoSquared's single-page app article, where the token has no quotation marks and the script fails.[^6] We have not run these samples against a live project.
