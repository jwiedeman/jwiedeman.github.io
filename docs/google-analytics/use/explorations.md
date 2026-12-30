---
title: Explorations
summary: Build custom tables, funnels and paths in Explore. Extend data retention first, or you can only look back two months.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/7579450
    quotes:
      - "By default, Google Analytics properties retain 2 months of data."
      - "Free-form exploration Explore your data in a familiar crosstab layout."
      - "Visualize the steps users take to complete tasks on your site or app"
      - "Visualize the paths your users take as they interact with your website and app."
      - "See how different user segments relate to each other."
      - "groups of users related by common attributes"
      - "You can also drill down into individual user activities."
      - "Explore user behavior and value over their lifetime as a customer."
      - "Select the items you want from the list, then click IMPORT."
      - "When you first create an exploration, only you can see it."
      - "To share an exploration, you must have at least an Analyst role in the property."
      - "You must duplicate or copy a shared exploration in order to edit it."
      - "An exploration can only be deleted by the user who created the exploration."
      - "You can create up to 200 individual explorations per user per property. You can create up to 500 shared explorations per property. You can apply up to 10 segments per exploration. You can apply up to 10 filters per tab."
      - "You can apply up to 20 dimensions and 20 metrics to an exploration."
      - "An exploration can contain up to 10 visualizations."
  - url: https://support.google.com/analytics/answer/13331292
    quotes:
      - "10 million events for standard Google Analytics properties"
  - url: https://support.google.com/analytics/answer/7667196
    quotes:
      - "The data retention setting only affects explorations and funnel reports."
      - "longer than your retention period, then data for that additional time is not visible in reports"
  - url: https://support.google.com/analytics/answer/9327974
    quotes:
      - "In an open funnel, users can enter the funnel in any step. In a closed funnel, users must enter the funnel in the first step."
      - "To add or edit steps, click the edit pencil"
      - "You can define up to 10 steps in the funnel."
      - "closed funnels look for the first instance of step 1 in the user event stream"
      - "a user can only enter the funnel once"
      - "Steps that indirectly follow the previous step can have other intervening actions. Steps that directly follow the previous step must occur immediately after the previous step."
  - url: https://support.google.com/analytics/answer/12229528
    quotes:
      - "100,000 rows for reports and explorations"
  - url: https://support.google.com/analytics/answer/9304353
    quotes:
      - "A user segment for users with a purchase event will return all the activities of these users"
      - "A session segment for sessions with a purchase event will return only the activities in today's session, the one where the purchase happened."
      - "An event segment for purchase events will return only the single purchase event"
      - "available only to the user who created them and only within the exploration where they were created"
      - "Property level segments can only be created and edited by users with Editor or above permissions."
  - url: https://support.google.com/analytics/answer/11161109
    quotes:
      - "Most templates include only data from users who consented to the use of identifiers, except for the free-form and segment-overlap templates"
  - url: https://support.google.com/analytics/answer/11198161
    quotes:
      - "Data may not be synchronized between Explorations and Reporting."
order: 2
---

Explore answers questions that standard reports cannot: funnels, sequences, overlaps, and your own mix of dimensions. The price is a shorter memory. It can only see data inside the [retention period](doc:google-analytics/admin/data-retention),[^3] which is [[fact:google-analytics#retention_default]] unless someone changed it.[^1]

## Pick a technique

Google offers seven:[^1]

| You want to | Use |
|---|---|
| Cross two or more dimensions | Free form |
| See where people drop out | Funnel exploration |
| See what people do before or after something | Path exploration |
| Compare groups and who is in both | Segment overlap |
| See if people come back | Cohort exploration |
| Follow one visitor | User exploration |
| Find which channels bring valuable customers | User lifetime |

## Build a table

1. Click **Explore**, then create a blank exploration.
2. In **Variables**, set the dates. Then click **+** beside Dimensions and Metrics, choose what you need and click **Import**.
3. Drag them into **Tab settings**: dimensions to Rows, metrics to Values.
4. Add a filter or segment to narrow it.

These are the steps in Google's guide.[^1]

## Build a funnel

1. Choose **Funnel exploration** and click the pencil beside **Steps**.
2. Add up to 10 steps, such as the events `view_item`, `add_to_cart`, `begin_checkout`, `purchase`.
3. Decide if it is **open**. A closed funnel counts people only from the moment they do step 1. An open one lets them join at any step.
4. Choose "directly followed by" only if nothing may happen in between. "Indirectly" is usually right.

Each person is counted once, however often they go through the steps,[^4] so the last step shows buyers, not orders.

## Segments

Suppose a shopper views a product on Monday. On Tuesday they return, add it to the cart and buy it. Both sessions fall inside your date range. Apply the same condition, `event_name = purchase`, at three different scopes.[^6]

| Segment scope | Events included in this example | Question it answers |
|---|---|---|
| User | Monday's product view and both Tuesday events | What did buyers do across visits? |
| Session | Tuesday's cart addition and purchase | What happened during visits that produced orders? |
| Event | Only the purchase | Which purchase events occurred? |

If the product view disappears when you switch from user to session scope, check whether it happened on an earlier visit before investigating the tag. A segment stays in its exploration unless an Editor saves it to the property.[^6]

## Share

Only you can see a new exploration. To share it you need the Analyst role or higher. Others can then view it but not edit it; they make a copy instead. Only its creator can delete it.[^1]

You can export to Sheets, CSV or PDF from the top right.[^1] Exports stop at 100,000 rows.[^5]

## Limits

Google sets these limits on a free property:[^1]

- 200 explorations per person and 500 shared per property
- 20 dimensions and 20 metrics
- 10 visualizations and 10 segments per exploration
- 10 filters per tab

Above [[fact:google-analytics#sampling_limit]] in one query, results are [sampled](doc:google-analytics/troubleshoot/why-numbers-differ#sampling).[^2] Shorten the dates or use BigQuery.

Explorations and standard reports can disagree, because the two may not be in step.[^8] Most techniques other than free form and segment overlap also leave out the visitors GA4 models.[^7] Use the standard report as the official number and the exploration for the pattern.
