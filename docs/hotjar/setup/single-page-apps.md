---
title: Single-page apps
summary: Hotjar follows URL changes in single-page apps by itself; switch to manual tracking with hj('stateChange', path) when routes change without the address changing.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.hotjar.com/hc/en-us/articles/36820006944657
  - https://help.hotjar.com/hc/en-us/articles/36820006120721
  - https://github.com/hotjar/hotjar-js
order: 6
---

Hotjar watches the address bar, so most single-page apps need no extra work. The setting is in the site's settings under **Session targeting & tracking → Tracking URL Changes**, and it has three choices:

| Choice | Counts as a new page | Use when |
|---|---|---|
| Automatically, excluding fragments (default) | `/a` → `/b`, not `#a` → `#b` | Routes change the path |
| Automatically, including fragments | Also `#a` → `#b` | Routes live after `#` |
| Manually | Only what you send, plus full page loads | Routes do not change the address at all |

## Manual tracking

Call `stateChange` from your router each time the view changes. The value can be a relative path or a full URL and should be unique per view, because heatmaps and URL targeting use it as the page address.

```js
router.afterEach((to) => {
  hj('stateChange', to.fullPath);
});
```

`router.afterEach` stands for whatever hook your router offers after navigation; the example has not been run against Hotjar. With the npm package the call is `Hotjar.stateChange(path)`.

## Targeting in single-page apps

- Events used for targeting must be sent again on every route where they should apply.
- [User attributes](doc:hotjar/setup/user-attributes) last for the session, so one `identify` call is enough for targeting, though Hotjar asks for a call after each route change to keep values current.
- With automatic URL tracking, target surveys and recordings by URL rather than by events or attributes, or switch to manual tracking.
