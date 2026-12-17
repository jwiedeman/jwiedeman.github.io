---
title: Identify users
summary: clarity('identify', id, ...) attaches your own user ID to a session so you can find one person's sessions across devices; the ID is hashed in the browser, and you should call it on every page.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/identify-api
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-api
  - https://www.npmjs.com/package/@microsoft/clarity
order: 6
---

Clarity's own visitor ID is per browser, so one person on a phone and a laptop counts as two users. Sending your ID links them.

```js
window.clarity('identify', 'USER_ID', 'SESSION_ID', 'PAGE_ID', 'Friendly name');
```

| Argument | Required | Meaning |
|---|---|---|
| `USER_ID` | Yes | Your ID for the person |
| `SESSION_ID` | No | Your ID for the session, if you have one |
| `PAGE_ID` | No | Your ID for the page or screen |
| friendly name | No | A label shown in Clarity in place of the hashed ID |

The call returns a promise with the hashed ID and the other values. The sample is placeholder values from Microsoft's reference and was not run against a live project. With npm: `Clarity.identify(userId, sessionId, pageId, friendlyName)`.

## What is stored

The user ID is hashed in the browser before it is sent, and Clarity stores only the hash. When you search for an ID in the filters, Clarity hashes what you type and matches it. Without a friendly name the dashboard shows a partly hidden hint.

The friendly name is shown as you send it. If you send an email address or a full name there, that is what Clarity stores and displays. Prefer an internal ID for the user ID too, even though it is hashed.

## When to call it

On every page, after the visitor is known. Microsoft recommends this even if you send only the user ID. In a single-page app, call it after each route change with the relevant page ID.

Identifying users does not make per-person deletion possible. Clarity can only delete a whole project; see [Delete data](doc:microsoft-clarity/admin/delete-data).
