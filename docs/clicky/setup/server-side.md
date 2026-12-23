---
title: Server-side logging
summary: "On any paid plan, send actions, custom data and goals to in.getclicky.com/in.php with the site ID and admin sitekey, identifying the visitor by IP address or session ID."
status: proven
checked: 2026-12-22
sources:
  - url: https://clicky.com/help/custom/manual
    quotes:
      - "Because these internal redirects do nothing but \"redirect\", a full HTML page is never actually loaded on your website, so our tracking code can't load and execute."
      - "The page you want to talk to is at http://in.getclicky.com/in.php."
      - "Note: This feature requires a Pro or higher account."
      - "This one allows you to write data to Clicky. Do not share this key with anyone else."
      - "you're going to specify the IP to log actions \"live\" as they are happening"
      - "Clicky will use the IP of the connecting machine instead"
      - "Always URL encode all parameters that you send. Otherwise, there is a very good chance the request will fail."
      - "If left blank, or an invalid value is declared, pageview will be used."
      - "This value will only be logged for the very first action of a session."
      - "in.php will not return anything to you."
      - "even if the session is expired and happened 30 days ago"
      - "You can log custom data to any existing session, even one many days old, without generating a visitor action."
      - "You can even attach revenue to a goal that has already been flagged as completed for this session, if revenue was not logged previously."
      - "We've written a PHP function that you can download here"
  - url: https://clicky.com/help/faq/common/site-id
    quotes:
      - "These are available on your site preferences page."
  - url: https://clicky.com/help/agents/limits
    quotes:
      - "No endpoint accepts visitor data."
  - url: https://clicky.com/blog/server-side-tracking-explained
    quotes:
      - "$url = \"https://in.getclicky.com/in.php?site_id=$site_id"
      - "you can also define goals on the fly by using a string instead"
      - "$session_id is required if you're logging a goal later, after a session has ended."
      - "then we will find the live session automatically via the IP address"
order: 5
---

Clicky documents the endpoint its tracking code talks to, so a server script can log what the browser cannot: a redirect that never renders a page, or a sale your payment system confirms later. It needs Pro or higher, which means any paid plan.[^1] It is separate from the read-only reporting API, which accepts no visitor data.[^3]

## Credentials

Every request needs `site_id` and the **admin sitekey** as `sitekey_admin`. Both are on the site preferences page.[^2] The admin sitekey can write to your reports, so keep it on the server.

Each request also needs one of these:[^1]

- `ip_address`, to log an action that is happening now
- `session_id`, to update a session that has already happened

If you leave out both, Clicky uses the address of the machine that called, and every visitor appears to be your server. URL-encode every value, or the request will probably fail.[^1]

## Log an action

This logs a click on an outbound link, sent from a redirect script:

```sh
curl -G "https://in.getclicky.com/in.php" \
  --data-urlencode "site_id=SITE_ID" \
  --data-urlencode "sitekey_admin=ADMIN_SITEKEY" \
  --data-urlencode "ip_address=203.0.113.7" \
  --data-urlencode "href=https://partner.example/" \
  --data-urlencode "title=Partner link" \
  --data-urlencode "type=outbound" \
  --data-urlencode "ua=Mozilla/5.0 (placeholder user agent)"
```

Clicky's own examples are PHP; the newer ones use HTTPS.[^4] This curl version is our translation and has not been run. The parameters are:[^1]

| Parameter | Meaning |
|---|---|
| `href` | Required. A path for page views, a full `http` or `https` address for outbound links, `#name` for events |
| `title` | Optional |
| `type` | `pageview` (the default here, unlike `clicky.log`), `click`, `download` or `outbound`. An invalid value becomes a page view |
| `ref` | The external referrer. Kept only for the first action of a session |
| `ua` | The visitor's user agent, passed on unchanged |

The endpoint returns nothing,[^1] so a wrong key looks the same as success. Check the visitor log after your first request.

## Add custom data or a goal later

```text
https://in.getclicky.com/in.php?site_id=SITE_ID&sitekey_admin=ADMIN_SITEKEY&session_id=SESSION_ID&type=custom&custom[username]=jkim
```

For a goal, send `type=goal&goal[id]=10&goal[revenue]=49.95` instead. Neither one logs an action. Both work on expired sessions, Clicky's example being one from 30 days ago, and you can add revenue to a goal that was first recorded without it.[^1]

While the visit is still live, you can send a goal with `ip_address` instead of `session_id`, and Clicky finds the session itself. A text in place of the goal number creates a [dynamic goal](doc:clicky/setup/track-events#goals-in-code).[^4]

After the visit has ended the session ID is required,[^4] and your server does not have it. You look it up in Clicky,[^1] so put something you can search for, such as an order number, in the [custom data](doc:clicky/setup/identify-users) while the visitor is on the site.

Clicky also offers a downloadable PHP function that builds and encodes these requests.[^1]
