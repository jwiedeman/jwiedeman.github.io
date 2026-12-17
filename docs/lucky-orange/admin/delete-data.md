---
title: Delete data
summary: Any team member can delete session recordings, visitors can delete their own data through Lucky Orange's privacy portal, and the Account Owner can delete a whole site and everything in it.
status: reviewed
checked: 2026-12-16
sources:
  - https://help-preview.luckyorange.com/article/282-how-to-use-roles-and-permissions
  - https://developers.luckyorange.com/libraries/browser/privacy-tools
  - https://help-preview.luckyorange.com/article/422-how-do-my-visitors-opt-out-of-being-tracked
  - https://help-preview.luckyorange.com/article/269-how-to-delete-a-site
  - https://help-preview.luckyorange.com/article/437-data-storage-retention-faq
order: 5
---

| To delete | Who | How |
|---|---|---|
| Session recordings | Any role | From the visitors and recordings views |
| One visitor's data | The visitor | Lucky Orange's privacy portal |
| A whole site | Account Owner | **Settings → Sites → See Details → Delete Site**, then confirm **Delete** |

Deleting a site removes its chat logs, heatmaps, recordings and survey results permanently. Export anything you need first.

## Requests from visitors

Lucky Orange gives each visitor a self-service page at `privacy.luckyorange.com/visitor/{VISITOR-ID}` showing their sessions, chats and survey answers, with options to delete them and to opt out of Lucky Orange on every site. Link to it from your privacy page with `LO.privacy.getInfoLink()`, which builds the URL for the current visitor:

```js
window.LOQ = window.LOQ || [];
window.LOQ.push(['ready', function (LO) {
  document.getElementById('privacy-button').addEventListener('click', function () {
    window.open(LO.privacy.getInfoLink());
  });
}]);
```

Not run against a live site; the button ID is an example. The link carries the visitor ID from that browser's cookie, so it covers that browser's visitor profile. For other requests, we did not find a documented owner-side tool to delete one visitor's data; contact Lucky Orange support.

Otherwise data expires at the end of your plan's [storage period](doc:lucky-orange/reference/limits#retention).
