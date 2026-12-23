---
title: Single-page apps
summary: In its automatic modes Hotjar follows URL changes in single-page apps by itself; switch to manual tracking with hj('stateChange', path) when routes change without the address changing.
status: proven
checked: 2026-12-22
sources:
  - url: https://script.hotjar.com/modules.3b00393d397cfe9dd0bd.js
    quotes:
      - 'e=hj.settings.state_change_listen_mode),hj.locationListener.setMode(e)'
      - '"automatic_with_fragments"===Pe?xe=setInterval('
      - 'hj.currentUrl&&hj.currentUrl.split("#")[0]!=e&&hj._init.reinit(e)}),199)'
      - 't=hj.url.getUrlFromString(e[0])),hj.log.debug(''Changing state to URL "'''
      - "hj.currentUrl&&hj.currentUrl!=t&&hj._init.reinit(t)},t.tagRecording"
      - 'doMatch(g.url.rules,t)'
      - 'localStorage:{USER_ATTRIBUTES:new l({key:"_hjUserAttributes"})}'
      - 'i.f_.now()-t>18e5'
      - 'hj._init.reinit(window.location.href,!0)'
      - 'n&&(I.t.items.HAS_CACHED_USER_ATTRIBUTES.clear(),I.t.localStorage.USER_ATTRIBUTES.clear()'
  - url: https://raw.githubusercontent.com/hotjar/hotjar-js/main/README.md
    quotes:
      - "you might need to manually instruct Hotjar when a route change has happened"
      - "Hotjar.stateChange(newPage);"
order: 6
---

In its automatic modes Hotjar checks the address about five times a second, so most single-page apps need no extra work. A setting on the site chooses between three modes:[^1]

| Mode in the script | Counts as a new page | Use when |
|---|---|---|
| `automatic` | `/a` → `/b`, or a new query string, but not `#a` → `#b` | Routes change the path |
| `automatic_with_fragments` | Also `#a` → `#b` | Routes live after `#` |
| `manual` | Only what you send, plus full page loads | Routes do not change the address |

To see which one a site uses, open `https://static.hotjar.com/c/hotjar-1234567.js?sv=6` with your own site ID and look for `state_change_listen_mode`.

In automatic mode a changed query string counts as a new page. If filters or search boxes rewrite the query as people type, use manual tracking, or one visit turns into many page views.

## Manual tracking

Call `stateChange` from your router each time the view changes.[^2] The value can be a relative path or a full URL. Hotjar uses it as the page address for URL targeting, and ignores a call that repeats the current address, so make it unique per view.[^1]

```js
router.afterEach((to) => {
  hj('stateChange', to.fullPath);
});
```

`router.afterEach` stands for whatever hook your router offers after navigation; the example has not been run against Hotjar. With the npm package the call is `Hotjar.stateChange(path)`.[^2]

[User attributes](doc:hotjar/setup/user-attributes) are kept in local storage, so they survive a route change. They do not survive a tab left idle: after 30 minutes without activity on a recorded page, the script starts a new session and clears them.[^1] Call `identify` on each route change rather than once at startup.
