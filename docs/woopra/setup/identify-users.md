---
title: Identify people
summary: Pass id or email to woopra.identify, then call track or push. Woopra matches profiles by id, then email, then cookie, and a wrong merge cannot be undone.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.woopra.com/reference/woopraidentify
    quotes:
      - "Calling identify() does not send anything to Woopra, in order to send the properties and identify the visitor, you need to call track() after you identify()"
      - "you may call woopra.push() to send a call strictly with identifying information"
      - "All visitor properties should be lowercase"
      - "avatar – is a URL link to a visitor avatar"
      - "But you can define any attribute you like"
  - url: https://docs.woopra.com/docs/unique-identifiers-and-profile-merging
    quotes:
      - "Browser cookie --The Lowest order id. Any Custom Identifiers ... Email Address ID (cv_id, external database id)"
      - "If you want to add your own identifiers to be used for merging or to adjust the hierarchy, please reach out"
      - "Woopra maps profiles using the identifier with the highest priority that exists in both the incoming data and the existing profile."
      - "since the ID does not match, the new data will not merge with profile 1 and will become a new profile"
      - "Woopra will take the value of the newer data"
      - "User events will not be overwritten"
      - "it will only merge with the most recent profile in the database"
      - "Woopra recommends identifying individuals by email as a best practice."
      - "This will allow for better tracking through our various integrations as well."
      - "You can hash the email as well and pass it as an id."
      - "If most of your events are tracked with email, email should have higher priority in the ID hierarchy"
  - url: https://docs.woopra.com/docs/profile-id-system
    quotes:
      - "a tracked event with either one of these IDs--whether or not the other ID is present--will go to this profile"
      - "This can be a very complex process and it is not really reversible."
      - "enterprise users can define custom unique identifiers as well"
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/src/tracker.js
    quotes:
      - "Woopra.docCookies.removeItem( this.config(KEY_COOKIE_NAME), this.config(KEY_COOKIE_PATH), this.config(KEY_COOKIE_DOMAIN) ); this.cookie = null; this._setupCookie();"
      - "// Load custom visitor params from url this.getVisitorUrlData();"
      - "Woopra.getCustomData.call(this, this.identify, 'wv_');"
  - url: https://docs.woopra.com/reference/the-javascript-snippet
    quotes:
      - "i=[\"call\",\"cancelAction\",\"config\",\"identify\",\"push\",\"track\",\"trackClick\",\"trackForm\",\"update\",\"visit\"]"
  - url: https://docs.woopra.com/docs/campaign-tracking
    quotes:
      - "you should use the wv_ prefixed attribute"
      - "identify them, and merge their new profile with their old previous visits if they ever had any"
      - "If you’re sharing links through private channels like emails"
  - url: https://docs.woopra.com/docs/data-loader-overview
    quotes:
      - "we cannot un-merge profiles"
order: 2
---

```js
woopra.identify({
  id: 'user-48213',
  email: 'jane@example.com',
  name: 'Jane Kim',
  company: 'Initech'
}).push();
```

`identify` only stores the values in the page. They go out with the next `track()`, or at once with `push()`.[^1] Call it after signup and login, and when a value changes.

`id`, `email`, `name`, `company` and `avatar` are shown specially on profiles. Any other key becomes a user property. Keep names in lowercase.[^1]

## How profiles are matched

Identifiers have an order, from lowest to highest: browser cookie, custom identifiers, email, `id`.[^2] Custom ones need Enterprise.[^3]

When one request carries two identifiers, Woopra records that they belong to the same person. From then on, either one leads to that profile, and if each had its own profile, the two are merged. The merge is "not really reversible".[^3] The rules:[^2]

- The highest identifier that both sides have decides. If the `id` values differ, there is no merge, even when the email matches.
- If several profiles match, only the most recently active one gets the data.
- The newer value of a property wins. Events are always kept.

## Choose one identifier and use it everywhere

Woopra recommends email, partly because its integrations match on it.[^2] The drawback is that people change their address. If your site sends `id` and your other tools send only email, one person can end up on several profiles. Send both from your site, so that Woopra learns the pair. If most of your events carry only email, ask Woopra to rank it above `id`.[^2]

If you do not want to send the address, send a hash of it as `id`.[^2] Events from tools that send the plain address will then not match.

## Mistakes that merge strangers

Woopra cannot separate profiles again,[^7] so test these before launch.

- **A placeholder such as `id: 'guest'`.** Everyone who sends it goes to one profile.
- **Logout on a shared computer.** The cookie outlives the login, so the next person's browsing joins the last person's profile. The tracker has a `reset()` method that issues a new cookie.[^4] Woopra's help does not mention it, and the snippet does not queue it,[^5] so it exists only once the tracker has loaded. It also leaves the identified user in memory: in our test of the live tracker, the next event carried the new cookie and the old `id` together, which ties them again. Call `woopra.reset()` at logout and then load a new page. In a single-page app, a change of screen is not enough.
- **Personal links that get forwarded.** Woopra reads any address parameter starting with `wv_` as a user property, so a newsletter link with `wv_email` identifies whoever opens it.[^6] The tracker reads it on every request,[^4] and in our test it replaced the email the page itself had passed to `identify`. If the reader forwards the mail, the colleague is merged into the reader's profile. Anyone can also type such an address by hand, so do not let triggers give access or discounts on the strength of an email.

The first sample follows Woopra's reference. We have not run it against a real project.
