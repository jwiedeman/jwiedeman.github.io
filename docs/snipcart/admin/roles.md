---
title: Roles and permissions
summary: Snipcart documents one Owner and ordinary users, with no limited roles. A secret API key opens everything too, so treat it like a login.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.snipcart.com/v3/dashboard/account-configuration
    quotes:
      - "By default, the Owner is the email address that created your Snipcart account in the first place."
      - "The Owner receives Snipcart billing emails (fees paid to use the service) and can delete other users in the account."
      - "It's already included in the code snippet you need to inject on your website"
      - "create a secret API key for this specific third party. You will be able to revoke this access at any time afterward."
  - url: https://snipcart.com/faq
    quotes:
      - "This'll give him/her full access to the account during development"
  - url: https://docs.snipcart.com/v3/api-reference/authentication
    quotes:
      - "Anyone holding a secret key can access all of your account information."
      - "You can create as many secret keys as you want."
      - "A key created in Test mode cannot read your Live data, and vice versa."
  - url: https://docs.snipcart.com/v3/mcp-server/installation
    quotes:
      - "Copy your Secret API key (starts with ST_ for test mode or SL_ for live mode)."
  - url: https://docs.snipcart.com/v3/mcp-server/basics
    quotes:
      - "Discounts — Create coupon codes"
      - "Refunds — View and create refunds"
      - "The MCP Server uses your private API key"
  - url: https://docs.snipcart.com/v3/release-notes
    quotes:
      - "Breaking: GET /api/refunds and GET /api/refunds/{id} require the secret API key"
  - url: https://docs.snipcart.com/v3/dashboard/store-configuration
    quotes:
      - "Receive a copy of each invoice in BCC"
      - "These notifications will be sent to the email address you enter in the field below that option."
  - url: https://docs.snipcart.com/v3/dashboard/store-management
    quotes:
      - "You can export filtered orders as a .csv file."
order: 3
---

Snipcart has no limited roles that we could find in its documentation. There is one **Owner**, and there are users.

| | Owner | User |
|---|---|---|
| Who | At first, the email that opened the account[^1] | Anyone added later |
| Work in the dashboard | Yes | Yes. Snipcart calls it "full access"[^2] |
| Gets Snipcart's billing emails | Yes[^1] | Not mentioned |
| Can delete other users | Yes[^1] | Not mentioned |

Do not add someone who should only see orders or pack parcels. Send them what they need instead: a hidden copy of each invoice, which can go to any email address,[^7] a CSV export of the orders,[^8] or a small tool of your own that reads the API. To hand the account to someone else, [transfer the ownership](doc:snipcart/admin/add-users#transfer-the-ownership).

## API keys are access too

| Key | Where it goes | What it opens |
|---|---|---|
| Public | In the page, inside the install snippet[^1] | The cart. Everyone can read it |
| Secret | On a server only | All of your account information[^3] |

Secret keys start with `ST_` in Test mode and `SL_` in Live mode.[^4] If you see either in a page's source, revoke it. A key works only in the mode it was created in.[^3]

You can create as many as you like,[^3] and each can be revoked by itself.[^1] So give every integration its own key. With one shared key, dropping one supplier breaks all the others.

The same key connects an AI assistant to Snipcart's MCP server,[^5] whose tools can create refunds and discounts as well as read orders.[^5] Start with a Test key.

On December 17, 2026, Snipcart began to require the secret key for reading refunds.[^6] If an old integration that used the public key stopped working around then, this may be why.
