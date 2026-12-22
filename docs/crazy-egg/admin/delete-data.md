---
title: Delete data
summary: Delete heatmap reports, recordings and A/B tests from their gear menus, recordings in bulk by starting page, or the whole account after canceling; nothing can be recovered, so export first; recordings export only as JSON, on Pro, Enterprise or an add-on.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.crazyegg.com/knowledge-base/deleting-snapshots-or-recordings-or-a-b-tests/
    quotes:
      - "Once you delete an item, you can not recover it."
      - "Click on the gear symbol to the far right of the Heatmap you want to delete."
      - "A confirmation dialog will appear; click on Yes, Delete Permanently."
      - "Place a checkmark beside the starting page thumbnail to select all recordings that start on that page."
      - "Click on the pencil icon and watch the trash can appear."
      - "type the ‘DELETE’ text and click on Delete folder"
  - url: https://support.crazyegg.com/knowledge-base/delete-crazy-egg-data/
    quotes:
      - "The only Crazy Egg data that you can export is Snapshots."
      - "To delete your Crazy Egg account and data, first cancel your subscription."
      - "Click on My Account on the bottom left-hand side and choose Manage Account."
      - "you will be able to click Delete Crazy Egg account"
  - url: https://support.crazyegg.com/knowledge-base/cancel-crazy-egg-subscription/
    quotes:
      - "You will have full access to your results in your dashboard until the end of the billing period."
      - "After that, you will need to reactivate your account to access your data."
      - "If you are on trial, your trial will end immediately."
  - url: https://www.crazyegg.com/opt-out
    quotes:
      - "We will also permanently delete all of your data from our systems within 28 days."
      - "you will need to ask those sites to delete any data they may have collected about you"
  - url: https://www.crazyegg.com/privacy
    quotes:
      - "Crazy Egg will comply with such instructions to delete Client Visitor Information as soon as reasonably practicable and within a maximum period of 180 days"
  - url: https://support.crazyegg.com/knowledge-base/visitor-identifier/
    quotes:
      - "On the recordings dashboard, you can filter recordings by the identifier."
  - url: https://support.crazyegg.com/knowledge-base/crazy-egg-privacy-data-practices/
    quotes:
      - "If you have further questions, please email privacy@crazyegg.com."
  - url: https://support.crazyegg.com/knowledge-base/exporting-a-single-snapshot-from-your-dashboard/
    quotes:
      - "Select Export this Heatmap."
  - url: https://support.crazyegg.com/knowledge-base/team-member-permissions/
    quotes:
      - "They can also view and delete Recordings."
      - "Read-Only members can only view Snapshots, Recordings, and A/B Tests."
  - url: https://www.crazyegg.com/blog/export-ai-heatmaps-recordings/
    quotes:
      - "Alongside the “Events” section, you will see a button for “📥 Export as JSON”."
  - url: https://www.crazyegg.com/blog/bulk-ai-export-website-data/
    quotes:
      - "AI Exports are available on all Pro and Enterprise plans, as well as for users who’ve purchased the AI Export Add-on."
      - "AI Export button on the left sidebar menu in Crazy Egg"
order: 4
---

Nothing you delete can be recovered. These work from the dashboards:[^1]

| To delete | How |
|---|---|
| One heatmap report, recording or A/B test | Gear icon at the far right → delete → **Yes, Delete Permanently** |
| All recordings that start on one page | Tick the box by the starting page's thumbnail → **Trash Can** at the bottom → **Yes, delete these recordings** |
| A folder | Choose it under **All Folders** → pencil → trash can → type `DELETE` → **Delete folder** |

Admins and Members can delete recordings; [Read-Only users](doc:crazy-egg/admin/roles) cannot.[^9]

## Export first

- **Heatmap reports:** gear icon → **Export this Heatmap**.[^8]
- **Recordings:** open one in the player and click **Export as JSON** beside **Events** in the right sidebar.[^10] This gives you data for an AI tool, not a video. **AI Export** in the left menu does many at once. Both belong to the AI export feature, which comes with Pro and Enterprise and is an add-on for other plans.[^11]

A help article still says that only heatmap reports can be exported.[^2]

## The whole account

1. Export what you want to keep.
2. Cancel the subscription. You can still see results until the end of the billing period, then only by reactivating the account. A trial ends at once.[^3]
3. Open **My Account → Manage Account**, scroll to the bottom and click **Delete account**.
4. Type `DELETE` in capitals and click **Delete Crazy Egg account**.[^2]

Canceling is not deletion: the data is there again if you reactivate.[^3] After an account is deleted, Crazy Egg says the data is gone from its systems within 28 days.[^4]

## One visitor's data

Crazy Egg sends visitors who want their data deleted to the site that collected it,[^4] so the request will come to you. We found no tool for erasing one person. If you tagged recordings with [`CE2.identify`](doc:crazy-egg/setup/recordings#tag-a-recording-with-your-user-id), filter by that ID[^6] and delete what comes up. Without an ID there is no documented way to tell which recordings are theirs.

For anything you cannot remove yourself, write to privacy@crazyegg.com.[^7] The privacy policy allows Crazy Egg up to 180 days to carry out a deletion instruction from a customer,[^5] so check that against your own deadline and ask early.
