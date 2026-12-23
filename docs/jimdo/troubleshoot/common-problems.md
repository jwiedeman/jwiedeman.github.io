---
title: Common problems
summary: Symptoms, causes and fixes for Jimdo Website Builder sites, from "This website is currently blocked" to certificate errors and lost changes.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.jimdo.com/hc/en-us/articles/50475306451217-Why-is-my-website-offline-How-to-find-out-and-get-it-back
    quotes:
      - "If you see the message \"This website is currently blocked\" , your website has been taken offline."
      - "This is the most common reason."
      - "In your Dashboard, go to Plan & Billing."
      - "Pay the open invoice by card or PayPal."
      - "Your website and mailbox come back automatically within 48 hours after the payment."
      - "the invoice must be paid to the agency, not to Jimdo"
      - "we can deactivate and delete free websites if nobody logs in to the account for 180 days"
      - "A website that has already been deleted can't be restored."
      - "our systems take free websites offline if they look like spam"
  - url: https://support.jimdo.com/hc/en-us/articles/50475307047569-ERR-SSL-VERSION-OR-CIPHER-MISMATCH-what-this-error-means-and-how-to-fix-it
    quotes:
      - "Jimdo does not support IPv6. An AAAA record can cause SSL errors."
      - "If DNSSEC is active: Disable DNSSEC at your registrar"
      - "Reconnect your domain in Jimdo"
      - "This error is almost always related to your domain's SSL certificate or DNS settings"
      - "Remove the CAA record or Add: 0 issue \"letsencrypt.org\""
      - "it may be temporarily blocked for up to 7 days"
      - "Avoid reconnecting multiple times."
      - "Wait up to 24 hours for SSL and DNS to update"
      - "Set up a 301 redirect at your registrar"
  - url: https://support.jimdo.com/hc/en-us/articles/45335202220049-How-do-I-save-changes-on-my-Jimdo-website
    quotes:
      - "Changes that you make while in your website's editing mode are saved automatically."
      - "If you want those changes to appear for visitors on your 'live' website, please click the button Publish in the top right corner."
  - url: https://support.jimdo.com/hc/en-us/articles/45335189018769-How-do-I-undo-changes-on-my-Jimdo-website
    quotes:
      - "you can only revert changes you've made within the current session"
  - url: https://support.jimdo.com/hc/en-us/articles/45335118629777-How-do-I-backup-my-Jimdo-website
    quotes:
      - "those backups do not allow us to reconstruct individual content or subpages"
  - url: https://support.jimdo.com/hc/en-us/articles/50475369582609-Images-appear-cropped-or-cut-off-on-mobile-how-to-fix
    quotes:
      - "it is cropped to fit smaller screens"
      - "Open the Set focal point option using the corresponding icon"
      - "use an About block . These blocks scale the image instead of cropping it"
  - url: https://support.jimdo.com/hc/en-us/articles/50475369210385-Which-Jimdo-product-am-I-using-Creator-or-Website-Builder
    quotes:
      - "If you follow instructions for the wrong product, the steps may not match what you see on your screen."
  - url: https://support.jimdo.com/hc/en-us/articles/45335077473809-Instructions-for-Troubleshooting
    quotes:
      - "In over 80% of cases, steps 1–4 solve the problem."
      - "Clear the browser cache"
      - "Use Incognito/Private mode"
      - "Update your browser"
  - url: https://support.jimdo.com/hc/en-us/articles/45335462056465-How-do-I-log-in
    quotes:
      - "Your dashboard looks empty? Chances are you're logged in to the wrong Jimdo account."
  - url: https://support.jimdo.com/hc/en-us/articles/45335203469073-How-can-I-unpublish-my-Jimdo-website
    quotes:
      - "an already established ranking on Google might be lost"
  - url: https://support.jimdo.com/hc/en-us/articles/45335170776593-How-do-I-put-my-Jimdo-website-into-maintenance-mode
    quotes:
      - "There isn't a specific one-click feature available to activate maintenance mode on your Jimdo website."
  - url: https://support.jimdo.com/hc/en-us/articles/45335464380049-How-do-I-use-domain-forwarding-via-CNAME
    quotes:
      - "A domain forwarded via CNAME cannot point to a specific subpage of your Jimdo website. It will always open the homepage."
  - url: https://support.jimdo.com/hc/en-us/articles/50475307132177-Is-it-a-bug-Self-check-before-contacting-support
    quotes:
      - "Jimdo publishes live updates about known platform issues and outages. https://www.jimdo-status.com/"
order: 1
---

This page is about the Website Builder. If a menu named here does not exist in your editor, you are probably using Creator, whose menus differ.[^7] [How to tell](doc:jimdo/setup/add-scripts).

| Symptom | Usual cause | Fix |
|---|---|---|
| Visitors do not see your change | Edits are saved by themselves but not shown[^3] | Click **Publish** at the top right[^3] |
| A picture is cut off on phones | Background and full-width pictures are cropped to fit[^6] | Use **Set focal point**, or an About block, which scales instead[^6] |
| The dashboard is empty | You are in a different Jimdo account[^9] | Log out and use the other address, or the Google, Facebook or Apple button |
| The editor misbehaves or blocks do not load | Often the browser[^8] | Clear the cache, try a private window, update, try another browser[^8] |
| A forwarded domain always opens the home page | CNAME forwarding cannot point to a subpage[^12] | Link to the subpage's full address instead |
| Events or conversions are missing | Consent, plan or ID | [Events not firing](doc:jimdo/troubleshoot/events-not-firing) |

For an outage, check [Jimdo's status page](https://www.jimdo-status.com/) before you change anything.[^13]

## "This website is currently blocked"

The most common reason is an unpaid invoice.[^1] Pay it under **Plan & Billing** by card or PayPal, and the site and mailbox return within 48 hours.[^1] If the invoice has gone to a collection agency, pay the agency and not Jimdo.[^1]

Free sites have two risks of their own. An automatic spam check can take them offline, and Jimdo may deactivate and delete them if nobody logs in for 180 days.[^1] A deleted site cannot be restored,[^1] so log in now and then if you keep one as a placeholder.

## Certificate error on your own domain

`ERR_SSL_VERSION_OR_CIPHER_MISMATCH` points to the domain's settings and not to your content. Check these at the company where the domain is registered:[^2]

1. Delete any AAAA record. Jimdo does not support IPv6.
2. Switch off DNSSEC.
3. Delete a CAA record, or allow `letsencrypt.org` in it.
4. If only the address without `www` fails, redirect it to the `www` address with a 301.

Then reconnect the domain in Jimdo **once** and wait up to 24 hours. Repeated failed attempts can block new certificates for up to 7 days.[^2]

## Deleted content cannot be recovered

Undo works only within the current editing session.[^4] Jimdo makes backups, but cannot use them to bring back a single page or piece of content.[^5] Before you rebuild a page, copy its text and save its pictures somewhere else.

## Taking the site down for repairs

There is no maintenance switch.[^11] Unpublishing works, but may cost you your Google ranking even if it is brief.[^10] Jimdo suggests a separate page with a notice, moved to the first place in the navigation while the others are hidden.[^11] Often it is simpler to do nothing: visitors keep seeing the old version until you publish.[^3]
