---
title: Cross-domain tracking
summary: Pass the device ID to the other site in a cly_device_id link parameter, or identify logged-in users with the same ID on both; use a namespace when two Countly apps share one domain.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.countly.com/hc/en-us/articles/360037441932-Web-analytics-JavaScript
order: 4
---

The device ID lives in each site's local storage, which another domain, and even another subdomain, cannot read. A visitor moving between them becomes two users unless the ID travels with them.

## Pass the ID in the link

Add `cly_device_id` to links that go to the other site, both of which send to the same Countly app:

```js
var id = encodeURIComponent(Countly.get_device_id());
document.querySelectorAll('a[href^="https://shop.example.net"]').forEach(function (a) {
  a.href += (a.href.indexOf('?') > -1 ? '&' : '?') + 'cly_device_id=' + id;
});
```

We wrote this from the documented parameter and have not run it. Encode the value. The receiving site uses the ID only if it has no device ID stored for that visitor yet.

An ID arriving this way counts as **supplied by you**. A later `set_id` at login will therefore not merge it; see [Identify people](doc:countly/setup/identify-users#at-login).

## Logged-in users

Calling `set_id` with the same account ID on both sites joins them without any link handling.

## Two Countly apps on one domain

If, say, a forum and a store on the same domain report to different Countly apps, their stored data would clash. Give each its own `namespace` in `init`:

```js
Countly.init({ app_key: 'FORUM_APP_KEY', url: 'https://your-countly-server.example', namespace: 'forum' });
```

Leave the namespace out when you want both to share one device ID.
