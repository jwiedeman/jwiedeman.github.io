---
title: Remove a user
summary: Owners manage the team on the sharing page; check that another owner remains, and look at the query API and S3 export, which are separate ways to reach the data.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.kissmetrics.io/docs/team-permissions
    quotes:
      - "via https://app.kissmetrics.io/sharing#all"
      - "Ability to add team members or modify their permissions"
      - "Receives all account-related emails, including Billing/Payment/Invoice related emails"
      - "Access to viewing your API key and the JS snippet"
  - url: https://support.kissmetrics.io/docs/hosting-the-javascript-library-yourself
    quotes:
      - "https://scripts.kissmetrics.io/REPLACE_WITH_YOUR_API_KEY.2.js"
  - url: https://support.kissmetrics.io/reference/authorization
    quotes:
      - "you'll need to provide a BASE64-encoded string of your credentials in the form username:password"
  - url: https://support.kissmetrics.io/docs/data-export-setup
    quotes:
      - "Your raw event data will be placed in your AWS bucket"
  - url: https://kissmetrics.io/product/workflows/api
    quotes:
      - 'Use your API key as the username with an empty password.'
order: 4
---

Team access is managed by an **Owner** on the sharing page, [[fact:kissmetrics#sharing_path]].[^1] The help center says owners can add people and change their permissions but does not describe removal, so look for the control beside the person's name.

Check these at the same time:

- **Another owner exists.** Owners get the billing email and are the only ones who can manage the team.[^1]
- **The query API.** Its reference signs in with a Kissmetrics username and password.[^3] Look for scripts that use the leaver's login and move them to another account first.
- **The raw data export.** It writes files to your own Amazon S3 bucket.[^4] Kissmetrics access has no effect there; remove the person in AWS too.

## The tracking key

Every member can see the site's API key,[^1] and removing someone does not take it back. For sending events that changes little: the key is part of the script address on every tracked page,[^2] so anyone who views your page source has it.

Reading is less clear. Kissmetrics' product site says the query API accepts "your API key" with an empty password,[^5] and does not say whether that is the same key. Ask support, because if it is, the key also opens your reports.
