---
title: How access works
summary: Everyone signs in with their own account. The owner, contributors, domain managers and the Payments Manager are separate layers, and handing over a site does not hand over Squarespace Payments.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.squarespace.com/hc/en-us/articles/115010355107-Contributors-basics
    quotes:
      - "Each contributor needs their own Squarespace account."
      - "When you create a new Squarespace site, you automatically become the site owner"
      - "You'll stay on as a contributor"
  - url: https://support.squarespace.com/hc/en-us/articles/206537197-Change-the-site-owner
    quotes:
      - "Only the current site owner can transfer ownership to someone else. Before you transfer ownership, invite the new owner as a contributor, and ensure they accept."
      - "This also transfers ownership of any subscriptions, Squarespace domains, and Acuity scheduling subscriptions attached to your site."
      - "Click Transfer Ownership."
      - "Update the billing information so the previous owner isn't charged when the site renews."
      - "you’ll need to make the new owner the Payments Manager of the account"
      - "will also need to update the Squarespace Payments account details to the new owner’s information"
  - url: https://support.squarespace.com/hc/en-us/articles/25974568684557-Managing-domain-permissions
    quotes:
      - "When you move a domain to a Squarespace website, all domain permissions are automatically removed"
      - "You can add as many domain managers as you need."
      - "only the Owner or Registrant contact"
      - "Domain owners and domain managers can both start a domain transfer away from Squarespace."
      - "If your domain shares billing information and contributor permissions with a Squarespace website, invite a contributor to your website and domain instead."
  - url: https://support.squarespace.com/hc/en-us/articles/38138069267597-Transfer-your-Squarespace-Payments-account
    quotes:
      - "the Squarespace Payments Manager is the contributor who created the Squarespace Payments account"
      - "The Payments Manager can transfer their permissions to a Site Owner or Administrator. You can only assign one Payments Manager at a time."
      - "contact us to complete the transfer"
      - "you need to complete two-factor authentication to transfer your Squarespace Payments Manager permissions"
  - url: https://support.squarespace.com/hc/en-us/articles/39499008751245-Manage-your-account-activity
    quotes:
      - "a 90-day history of account activity"
      - "Permissions - additions and removals of website and domain contributors"
      - "Specific site edits"
      - "changes to DNS records and nameservers"
      - "The Past events section doesn't track:"
  - url: https://support.squarespace.com/hc/en-us/articles/360001239268-Security-tips-for-protecting-your-account
    quotes:
      - "Anyone who has a contributor account for your website should have two-factor authentication enabled."
  - url: https://support.squarespace.com/hc/en-us/articles/115010428047-Access-your-account-dashboard
    quotes:
      - "Permissions & Ownership panel - Click ..., then click Permissions."
  - url: https://support.squarespace.com/hc/en-us/articles/19861823641997-Understanding-Squarespace-Payments-account-permissions
    quotes:
      - "Whoever creates the Squarespace Payments account is, by default, the Payments Manager."
      - "Update the payout bank account"
order: 1
---

Each person signs in with their own Squarespace account and is invited to the site as a contributor. Whoever creates the site is its owner.[^1] Never share the owner's login: a contributor can be [removed](doc:squarespace/admin/add-users#remove-someone), a shared password cannot.

Site access is managed in the **Permissions & Ownership** panel. From the account dashboard, click **...** next to the site, then **Permissions**.[^7]

## Four separate layers

| Layer | How many | Controls |
|---|---|---|
| Site owner | One | The site and its settings, including handing it to someone else |
| Contributors | Depends on [the plan](doc:squarespace/admin/add-users#how-many-people) | What their [roles](doc:squarespace/admin/roles) allow |
| Domain managers | No limit | A domain that is not billed with a site[^3] |
| Payments Manager | One[^4] | Squarespace Payments, including the bank account that receives payouts[^8] |

A domain that shares billing with a site uses the site's contributors. If a separate domain is later moved to a site, its own managers are all removed. While it is separate, take care whom you add: a domain manager can start a transfer to another registrar, though the authorization code is emailed only to the owner or the domain's registrant or admin contact.[^3]

The Payments Manager is whoever created the payments account, unless the role has been transferred.[^4] That can be the developer who set up the store. Being the site owner does not give you that role.

## Hand over a site

Only the current owner can do this.[^2]

1. Invite the new owner as a contributor and wait until they accept.
2. In **Permissions & Ownership**, click your own name under **Owner**, then **Transfer Ownership**.
3. Sign in again, choose the new owner, click **Continue**, then **Confirm**.
4. If the store uses Squarespace Payments, the Payments Manager passes on that role too: **Settings → Selling → Payments → Manage settings → Change**. The new one must be the owner or an administrator, and the old one has to pass two-factor authentication.[^4] The new manager then replaces the bank and business details with their own.[^2]
5. The new owner updates the billing card, or the old owner may be charged at renewal.[^2]

Domains, Google Workspace and Acuity subscriptions attached to the site move with it.[^2] The old owner stays on as a contributor until removed.[^1]

Do step 4 before the old manager leaves. If that person is already gone, only Squarespace's support team can complete the change.[^4]

## See who did what

In the account dashboard, open **Account settings → Activity**. It keeps 90 days of events, including contributors being added and removed and changes to DNS records. It does not record edits to the site or contributors signing in.[^5] If you need to know who changed a page, Squarespace cannot tell you from this log.

Squarespace advises that every contributor turn on two-factor authentication.[^6] Each person has to do it in their own account.
