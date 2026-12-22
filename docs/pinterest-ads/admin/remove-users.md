---
title: Remove a user
summary: In Business Manager open Employees, click the person, then Edit details → Remove employee; end a partnership from the Partners tab.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.pinterest.com/en/business/article/business-manager-access-roles-and-permissions
    quotes:
      - 'only they can add and remove employees & partners and grant ad account permissions'
      - 'Click the Edit details dropdown and select Remove employee.'
      - 'icon to the right of the asset (ad account, catalog or profile) you want to remove'
      - 'In the Profile tab, click Revoke access.'
      - 'Remove a partnership: click on the Partners tab, find the partner'
  - url: https://raw.githubusercontent.com/pinterest/api-description/main/v5/openapi.yaml
    quotes:
      - 'must either be the Owner of the specified ad account, or have one of the necessary roles granted to them'
      - 'the token can be used across multiple ad accounts under an user ID'
  - url: https://help.pinterest.com/en/business/article/getting-started-with-the-conversions-api
    quotes:
      - 'Select Set Up API page from the left hand navigation.'
      - 'Click the Generate new token button.'
order: 3
---

You must be the account owner or a Manager.[^1]

1. Open [[fact:pinterest-ads#business_manager_path]] and click **Employees**.[^1]
2. Click the person.
3. Choose **Edit details → Remove employee**.[^1]

To take away one asset only, open its subtab (ad account, catalog or profile) and click **–** beside the asset.[^1]

## Partners

Click **Partners**, find the partner and click **–** beside it to end the partnership. To remove profile access only, use **Revoke access** on the **Profile** tab.[^1]

## Check the Conversions API token first

A Conversions API token belongs to a user. That user must be the ad account's owner or hold a suitable role on it, and one token can work across several ad accounts.[^2] So removing the person who generated the token may stop your server events. Before you remove them:

1. Have someone who is staying generate a token in [[fact:pinterest-ads#conversions_path]] → **Set up API → Generate new token**.[^3]
2. Put it on your server and [send a test event](doc:pinterest-ads/setup/server-side#test).
3. Then remove the person.

The guides we read do not say whether generating a new token cancels the old one. If someone leaves on bad terms, do not assume it does; ask Pinterest support.
