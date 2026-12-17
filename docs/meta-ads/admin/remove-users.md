---
title: Remove a user
summary: In Meta Business Suite open Settings → People, click the person and click Remove; this ends their access to the portfolio and every asset in it. You need full control.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/remove-people-from-your-business-portfolio-in-meta-business-suite
  - https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/change-a-persons-permissions-for-a-business-portfolio-or-business-asset-in-meta-business-suite
order: 4
---

1. Open [[fact:meta-ads#people_path]].
2. Click the person's name.
3. Click **Remove** and confirm.

Their access to the portfolio and to every asset they had through it ends. If the portfolio requires a second approval, another person with full control approves it under **Requests**.

To take away one asset only, click **Manage** beside that asset on the person's page and choose **Remove access**.

## Access that lives elsewhere

Removing someone from the portfolio does not touch access granted outside it:

- An ad account not owned by the portfolio: remove them in Ads Manager's account settings.
- A Page managed on Facebook directly: remove them from the Page's access settings.
- A partner's staff: remove the partner business, or ask the partner to remove the person.
- Access tokens: a Conversions API token belongs to a system user, not to the person who created it, so it keeps working. Generate a new one if they had a copy.

## When someone leaves

1. Make sure at least one other person has full control.
2. Remove them from the portfolio.
3. Rotate tokens they could have seen.
4. Check partners and ad accounts outside the portfolio.
