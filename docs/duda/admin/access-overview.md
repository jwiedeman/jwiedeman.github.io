---
title: How access works
summary: "Team members see every site unless you limit them, clients see only the sites you assign, and API credentials ignore both rules."
status: proven
checked: 2026-12-22
order: 1
sources:
  - url: https://developer.duda.co/docs/access-permissions
    quotes:
      - "have access to every site under your Duda account, including future sites"
      - "You can also limit a team member to specific sites"
      - "always have access to all sites and cannot be restricted to specific sites"
      - "own MCP or OAuth token still reaches every site through the rest of the Partner API"
      - "Sites still in planning are not listed or assignable as specific sites."
      - "an individual site may be accessible to one or more clients"
      - "sites support a restricted subset of permissions"
      - "are available only when Vibe client editing is enabled"
  - url: https://www.duda.co/plans
    quotes:
      - "Client accounts only have access to the specific websites they're assigned to and cannot interact with any platform-level features, such as the Widget Builder."
      - "there is no limit to the number of Client accounts you can create"
      - "3 seats 6 seats 6 seats Custom"
      - "Team Members have access to every site you've built"
      - "With Duda's White Label and Custom plans, you can present the website editor, multi-site Dashboard, website preview pages, and platform emails under your own brand."
  - url: https://developer.duda.co/docs/creating-team-members
    quotes:
      - "Their account will not be white-labeled and will see Duda-related content"
  - url: https://developer.duda.co/reference/accounts-create-account
    quotes:
      - "All emails we send to customers are white-labeled fully and will not reference Duda."
  - url: https://www.duda.co/product-updates/introducing-api-keys-for-more-secure-and-flexible-api-access
    quotes:
      - "Accounts with API can now generate multiple API keys instead of relying on a single shared API username and password across their account."
      - "Choose read-only or read & write access for each key"
      - "Your existing API username and password will continue to work as usual"
      - "which will let you limit the keys you generate to specific projects and scopes"
      - "Set individual expiration dates"
  - url: https://www.duda.co/product-updates/make-your-duda-account-more-secure-with-2-step-verification
    quotes:
      - "made it possible for site admins to enforce 2-step verification on their team"
      - "each existing team member will have to set it up for their account within 7 days"
      - "April 8, 2024"
  - url: https://www.duda.co/product-updates/site-overview-clients
    quotes:
      - "you can add, view and manage clients from the context of a site"
      - "staff members who have the Client Management permission"
      - "September 10, 2020"
  - url: https://www.duda.co/vibe
    quotes:
      - "During the beta, clients can view Vibe projects but can't edit them."
---

A Duda account has two kinds of user. The API calls them `STAFF` and `CUSTOMER`; the screens say team member and client.

| | Team member | Client |
|---|---|---|
| Meant for | Your own colleagues | The site's owner |
| Sees | Every site, present and future, unless limited[^1] | Only the sites assigned to them[^2] |
| Permissions | One group of permissions across all their sites | A separate set for each site |
| Branding | Always sees Duda's name[^3] | Emails do not mention Duda.[^4] The editor and dashboard carry your brand only on White Label and Custom[^2] |
| How many | 3 seats on Team, 6 on Agency and White Label, none on Basic[^2] | No limit, but none on Basic[^2] |

So an outside contractor who needs one site is usually better added as a client. It costs no seat, and they never see your other customers.

[Roles and permissions](doc:duda/admin/roles) lists what each can be allowed to do. [Add and remove users](doc:duda/admin/add-users) has the steps.

## Limiting a team member to some sites

This can be done, although Duda's own pricing page still says team members see everything.[^2] It has three gaps:[^1]

- Administrators, and anyone whose role includes an account-level permission, cannot be limited.
- Sites still in planning cannot be assigned.
- The limit covers the dashboard and editor only. The person's own token for the API or MCP server still reaches every site.

If a person must not be able to touch other customers' sites, make them a client.

## Vibe projects

While Vibe is in beta, Duda says clients can view projects but not edit them.[^8] Its API guide already describes a switch, Vibe client editing, without which the two editing permissions are refused.[^1] So test with a client account before you promise anyone access.

## API credentials are outside all of this

Until December 2026 an account had one shared API username and password. Accounts with API access can now create several keys, each with its own expiry date and either read-only or read and write rights. A key cannot yet be limited to certain sites. The old username and password keep working after you create keys, so changing over does not close the old door by itself.[^5]

## Settings worth changing on day one

- **Two-step verification.** An administrator can require it for the whole team. Existing members then have seven days to set it up, according to the 2024 announcement.[^6]
- **Who can add clients.** In a site's overview, only the account owner and staff with the Client Management permission see the client list.[^7] Give it to the people who do handovers, not to everyone.
