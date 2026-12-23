---
title: Common problems
summary: 'Faults particular to Ghost and their fixes: no email, redirect loops, a server that will not start, missing tag pages, and lists that stop at 100.'
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.ghost.org/config
    quotes:
      - 'Configuring mail allows Ghost to send transactional emails such as user invitations, password resets, member signups, and member login links.'
      - 'By default Ghost will email an auth code when it detects a login from a new device. To disable this feature, use:'
      - '"staffDeviceVerification": false'
  - url: https://docs.ghost.org/faq/digitalocean-smtp-blocked
    quotes:
      - 'DigitalOcean blocks outbound SMTP on ports 25, 465 and 587 by default'
      - 'Failed to send email. Reason: Connection timeout.'
      - 'Mailgun accepts SMTP on port 2525'
      - 'it silently overrides an explicit port of 2525'
      - 'Omit service entirely and set host and port yourself.'
      - 'so secure must be false'
  - url: https://docs.ghost.org/faq/mailgun-newsletters
    quotes:
      - 'Currently the only bulk mail API we support is Mailgun.'
  - url: https://docs.ghost.org/faq/missing-newsletter-analytics
    quotes:
      - 'Open rates that are 0% may indicate that the connection between Ghost and Mailgun has stalled'
      - 'Mailgun logs are only kept for a limited time'
  - url: https://docs.ghost.org/faq/proxying-https-infinite-loops
    quotes:
      - 'this is due to the x-forwarded-proto header being set incorrectly'
      - 'proxy_set_header X-Forwarded-Proto $scheme;'
  - url: https://docs.ghost.org/faq/errors-running-ghost-start
    quotes:
      - 'try using ghost run first to check that Ghost can start successfully'
      - 'which can hide underlying errors from Ghost'
      - 'Find your Ghost log files in /content/logs/'
  - url: https://docs.ghost.org/faq/node-versions
    quotes:
      - 'Ghost 6.83.0 and later require at least Node.js 22.24.0, 24.24.0 or 26.15.0'
      - 'Ghost 6.84.2 and later require at least Node.js 26.15.1 on Node.js 26.'
      - 'ghost update [version] --force to force Ghost to reinstall your current version'
      - 'Without reinstalling dependencies, Ghost will fail to start with strange error messages.'
  - url: https://docs.ghost.org/faq/troubleshooting-mysql-database
    quotes:
      - 'If you’re seeing an ECONNREFUSED error, which refers to port 3306, Ghost wasn’t able to connect to your MySQL server'
  - url: https://docs.ghost.org/faq/clustering-sharding-multi-server
    quotes:
      - 'there should only be one Ghost instance per site'
      - 'Response code 405 (Method Not Allowed)'
  - url: https://docs.ghost.org/faq/using-cloudflare-with-ghost
    quotes:
      - 'find that Ghost Admin doesn’t load after updates'
      - 'turns off some RocketLoader, mirage2 and autominify for the path /ghost*'
  - url: https://docs.ghost.org/faq/url-for-tags-and-authors-returns-404
    quotes:
      - 'The tag and author taxonomies must be present in routes.yaml otherwise the URLs will not exist.'
      - 'tag: /tag/{slug}/ author: /author/{slug}/'
  - url: https://docs.ghost.org/changes
    quotes:
      - 'Requesting ?limit=all from any API endpoint will not error, but instead will return a maximum of 100 items.'
      - 'Attempting to request more than 100 items will also fall back to returning a maximum of 100 items.'
      - 'To fetch more than 100 items, pagination should be used'
  - url: https://docs.ghost.org/themes/gscan
    quotes:
      - 'any fatal errors will prevent the theme from being used'
      - 'npx gscan /path/to/ghost/content/themes/casper'
      - 'The hosted version of GScan at gscan.ghost.org is no longer available.'
  - url: https://docs.ghost.org/faq/image-upload-issues
    quotes:
      - 'Image uploads can be affected by the default max upload size of 50mb.'
      - 'Edit client_max_body_size {VALUE}M;'
  - url: https://ghost.org/pricing/
    quotes:
      - '5mb 100mb 250mb 1gb'
  - url: https://developers.cloudflare.com/speed/optimization/images/mirage/
    quotes:
      - 'Mirage was deprecated on September 15, 2025 and is no longer available.'
  - url: https://developers.cloudflare.com/fundamentals/api/reference/deprecations/
    quotes:
      - 'The Auto Minify API endpoints are deprecated since the Auto Minify feature was deprecated.'
order: 1
---

Most of these happen only when you host Ghost yourself. On Ghost(Pro), start with the last four sections.

## Email from Ghost does not arrive

Ghost sends two kinds of mail, set up in two places. Find out which one fails.

**Single messages** are staff invitations, password resets, signup links and sign-in codes. They use the `mail` settings in `config.production.json`.[^1] If the error is `Failed to send email. Reason: Connection timeout.`, the host is probably blocking the port. DigitalOcean blocks 25, 465 and 587. Mailgun also accepts mail on 2525. Set `host`, `port` and `"secure": false` yourself and take `"service": "Mailgun"` out, because it overrides the port you chose.[^2]

**Newsletters** go through Mailgun's API and nothing else.[^3] Working sign-in mail says nothing about newsletters, and the other way round.

If mail is broken and Ghost asks you for a sign-in code, you are locked out. Turn the check off in the config file, restart, repair the mail settings, then remove the lines:[^1]

```json
"security": {
  "staffDeviceVerification": false
}
```

If newsletters arrive but every open rate is 0%, the link between Ghost and Mailgun may have stalled. Run `ghost restart` soon, since Mailgun keeps its logs for a limited time and the missing figures cannot be recovered after that.[^4]

## The site redirects forever

Suspect the proxy or CDN. Ghost sits behind a proxy that handles HTTPS, and it has to be told that the visitor's request was secure. If the proxy does not send `X-Forwarded-Proto: https`, Ghost redirects to HTTPS again and again. In nginx the line is `proxy_set_header X-Forwarded-Proto $scheme;`.[^5] If something in front of nginx already ends HTTPS, `$scheme` is `http`, so set the value to `https` there.

## Ghost does not start

`ghost start` hands the work to the system's process manager, which can hide the real error. Run `ghost run` to see it, or read the files in `content/logs/`.[^6] Two causes are common:

- **Node.js.** Ghost 6.84.2 and later need at least Node.js 22.24.0, 24.24.0 or 26.15.1. After changing Node.js, reinstall the current Ghost version with `ghost update [version] --force`, because some of its parts are compiled for one Node.js version.[^7]
- **MySQL.** `ECONNREFUSED` with port 3306 means the database is not answering.[^8]

Run one copy of Ghost per site. A second one behind a load balancer causes 405 errors and content that comes and goes.[^9]

## Ghost Admin is blank behind Cloudflare

If this starts after an update, Cloudflare is rewriting Ghost's own scripts. Add a rule that turns off Rocket Loader for `/ghost*`. Ghost's instructions also name Mirage and Auto Minify,[^10] but Cloudflare has since dropped Mirage[^16] and deprecated Auto Minify.[^17]

## Tag or author pages return 404

The site's `routes.yaml` must define both address patterns. Ghost's defaults are `/tag/{slug}/` and `/author/{slug}/`. A custom file that leaves them out removes those pages.[^11]

## A list or sync stops at 100 items

Since Ghost 6, `limit=all`, or any limit above 100, returns at most 100 items and gives no error.[^12] Older themes and sync scripts lose the rest without a sign. Ask for one page of results after another.

## A theme upload is refused

Ghost checks each theme with GScan and refuses it if there is a fatal error. Run `npx gscan` on the theme's folder to get the full report. The old web version of the checker has closed.[^13]

## A file is too large to upload

On your own server the limit is usually nginx, at 50 MB. Raise `client_max_body_size` and restart nginx.[^14] On Ghost(Pro) it depends on the plan: 5 MB on Starter, 100 MB on Publisher, 250 MB on Business and 1 GB on Custom.[^15]
