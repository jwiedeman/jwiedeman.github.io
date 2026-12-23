---
title: 'Roles'
summary: 'Free and Team workspaces can grant only Workspace Owner and Source Admin; Business adds read-only and product-specific roles, labels, groups and a separate PII Access switch.'
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/segment-app/iam/roles
    quotes:
      - 'Roles are additive, and can combine to configure a custom policy for a Team Member or a Group.'
      - 'Owners have full read and edit access to everything in the workspace'
      - 'Owners have full edit access to all team permissions.'
      - 'Members inherit custom permissions based on individual roles assigned.'
      - 'Source admins have edit access to:'
      - 'any connected streaming destinations'
      - 'live data from the source in the debugger'
      - 'Source Admins can create new sources when the "All sources in Workspace including future sources" option is selected.'
      - 'All Segment workspaces have the following roles, regardless of account type.'
      - 'Function admins can create, edit and delete access to assigned function(s).'
      - 'The following roles are only available to Segment Business Tier accounts.'
      - 'Read access to assigned source(s), source settings, connected streaming destinations, schema, transformations, and live data in the debugger.'
      - 'Edit access to warehouse destinations and warehouse destination settings.'
      - 'Edit access to all Tracking Plans in Protocols.'
      - 'Includes access to Data Privacy Agreement, and user suppression and deletion workflows.'
      - 'Read-only access to Unify settings and if purchased, edit access to Engage audiences, traits, journeys, and content.'
      - 'Edit access to Identity settings in Unify.'
      - 'Admin access to all failure log collection data'
      - 'Grants access to all failure log collection data, including collections that contain PII data.'
      - 'To connect a source to warehouse you must have Source Admin and Warehouse Admin access for the source and the warehouse.'
      - 'To connect source to tracking plan requires Source Admin and Tracking Plan Admin access'
      - 'it doesn''t expand a user''s access beyond the original scope'
      - 'All Workspace Owners have PII access by default.'
      - 'detected PII is masked based on red or yellow default matchers and any custom matchers defined in the Privacy Portal'
      - 'You must grant PII Access when assigning the Observability admin and Observability read-only roles.'
      - 'The Privacy Portal is only accessible by Workspace owners.'
  - url: https://www.twilio.com/docs/segment/segment-app/iam/membership
    quotes:
      - 'Workspaces that are on Free or Team plans can only grant the workspace owner and source admin roles.'
  - url: https://www.twilio.com/docs/segment/segment-app/iam/concepts
    quotes:
      - 'When you add a Label to a Source or Spaces, any users who are granted access to that Label gain access to those resources.'
      - 'The user session for a Segment Team Member is 7 days.'
      - 'Team Members in a HIPAA eligible workspace have a 15 minute user session across all workspaces.'
      - 'A User Group is a set of Team Members with a set of shared policies.'
  - url: https://www.twilio.com/docs/segment/segment-app/iam/sso
    quotes:
      - 'Segment supports Single Sign-On (SSO) for Business Tier accounts.'
  - url: https://www.twilio.com/docs/segment/api/public-api
    quotes:
      - 'Only users with the Workspace Owner role can create a Public API token.'
      - 'assign it either Workspace Owner or Workspace Member access'
order: 2
---

A person is either a **Workspace Owner**, who can do everything, or a **Workspace Member**, who can do only what their roles allow. Roles add up: a member with two roles has both, and roles from a group add to those given directly.[^1]

## On Free and Team

Only two roles can be given:[^2]

| Role | Can do[^1] | Give it to |
|---|---|---|
| **Workspace Owner** | Everything, including add-on products, settings and other people's access | Two people, so one can cover for the other |
| **Source Admin** | Edit the chosen sources, their settings, schema, debugger, write key and connected streaming destinations | Developers |

Read-only access to sources is a Business role.[^1] On these plans anyone who should only look must be a Source Admin, which lets them change settings and read the write key.

Source Admin can cover all sources, including future ones, or a list. Only the "all sources" choice lets the person create new sources.[^1]

Segment's role list also puts Function Admin and Function Read-only among the roles every workspace has,[^1] while its access page says Free and Team can grant only the two above.[^2] We could not settle which is right.

## On Business

Business adds, among others:[^1]

| Role | Scope |
|---|---|
| Source Read-only | Chosen sources, including the debugger |
| Warehouse Destination Admin or Read-only | All warehouses |
| Tracking Plan Admin or Read-only | All [Protocols](doc:segment/use/protocols) tracking plans |
| End User Privacy Admin | [Deletion and suppression](doc:segment/admin/delete-data) requests |
| Unify and Engage Admin, Read-only, or Engage User | Chosen Unify spaces |
| Identity Admin | Identity settings in Unify |
| Observability Admin or Read-only | Failure logs, personal data included |

Business also has **user groups**, **labels** that grant access to every source or space carrying the label,[^3] and SAML [single sign-on](doc:segment/admin/add-users).[^4]

To connect two things you need rights on both. Linking a source to a warehouse needs Source Admin and Warehouse Admin; linking it to a tracking plan needs Source Admin and Tracking Plan Admin.[^1]

## Personal data

**PII Access** is a separate switch. Without it, values that Segment detects as personal data are masked in the app. It does not widen what the person can open. Owners always start with it, and the two Observability roles require it. Only owners can open the Privacy Portal.[^1]

## Sessions and tokens

A login lasts 7 days, or 15 minutes for people in a HIPAA-eligible workspace, which then applies to all their workspaces.[^3] Only owners can create Public API tokens, and each token is given either owner or member access,[^5] so review them when you review people.
