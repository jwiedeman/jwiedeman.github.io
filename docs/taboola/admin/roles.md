---
title: Accounts and access
summary: Realize has accounts and, above them, networks; Taboola publishes no list of user roles, and API access uses a client ID and secret from the API Keys page.
status: proven
checked: 2026-12-22
sources:
  - url: https://realize.com/help/en/articles/3878008-realize-account-organization
    quotes:
      - "Your account will be organized into three main layers: Account, Campaign, and Ads"
      - "Your account is associated with your unique email address, password, and your billing information"
      - "You can find your Account ID in the top left dashboard selector under the account name"
  - url: https://realize.com/help/en/articles/3878009-account-administration
    quotes:
      - "Creating a Network for agencies"
      - "Adding, editing or deleting users in your account"
      - "it cannot be changed. In order to have an account set up in a different currency, you will need to create another Realize account"
  - url: https://developers.taboola.com/content.json#pixel/docs/network-pixel
    quotes:
      - "include users from all sites/brands where the network pixel fires"
      - "you might reach users who interacted with other accounts in the network"
      - "Conversions are attributed to whichever account had the most recent click"
      - "all sub-accounts in your network will use that conversion rule for campaign optimization by default"
      - "For beginners, start with account-level tracking"
  - url: https://developers.taboola.com/content.json#backstage-api/docs/network-accounts
    quotes:
      - "Your <strong>network</strong> account has a special role, and is <em>not</em> used to create and modify campaigns"
      - "Rule can only be updated by the account that created it"
  - url: https://developers.taboola.com/content.json#backstage-api/reference/authentication-basics
    quotes:
      - ">API Keys</a> page"
      - "The Access Token identifies who you are - and your set of permissions"
      - "An Access Token is valid for <strong>12 hours</strong>"
      - "</code> is confidential - <em>keep it secret</em>"
  - url: https://developers.taboola.com/content.json#backstage-api/reference/access-token-4-flows
    quotes:
      - "The Password Credentials  flow for <strong>Backstage API</strong> has been <strong>deprecated</strong>"
  - url: https://developers.taboola.com/content.json#backstage-api/reference/rate-limits
    quotes:
      - "Endpoint rate limits apply only to"
      - "independently of the endpoint tiers above and for every account"
      - "is limited only if the network, and every account in it, was created after that date"
      - "accounts created after <strong>October 4, 2026"
order: 2
---

## Structure

An account holds campaigns, and campaigns hold ads.[^1] Billing belongs to the account,[^1] and so does the currency, which is fixed.[^2]

A **network** is a layer above several accounts, meant for agencies and groups of brands. Taboola creates it on request.[^2] The network account is for shared setup and reporting. In the API it cannot create campaigns; those belong to the accounts under it.[^4]

## What a network shares

Conversion rules and audiences can be made in the network or in one account. The choice has side effects that are easy to miss:[^3]

- A network audience holds visitors from every site with the network pixel. Retargeting it for one brand can reach another brand's visitors.
- A conversion on the network pixel goes to the account whose ad was clicked most recently.
- A network conversion included in total conversions becomes the default optimization goal for every account under it, unless a campaign overrides it.

Taboola suggests that beginners start with account-level tracking.[^3] Do so too when brands must stay apart. A rule can only be updated by the account that created it, so accounts cannot correct a network rule themselves.[^4]

## User roles

Taboola's public help has no list of Realize roles or permissions; it says only that its staff [add, edit and delete users](doc:taboola/admin/add-users).[^2] Ask your account manager what a new user will be able to change, and whether read-only access exists. We could not confirm that it does.

## API access

The advertiser API is still called the Backstage API. You generate a `client_id` and `client_secret` on the **API Keys** page and exchange them for an access token, which is valid for 12 hours. The token carries the permissions of the user behind it, so guard the secret like a password.[^5]

Older integrations that log in with a username and password use a flow Taboola has deprecated.[^6] Limits per endpoint apply only to accounts created after October 4, 2026, so code that works on an old account can be throttled on a new one. An account in a network is exempt unless the network and every account in it are that new. A separate limit per token, 5,040 requests a minute, applies to everyone.[^7]
