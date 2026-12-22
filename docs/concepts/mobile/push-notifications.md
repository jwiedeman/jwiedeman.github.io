---
title: "Push notifications"
group: "Progressive web apps"
order: 5
summary: "What web push needs in each browser, when permission is lost for good, and how to find out why a message did not arrive."
status: proven
checked: 2026-12-22
sources:
  - url: https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/
    quotes:
      - "with iOS and iPadOS 16.4, we are adding support for Web Push to Home Screen web apps"
      - "as long as that request is in response to direct user interaction"
      - "You do not need to be a member of the Apple Developer Program to use it."
      - "Web Push on iOS and iPadOS uses the same Apple Push Notification service that powers native push on all Apple devices."
      - "Just be sure to allow URLs from *.push.apple.com if you are in control of your server push endpoints."
  - url: https://webkit.org/blog/16535/meet-declarative-web-push/
    quotes:
      - "Therefore we require push subscriptions to set the userVisibleOnly flag to true."
      - "So if an event handler doesn't show the user visible notification for any reason we revoke its push subscription"
      - "ITP removing a service worker registration would render the push subscription useless"
      - "without requiring an installed service worker"
      - "If it arrives to an older browser, it's handled imperatively by JavaScript as it always had been."
      - "You can test it out on iOS 18.4, iPadOS 18.4, and on the macOS 15.5 beta."
  - url: https://developer.mozilla.org/en-US/docs/Web/API/PushManager/subscribe
    quotes:
      - "They will reject the Promise if userVisibleOnly is not set to true."
      - "Firefox is already doing this from version 72, for example."
  - url: https://web.dev/articles/push-notifications-permissions-ux
    quotes:
      - "if the user blocks the permission request, your web app can't ask for permission again"
      - "With this approach you display a custom prompt in your web app which first provides context."
  - url: https://blog.chromium.org/2025/10/automatic-notification-permission.html
    quotes:
      - "only revoke permissions for sites when there is very low user engagement and a high volume of notifications being sent"
      - "This feature does not revoke notifications for any installed web apps."
      - "Less than 1% of all notifications receive any interaction from users."
  - url: https://web.dev/articles/push-notifications-common-issues-and-reporting-bugs
    quotes:
      - "For Chrome, which uses FCM as a push service"
      - "Firefox and the Mozilla AutoPush Service have great error messages"
      - "The response from the service should include a 'Retry-After' header"
      - "You should be getting a 201 HTTP code."
      - "subscribed and when the Authorization header was signed, a Not Found error will be returned"
      - "One of your headers is invalid or poorly formatted."
      - "Your application key used to subscribe the user doesn't match the key used to sign the Authorization header."
      - "the expiration exceeds 24 hours or the JWT has expired"
      - "In this case you should delete the PushSubscription from your back end"
      - "Gone. The subscription is no longer valid and should be removed from your back end."
      - "Your application server has reached a rate limit with a push service."
      - "The minimum size payload a push service must support is 4096 bytes (or 4kb)."
  - url: https://www.rfc-editor.org/rfc/rfc8030
    quotes:
      - "A push service MUST return a 400 (Bad Request) status code in response to requests that omit the TTL header field."
      - "If the user agent is unavailable, a push message with a zero TTL expires and is never delivered."
      - "A push service MAY retain a push message for a shorter duration than requested."
      - "Once the TTL period elapses, the push service MUST NOT attempt to deliver the push message to the user agent."
  - url: https://www.rfc-editor.org/rfc/rfc8291
    quotes:
      - "This document describes a message encryption scheme for the Web Push"
      - "this equates to, at most, 3993 octets"
  - url: https://web.dev/articles/push-notifications-faq
    quotes:
      - "the browser will then wake up your service worker and dispatch the push event"
      - "The only time a push won't be received is when the browser is completely closed"
  - url: https://www.firefox.com/en-US/firefox/162.0/releasenotes/
    quotes:
      - "Firefox now accepts declarative push messages."
      - "push subscriptions can now be managed through window.pushManager"
  - url: https://github.com/mdn/browser-compat-data/blob/main/api/PushManager.json
    quotes:
      - "Notifications are supported in web apps saved to the home screen."
      - "Notifications are supported on macOS Ventura and later."
  - url: https://www.rfc-editor.org/rfc/rfc8292
    quotes:
      - "status code might be used if the authentication is absent; a 403 (Forbidden) status code might be used if authentication is invalid"
      - "the signature on the JWT cannot be successfully verified using the"
      - "An \"exp\" claim MUST NOT be more than 24 hours from the"
      - "An application server that needs to replace its signing key needs to request the creation of a new subscription"
---

A website can send notifications to people who are not on it, if they have agreed. Chrome, Firefox and Apple each run their own push service.[^1][^6] Your server sends an encrypted message to the address the browser gave you, and the browser wakes your [service worker](doc:concepts/mobile/service-worker) to show it.[^8][^9]

## What each platform demands

| Platform | Condition |
|---|---|
| iPhone and iPad | iOS 16.4 or later, and only after the user has [added the site to the Home Screen](doc:concepts/mobile/install-prompt#iphone-ipad-and-mac). The request must follow a tap[^1] |
| Safari on a Mac | macOS Ventura or later.[^11] `userVisibleOnly: true` when subscribing[^2] |
| Chrome and Edge | `userVisibleOnly: true` when subscribing, or it fails[^3] |
| Firefox | The request must follow a click or tap, since version 72[^3] |

Apple needs no developer account. If your server's outgoing traffic is restricted, allow `*.push.apple.com`.[^1]

So a "Get notifications" button in Safari on an iPhone leads nowhere until the site is on the Home Screen.[^11] Check `"PushManager" in window` and show the install instructions instead when it is missing.

## Ask once, at the right moment

If someone clicks Block, your site cannot ask again. They would have to find the setting themselves.[^4] So do not prompt when the page loads. Offer it where the benefit is plain, such as "Tell me when this ships" after an order. Show your own question first and the browser's only after a yes.[^4]

```js
document.querySelector("#notify").addEventListener("click", async () => {
  const permission = await Notification.requestPermission();
  if (permission !== "granted") return;
  const registration = await navigator.serviceWorker.ready;
  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: "YOUR_VAPID_PUBLIC_KEY"
  });
  await fetch("/api/push-subscriptions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(subscription)
  });
});
```

This was not run against a live push service. The address `/api/push-subscriptions` stands for your own.

## How subscribers disappear

- **Chrome withdraws permission** from sites that send many notifications which hardly anyone opens. Installed web apps are exempt. Google announced this in October 2025 and said that fewer than 1% of notifications get any response.[^5]
- **Safari cancels the subscription** if a push arrives and your code shows no notification, for whatever reason. Its tracking prevention can also remove the service worker of a site that has not been visited for a while, which makes the subscription useless.[^2]

On each visit, compare the stored subscription with `registration.pushManager.getSubscription()`. Expect the list to shrink, and count the people reached rather than the people who ever signed up.

## Find out why a message did not arrive

Start with the status code the push service returned to your server.[^6]

| Code | Meaning and action |
|---|---|
| 201 | Accepted. If nothing appeared, look at the device or your service worker |
| 400 | A header is missing or malformed, for example `TTL`[^7] |
| 401 or 403 | The VAPID token is missing or invalid: signed with a different key from the one used to subscribe, expired, or valid for more than 24 hours[^12] |
| 404 or 410 | The subscription is gone. Delete it. Mozilla's service also answers 404 when the VAPID keys do not match, so if many fail at once, check the keys before you delete anyone |
| 413 | Message too large. Services need only accept 4,096 bytes, which leaves 3,993 for your text after encryption[^8] |
| 429 | Too many requests. Wait as long as `Retry-After` says |

Changing the VAPID keys breaks every existing subscription,[^12] so store them as carefully as a password.

`TTL` is the longest time, in seconds, that the service holds a message for a device that is off. It may hold it for less. With 0, a device that cannot be reached never gets it.[^7] Pick the time after which the news would be useless.

Chrome on a computer receives nothing while it is fully closed.[^9] Notifications can also be switched off for the browser in the operating system, or held back by a focus mode, and your server sees none of that.

## Push without a service worker

Declarative Web Push sends the notification as JSON in a standard form, and the browser shows it without running your code. This removes both of the Safari problems above.[^2] Apple introduced it with iOS 18.4,[^2] and Firefox 162 accepts it too.[^10] In browsers without support, the same message goes to your service worker, which has to read the format and show the notification.[^2] It is worth using for new projects, with the service worker kept as the fallback.
