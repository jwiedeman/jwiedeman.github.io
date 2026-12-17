---
title: Identify visitors
summary: Attach a username, email or other custom data to a visitor's session with clicky_custom.visitor, or from links with utm_custom; it is personal data and must be in your privacy policy.
status: reviewed
checked: 2026-12-16
sources:
  - https://clicky.com/help/custom
  - https://clicky.com/help/faq/features/custom
  - https://clicky.com/help/custom/manual
order: 3
---

Clicky has no user profiles across devices. Instead, **custom data** is attached to a visitor session, so you can see who a session belonged to and filter visitors by it.

```html
<script>
  var clicky_custom = clicky_custom || {};
  clicky_custom.visitor = {
    username: 'jkim',
    email: 'jane@example.com',
    plan: 'pro'
  };
</script>
<!-- Clicky tracking code below -->
```

Set it before the tracking code, on every page where the person is logged in. A key named `username` is shown instead of the IP address or organization in the visitors list and in Spy. Any number of other keys is allowed. This is a paid feature, and the sample follows Clicky's documentation; we have not run it.

## Remembering people between visits

With visitor privacy off, the keys `username`, `name` and `email` are also saved in a cookie for 30 days, so the next visit is labeled even before login. Priority is: the cookie, then `clicky_custom.visitor`, then `utm_custom` in the address, each overriding the one before. Privacy on, `cookies_disable` or `sticky_data_disable` stop the cookie.

## From links

Add `utm_custom[key]=value` to a link, for example in a newsletter, and the value is attached to the visitor who clicks:

```text
https://example.com/?utm_custom[email]=jane%40example.com
```

Some email services strip square brackets; encode them as `%5B` and `%5D`. Anyone who opens a forwarded link is labeled with the same value, so do not do this with personal data unless the risk is acceptable.

## Later, from your server

On Pro plans and above you can add custom data to a session days later, using its session ID; see [Server-side logging](doc:clicky/setup/server-side#add-custom-data-or-a-goal-later).

Usernames and emails are personal data. Clicky reminds you that logging them must be disclosed in your privacy policy, and may need consent.
