---
title: Cross-domain tracking
summary: Pass the device ID to the other site in a cly_device_id link parameter, or set the same ID on both when people log in. Subdomains need this too. Two Countly apps on one domain keep separate device IDs.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/360037441932.json
    quotes:
      - "You will need to use the same device_id value on the same user in both places"
      - "arrive unchanged. The other site uses the ID from the URL only when it has no device ID stored for the visitor yet."
      - "An ID given in the page URL with"
      - "then in the server it will also create a new user with this new ID if it does not exist"
      - "then both of their continuous storages will clash storing information for both apps"
      - "The keys start with your app key, and with your namespace if you set one"
      - "for the different trackers to keep their local storages from clashing"
  - url: https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy
    quotes:
      - "Each origin gets its own separate storage, and JavaScript in one origin cannot read from or write to the storage belonging to another origin."
      - "Two URLs have the same origin if the protocol, port (if specified), and host are the same for both."
  - url: https://github.com/Countly/countly-sdk-web/blob/master/lib/countly.js
    quotes:
      - 'document.cookie = cookieKey + "=" + value + expires + "; path=/";'
      - 'key = _this.app_key + "/" + key;'
order: 4
---

The device ID lives in local storage, which browsers keep apart per host.[^2] So `www.example.com` and `shop.example.com` are two different users to Countly, just like two unrelated domains. Switching the SDK to cookies does not help: it writes them without a domain, so they stay on the host that set them.[^3]

## Pass the ID in the link

Both sites must send to the same Countly app. Add `cly_device_id` to links that go to the other site:[^1]

```js
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href^="https://shop.example.net"]');
  if (!a || !Countly.get_device_id) return;
  var url = new URL(a.href);
  url.searchParams.set('cly_device_id', Countly.get_device_id());
  a.href = url.toString();
});
```

This is our own code around the documented parameter, and we have not run it. It adds the ID at the moment of the click, when the SDK has loaded, and `searchParams` encodes the value, which Countly asks for.

Two limits:

- The receiving site uses the ID only if it has **no device ID stored yet**.[^1] Someone who has been there before stays two users.
- An ID that arrives this way counts as supplied by you.[^1] A later `set_id` at login will not merge it; use `change_id` with `true`, as described in [Identify people](doc:countly/setup/identify-users#at-login).

If someone copies such a link and shares it, new visitors who open it become the same user as the person who shared it. Remove the parameter from the address bar once the page has loaded.

## Logged-in users

If people log in on both sites, setting the same account ID on each joins them without any link handling, and covers the visitors the link misses.

## Two Countly apps on one domain

A forum and a store on the same domain may report to different Countly apps. The SDK puts the app key in front of every storage key,[^3] so each app gets its own device ID and the two do not mix. Countly's guide says both that their storage clashes and that the keys start with the app key;[^1] the source code settles it.

Two trackers with the **same** app key do share their storage. To keep them apart, give one a `namespace`:[^1]

```js
Countly.init({ app_key: 'YOUR_APP_KEY', url: 'https://your-countly-server.example', namespace: 'forum' });
```
