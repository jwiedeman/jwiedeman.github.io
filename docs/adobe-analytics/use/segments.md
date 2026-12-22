---
title: Segments
summary: Segments filter data at hit, visit or visitor level, and the container you choose changes the answer more than the rules do.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/segmentation/seg-containers.md
    quotes:
      - "A segment at the Visitor level returns the page that meets the condition plus all other pages viewed by the visitor (and only constrained by defined date ranges)."
      - "A segment at the Visit level returns the page that meets the condition plus all other pages viewed as part of the visit session"
      - "The Hit container is the most narrow of the containers available"
      - "If you use this container on a value that persists, such as an evar, it pulls in every hit where that value is persisting."
      - "either use the event \"instance of\", or an equivalent Prop variable, if available"
      - "a container is created with a copy (not a reference) of the dragged segment rule"
      - "Dragging two existing segments together acts as an \"OR\" statement when filtering visitors."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/segmentation/seg-overview.md
    quotes:
      - "Segments are universal to all report suites."
      - "the [!UICONTROL THEN] operator is used to define and order visitor navigation"
      - "Visitors based on time between and after page views: after a time limit, between hits, after an event."
      - "These segments can be shared directly with any other Analytics user."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/segmentation/seg-reference/seg-operators.md
    quotes:
      - "The \"contains\" clause is not case sensitive in Adobe Analytics, but it is case sensitive in Customer Journey Analytics."
      - "clause is case sensitive in Adobe Analytics and in Customer Journey Analytics"
      - "The only supported wildcard character for operators that support wildcards is the asterisk"
      - "Returns items that match exactly for any value in the input field (up to 500 items)."
      - "You can segment on a distinct count of items within a dimension."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/segmentation/best-practices.md
    quotes:
      - "is one of the most processing-intensive features in segmentation"
      - "This method drastically increases performance and provides an easy way to modify segment conditions."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/segmentation/segmentation-workflow/seg-approve.md
    quotes:
      - "Only administrators can approve segments."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/vrs/c-workflow-vrs/vrs-create.md
    quotes:
      - "When you try to delete or modify a segment that is currently used in a virtual report suite, a warning displays."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/segmentation/segmentation-workflow/seg-publish.md
    quotes:
      - "In Adobe Analytics, go to **[!UICONTROL Components]** > **[!UICONTROL Segments]**"
      - "You can publish up to 75 segments per report suite."
      - "Audiences shared to CX Enterprise from Adobe Analytics cannot exceed 20 million unique members."
      - "~ 8 hours after publishing"
      - "Within 24-48 hours"
      - "You **cannot** unpublish a segment that is currently in use by any of the following Adobe solutions"
      - "To delete a segment that has been published to CX Enterprise, you have to unpublish the segment first."
order: 2
---

A segment is a saved filter. You can apply it to a Workspace panel or table, a [calculated metric](doc:adobe-analytics/use/calculated-metrics), a [Data Warehouse](doc:adobe-analytics/use/data-warehouse) request, or a whole report suite as a [virtual report suite](doc:adobe-analytics/admin/account-structure). Build them under **Components → Segments**.[^7]

## Pick the container

The top container decides what comes back when a rule matches:[^1]

| Container | Returns | Example |
|---|---|---|
| **Visitor** | Everything the visitor did in the date range | Visitors who purchased, including their visits before the order |
| **Visit** | The whole visit that matched | Visits with a cart addition, including pages before the add |
| **Hit** | Only the hits that matched | Views of the pricing page |

The rule "Page equals Pricing" gives three different answers. A conversion rate for visits that saw pricing needs Visit. A count of what happened on the pricing page needs Hit.

Containers nest, from Visitor down to Hit, so you can describe "visitors who had a visit with a search and a visit with an order". One visit that contains both also matches; to require two separate visits in order, use **Then**.

## Rules and operators

Combine rules with **And**, **Or** and **Then**. **Then** makes the segment sequential: the steps must happen in that order, with time limits between them if you want.[^2]

These details of the operators change results:[^3]

- **contains** ignores case, and **matches** does not. In Customer Journey Analytics, **contains** is case-sensitive too, so migrated segments can shrink.
- **matches** is the operator for wildcards, and `*` is the only one.
- **equals any of** takes up to 500 values.
- You can also filter on a distinct count, such as visitors who viewed more than five products.

**contains** is one of the slowest operators. Prefer **starts with** or **ends with**, and replace a long list of "or" conditions with a [classification](doc:adobe-analytics/setup/classifications).[^4]

## Mistakes that change the numbers

- **A Hit container on an eVar.** It matches every hit where the value was still alive, not only the one where it was set. A campaign code that lasts a week drags in a week of visits. To match only where it was set, use the eVar's "instance of" event or a prop.[^1]
- **Expecting a Visitor container to look at all time.** It sees only the report's date range.[^1] "Visitors who purchased", run over January, knows nothing of December.
- **"Does not exist" in place of Exclude.** At hit level, "eVar1 does not exist" returns the hits without a value, even in visits that had one elsewhere. To find visits that never had it, exclude a Visit container.
- **Dragging in a second segment.** Two segments dropped side by side in the builder act as **Or**.[^1]

## Sharing and changing

Segments work in every report suite and can be shared with any Analytics user.[^2] Only administrators can mark one as approved.[^5]

A segment dragged into another is copied, not linked.[^1] Editing the original leaves the copies as they were, so look for them when a definition changes. Editing one that a virtual report suite uses changes what everyone on that suite sees; Adobe shows a warning first.[^6]

## Publish to other Adobe products

A published segment can be used in Audience Manager, Target and other Adobe products. Its members arrive about 8 hours later, and Audience Manager's counts take 24 to 48 hours. The limits are 75 published segments per report suite and 20 million members per audience. A published segment cannot be deleted until you unpublish it, and you cannot unpublish one that Campaign or Advertising is using.[^7]
