---
title: User attributes
summary: hj('identify', userId, {...}) ties sessions and survey answers to your own user ID and attributes, which you can then filter, target, look up and delete by.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.hotjar.com/hc/en-us/articles/36820006120721
  - https://help.hotjar.com/hc/en-us/articles/36819991007505
  - https://help.hotjar.com/hc/en-us/articles/36819964544913
order: 5
---

The Identify API attaches your own user ID, and facts about the user, to their Hotjar sessions. You can then filter recordings ("customers who spent over 500"), target surveys, and find or delete everything about one person.

```js
hj('identify', 'USER_ID', {
  plan: 'pro',
  total_spend: 500,
  first_purchase: '2026-06-20T00:00:00Z'
});
```

This sample follows Hotjar's reference and was not run against a live site. `USER_ID` is your database ID for the user. Pass `null` if the visitor is not logged in; the attributes then attach to Hotjar's own random ID for that browser.

## Rules

| Item | Rule |
|---|---|
| Attributes per site | 100 names |
| Attribute name | 50 characters |
| Text value | 200 characters, case-insensitive |
| Number value | Integer or decimal within JavaScript's safe-integer range |
| Date value | ISO 8601 string, for example from `toISOString()` |
| Email | Only in the reserved key `email`. Any other text attribute containing an email is rejected |

Each call replaces the previous values. A recording keeps the values that were current when the session ended.

## Choosing the user ID

Use a value that never changes and contains nothing personal, such as an internal numeric ID. Hotjar treats a new ID as a new person, so an email address as the ID breaks when the user changes it. When a visitor is identified, their earlier anonymous sessions in that browser join the same user.

Never send personal data with a `null` ID. Without an ID you cannot look the person up, so Hotjar cannot find or delete that data short of deleting the whole site.

## When to call it

Call it on every page load, after each route change in a single-page app, and whenever a value changes. Hotjar skips the network request when nothing has changed. If a survey uses both attributes and an [event](doc:hotjar/setup/track-events), call `identify` first.

## Turn it on or off

The feature is on by default on plans that include it. **Settings → User Attributes** shows what has arrived per site and has a **Disable User Attributes** button, which blocks further calls. Deleting an attribute there hides it at once, but the name cannot be reused for 7 days, and it reappears if your code keeps sending it.

Attributes for identified users are deleted after 365 days without a visit; for unidentified users, after 3 months.

## Check it

Open the page with `?hjDebug=1`. `COMMAND: Processing command: identify` means it arrived. `USERATTRIBUTES: No recording in progress. Not sending.` means this session was not sampled, so nothing was stored.
