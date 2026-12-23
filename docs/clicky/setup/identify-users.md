---
title: Identify visitors
summary: "Attach a username, email or other custom data to a visitor's session with clicky_custom.visitor, or from links with utm_custom; it is personal data and must be in your privacy policy."
status: proven
checked: 2026-12-22
sources:
  - url: https://clicky.com/help/custom
    quotes:
      - "Most of the options here are only applicable for premium accounts, e.g. goals, custom data, and outbound/download tracking."
      - "if you logged a \"username\" (lower case, one word) key, that value will be displayed in place of their IP address or organization/hostname"
      - "An unlimited number of key/value pairs can be declared, but we ask that you please keep it reasonable."
      - "We recommend you declare a \"username\" key on every page view, if available, since it receives special treatment, particularly in Spy."
      - "will be saved to a cookie automatically, so they will stick across visits, even if the visitor doesn't login on their next visit. These cookies expire after 30 days."
      - "Each of these will override the previous one if there are any conflicts."
      - "these cookies will not be set"
      - "Your visitor privacy settings may cause this parameter to be ignored for some or all visitors."
      - "will filter out the bracket characters '[' and ']'"
      - "Logging \"Personal Data\", such as a username or email address, requires disclosure in your site's privacy policy"
      - "clicky_custom.session = {"
  - url: https://clicky.com/help/faq/features/custom
    quotes:
      - "Clicky lets you attach custom data, such as usernames, emails, account level, or anything you want, to visitor sessions."
      - "You can click on any of the items in this report to see the visitors with a particular key/value attached to them."
  - url: https://clicky.com/help/custom/manual
    quotes:
      - "You can log custom data to any existing session, even one many days old, without generating a visitor action."
  - url: https://clicky.com/terms/privacy
    quotes:
      - "it is against our Terms to log Personal Data using this feature without disclosure or (depending on \"legitimate interest\") consent"
order: 3
---

**Custom data** is attached to a visitor's session,[^2] so you can see whose session it was and filter visitors by it. It is a paid feature.[^1]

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

Set it before the tracking code, on every page where the person is logged in. The key `username`, in lower case and one word, is special: the visitor list and Spy show it in place of the IP address or organization. You can add as many other keys as you like.[^1] The sample follows Clicky's documentation; we have not run it.

Clicky's own page still has two examples that use `clicky_custom.session` instead.[^1] The documented property is `visitor`, so use that in new code.

The custom data report lists the most common values, and clicking one shows the visitors who carry it.[^2]

## Remember people between visits

With visitor privacy off, `username`, `name` and `email` are also saved in cookies for 30 days, so the next visit is labeled even before the person logs in. Later sources override earlier ones, in this order: the cookies, `clicky_custom.visitor`, then `utm_custom` in the address. With visitor privacy on, or with `cookies_disable` or `sticky_data_disable` set, no such cookie is written.[^1]

On a shared computer that means the previous person's name can stay on the next visitor for up to 30 days. Turn on `sticky_data_disable` if that matters.

## From links

Add `utm_custom[key]=value` to a link, for example in a newsletter, and the value is attached to whoever clicks:

```text
https://example.com/?utm_custom%5Busername%5D=jkim
```

The `%5B` and `%5D` are encoded square brackets, which some email services, such as Mailchimp, otherwise strip.[^1] Two cautions:

- Your visitor privacy setting can make Clicky ignore `utm_custom` for some or all visitors.[^1] Test it before you send a campaign that depends on it.
- Everyone who opens a forwarded link gets the same label, and the value ends up in browser history and server logs. Use an internal ID rather than a name or email.

## Later, from your server

You can add custom data to a session that ended days ago;[^3] see [Server-side logging](doc:clicky/setup/server-side#add-custom-data-or-a-goal-later).

## Disclose it

Usernames and emails are personal data even when visitor privacy is on. Your privacy policy must disclose the logging, and consent may be needed too.[^1] This is also a condition of Clicky's terms.[^4]
