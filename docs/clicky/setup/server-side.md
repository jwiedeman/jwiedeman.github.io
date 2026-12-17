---
title: Server-side logging
summary: On Pro plans and above, send actions, custom data and goals to in.getclicky.com/in.php with the site ID and admin sitekey, identifying the visitor by IP address or session ID.
status: reviewed
checked: 2026-12-16
sources:
  - https://clicky.com/help/custom/manual
  - https://clicky.com/help/faq/common/site-id
order: 5
---

Clicky's tracking endpoint is documented, so a server script can log what the browser cannot: a redirect that never renders a page, or a sale confirmed later by your payment system. This needs a Pro plan or higher.

## Credentials

Every request needs the site's `site_id` and its **admin sitekey** (`sitekey_admin`), both in site preferences. The admin sitekey can write data to your reports; keep it on the server.

Each request also needs either:

- `ip_address`, to log an action that is happening now, or
- `session_id`, to update a session that has already happened, even one that ended days ago.

URL-encode every value; Clicky warns that requests fail otherwise.

## Log an action

```sh
curl -G "https://in.getclicky.com/in.php" \
  --data-urlencode "site_id=SITE_ID" \
  --data-urlencode "sitekey_admin=ADMIN_SITEKEY" \
  --data-urlencode "ip_address=203.0.113.7" \
  --data-urlencode "href=/go/partner" \
  --data-urlencode "title=Partner link" \
  --data-urlencode "type=outbound" \
  --data-urlencode "ua=Mozilla/5.0 (placeholder user agent)"
```

`href` is required; `type` is `pageview` (the default), `click`, `download` or `outbound`; `ref` is the external referrer and is kept only for a session's first action. Clicky's own example is PHP calling `file()` over `http://`; this curl version is our translation and has not been run. The endpoint returns nothing.

## Add custom data or a goal later

```text
in.php?site_id=SITE_ID&sitekey_admin=ADMIN_SITEKEY&session_id=SESSION_ID&type=custom&custom[username]=jkim
```

With `type=goal&goal[id]=10&goal[revenue]=49.95` you can also flag a goal, with revenue, on a past session, including adding revenue to a goal already recorded without it. The session ID comes from the visitor's details in Clicky or the API.

Clicky offers a downloadable PHP function that builds these requests.
