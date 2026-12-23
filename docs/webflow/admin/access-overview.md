---
title: How access works
summary: People join a Workspace, take a seat and get a role on each site. Guests and clients join without a paid seat, and where the site lives decides who controls it.
status: proven
checked: 2026-12-22
sources:
  - url: https://webflow.com/webflow-way/collaboration/inviting-your-team
    quotes:
      - "By default, sites are restricted"
      - "only workspace owners and admins and explicitly invited users can access them"
      - "This feature is only available on Growth, Agency, Freelancer, and Enterprise workspaces. It is not available on Starter or Core."
  - url: https://webflow.com/webflow-way/collaboration/working-with-clients
    quotes:
      - "If the site lives in your Freelancer or Agency Workspace, you can give your client free access to the site via client seats."
      - "When the client owns the site in their own Workspace, they can give you free access via guest role."
      - "The Designer and Site Manager roles are not available to clients."
      - "Transferring a site is a seamless process"
      - "Site plan fees are billed to the credit card that is attached to the Workspace where the site lives"
      - "your client will start a new subscription in their own Workspace"
      - "you can host a client’s site in your own Workspace while attaching the client’s credit card as the payment method"
      - "the components will be detached and stored as local components on the site"
      - "by re-authorizing them to their own Workspace when accepting the transfer"
      - "many freelancers and agencies choose to duplicate the site and retain a copy in their own Workspace"
  - url: https://webflow.com/pricing
    quotes:
      - "One full seat is included for the Workspace owner."
      - "Add agency and freelancer guests for free without using seats."
      - "Invite reviewers and commenters from the team page."
      - "Control which sites each team member or guest can access."
      - "Record and review changes to your site, with API access to pull that data into external tools."
  - url: https://support.webflow.com/resources/transfer-workspace-owner
    quotes:
      - "Submit a request to transfer ownership of a Workspace."
      - "the new owner is a member of the Workspace AND has the role you wish to inherit after the transfer"
      - "the new owner has upgraded or archived their Starter (free) Workspace, if necessary."
  - url: https://webflow.com/updates/client-seats
    quotes:
      - "Client seats are site-specific, while limited seats apply to the entire Workspace"
      - "the legacy Editor will no longer be available starting August 4, 2026"
      - "All client seat users must have a Webflow account."
  - url: https://webflow.com/feature/security
    quotes:
      - "Webflow offers features like two-factor authentication, single sign-on for Enterprise customers, and granular access controls to protect your account."
  - url: https://developers.webflow.com/data/v2.0.0/reference/authentication/site-token.md
    quotes:
      - "If an administrator leaves or their role changes, revoke their token to maintain security."
      - "Site tokens are valid until they're manually revoked or after 365 days of inactivity."
  - url: https://webflow.com/blog/simplified-plans-and-updated-pricing-2026
    quotes:
      - "it unlocks capabilities that were previously not available on our self-serve plans: our new AEO agents, publishing workflows, page branching, single-page publishing, and site activity log"
order: 1
---

A site belongs to a Workspace, and people get in by joining that Workspace. There are three ways to join, and they differ in who pays and how much the person can see.

| Joins as | Uses a paid seat | Sees |
|---|---|---|
| Member | Yes, unless only reviewing[^3] | Sites they are invited to, or all of them[^1] |
| Guest, for an outside agency or freelancer | No[^3] | The same as a member: chosen sites only where the plan has site access control[^3] |
| Client, in a freelancer's or agency's Workspace | No[^2] | Only the site they were invited to[^5] |

The Workspace owner holds the one full seat that every plan includes.[^3] What each person may do is set by their [role](doc:webflow/admin/roles).

## Who can open which site

New sites are restricted: only owners, admins and people who were invited can open them. An admin can open a site to everyone in the Workspace instead. Starter and Core Workspaces do not have this control,[^1] so do not count on hiding one site from a colleague there.

## Decide where the site lives first

This settles who pays and who has the last word. By default the Site plan is charged to the card of the Workspace that holds the site. A freelancer or agency can keep the site and still have it billed to the client's card, through client payments.[^2]

- **In the client's Workspace.** The agency joins as a guest. The client keeps the site when the agency leaves. Choose this if the client wants full control: a client in the agency's Workspace can never be a Designer or Site manager.[^2]
- **In the agency's Workspace.** The client gets a free client seat on that site.[^2] Simple for a client who only edits text, but ending the contract means moving the site.

Clients who used the old Editor need this too. It was switched off on August 4, 2026, and its users now sign in with a Webflow account of their own.[^5]

## Move a site to another Workspace

Settings and custom domains go along when the other side accepts. Three things change:[^2]

- The new owner starts their own subscription.
- Components from the old Workspace's Shared Libraries become local copies, cut off from later updates.
- Apps have to be authorized again. Test every integration after the move.

Many agencies duplicate the site first and keep the copy.[^2]

## Hand over the Workspace itself

The owner sends Webflow a [transfer request](https://support.webflow.com/resources/transfer-workspace-owner). The new owner must already be a member, and may first have to upgrade or archive a free Workspace of their own.[^4] Do it before the owner's account disappears with an email address nobody can open.

## Keys that are not people

A site's API token stays valid until someone revokes it or it goes unused for 365 days. Webflow advises revoking it when the administrator behind it leaves or changes role.[^7] Put it on the same list as the accounts.

Webflow offers two-factor authentication. Single sign-on needs Enterprise.[^6] The site activity log, which records changes to a site,[^3] starts with the Team plan,[^8] so on smaller plans do not expect to find out later who changed what.
