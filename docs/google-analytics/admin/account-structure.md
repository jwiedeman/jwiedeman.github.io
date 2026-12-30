---
title: Account structure
summary: One account per legal entity, one property per brand or product, and one web stream per property. Splitting too much is harder to undo than splitting too little.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/9679158
    quotes:
      - "A collection of properties whose data is owned by a single legal entity"
      - "In general, you should set up one account per company and one property per brand or business unit"
      - "If data should generally be analyzed together (product line, brand, application), data should be in one property"
      - "The best practice is to use a maximum of 3 data streams per property: 1 single web data stream to measure the web user journey and 1 app data stream each for iOS and Android."
      - "To ensure consistent user and session reporting for web journeys that span domains, use a single web data stream combined with cross domain measurement."
      - "Subproperties replace the need for views."
      - "you cannot restrict access to these collections; all property users will be able to see them"
      - "each subproperty or roll-up property hit costs 0.5 of an event hit"
  - url: https://support.google.com/analytics/answer/9304153
    quotes:
      - "You can add up to 2,000 properties (any combination of Universal Analytics and Google Analytics properties) to an Analytics account."
      - "To raise this limit, contact your support representative."
  - url: https://support.google.com/analytics/answer/11526039
    quotes:
      - "Roll-up properties are available only to Google Analytics 360 accounts"
      - "a single user whose data is collected in multiple data streams is counted as a separate user in each data stream"
      - "A roll-up property can have a maximum of 200 source properties."
      - "Roll-up properties start accumulating data from their source properties starting on the date each source property is added to the roll-up property."
      - "Roll-up properties do not inherit users from source properties."
  - url: https://support.google.com/analytics/answer/11525732
    quotes:
      - "Subproperties are available only to Google Analytics 360 accounts"
      - "You can create up to 400 subproperties from each source property."
      - "The subproperties you create count toward the limit of 2,000 properties per account."
      - "You add users to a subproperty and configure their access just as you would for any property."
      - "If you remove a user from a source property, that user is also removed from its subproperties."
      - "If you move a source property to the Trash, all its subproperties are also moved to the Trash."
  - url: https://support.google.com/analytics/answer/9143382
    quotes:
      - "For example, the hostname of 'www.example.com/contact.html' is 'www.example.com'."
  - url: https://support.google.com/analytics/answer/14640851
    quotes:
      - "This feature is only available for Google Analytics 360 properties."
      - "Click Publish to publish the collection to only the selected users and groups."
  - url: https://support.google.com/analytics/answer/9305587
    quotes:
      - "Can see settings and data; can change which data appears in reports"
      - "Can create, edit, and delete created explorations."
order: 1
---

| Level | What it is | How many |
|---|---|---|
| Account | The legal owner of the data | One per company[^1] |
| Property | One set of users and reports | One per brand or business unit;[^1] up to 2,000 per account, more through Google support[^2] |
| Data stream | A website or app that sends data | At most one web, one iOS and one Android per property is Google's advice[^1] |

There are no views, the level Universal Analytics had below the property. Their replacement, the subproperty, needs Analytics 360.[^1]

## One property or several?

Google's test is whether the data should generally be analyzed together.[^1] In practice, ask whether the same people use both sites.

- **Same customers, same team:** one property. A shop, a blog and a help center belong together, even on different domains. Use one web stream and [cross-domain measurement](doc:google-analytics/setup/cross-domain).[^1]
- **Separate brands with separate teams:** one property each.[^1]
- **Staging and test sites:** we advise a property of their own, so that test orders never reach real reports.
- **A client's site:** the client should own the account and [add the agency](doc:google-analytics/admin/add-users), never the reverse. The account is meant to belong to whoever legally owns the data.[^1]

If in doubt, start with one. Google's tool for joining properties, the roll-up, is for 360 only and starts from the day each property is added,[^3] so two properties that should have been one stay separate in the free version.

## Why one web stream

Cross-domain measurement works inside one stream. Without it, someone who visits two of your sites, each with its own stream, is counted as two users.[^3] Send every site to the same stream and tell them apart with the **Hostname** dimension, which holds the domain of the page.[^5]

### A store, a checkout and a staging copy

Suppose a shopper browses `shop.example.com` and pays on `checkout.example.net`. The same team owns both sites. Send both production sites to the same web stream and [configure the two domains](doc:google-analytics/setup/cross-domain).[^1] Use the hostname to compare pages that share a path such as `/account`.[^5]

Send `staging.example.com` to a separate test property, and place a test order to confirm that it arrives there. Filtering by hostname instead would hide staging orders in that one report, but they would still be in the production property.

## Restricting who sees what

In the free version, you can build a report collection for one team, but every user of the property sees it.[^1] In 360, an Administrator can publish a collection to chosen people only.[^6] That tidies the menu but does not lock the data, because even a Viewer can build explorations.[^7] Only [cost and revenue figures](doc:google-analytics/admin/roles) can be hidden from someone with access. In the free version, a team whose data must stay private needs its own property.

Analytics 360 adds two tools. Every event copied into either is billed as half an event.[^1]

- **Subproperty**: a filtered copy of one property, with its own users. Up to 400 per source, and each counts toward the 2,000. Removing someone from the source also removes them here, and trashing the source trashes its subproperties.[^4]
- **Roll-up property**: up to 200 properties combined. It does not inherit their users, so add people separately.[^3]
