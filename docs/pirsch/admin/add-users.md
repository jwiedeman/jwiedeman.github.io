---
title: Add a user
summary: "In a dashboard's access settings click Invite Member and enter email addresses. New members can only view until you make them admin. A Plus team covers many dashboards at once."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.pirsch.io/advanced/access
    quotes:
      - "Click Invite Member to add new members to your website and enter all email addresses you would like to invite."
      - "The invited members will have to create an account for Pirsch if they don't already have one and accept the invitation."
      - "they will be able to view all statistics without modifing settings"
      - "Including destructive actions."
      - "you must add them to both separately"
  - url: https://docs.pirsch.io/advanced/embedding
    quotes:
      - "create an access link on the Access settings page"
  - url: https://docs.pirsch.io/advanced/teams
    quotes:
      - "They can be accessed from the user menu in the top right corner."
      - "Each member has a role, which can be either Owner (you), Administrator, or Viewer."
      - "are automatically added to your team when they sign up"
      - "Only direct invitations to dashboards are themed and will use the custom domain if configured."
      - "are a Pirsch Plus feature"
  - url: https://pirsch.io/pricing
    quotes:
      - "Unlimited Members"
  - url: https://docs.pirsch.io/changelog
    quotes:
      - "added block list for auto-join feature in organizations to exclude common email providers"
order: 3
---

## One dashboard

1. Open the dashboard's **Access** settings page.[^2]
2. Click **Invite Member** and enter one or more email addresses.[^1]
3. Each person accepts the invitation, after creating a Pirsch account if they have none.[^1]

New members can see all statistics but change nothing. Raise the role to admin for someone who has to change settings, and only then: an admin can use every feature, including destructive ones.[^1] Members are unlimited on every plan,[^4] so there is no reason to share a login.

Access belongs to one dashboard. Repeat the invitation on each dashboard the person needs.[^1]

## Many dashboards

Teams need the Plus plan. Open them from the user menu in the top right corner, group the dashboards in a team, and give each member the Administrator or Viewer [role](doc:pirsch/admin/roles).[^3]

To skip invitations for your own staff, add an auto-join domain: people who sign up with an email address at that domain join the team by themselves.[^3] Common email providers are blocked as auto-join domains.[^5]

If you resell Pirsch under your own brand, invite clients to the dashboard and not to a team. Only dashboard invitations carry your theme and custom domain.[^3]

## People who only read

An [access link](doc:pirsch/admin/roles#without-a-login) opens the dashboard without an account.
