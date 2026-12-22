---
title: Delete data
summary: Any team member can delete session recordings, visitors can delete their own data through Lucky Orange's privacy page, and the Account Owner can delete a whole site; after you cancel, data may go within 30 days.
status: proven
checked: 2026-12-22
sources:
  - url: https://help-preview.luckyorange.com/article/282-how-to-use-roles-and-permissions
    quotes:
      - "Delete Session Recordings x x x x"
      - "Visitors: Includes searching for, viewing and deleting Session Recordings"
  - url: https://developers.luckyorange.com/libraries/browser/privacy-tools
    quotes:
      - "This tool makes it very easy for visitors to see what data has been collected during their visits, allows deletion of that data, and explains how to opt out of tracking completely across all websites using Lucky Orange."
      - "Using this tool requires passing a visitor's unique ID as a URL parameter"
      - "https://privacy.luckyorange.com/visitor/{VISITOR-ID}"
      - "window.open(LO.privacy.getInfoLink())"
  - url: https://help-preview.luckyorange.com/article/422-how-do-my-visitors-opt-out-of-being-tracked
    quotes:
      - "What data was collected about them, including sessions, conversations and surveys"
  - url: https://help-preview.luckyorange.com/article/269-how-to-delete-a-site
    quotes:
      - "At this time, only the Account Owner can remove a site."
      - "all of the data will be removed and can’t be recovered. This includes chat logs, dynamic heatmaps, session recordings, and survey results."
      - "Click the See Details button next to the site you want to delete"
      - "Click the white Delete Site button at the bottom of the drawer."
      - "click the red Delete button"
  - url: https://developers.luckyorange.com/libraries/browser/cookies-storage
    quotes:
      - "Identifies the visitor using a unique ID. Related sessions, events, and conversations are linked to a single visitor using this ID."
  - url: https://www.luckyorange.com/legal/terms-of-service
    quotes:
      - "no more than thirty (30) days from the date of notice"
      - "regardless of their selected data retention period during the time in which they received the Services"
      - "Lucky Orange may forever delete all of your Customer Data"
      - "You must remove all Lucky Orange scripts and materials from your website within thirty (30) days of termination."
  - url: https://help-preview.luckyorange.com/article/297-how-to-cancel-your-plan
    quotes:
      - "Regardless of when you cancel, you can access your Lucky Orange account at any time through the end of the billing cycle."
      - "Removing the tracking code from your site only cancels plans created in Shopify."
order: 5
---

| To delete | Who | How |
|---|---|---|
| Session recordings | Any role[^1] | In **Visitors** |
| One visitor's data | The visitor[^2] | Lucky Orange's privacy page |
| A whole site | Account Owner[^4] | **Settings → Sites → See Details → Delete Site**, then **Delete** |

Deleting a site removes its chat logs, heatmaps, recordings and survey results for good.[^4] Export what you need first.

## Requests from visitors

Each visitor has a page at `privacy.luckyorange.com/visitor/{VISITOR-ID}` that shows the sessions, chats and survey answers held about them[^3] and lets them delete the data.[^2] The address contains the visitor's ID, so the simplest way is to build the link in their own browser. `LO.privacy.getInfoLink()` does that:[^2]

```html
<button id="privacy-button">Manage my data</button>
<script>
  window.LOQ = window.LOQ || [];
  window.LOQ.push(['ready', function (LO) {
    document.getElementById('privacy-button').addEventListener('click', function () {
      window.open(LO.privacy.getInfoLink());
    });
  }]);
</script>
```

Adapted from the developer guide; not run against a live site.

The ID comes from a cookie,[^5] so the link covers one browser. Someone who used a phone and a laptop has an ID on each. [Identifying visitors](doc:lucky-orange/setup/user-id) joins their behavior in one profile, but the documentation does not say whether the privacy page then covers both. For a request that arrives by email, we found no documented way for a site owner to delete everything about one person; ask support.

## When you cancel

Canceling overrides the storage you paid for. The terms allow Lucky Orange to delete everything 30 days after you give notice, even on a 365-day storage plan. They also require you to take the script off your site within 30 days.[^6] The help center says you keep access until the billing cycle ends.[^7] On an annual plan that can be months later than the 30 days, so export what you need before you cancel. Removing the script does not cancel a plan, unless it was bought through Shopify.[^7]

While you stay subscribed, data expires at the end of your [storage period](doc:lucky-orange/reference/limits#retention).
