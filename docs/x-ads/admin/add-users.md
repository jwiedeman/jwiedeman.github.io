---
title: Add a user
summary: An Account administrator can add an X handle and choose its access level. Permission to compose promoted posts is separate.
status: reviewed
checked: 2026-12-29
sources:
  - https://help.x.com/en/business-and-advertising/multi-user-login-faq
  - url: https://docs.x.com/x-ads-api/campaign-management/reference
    quotes:
      - "Full access to modify campaigns and view stats, including the ability to add or remove users and change settings"
      - "This is only available for users with ACCOUNT_ADMIN, AD_MANAGER, or CREATIVE_MANAGER access."
  - url: https://docs.x.com/x-ads-api/fundamentals/accessing-ads-accounts
    quotes:
      - "Each advertising account can grant permission to one or more X user accounts."
      - "Making requests on behalf of an Advertiser (recommended)"
      - "Ads API developers should never request that our X advertisers share their login credentials."
order: 3
---

People get access through their own X handle.[^3] Only an Account administrator can add them.[^1][^2]

1. Sign in at ads.x.com as an Account administrator.
2. Open [[fact:x-ads#access_path]].[^1]
3. Click **Add access** and enter the person's X handle.[^1]
4. Choose a [level](doc:x-ads/admin/roles). For Account administrator or Ad manager, check **Can compose promotable posts** only if the person needs to write them.[^1]
5. Click **Save changes**.[^1]

## Check the account and handle together

Ask the person to sign in with the handle you added and find a campaign you can both identify. Compare the ads account ID as well as the campaign name. An agency may reuse a campaign name across clients.

If they can see the right campaign but cannot compose a promoted post, check the separate posting permission before changing their access level.[^1][^2] There is no need to publish a test post.

## Change an existing user's access

Choose **Edit access**, find the handle, change the level and click **Save changes**.[^1] The Ads API also lists Creative manager as eligible for [promoted post permission](doc:x-ads/admin/roles#writing-posts-as-the-brand).[^2] The dashboard instructions name only Account administrator and Ad manager for that checkbox.[^1]

## Agencies and developers

Add each agency person by their own handle, never by sharing the brand's password.

A developer who builds an integration can be added the same way and use their own token. X recommends the other route, where the advertiser authorizes the developer's app instead.[^3]
