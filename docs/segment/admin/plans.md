---
title: 'Plans and billing'
summary: 'Segment bills by monthly tracked users; Free covers 1,000, Team starts at $120 a month for 10,000, and Business is quoted, with most governance features on Business only.'
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/en-us/products/connections/pricing
    quotes:
      - 'Pricing current as of December 2026'
      - 'Free covers 1,000 visitors at $0. Team starts at $120/month for 10,000, then adds $10 per 1,000 visitors beyond that.'
      - 'Monthly Tracked Users Up to 1,000 Base includes 10,000 Custom volume Throughput Limit Standard Standard Custom'
      - 'Additional 1,000 monthly tracked users (10K - 25K) + $12 Additional 1,000 monthly tracked users (25K - 100K) + $11 Additional 1,000 monthly tracked users (100K+) + $10'
      - 'Sources 2 Sources Unlimited Unlimited'
      - 'Warehouses 1 Warehouse 1 Warehouse Unlimited Sync frequency 1 per day 2 per day Custom schedule'
      - 'Seats 10 10 Unlimited'
      - 'Payment method Credit card Invoice Contract length Annual or Monthly (save up to 20% annually)'
      - 'HIPAA-eligibility (BAA Required) Regional Segment (EU or US)'
      - 'Optional add-on Protocols'
      - 'HIPAA-eligibility Add-on Regional Segment (EU or US)'
      - 'though going over your allotted MTUs on an annual plan can add charges'
  - url: https://www.twilio.com/docs/segment/guides/usage-and-billing/mtus-and-throughput
    quotes:
      - 'Segment counts the number of unique userIds, and then adds the number of unique anonymousIds that were not associated with a userId during the billing period.'
      - 'Most customers never hit this limit, and Business tier plans often have custom limits.'
      - 'If you have a 10,000 MTU plan, this means you can send up to a total of 2.5 million API calls and objects each month.'
      - 'the browser generates a new anonymousId for each incognito session'
      - 'the user generates a new anonymousId for each domain'
      - 'generates a new anonymousId each time you call it'
      - 'Event sources can create new MTUs because each event coming from this source includes either a userId or an anonymousId associated with the event.'
      - 'When you block an Event using a Tracking Plan, it does not count towards your MTU limit.'
      - 'If you enable violation forwarding, it generates 1 additional MTU in your workspace, total.'
      - 'If you are on an API billing plan, you are charged for the increased API volume'
      - 'if you send that data through the Segment Connections destination, it will affect your MTUs'
      - 'Extracting data with Reverse ETL doesn''t count toward your MTU usage.'
      - 'navigate to Settings > Usage and Billing > Usage'
      - 'how much data you have already used in the current billing period'
      - 'along with an overview of the last twelve months of data volumes'
      - 'batching doesn''t reduce your throughput usage'
  - url: https://www.twilio.com/docs/segment/guides/usage-and-billing/billing
    quotes:
      - 'If you exceed the 1,000 MTU limit once in a 6-month period, Segment locks your account but data is still able to flow through Segment.'
      - 'If you exceed the 1,000 MTU limit twice in a 6-month period, Segment locks your account and also stops sending and receiving data.'
      - 'Segment doesn''t issue refunds for the pre-paid portion of your annual bill after your trial ends.'
      - 'The Team trial is a 14-day free trial of Segment''s Team plan'
  - url: https://www.twilio.com/docs/segment/segment-app/iam/membership
    quotes:
      - 'Workspaces that are on Free or Team plans can only grant the workspace owner and source admin roles.'
  - url: https://www.twilio.com/docs/segment/guides/filtering-data
    quotes:
      - 'Destination filters are only available in workspaces that are on a Business Tier plan.'
      - 'Schema integration filters are available only on Business Tier workspaces.'
  - url: https://www.twilio.com/docs/segment/guides/what-is-replay
    quotes:
      - 'Replays are available only for Business Tier customers'
  - url: https://www.twilio.com/docs/segment/api/public-api
    quotes:
      - 'The Public API is available to Team and Business Tier customers.'
  - url: https://www.twilio.com/docs/segment/guides/ignore-bots
    quotes:
      - 'Segment doesn''t offer an out-of-the-box solution to filter or ignore bot traffic.'
      - 'bot traffic will still make it to Segment, affecting your MTU count'
      - 'As a matter of policy, Segment doesn''t provide refunds for bot-related MTU spikes'
  - url: https://www.twilio.com/docs/segment/segment-app/iam/sso
    quotes:
      - 'Segment supports Single Sign-On (SSO) for Business Tier accounts.'
order: 1
---

You pay for people, not events. Segment counts each distinct user ID in the billing month, then adds each anonymous ID that was never tied to a user ID.[^2] Events per person cost nothing extra, up to a throughput allowance most customers never reach. Some workspaces are on plans billed by API calls instead.[^2]

## The three plans

Prices are Twilio's published list prices as of December 2026.[^1]

| | Free | Team | Business |
|---|---|---|---|
| Monthly tracked users | [[fact:segment#free_mtus]] | [[fact:segment#team_mtus]] included | Quoted |
| Price | $0 | From [[fact:segment#team_price]] | Quoted |
| Extra users, per 1,000 | Not sold[^3] | $12 up to 25,000; $11 to 100,000; $10 above | Quoted |
| Sources | [[fact:segment#free_sources]] | Unlimited | Unlimited |
| Warehouses and loads | 1, daily | 1, twice daily | Unlimited, custom schedule |
| Seats | 10 | 10 | Unlimited |
| Roles | Owner and Source Admin only[^4] | Owner and Source Admin only[^4] | All [roles](doc:segment/admin/roles), single sign-on[^9] |
| Public API[^7] | No | Yes | Yes |
| Destination filters, schema filters[^5] | No | No | Yes |
| Protocols | No | No | Paid add-on |
| Replays[^6] | No | No | Yes |
| EU data storage | No | No | Yes |
| HIPAA eligibility | No | No | Add-on, with a signed BAA |

Team has a 14-day trial, is paid by card, and can be monthly or annual; Twilio says annual saves up to 20%.[^1] The prepaid part of an annual plan is not refunded once the trial ends.[^3] Business is invoiced.

The pricing page is not consistent about extra users on Team. Its FAQ gives $10 for every extra 1,000, while its comparison table gives the tiered $12, $11 and $10 above.[^1] Ask Twilio which applies before you budget.

## If you go over the free limit

The first time in six months that a Free workspace passes 1,000 tracked users, Segment locks the account but data keeps flowing. It unlocks after a full billing cycle back under the limit, or when you upgrade to Team. The second time, Segment also stops receiving and sending data, and the way out is to upgrade to Team.[^3]

## What raises the count

- **Anonymous traffic.** Every visitor who never logs in is a tracked user. A content site with a million visitors needs a million-user plan, even if only 2% sign up.
- **New anonymous IDs for the same person.** Private windows, cleared cookies, a second domain, or calling `reset()` too often each make a new one.[^2] See [Identify users](doc:segment/setup/identify-users#when-one-person-becomes-two).
- **Bots.** Segment has no bot filter, so crawlers that run JavaScript are counted, and as a rule it gives no refund for them.[^8] Drop them in your code (see [Filter data](doc:segment/use/filter-data)).
- **Event cloud sources.** Email and support tools that send events with their own IDs add people you may not otherwise track.[^2]

Events blocked by Protocols do not add to the count. Nor does Reverse ETL, unless you send its data through the Segment Connections destination. Forwarding blocked events to a separate source adds one user in total.[^2]

## See your usage

Open [[fact:segment#usage_path]]. It shows the plan, what it includes, what you have used this billing period, any overage, a daily report by source, and the last twelve months.[^2] Check it a week after any tracking change: a jump there is often an identity bug, not growth.

## Throughput

Some plans cap API calls plus objects per tracked user per month. Segment's example is a limit of 250 on a 10,000-user plan, which allows 2.5 million a month. Sending events in batches does not reduce the number counted.[^2] The published table calls Free and Team "Standard" without giving the number.[^1]
