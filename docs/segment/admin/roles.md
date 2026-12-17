---
title: Roles
summary: Free and Team workspaces have only Workspace Owner and Source Admin; Business adds read-only and product-specific roles, labels, groups and a separate PII Access switch.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/segment-app/iam/roles
  - https://www.twilio.com/docs/segment/segment-app/iam/concepts
  - https://www.twilio.com/docs/segment/segment-app/iam/membership
  - https://www.twilio.com/docs/segment/segment-app/iam/sso
order: 2
---

Segment has no "Admin", "Editor" or "Viewer". A person is either a **Workspace Owner**, who can do everything, or a **Workspace Member**, who can do only what their roles allow. Roles add up: a member with two roles has both, and roles from a group add to those given directly.

## On Free and Team

Only two roles can be given:

| Role | Can do | Give it to |
|---|---|---|
| **Workspace Owner** | Everything: sources, destinations, billing, people, privacy settings, deleting the workspace | Two people, so one can cover for the other |
| **Source Admin** | Edit the chosen sources, their settings, schema, debugger, write key and the cloud destinations connected to them | Developers |

There is no read-only role on these plans. Anyone who should only look must be a Source Admin, which lets them change settings and read the write key.

Source Admin can cover all sources, including future ones, or a list. Only the "all sources" choice lets the person create new sources.

Segment's role list also puts Function Admin and Function Read-only among the roles every workspace has, while its access page says Free and Team can grant only the two above. We could not settle which is right.

## On Business

Business adds, among others:

| Role | Scope |
|---|---|
| Source Read-only | Chosen sources, including the debugger |
| Warehouse Destination Admin or Read-only | All warehouses |
| Tracking Plan Admin or Read-only | All [Protocols](doc:segment/use/protocols) tracking plans |
| End User Privacy Admin | Deletion and suppression requests |
| Unify and Engage Admin, Read-only, or Engage User | Chosen Unify spaces |
| Identity Admin | Identity settings in Unify |
| Function Admin or Read-only | Chosen functions |
| Observability Admin or Read-only | Failure logs |

Business also adds **user groups**, **labels** (for example, `env:prod`) that grant access to every source carrying the label, and SAML single sign-on.

To connect two things you need rights on both. Linking a source to a warehouse needs Source Admin on the source and Warehouse Admin; linking it to a tracking plan needs Tracking Plan Admin.

## Personal data

**PII Access** is a separate switch. Without it, values that look like emails, phone numbers and similar are masked in the debugger and schema. It does not widen what the person can open. Owners always have it. Only owners can open the Privacy Portal.

## Sessions and tokens

A login lasts 7 days, or 15 minutes in a HIPAA-eligible workspace. Public API tokens are created under Access Management and carry their own roles, so review them when you review people.
