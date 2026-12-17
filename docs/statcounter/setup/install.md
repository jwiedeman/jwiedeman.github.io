---
title: Install
summary: Create a project for your site, copy its tracking code (sc_project, sc_invisible and sc_security variables plus counter.js) without changing it, and paste it just before the closing body tag of every page.
status: reviewed
checked: 2026-12-16
sources:
  - https://statcounter.com/support/add-another-project/
  - https://statcounter.com/support/faq/23-can-i-alter-the-statcounter-code/
  - https://statcounter.com/support/faq/93-do-you-have-a-secure-https-ssl-tracking-code/
  - https://secure.statcounter.com/support/faq/127-what-is-the-security-code/
  - https://statcounter.com/support/faq/256-how-can-i-track-downloads/
  - https://tarteaucitron.io/en/service-details/statcounter/
order: 1
---

## 1. Create a project

Sign up (the Basic plan is free) and add a **project** for your website. Each project has its own project number and tracking code. For more sites, add more projects from your Projects page.

## 2. Copy the code

Statcounter generates the code for each project; copy it from your account rather than writing it yourself. It declares a few variables and loads Statcounter's script:

| Variable | Meaning |
|---|---|
| `sc_project` | Your project number |
| `sc_invisible` | `1` for invisible tracking, `0` to show a visible counter |
| `sc_security` | The project's security code |

The code ends with a `<noscript>` image so visitors without JavaScript are still counted. Statcounter asks that the code is not altered; current versions track HTTPS pages by default.

## 3. Paste it on every page

Put the code just before the closing `</body>` tag of every page, usually once in a site-wide footer or template. Statcounter recommends the bottom of the page for the best download tracking. Platform guides cover WordPress, Wix, Shopify, Squarespace and many others.

## 4. Check it

Visit your site and open the project's **Recent Visitor Activity** (or the mobile app). Your visit is shown with a **You** label.

## Security code

If someone copies a page of yours, your code comes with it and their visits land in your stats. Generate a new security code (wrench icon next to the project → **Security Code**) and install the updated code to stop that.

## Ignore your own visits

Use the **You** label on your visit in the activity reports. Either ignore your IP address (for one project or all), which works if your IP rarely changes, or set a blocking cookie in each browser you use, which fails if the browser deletes cookies.
