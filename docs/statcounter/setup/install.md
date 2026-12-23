---
title: Install
summary: Create a project, copy its code without changing it, and put it just before the closing body tag of every page. Single-page apps need one extra call per route.
status: proven
checked: 2026-12-22
sources:
  - url: https://statcounter.com/support/add-another-project/
    quotes:
      - "To add a new project, log in to Statcounter and select Add Project from the navigation sidebar."
      - "your Statcounter account can track an unlimited number of projects"
  - url: https://statcounter.com/default/
    quotes:
      - "pasting a small snippet of code into every HTML page of your website, just before the closing"
      - "If your site uses a template or include file, you may only need to paste it into a single file."
  - url: https://plugins.svn.wordpress.org/official-statcounter-plugin-for-wordpress/trunk/StatCounter-Wordpress-Plugin.php
    quotes:
      - '$script_vars = "var sc_project="'
      - '$script_vars .= "var sc_security=\""'
      - '$script_vars .= "var sc_invisible=1;\n";'
      - "https://www.statcounter.com/counter/counter.js"
      - "// Separate function for NOSCRIPT output"
  - url: https://www.statcounter.com/counter/counter.js
    quotes:
      - 'window.sc_invisible&&window.sc_invisible==1?n="invisible":window.sc_text?n="text":n="image"'
      - "Please call record_pageview with your statcounter project id"
      - "https://www.statcounter.com/counter/recorder.js"
      - 'W="https://c."+'
  - url: https://statcounter.com/support/faq/23-can-i-alter-the-statcounter-code/
    quotes:
      - "Any such alterations can break the code and cause it to malfunction."
      - "We also reserve the right to close any Statcounter account where it is established that unauthorized modifications are being made to the Statcounter code."
  - url: https://statcounter.com/support/ignore-your-own-visits/
    quotes:
      - 'you''ll be able to identify them on Recent Activity reports such as Visitor Activity and Page View Activity by the "You" label'
      - "This is the best method as long as your IP address doesn’t change often."
      - "Open the Project Config menu at the bottom left of the screen and select Ignore Visits."
      - "A blocking cookie must be set up for each separate browser you use."
      - "Create Single Blocking Cookie Covering all Projects"
      - "Ignore IP addresses on all projects."
  - url: https://unpkg.com/@statcounter/nextjs@0.1.9/README.md
    quotes:
      - "Automatically records page views on client-side route changes."
      - 'import { StatCounter } from "@statcounter/nextjs";'
  - url: https://unpkg.com/@statcounter/nextjs@0.1.9/dist/index.js
    quotes:
      - "window._statcounter.record_pageview();"
      - "// If script is already loaded, use the API"
      - "}, [pathname]);"
  - url: https://statcounter.com/google_tag_manager/
    quotes:
      - 'Paste your statcounter code and check the box for "Support document.write"'
      - "Click All Pages"
  - url: https://www.statcounter.com/counter/recorder.js
    quotes:
      - "wss://statcounter.io/"
      - "https://statcounter.io/click"
  - url: https://statcounter.com/support/faq/127-what-is-the-security-code/
    quotes:
      - "If someone robs your webpage with your StatCounter code included, you will have their hits recorded as well."
      - "For 'Enable or disable security checking?' select Enabled from list."
order: 1
---

1. Log in and choose **Add Project** in the sidebar. Use one project per site; the number is unlimited.[^1]
2. Copy the code Statcounter gives you.
3. Paste it just before the closing `</body>` tag of every page. A shared template or footer file means you paste it once.[^2]
4. Open your site, then the project's **Visitor Activity** report. Your own visit carries a **You** label.[^6]

If the visit is missing, look under **Bots** and in [common problems](doc:statcounter/troubleshoot/common-problems).

## What the code contains

A few variables, then `counter.js`, then a `<noscript>` image for browsers without JavaScript.[^3]

| Variable | Meaning |
|---|---|
| `sc_project` | Project number |
| `sc_security` | Security code for that project |
| `sc_invisible` | `1` hides the counter. Without it, the script draws a visible counter image[^4] |

Neither the number nor the security code is secret; both are in your page source. Do not edit the code beyond what Statcounter generates. It says changes can break it, and it reserves the right to close accounts that make unauthorized ones.[^5]

## Single-page apps

`counter.js` records the first page only. We loaded the current script in Chrome on 2026-12-22 and changed the address with `history.pushState`: no second view was sent until we called the function ourselves. Run this after each route change, once the new title is set:

```js
if (window._statcounter) window._statcounter.record_pageview();
```

Statcounter's own Next.js package makes the same call.[^8] If you use Next.js, install `@statcounter/nextjs` and put its component in the root layout, and route changes are counted for you.[^7] It watches the path only, so a change in the query string alone is not counted.[^8]

## Google Tag Manager

Use a Custom HTML tag on All Pages. Statcounter's guide says to tick **Support document.write**.[^9]

## Content security policy

Allow scripts from `www.statcounter.com` and requests and images to `c.statcounter.com`.[^4] Session replay and heatmaps also connect to `statcounter.io`, by WebSocket (`wss:`) and HTTPS.[^10] We read these hosts from the scripts; Statcounter publishes no list that we found.

## Stop copied pages from counting

If someone copies your page, the code goes with it and their visits land in your project. To prevent that, open the project's **Security Code** page, set security checking to **Enabled**, and install the new code.[^11]

## Leave out your own visits

Open the project and choose **Project Config → Ignore Visits**. Ignoring your IP address is the better method if it seldom changes, and a checkbox extends it to all projects. Otherwise set a blocking cookie, which you must repeat in every browser you use.[^6]
