---
title: Remove a user
summary: Remove people under Account Users in Account Settings, then replace the Conversion API token and any scheduled email reports they relied on.
status: proven
checked: 2026-12-22
sources:
  - url: https://newage.agency/en/blog/quora-ads/amp/
    quotes:
      - "Users can be added or removed manually through Account Settings → Account Users"
      - "All users added to an advertising account receive the same User role, which effectively grants full account access"
  - url: https://business.quora.com/advertising/setup-guide
    quotes:
      - "In the Conversion API tab of Ads Manager, select Generate Token"
  - url: https://business.quora.com/resources/quora-ads-manager-explained
    quotes:
      - "recurring or one-time reports that can be sent to any verified user on your Ads Manager"
order: 3
---

Open [[fact:quora-ads#users_path]] and remove the person there.[^1]

## Before you remove someone

- **Do not remove the last of your own people.** All users have the same full access,[^1] so if only an agency's users remain, your company depends on them to get back in.
- **Replace the Conversion API token** if they could have copied it. Generate a new one on the **Conversion API** tab[^2] and update your server. The public pages we could read do not say whether the old token stops working, so ask Quora support if the token may have leaked.
- **Check scheduled email reports.** Reports go to verified users of the account,[^3] so a report someone else depends on may need a new recipient.
