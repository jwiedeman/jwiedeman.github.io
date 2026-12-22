---
title: Common problems
summary: Fixes for publishing errors, blank pages, custom domains, forms and transfers, from Carrd's own troubleshooting notes.
status: proven
checked: 2026-12-22
sources:
  - url: https://carrd.com/docs/building/troubleshooting
    quotes:
      - "This is a general error message"
      - "You're using auto-fill to fill in the site's Title, Description, or URL"
      - "Carrd currently only accepts video uploads that have been encoded in H.264."
      - "You were somehow logged out of your account"
      - "some apps will include hidden or invalid characters that Carrd will refuse to process"
      - "In Inkscape, for example, this can be accomplished by simply selecting \"Optimized SVG\" as the output format."
      - "even a simple syntax error will break the site and prevent it from loading"
      - "Usually indicates there's an issue with one of your images. Get in touch and we'll get it sorted out."
      - "You have a header marker after a section break, or you have more than one header marker."
      - "You have a footer marker before a section break, or you have more than one footer marker."
      - "you're currently limited to 50 elements per site (or 150 on the Pro trial)"
  - url: https://carrd.com/docs/sites/troubleshooting
    quotes:
      - "it'll usually take about 10-15 minutes for it to go live"
      - "there should only be two A records for @ (pointing to the addresses Carrd gave you), and a single record for www (a CNAME pointing to your bare domain)"
      - "In the case of a subdomain, there should only be two A records for your subdomain."
      - "URL or domain redirection"
      - "Remove any AAAA (IPv6) records for @ as these are not needed."
      - "Usually means an SSL certificate was issued for the site before its domain's DNS records were fully in place."
      - "Please get in touch and we'll issue a brand new certificate that covers both forms of your domain."
      - "Setting SSL to Full SSL (Strict) on Cloudflare's end should immediately fix this."
      - "Make sure Domain Forwarding and especially Domain Masking are both turned off at your domain provider"
      - "an SSL certificate will usually be issued within an hour"
      - "the site was taken offline due to a terms of use violation"
      - "Make sure you're entering them in the expected format and not pasting in entire <meta> tags."
      - "Recipient doesn't have any free site slots left on their account"
  - url: https://carrd.com/docs/sites/setting-up-meta-tags
    quotes:
      - "enter each meta tag in name=content format"
  - url: https://carrd.com/docs/forms/troubleshooting
    quotes:
      - "simply allowlisting all messages sent from @mail.carrd.site should address the issue"
      - "if you haven't assigned an explicit recipient, your Carrd account email"
      - "try switching to a different Spam Protection method (such as Cloudflare Turnstile)"
      - "make sure you aren't submitting your form with a \"test\" email (eg. test@test.com), or an email you've previously subscribed to your audience but manually deleted"
      - "Verify each of your fields' Name values match up exactly with their counterparts at Airtable - right down to their casing and spacing."
      - "make sure your URL responds with 200 to indicate success, and any other code to indicate failure"
  - url: https://carrd.com/docs/pro/troubleshooting
    quotes:
      - "you'll first need update those sites to remove those features"
      - "The Pro trial includes a subset of features from across all Pro plans"
  - url: https://carrd.com/docs/sites/deleting-a-site
    quotes:
      - "will be permanently deleted after 7 days (or 30 days if you're on a Pro plan)"
      - "You must have at least one site slot available to restore a site."
order: 1
---

If your problem is about tracking, see [events not firing](doc:carrd/troubleshoot/events-not-firing). If the site works but is slow, see [slow loading](doc:carrd/troubleshoot/slow-loading).

## Publishing and the builder

Known causes, from Carrd's notes. "Publish Failed" is a general error, so work through its rows in turn:[^1]

| Symptom | Cause | Fix |
|---|---|---|
| "Publish Failed" | The browser auto-filled the title, description or URL | Type them by hand |
| "Publish Failed" with a video | The MP4 is not H.264 | Encode it again as H.264 |
| "Publish Failed" with an SVG | It was saved in the drawing app's own format | Export for the web; in Inkscape, choose "Optimized SVG" |
| "Publish Failed" after pasting text | Hidden characters came along | Paste through a plain text editor |
| "Publish Failed" for no visible reason | You were logged out | Check in another tab and log in again |
| The published page is blank | Broken code in an embed or event | Remove the last code you added |
| Loading stops before 100% | A problem with one image | Contact Carrd |
| All sections show at once | A header marker after a section break, a footer marker before one, or two of either | Move or remove the marker |
| "Out of elements" | Basic stops at 50 per site, the trial at 150 | Delete some, or upgrade |

## Custom domains

Allow 10 to 15 minutes for a new domain to go live and up to an hour for its certificate.[^2] If it still fails, compare the DNS records with what Carrd expects:

- two A records for `@`, pointing to the addresses Carrd gave you
- one CNAME for `www`, pointing to the bare domain
- no AAAA records for `@`, and no parking, redirection, forwarding or masking at the registrar[^2]

A subdomain such as `shop.example.com` needs only its own two A records.[^2]

Delete leftover records from an old host, because they conflict with these. Other domain faults have their own fixes:[^2]

| Symptom | Fix |
|---|---|
| "Not Secure" on `www` but not on the bare domain, or the reverse | The certificate was issued before the DNS was complete. Ask Carrd for a new one |
| Redirect loop behind Cloudflare | Set SSL in Cloudflare to **Full SSL (Strict)** |
| Phones get the desktop layout | Turn off domain forwarding and masking at the registrar |
| "Not Found" on an address you have not touched | The site may have been taken down for breaking the terms. Contact Carrd |

## Forms

**No messages arrive.** Look in spam and allow mail from `@mail.carrd.site`. If you never set a recipient, messages go to the account's own email.[^4] After a transfer, check that the recipient is still the right person.

**Spam gets through.** Switch the form's spam protection to another method, such as Cloudflare Turnstile.[^4]

**Mailchimp returns an error.** Check the API key and audience ID, and do not test with an address such as `test@test.com` or one you subscribed before and then deleted.[^4]

**Airtable returns an error.** Field names must match exactly, including capitals and spaces.[^4]

**"Send to URL" returns an error.** Your endpoint must answer with status 200, even if it has already processed the data.[^4]

## Meta tags, transfers and plans

- **A meta tag does not show.** Enter `name=content`,[^3] not the whole `<meta>` tag.[^2]
- **A transfer fails.** The other person needs an account, a free site slot, and a plan with every feature the site uses.[^2]
- **A downgrade is refused.** Remove the higher plan's features from all your sites first.[^5]
- **A feature vanished after the trial.** The trial mixes features from all Pro plans,[^5] so you probably bought one that lacks it.
- **You deleted a site by mistake.** It stays in the trash for 7 days, or 30 on a Pro plan. You need a free slot to restore it.[^6]
