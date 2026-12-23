---
title: Identify people
summary: Call identify with one stable ID at signup and login, clear it at logout on shared computers, and use alias only in the few cases Kissmetrics names, because an alias cannot be undone.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.kissmetrics.io/reference/identify-main
    quotes:
      - "If the current person is 'anonymous', it also connects their 'anonymous' ID to the provided ID"
      - "Calling identify does not count as an \"event\"."
      - "clearIdentity clears the current person's identity and generates a new anonymous ID for their browser."
  - url: https://support.kissmetrics.io/docs/common-methods
    quotes:
      - "When a user successfully signs up"
      - "When a user successfully logs in"
      - "Ideally, you want it to be a strong identifier (such as an e-mail address)"
  - url: https://support.kissmetrics.io/docs/identities
    quotes:
      - "The generated ID is Base64 encoded"
      - "The function KM.i() will return the visitor's Kissmetrics ID"
      - "Calling alias is not reversible, and should be used with some caution"
      - "combining data from an external KM integration, server-side libraries, and/or our JavaScript library"
      - "You are identifying people by their email address, and they update their email address within your app."
      - "You change your tracking schema to identify people"
      - "The order you pass the two arguments does not matter."
      - "you will see two distinct users if the aliases have not been processed yet"
      - "it could be aliased immediately or up to 6 hours"
      - "The Identify call triggers aliasing"
  - url: https://support.kissmetrics.io/docs/multiple-people-on-the-same-browser
    quotes:
      - "it treats these as two separate people"
      - "any activity before you call identify for the second user will be attributed to the first user"
      - "If you call identify with a null value then Kissmetrics will reset the identity"
      - "It will not keep regenerating anonymous identities"
  - url: https://support.kissmetrics.io/docs/squished-identities-multiple-identities-aliased-together
    quotes:
      - "Identity Squishing is a general term"
      - "there's not a way to separate traffic recorded by different users"
      - "but ends up aliasing to the word 'email' instead"
      - "If you don't start tracking under a new product, all of your existing users will maintain their squished IDs"
      - "exclude lines that match a certain word or string"
      - "deleteKMCookies('mybadpattern', '.mydomain.com');"
      - "there are steps you can take to correct the data inaccuracies caused by Alias squishing"
  - url: https://scripts.kissmetrics.io/68e287cb2aee6731962a534de77239262a73deac.2.js
    quotes:
      - "Generated: 2025-09-22"
      - "anonymous Anonymous guest Guest undefined Undefined"
      - "match(/userid|login|username|email/i)"
      - "KM.sc(\"ni\",a);KM._i=a"
      - "KM.iif(d)&&!KM.gc(\"ni\")&&KM.identify(e)"
      - "if(KM._i||(KM._i=KM.gc(\"ni\"))||(KM._i=KM.gc(\"ai\")))return KM._i"
  - url: https://support.kissmetrics.io/docs/reusing-the-identities-set-by-the-javascript-library
    quotes:
      - "do NOT set the km_ai cookie yourself"
order: 3
---

Everything in Kissmetrics hangs on identity. Get it wrong and people are split in two or merged into one, and past data can be hard or impossible to repair.

## Identify at signup and login

```js
_kmq.push(['identify', 'user-48213']);
```

When the current browser is anonymous, this joins its anonymous ID to `user-48213`, so earlier visits and campaigns now belong to that person. It is not counted as an event.[^1] Kissmetrics recommends calling it after a successful signup and after every successful login.[^2]

Kissmetrics suggests an email address as the ID.[^2] It reads well in reports, but it breaks when someone changes address (you then need an `alias`) and it puts personal data in a cookie.[^6] A database ID avoids both; send the email as a property with `set`.

**Use one kind of ID everywhere.** `identify` joins only an anonymous browser to a name. If the browser already has a name, a second `identify` with a different one starts a different person.[^4] Identify by email at the newsletter form and by database ID at login, and that customer is two people unless you `alias` them.

`KM.i()` returns the current ID, named or anonymous. Call it inside a queued function so the library has loaded:[^3]

```js
_kmq.push(function () { console.log(KM.i()); });
```

## Forms can identify people too

A form tracked with `trackSubmit` or an Event Manager rule can call `identify` by itself. In the library copy we read (generated in September 2025), a tracked field whose name contains `email`, `username`, `userid` or `login` becomes the person's ID if they have none yet.[^6] The help center pages on form tracking do not mention it. If your IDs are database numbers, add the class `km_ignore` to such fields.

## Log out on shared computers

```js
_kmq.push(['clearIdentity']);   // or ['identify', null]
```

This forgets the named identity and starts a new anonymous one.[^1] Without it, a second person on the same browser is recorded as the first until they log in. A simple pattern is to call `identify` on every page with the logged-in user's ID, or `null` when nobody is logged in; repeating the `null` call does no harm.[^4]

## Alias, rarely

`alias` declares two IDs to be the same person, for good:

```js
_kmq.push(['alias', 'old@example.com', 'new@example.com']);
```

Kissmetrics names three cases for it: you combine the JavaScript library with a server library or integration that uses other IDs, someone changes the email you identify them by, or you switch from one kind of ID to another. The order of the two IDs does not matter.[^3]

Merges, including those made by `identify`, run in batches every six hours. Until then the two halves can appear as separate people.[^3]

## When everyone becomes one person

Kissmetrics calls this "squishing". There are two kinds, and only one can be repaired, in part.[^5]

- **Identify squishing:** code gives many visitors the same ID, usually a default such as `none` or a placeholder email. Fix the code, then clear the `km_ai`, `km_ni` and `km_abi` cookies in browsers holding the bad value; Kissmetrics publishes a function for it. The recorded data cannot be separated.
- **Alias squishing:** code aliases many people to one value, for example the word `'email'` instead of the variable `email`. Fix the code, move tracking to a new site with a new API key, export the old data, and reimport it without the bad alias lines. If you stay on the old site the merged IDs stay too. How much you can recover [depends on the export and import limits](doc:kissmetrics/admin/delete-data#events-or-properties).

The help center's own example of the first kind is the ID `anonymous`. The library copy we read now ignores `anonymous`, `guest`, `null` and `undefined`, and treats them as "nobody".[^6] It does not catch other placeholders, and we found no such check documented for the HTTP API.

## Never

- Identify with a shared or placeholder value.
- Set the `km_ai` cookie yourself.[^7]
- Put an identity in a public link with `kmi`. See [Cross-domain tracking](doc:kissmetrics/setup/cross-domain#keep-kmi-links-private).

The samples follow Kissmetrics' documentation; we have not run them.
