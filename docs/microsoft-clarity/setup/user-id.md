---
title: Identify users
summary: clarity('identify', id, ...) attaches your own user ID to a session so you can find one person's sessions across devices; the ID is hashed in the browser, and you should call it on every page.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/identify-api
    quotes:
      - "by default, Clarity considers the sessions as two different users"
      - '"custom-id": Yes, "custom-session-id": No, "custom-page-id": No, "friendly-name": No'
      - "Promise <{ id: hash(custom-user-id), session, page, userHint }>"
      - "Clarity securely hashes the custom-id on the client before being sent to Clarity servers."
      - "When you filter on a specific Custom user ID, Clarity hashes the input and matches it against the data to retrieve the right sessions."
      - "this value is shown on the dashboard instead of the hashed value that is stored"
      - 'userHint: "Mo******************"'
      - "Use the relevant custom-page-id when calling the API for each website page."
  - url: https://unpkg.com/clarity-js@0.8.78/src/data/variable.ts
    quotes:
      - "log(Constant.SessionId, [sessionId]);"
      - "log(Constant.PageId, [pageId]);"
      - "input.substring(0,2) + scrub(input.substring(2)"
      - "userHint: userHint || redact(userId)"
      - "By default, hash custom userId using SHA256 algorithm on the client to preserve privacy"
  - url: https://unpkg.com/@microsoft/clarity@1.0.2/README.md
    quotes:
      - "the Identify API should be called for each page of the website even if you are not passing a custom-session-id or custom-page-id"
      - 'Clarity.identify("custom-id", "custom-session-id", "custom-page-id", "friendly-name");'
  - url: https://learn.microsoft.com/en-us/clarity/faq
    quotes:
      - "You need to delete the entire project to delete user's data."
  - url: https://unpkg.com/clarity-js@0.8.78/src/queue.ts
    quotes:
      - "(w[c].q = w[c].q || []).push(arguments);"
      - "Start queuing up calls while Clarity is inactive"
  - url: https://unpkg.com/clarity-js@0.8.78/src/core/scrub.ts
    quotes:
      - "value.replace(letterRegex, letter).replace(digitRegex, digit)"
  - url: https://unpkg.com/clarity-js@0.8.78/types/data.d.ts
    quotes:
      - "WordLength = 5"
order: 6
---

To identify a user in Microsoft Clarity, call `clarity('identify', 'USER_ID')` on every page.[^1][^3] If you are looking for the project ID that goes in the tag, it is under [Create a project](doc:microsoft-clarity/setup/install#1-create-a-project).

Clarity's own visitor ID is per browser, so one person on a phone and a laptop counts as two users. Sending your ID lets you see the journey across both.[^1]

```js
window.clarity('identify', 'USER_ID', 'SESSION_ID', 'PAGE_ID', 'Friendly name');
```

| Argument | Required[^1] | Meaning |
|---|---|---|
| `USER_ID` | Yes | Your ID for the person |
| `SESSION_ID` | No | Your ID for the session, if you have one |
| `PAGE_ID` | No | Your ID for the page or screen |
| friendly name | No | A label shown in Clarity in place of the hashed ID |

Microsoft's reference says the call returns a promise with the hashed ID and the other values.[^1] A call made before the library loads is only queued and returns nothing,[^5] so do not chain `.then()` to it. The sample uses placeholder values and was not run against a live project. With npm: `Clarity.identify(userId, sessionId, pageId, friendlyName)`.[^3]

## What is stored

The user ID is hashed in the browser, and the ID is stored only as that hash. When you filter by an ID, Clarity hashes what you type and matches it.[^1] The hash is plain SHA-256 with no secret added,[^2] so anyone who already has a list of email addresses could hash them and compare. Prefer an internal ID to an email address.

The other values are not hashed:[^2]

- **Session ID, page ID and friendly name** are sent as you write them. An email address or full name in the friendly name is what Clarity stores and displays.
- **Without a friendly name,** the library makes a hint from the user ID. For an ID of five characters or more, that is its first two characters, then an asterisk for each remaining letter and digit.[^2][^6][^7] Punctuation stays, so an email address keeps its `@` and dots.

## When to call it

On every page, once the visitor is known, even if you send only the user ID.[^3] In a single-page app, call it after each route change with the relevant page ID.

Identifying users does not make per-person deletion possible: that still means [deleting the whole project](doc:microsoft-clarity/admin/delete-data).[^4]
