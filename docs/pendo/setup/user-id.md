---
title: Identify visitors and accounts
summary: Pass a permanent visitor ID and account ID plus metadata in pendo.initialize() or pendo.identify(); IDs cannot be changed later, and anonymous visitors are joined to logged-in ones only with the identity mapping add-on.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.pendo.io/hc/en-us/articles/21326198721563-Choose-IDs-and-metadata
  - https://support.pendo.io/hc/en-us/articles/360032202751-Anonymous-visitors
  - https://support.pendo.io/hc/en-us/articles/21202637874587-Identity-mapping-overview
  - https://support.pendo.io/hc/en-us/articles/360031862272-Install-Pendo-on-a-single-page-web-application
  - https://support.pendo.io/hc/en-us/articles/6837988357659-Monthly-active-users-MAU
order: 4
---

Pendo reports on two levels: **visitors** (people) and **accounts** (the customer organizations they belong to). Both come from the install script; there is nothing to create in the interface.

## Choose the IDs

| | Visitor ID | Account ID |
|---|---|---|
| Typical value | Database user ID or email | Company ID or name |
| Required | Yes, for logged-in users | Strongly recommended; needed for Feedback |
| Can change later | No | No |

IDs are case-sensitive. A visitor can belong to several accounts. If an ID changes, Pendo starts a new record: old analytics stay under the old ID, and guides the person already dismissed can show again. Pendo support can sometimes merge IDs when old and new map one to one.

Use the same IDs in every app and environment so people can be followed across them. Test environments that send the same IDs mix test activity into production analytics; prefix test IDs or use exclude lists.

## Metadata

Add fields under `visitor` and `account`: names, email, role, plan, paying status, account value. Unlike IDs, metadata can change any time and is updated from the latest event. It drives segments and guide targeting, so send what you will filter on.

## Anonymous visitors

Without a visitor ID, Pendo assigns one in the form `_PENDO_T_…` and keeps it in browser storage. Anonymous data only counts toward MAU and appears in reports if the subscription setting for anonymous visitors is on.

By default an anonymous visitor who logs in becomes a second, separate visitor. The **anonymous visitor tracking** add-on includes **identity mapping**, which merges the previous 30 days of anonymous activity into the identified visitor if they sign in while their anonymous browser data still exists (by default it expires after 100 days of inactivity).

## Staff impersonating customers

Initialize with the staff member's own visitor ID during impersonation. Otherwise their clicks count as the customer's, and guides the staff member sees are marked as seen by the customer.

## Billing effect

Pendo bills by monthly active users, counted by visitor ID over 30 days. Changing the ID format creates new visitors and raises MAU until the old ones age out.
