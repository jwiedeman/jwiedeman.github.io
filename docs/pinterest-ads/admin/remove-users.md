---
title: Remove a user
summary: In Business Manager open Employees, click the person, then Edit details → Remove employee; remove partners from the Partners tab.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.pinterest.com/en/business/article/business-manager-access-roles-and-permissions
  - https://help.pinterest.com/en/business/article/getting-started-with-the-conversions-api
order: 3
---

You must be the account owner or a Manager.

1. Open [[fact:pinterest-ads#business_manager_path]] and click **Employees**.
2. Click the person.
3. Choose **Edit details → Remove employee**.

To take away one asset only, open the subtab for it (ad account, catalog or profile) and click **–** beside the asset.

## Partners

Click **Partners**, find the partner and click **–** beside it to end the partnership. To remove profile access only, use **Revoke access** on the **Profile** tab.

## When someone leaves

1. Make sure another Manager remains.
2. Remove them.
3. If they could see a Conversions API token, generate a new one in [[fact:pinterest-ads#conversions_path]] under **Set up API**, update your server, and retire the old one.
