---
title: Identify visitors
summary: LO.visitor.identify(id, {name, email, ...}) ties Lucky Orange's anonymous visitor profile to your own user ID and data; from a server, pass the browser's visitor ID too or you may create a second profile.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.luckyorange.com/libraries/browser
    quotes:
      - "an anonymous name will be given (Ex. Blue Apple)"
      - "You can pass in a custom user ID and any arbitrary profile data. This data can then be used as filters throughout the app."
      - "These include name, email, and phone and can optionally be included in the meta object."
      - "The name passed in must be a string"
      - "LO.visitor.identify('test-user-123', { email: 'test@example.com', name: 'Test Name' })"
      - "LO.$internal.ready('visitor').then(function() {"
  - url: https://registry.npmjs.org/@luckyorange/server
    quotes:
      - "Official library for sending data to Lucky Orange from a Node.js server environment."
      - "the same user's behavior will be combined into one profile"
      - "If you skip this step, an entirely new visitor will be created unless the browser has already called"
      - "{ visitorId: 'visitor-id-from-browser' }"
      - "LO.visitor.getVisitorId()"
      - '"1.1.4":"2026-01-15T22:29:55.499Z"'
  - url: https://help-preview.luckyorange.com/article/463-moving-from-classic-what-s-new-in-lucky-orange
    quotes:
      - "The Visitor Profile allows you to see all of the sessions from a specific visitor in one place."
      - "you'll also see past chats with the visitor. You can leave notes on the visitor profile, too."
  - url: https://help-preview.luckyorange.com/article/362-how-to-pass-in-custom-user-data
    quotes:
      - "Save the saved segment to use to trigger for Surveys, Announcements and Chat Invites"
  - url: https://developers.luckyorange.com/libraries/node
    quotes:
      - "you can send a context object. This allows the event to be associated with a particular user that you have identified or a session created by the Lucky Orange browser library"
      - "luckyorange.visitors.identify('test-user-123', { email: 'test@example.com' })"
order: 6
---

Each new visitor gets a profile with an invented name such as "Blue Apple". Call `identify()` to attach your own user ID and details:[^1]

```js
window.LOQ = window.LOQ || [];
window.LOQ.push(['ready', function (LO) {
  LO.$internal.ready('visitor').then(function () {
    LO.visitor.identify('USER_ID', {
      name: 'Display Name',
      email: 'person@example.com',
      plan: 'pro'
    });
  });
}]);
```

`USER_ID` and the values are placeholders. The sample follows the developer guide and was not run against a live site.

`name`, `email` and `phone` fill the matching fields of the profile, and `name` must be a string. Any other key is stored as custom data. You can filter by it[^1] and use it in segments that trigger surveys, announcements and chat invites.[^4] The profile gathers all of the visitor's sessions, chats and notes.[^3]

Use an internal ID rather than an email address if you can, and send only what your privacy notice covers. This is personal data you hand over on purpose, so the [masking rules](doc:lucky-orange/setup/masking) for page content will not catch it.

## From your server

The Node.js package `@luckyorange/server` identifies users and sends events from your backend. Version 1.1.4, from January 2026, was the latest when we checked.[^2]

```js
const LuckyOrange = require('@luckyorange/server');
const luckyorange = new LuckyOrange({ siteId: 'YOUR-SITE-ID' });

luckyorange.visitors.identify('USER_ID', { plan: 'pro' }, { visitorId: 'VISITOR_ID' });
luckyorange.events.track('Account Created', { acceptedTerms: true }, { userId: 'USER_ID' });
```

Not run against a live site. The third argument of `track()` ties the event to a user you have identified.[^5]

The `visitorId` is the part that is easy to miss. It is described in the package's readme but not in the developer guide. If the browser has not called `identify()` for that user and you leave it out, Lucky Orange creates a new visitor, and the person's recordings stay with the anonymous one. Read it in the browser with `LO.visitor.getVisitorId()` and send it to your server with the sign-up request. When both sides have identified the same ID, their data is combined in one profile.[^2]

Custom data code written for Classic should be rewritten; see [Moving old code](doc:lucky-orange/history/timeline#moving-old-code).
