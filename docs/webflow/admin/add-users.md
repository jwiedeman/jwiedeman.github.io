---
title: Add and remove users
summary: Invite people from Settings → Team or the Share button. Use client seats and guest invites for outsiders, and check tokens and seats when someone leaves.
status: proven
checked: 2026-12-22
sources:
  - url: https://university.webflow.com/videos/inviting-and-setting-up-your-team
    quotes:
      - "navigate to the settings on the left hand side, click on Team"
      - "select the role we want them to have"
      - "you can choose exactly which sites you want this person to have access to"
  - url: https://webflow.com/updates/invite-teammates-from-the-canvas
    quotes:
      - "Click the Share button on the top right of the canvas"
      - "Workspace Admins can invite new collaborators into Webflow directly from the canvas"
      - "you’ll be directed to the seat checkout flow right from that same invite modal"
  - url: https://webflow.com/webflow-way/collaboration/working-with-clients
    quotes:
      - "In the “Site access” section of your site settings, invite your client to occupy a client seat."
      - "add them as a client seat on each site where you want them to have access"
      - "your client will be automatically added as a client seat when they finish purchasing the site plan"
      - "Every paid and free site in your Workspace automatically includes 3 free client seats"
      - "You can send a guest access request to your client through the “Client management” tab of your Webflow dashboard."
      - "clients can invite you directly through the “Invite guest” button in their “Team” settings page"
      - "You can then bring up to five members of your team into the client’s Workspace as free guests"
      - "or up to 10 team members if your client is a Webflow Enterprise customer"
      - "You can also rotate these team members in and out at any time"
      - "you can also use the Client management tab to easily leave the client’s Workspace"
  - url: https://webflow.com/pricing
    quotes:
      - "1 free client seat per paid site"
      - "1 free client seat per site (staged or paid)"
      - "3 free client seats per site"
      - "Free guest access in client Workspaces"
      - "2 teams (5 guests each)"
      - "10 teams included (up to 10 members per team)"
  - url: https://webflow.com/updates/client-seats
    quotes:
      - "Additional client seats cannot be purchased for the time being"
      - "February 2, 2026"
  - url: https://www.leadsie.com/blog/how-to-give-and-request-access-to-webflow
    quotes:
      - "Click on the 3 dots next to the Member and you can choose their role or remove them from the Workspace"
  - url: https://www.paddlecreative.co.uk/resource/how-to-add-guests-to-your-webflow-workspace
    quotes:
      - "From the menu that appears, click on ‘Remove from Workspace’."
      - "In the Member confirmation modal window, type REMOVE."
  - url: https://webflow.com/updates/enterprise-seat-management-improvements
    quotes:
      - "Bulk actions to remove members, change roles, or update access to CMS, Locales, and Pages"
      - "new seat management enhancements for all Enterprise plans"
  - url: https://developers.webflow.com/data/v2.0.0/reference/authentication/site-token.md
    quotes:
      - "If an administrator leaves or their role changes, revoke their token to maintain security."
order: 3
---

Decide first how the person should join: as a member, a client or a guest. [How access works](doc:webflow/admin/access-overview) compares them, and [Roles](doc:webflow/admin/roles) helps you choose the smallest role that will do.

## Add a colleague

1. In the Workspace, open **Settings → Team → Users** and click **Invite member**.[^1]
2. Enter the email address and choose a role.
3. Choose the sites, if your plan lets you limit them.[^1]

An admin can also do this from the canvas with **Share** at the top right. If no seat of the right type is free, the same window takes you to the checkout for one,[^2] so watch what you confirm.

## Add a client to your Workspace

This works in Starter, Freelancer and Agency Workspaces. Open the site's settings, find **Site access** and invite the client to a client seat. A client seat covers one site, so repeat this for each site they need. A client who pays for the site through client payments is added automatically.[^3]

| Workspace plan | Free client seats[^4] |
|---|---|
| Starter | 1 on each paid site |
| Freelancer | 1 on each site |
| Agency | 3 on each site[^3] |

When client seats launched in February 2026, Webflow said more could not be bought for the time being.[^5] If a client needs more editors than that, the site belongs in the client's own Workspace.

## Let an agency into your Workspace

Ask the agency to send the request: they do it under **Client management** in their dashboard, naming the access they want, and you approve it. Or click **Invite guest** on your **Team** page.[^3]

You are letting in the agency, not one person. It can bring in up to five of its people, or ten if your plan is Team or Enterprise, and change who they are at any time.[^3][^4] Agree in the contract who tells you about such changes. A Starter, Core or Growth Workspace has room for two such teams.[^4] The agency needs a Freelancer or Agency plan of its own to get free guest access.[^4]

## Remove someone

These clicks come from two independent guides, not from Webflow, so names may differ a little.

1. Open the same list of people in the Workspace settings.
2. Click the three dots next to the person and choose to remove them from the Workspace.[^6] For a guest, look under the agency and freelancer guests.
3. Confirm. For a guest, one guide says you have to type `REMOVE`.[^7]

Removing people in bulk is for Enterprise only.[^8] An agency can also leave by itself, from **Client management**.[^3]

Then check what does not leave with the person:

- **API tokens.** Webflow advises revoking a token when the administrator behind it leaves.[^9]
- **The paid seat.** Look at the number of seats on the plan. Do not assume that it went down.
- **Tools outside Webflow.** Tag Manager, Google Analytics and the domain registrar have their own user lists.
