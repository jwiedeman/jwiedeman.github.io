---
title: Install
summary: Add your account's tracking script just before the closing head tag on every page, or use the Crazy Egg template in Google Tag Manager with your account number; one script covers all your domains.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.crazyegg.com/knowledge-base/how-to-manually-install-crazy-egg/
    quotes:
      - "Without it, your Snapshot report will not populate, there will be no Recordings, A/B tests and Surveys will not run."
      - "You will use the same script for every domain (website) you want to track under your account."
      - "Paste your Crazy Egg script on the line before </head>."
  - url: https://support.crazyegg.com/knowledge-base/google-tag-manager-installation-guide/
    quotes:
      - "Scroll down the list and choose Crazy Egg."
      - "You will need your Crazy Egg Account number."
      - "Advanced Options – Snapshot Name Leave this blank."
      - "By default, the tag is set to trigger for all pages."
      - "Then, click on the Publish button located in the top-right corner."
  - url: https://plugins.svn.wordpress.org/crazyegg-heatmap-tracking/trunk/crazyegg-heatmap-tracking.php
    quotes:
      - '$accountPath = str_pad($accountNumber, 8, "0", STR_PAD_LEFT);'
      - "$accountPath = substr($accountPath,0,4).'/'.substr($accountPath,4,8);"
      - '$scriptHost = "script.crazyegg.com";'
  - url: https://support.crazyegg.com/knowledge-base/how-to-check-that-crazy-egg-is-installed/
    quotes:
      - "Visit Options > Check Script."
      - "Search for script.crazyegg.com/pages/scripts/."
      - "Usually, Crazy Egg detects the script within a few minutes, but it can take up to an hour."
      - "Yes, but be sure to add the staging URL to your Crazy Egg settings."
  - url: https://support.crazyegg.com/knowledge-base/troubleshooting-duplicate-tracking-script-installed/
    quotes:
      - "While we suppress multiple running scripts, only one account can track the data."
  - url: https://support.crazyegg.com/knowledge-base/troubleshooting-content-security-policy-csp/
    quotes:
      - "Add *.crazyegg.com to the default-src directive."
      - "For best performance, allow blob: in worker-src or child-src."
      - "Crazy Egg can fall back to a Crazy Egg-hosted iframe"
      - "If you have a specific style-src directive add 'unsafe-inline' to it."
      - "user-images.crazyeggcdn.com to img-src"
      - "fonts.googleapis.com to style-src"
      - "fonts.gstatic.com to font-src"
order: 1
---

Every page and every domain in your account uses the same script. Without it, heatmap reports stay empty and recordings, A/B tests and surveys do not run.[^1]

## Add the script

Use one method only.

| Method | How |
|---|---|
| Page code | Copy the script from your account and paste it on the line before `</head>`. One shared header file is enough; otherwise add it to each page[^1] |
| Google Tag Manager | Add a tag, choose **Crazy Egg** under **Tag Configuration**, enter your **Account Number**, leave **Snapshot Name** blank, keep the all-pages trigger, then submit and publish[^2] |
| Site builder | The picker on this page shows where each builder takes a script |

If you need opt-in, read [Cookies and consent](doc:crazy-egg/setup/consent) before you publish.

## Check that it works

Go to **Options → Check Script** in Crazy Egg. Detection usually takes a few minutes and can take an hour.[^4] Or open the browser's developer tools and search the **Elements** tab for `script.crazyegg.com/pages/scripts/`. There should be exactly one match.[^4] Two means the script was installed twice, or that a second account is on the page. Crazy Egg stops the extra copy from running, but only one account can record a given visit, so two accounts each get part of the traffic.[^5]

The file name shows whose script it is. When Crazy Egg's WordPress plugin converts an old account number to a script, it pads the number to eight digits and splits it in half,[^3] so account `123456` loads `.../0012/3456.js`. Use that to spot the wrong account, not to write the script yourself.

A staging site works too, once its address is added to your Crazy Egg settings.[^4]

## Content Security Policy

If your site sends a policy, Crazy Egg asks for these additions:[^6]

| Directive | Add | Needed for |
|---|---|---|
| `default-src`, and any of `script-src`, `connect-src`, `style-src`, `frame-src`, `img-src` you set | `*.crazyegg.com` | Everything |
| `worker-src` or `child-src` | `blob:` | Best performance; without it Crazy Egg falls back to an iframe, which needs the `frame-src` entry |
| `style-src` | `'unsafe-inline'` | Surveys and pop-ups |
| `img-src` | `user-images.crazyeggcdn.com` | Images uploaded to surveys and pop-ups |
| `style-src` | `fonts.googleapis.com` | Google Fonts in surveys and pop-ups |
| `font-src` | `fonts.gstatic.com` | Google Fonts in surveys and pop-ups |

## Next

1. Turn on [recordings](doc:crazy-egg/setup/recordings), or create a heatmap report for a page.
2. Set up [masking](doc:crazy-egg/setup/masking) before recording pages with personal data.
3. [Block your own IP address](doc:crazy-egg/setup/recordings#keep-your-own-visits-out) so staff visits do not use up the allowance.
