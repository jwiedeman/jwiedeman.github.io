---
title: Segments
summary: Segments filter data at hit, visit or visitor level, and the container you choose changes the answer more than the rules do.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/segmentation/seg-overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/segmentation/seg-containers.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/segmentation/seg-reference/seg-operators.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/segmentation/best-practices.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/vrs/vrs-about.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/data-warehouse.md
order: 2
---

A segment is a saved filter. Apply it to a Workspace panel or table, to a calculated metric, to a Data Warehouse request, or to a whole report suite as a [virtual report suite](doc:adobe-analytics/admin/account-structure). Segments are built in the Segment Builder (**Components → Segments**, or the + beside Segments in a project) and apply to past data as soon as they are saved.

## Pick the container

Every segment has a top container that decides what is returned when a rule matches:

| Container | Returns | Example |
|---|---|---|
| **Visitor** | Every hit from visitors who ever matched in the date range | Visitors who purchased: their whole history in the range, including visits before the order |
| **Visit** | Every hit in visits that matched | Visits with a cart addition: the full visit, including pages before the add |
| **Hit** | Only the hits that matched | Page views of the pricing page |

The same rule "Page equals Pricing" gives three different answers. A conversion rate for "visits that saw pricing" needs Visit; a report on "what people did on pricing pages" needs Hit.

Containers nest. A Visitor container can hold Visit containers, and so on, to say things like "visitors who had a visit with search and a different visit with an order".

## Rules and operators

Rules test a dimension or metric: equals, contains, starts with, matches, exists, does not exist, greater than for metrics, and more. Combine with **And**, **Or** and **Then**. **Then** makes the segment sequential: the steps must happen in that order, optionally within a time or hit limit (for example, within 1 visit, or after at least 3 page views). Use **Exclude** to invert a container.

Most string operators, such as **contains**, are not case-sensitive in Adobe Analytics. **Matches** is case-sensitive. Customer Journey Analytics treats **contains** as case-sensitive, which matters when segments are migrated.

## Mistakes that change the numbers

- **Hit container on a persistent eVar.** It matches every hit where the value was alive, not only where it was set. An eVar that expires after a week can drag a week of other visits into a "hit" segment. To match only where a value was set, segment on a prop or on an eVar that expires after **Hit**.
- **Visitor container and date ranges.** Visitor-level segments only look at the panel's date range, not all time. A "visitors who ever purchased" segment over January only knows January.
- **"Does not exist" versus Exclude.** "eVar1 does not exist" at hit level returns hits without a value; excluding a visit that contains eVar1 returns visits that never had it. They are rarely the same.
- **Unspecified differs in Data Warehouse.** For classifications, Workspace treats unclassified keys as Unspecified, Data Warehouse treats only keys you classified as "Unspecified".

## Sharing and governance

Segments belong to their creator until shared. Admins can approve segments so analysts know which are trusted, and tag them for search. Editing a shared segment changes every project, virtual report suite and scheduled report that uses it, so treat shared segments as production code. Segments published to the Experience Cloud audience library reach Audience Manager and other Adobe products about 8 hours later.
