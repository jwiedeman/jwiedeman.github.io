---
title: Add a user
summary: Invite a team member from account menu → Team settings → General, or a single-site guest from Site settings → People; the person must accept with a Plausible account on that exact email within 48 hours.
status: proven
checked: 2026-12-22
sources:
  - url: https://plausible.io/docs/users-roles
    quotes:
      - "You can invite new team members within the General option of the Team settings"
      - "All sites you own that are not part of any team are listed under"
      - "click on your account name and choose Create new team"
      - "make sure you have chosen the team you'd like to manage"
      - "Click on the People section on the left-hand sidebar"
      - "Click on the Invite new guest button"
      - "Guest Viewer gets access to the stats dashboard only"
      - "They will need to register for a Plausible account with the email address that was invited"
      - "All invitations expire after 48 hours"
      - "Pending invitations to join the team or an individual site"
      - "You need to be an owner or an admin of a team to change team member roles."
      - "Click on the current role next to the name of the person you'd like to change the role for"
      - "The new role applies straight away and they get an email about it, with no invitation to accept."
      - "Only owners can grant the Owner role or change another owner's role."
      - "People who are already guests on your sites can't be invited here"
      - "The team is only created and the invitations are only sent when you click the Create team button."
  - url: https://plausible.io/docs/subscription-plans
    quotes:
      - "Starter: one site, solo use, no team or sharing needed"
      - "Growth: multiple sites, or need to invite team members"
      - "a shared link gives them read-only access without counting toward your limit"
  - url: https://plausible.io/#pricing
    quotes:
      - "Up to 3 sites Up to 3 team members Team Management Shared Links Embedded Dashboards Shared Segments"
order: 3
---

You need to be an Owner or Admin of the team.[^1] Inviting people starts with the Growth plan; Starter is for one person.[^2]

## A team member (all the team's sites)

1. Open [[fact:plausible#team_settings_path]]. Check which team is selected in the menu first; you may belong to several.[^1]
2. Enter the email address and choose a [role](doc:plausible/admin/roles).
3. Send the invitation.

If your sites are still under **My personal sites**, there is no team to invite to yet: choose **Create new team** in the account menu first.[^1] When you add people on that setup page, nothing is sent until you click **Create team**. Leaving the page before that discards the list.[^1]

## A guest (one site)

1. Open [[fact:plausible#guests_path]] for that site.[^1]
2. Enter the email address and choose **Guest Viewer** or **Guest Editor**.
3. Click **Invite**.

## Accepting

The person gets an email and must sign up or log in to Plausible with exactly the invited address, then accept.[^1] Invitations expire after [[fact:plausible#invite_expiry]]. Pending invitations count toward your plan's member limit.[^1]

## Change a role

Click the person's current role and choose another: under Team settings for members, under the site's **People** section for guests. To turn a guest into a team member, change their role in the **Guests** list in Team settings. It applies at once, with no new invitation. Only Owners can grant the Owner role.[^1]

## Someone who only needs to look

For a client who only reads the numbers, a shared link is often better: read-only, and it does not count toward the member limit.[^2] Shared links start with Growth too.[^3]
