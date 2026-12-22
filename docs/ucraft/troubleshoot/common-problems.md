---
title: Common problems
summary: Changes that stay off your domain, forms and code that vanish on ucraft.site, Cloudflare errors, language 404s, login errors and sites that get deleted.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/enable-publishing-and-caching-for-your-website
    quotes:
      - "yoursite.ucraft.site always shows the latest version of your website"
      - "If you want to reflect the changes you have made on your Custom Domain, click the Publish Button."
      - "you'll notice the list of all the domains currently attached to your Ucraft Website with a Clear Cache button next to each domain name"
      - "such as Articles and eCommerce Products, are not being cached on our servers"
      - "they automatically go live the moment you add them"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/1701732716-team-app
    quotes:
      - "the Admin will need the Owner of the website to publish the latest version of the website after changes"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/1701732356-form-element
    quotes:
      - "Due to security reasons the Form element will be visible when viewing the page via your custom domain only."
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/custom-html
    quotes:
      - "The code will go active once you've connected a Custom Domain to your Ucraft website."
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/connect-your-domain-to-ucraft-via-cloudflare
    quotes:
      - "Disable the Cloud for both your A records and enable it back right after your Domain becomes active. Otherwise you'll receive an Error 525."
      - "Don't select the Full (Strict) option, as this may result in an invalid SSL certificate."
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/configure-ssl-for-your-custom-domain-via-cloudflare
    quotes:
      - "Move to the Cloudflare Dashboard then go to the Crypto section and change SSL to Flexible."
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/1701732643-domain-app
    quotes:
      - "Once your domain is properly connected a free SSL is issued and your domain automatically redirects to the HTTPS version."
  - url: https://developers.cloudflare.com/ssl/troubleshooting/too-many-redirects/
    quotes:
      - "Cloudflare sends unencrypted requests to your origin server over HTTP"
      - "Redirect loops will occur if your origin server automatically redirects all HTTP requests to HTTPS."
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/1701743326-assign-a-language-to-your-domain
    quotes:
      - "If the domain assigned to the default language is deleted the site visitor will be redirected to a 404 error page."
      - "If the non-default domain is removed, it's only accessible via the initial Ucraft subdomain."
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/languages-app
    quotes:
      - "you will need to open the edit page of a single article"
      - "The content duplication does not refer to Articles in different languages."
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/how-to-fix-the-csrf-token-mismatch-error-message
    quotes:
      - "your browser couldn't create a secure cookie or couldn't access that cookie to authorize your login"
      - "sometimes all you need to do is refresh your page"
      - "search for Ucraft, and delete all Ucraft-related entries"
      - "This can be caused by ad- or script-blocking plugins or extensions"
  - url: https://www.ucraft.com/terms-and-conditions
    quotes:
      - "the website has had less than three visitors over the course of 37 days"
      - "On the 30th day of inactivity, Ucraft warns the user"
      - "the user should ensure three unique sessions in public mode occur after receiving the warning email"
      - "without any possibility to restore it in the future, within 90 days running from"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/my-sites
    quotes:
      - "websites will be permanently deleted from our database within 30 days of"
      - "the expiration of the subscription if it isn't renewed"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/account-settings
    quotes:
      - "you won't be able to downgrade back to the free plan once the trial period expires"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/1701749538-sites
    quotes:
      - "Allow prohibited elements checkbox enables elements like Forms, Subscriptions, Custom HTML and the Code Injection on users websites."
      - "these Elements will be available only through users' custom domains"
  - url: https://www.ucraft.net/pricing
    quotes:
      - "your free website will go offline in case you decide not to move on with the current plan"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/sign-up-and-sign-in
    quotes:
      - "You can have up to 1 Free Website with a single account"
order: 1
---

[Slow loading](doc:ucraft/troubleshoot/slow-loading) and [layout shift](doc:ucraft/troubleshoot/layout-shift) have their own pages.

## A change is not on your domain

Compare the page on your domain with the same page on `ucraft.site`. If the change shows only on `ucraft.site`, Site Versioning is on and nobody has published.[^1] Open the **Publish** tool on the left panel and publish. If you are an Admin, you need [an Owner to do it](doc:ucraft/admin/roles#admin-is-weaker-than-it-sounds).[^2]

If it was published and the old page still shows, click **Clear Cache** next to the domain in the same tool.[^1]

Articles and store products skip both steps. They go live the moment you add them,[^1] so do not count on versioning to hold back a product until launch day.

## A form or a script is missing on ucraft.site

This is by design. The Form element shows only on a custom domain,[^3] and code in a Custom HTML element does not run until one is connected.[^4] Code Injection [has the same rule](doc:ucraft/setup/add-scripts). Connect the domain before you test either.

If you run a PAYGO platform of your own, you can lift the rule for one website: tick **Allow prohibited elements** in the Sites section of your admin panel.[^15]

## Cloudflare errors

| What you see | Cause | Fix |
|---|---|---|
| Error 525 | Cloudflare's proxy was on before Ucraft had finished connecting the domain | Set both A records to DNS only (gray cloud), wait until the domain is active in Ucraft, then turn the proxy on[^5] |
| Invalid certificate | The SSL mode is Full (strict) | Ucraft says to use Full[^5] |
| Too many redirects | The SSL mode is Flexible | Use Full |

The last one comes from Ucraft's own instructions. One help article offers Flexible as an alternative setup.[^6] In that mode, Cloudflare contacts the site over plain HTTP, and it warns of a loop if the site redirects HTTP to HTTPS.[^8] Ucraft does redirect connected domains to HTTPS.[^7] We have not reproduced the loop on a Ucraft site.

## A language version returns 404

If each language has its own domain, removing the domain of the default language sends its visitors to a 404 page. Remove the domain of another language, and that version is reachable only on the `ucraft.site` address.[^9] Assign the replacement domain before you delete the old one.

If only the blog is empty in a new language, nothing is broken. Ucraft copies pages when you add a language, but not articles. Open each article, switch the language and translate it.[^10]

## "CSRF token mismatch" when logging in or editing

The browser could not set or read Ucraft's login cookie. Refresh the page first. If that fails, turn off ad and script blockers for Ucraft, delete its cookies and log in again.[^11]

## The site was deleted

A free site can be deleted if it has fewer than three visitors in 37 days. Ucraft sends a warning on day 30, and three visits to the public site after that email keep it.[^12]

An expired trial or subscription also ends in deletion, and the site cannot be restored. Ucraft's documents disagree about when: the terms say within 90 days,[^12] the help center within 30.[^13] Plan for 30.

## You cannot go back to the free plan

Once a free site has started a paid trial, it cannot return to the free plan after the trial. You either pay for the plan or build a new free site.[^14] If you do not pay, the site goes offline.[^16] To try paid features, start a second site on a paid plan's trial and leave the free one alone. An account can hold only one free site.[^17]
