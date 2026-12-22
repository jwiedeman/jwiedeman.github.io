---
title: Marketing channels
summary: Marketing channel rules assign each hit's traffic source to a channel such as Paid Search or Email. They run in order as data arrives and never change past data.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/marketing-channels/mc-proc-rules.md
    quotes:
      - 'Marketing Channel processing rules allow you create logic that determines the value for the'
      - 'All text fields are evaluated as **case-insensitive**.'
      - 'it creates a rule for each channel generated during setup'
      - 'The primary tracking code used by the Adobe Advertising and Advertising Analytics integrations.'
      - 'The secondary tracking code used by Adobe Advertising.'
      - 'Referrer Is Conversational AI'
      - '| **[!UICONTROL Is First Hit of Visit]** | The hit was the first in a visit. |'
      - 'set [Marketing Channel](/help/components/dimensions/marketing-channel.md)'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/c-marketing-channels/c-getting-started-mchannel.md
    quotes:
      - 'This setup provides several pre-configured channels that you can customize.'
      - 'You cannot access this page again unless you select another report suite that does not contain marketing channels.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/marketing-channels/c-channels.md
    quotes:
      - 'or create your own (up to a total of 25)'
      - 'You cannot delete a channel.'
      - 'It is a best practice to uncheck the override last-touch option for Direct and Internal channels'
      - '**[!UICONTROL Marketing Channel Manager]**'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/marketing-channels/visitor-engagement.md
    quotes:
      - 'The default expiration setting is 30 days.'
      - 'Both the first and last-touch channels for a visitor will reset after 30 days of inactivity on that browser.'
      - '**[!UICONTROL Marketing Channel Expiration]**'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
    quotes:
      - 'Every hit runs through marketing channel processing rules'
      - 'Custom rules applied to your data by your organization.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/c-marketing-channels/c-faq.md
    quotes:
      - 'Changing processing rules do not affect data retroactively.'
      - 'Keep in mind that these rules process for every hit that a visitor makes on your site, not only the first visit.'
      - 'because a page URL always exists'
      - 'It should be one of the last (or the last) rule sets, because processing order is important.'
      - '**[!UICONTROL Referrer]** and **[!UICONTROL Does Not Exist]** and **[!UICONTROL Is First Page of Visit]**'
      - '**[!UICONTROL Referrer Matches Internal URL Filters]** and **[!UICONTROL Is First page of Visit]**'
      - 'Since the referring URL is an internal domain, the visit will be classified as Session Refresh.'
      - 'the report displays the data in the [!UICONTROL No Channel Identified] row on the report'
      - 'This kind of rule serves as a catch-all'
      - 'because they cannot take credit from other persisting channels'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/c-marketing-channels/mchannel-best-practices.md
    quotes:
      - 'Direct and Internal/Session Refresh channels are not recommended for use with custom attribution models.'
      - 'You should enable this for all channels except for Direct or Internal/Session Refresh'
      - 'Explicit first/last touch dimensions are no longer needed'
      - 'offer greater control over the lookback windows and more variety'
      - 'Setting the Visitor Engagement period to the minimum of "1 Day" minimizes the likelihood of persisting values.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/marketing-channels/classifications-mchannel.md
    quotes:
      - 'You cannot classify one without classifying the other.'
order: 16
---

Adobe Analytics has no fixed channel grouping. Each report suite has its own ordered list of **marketing channel processing rules** that you write. They fill the **Marketing Channel** and **Marketing Channel Detail** dimensions.[^1][^5] On a report suite that has no channels yet, an **automatic setup** offers a starting set you can edit. It is not offered again once channels exist.[^2]

## Set up the rules

1. Open [[fact:adobe-analytics#rs_settings_path]] → **Marketing Channels**.
2. Under **Marketing Channel Manager**, create the channels you need, such as Paid Search, Email, Display, Social, Natural Search, Referring Domains, Direct and Internal. You can have up to 25, and a channel cannot be deleted, so do not create them casually.[^3]
3. Under **Marketing Channel Processing Rules**, add a rule for each channel: conditions on page URL, query string parameter, referrer and similar, plus the value for the channel detail.[^1]
4. Put them in order. Specific rules, such as paid campaigns identified by a parameter, go first. Broad ones, such as referring domains, go last or nearly last.[^6]
5. Set the last-touch override for each channel (see below).
6. Set [[fact:adobe-analytics#mc_expiration_path]]. The default visitor engagement period is [[fact:adobe-analytics#mc_engagement_default]].[^4]

Rules run on every hit, not only the first hit of a visit. A rule with a loose condition, such as "page URL exists", matches every page view and takes the credit.[^6] Text comparisons ignore case.[^1]

## Direct, Internal and overrides

Adobe's definitions for the two channels without a campaign are:[^6]

- **Direct**: the referrer does not exist, and it is the first page of the visit.
- **Internal** (also called Session Refresh): the referrer matches your internal URL filters, and it is the first page of the visit. This happens when, for example, someone returns to a tab left open after their session timed out.

The rule editor calls the first-page condition **Is First Hit of Visit**.[^1]

Turn the last-touch override **off** for both, so a returning visitor who types the address does not erase the email or ad that brought them.[^3][^6] Leave it **on** for all other channels. Adobe also recommends against using Direct and Internal with custom attribution models.[^7]

Hits that match no rule can end up as **No Channel Identified**. A final catch-all rule for external referrers keeps that row small.[^6]

## First touch, last touch and expiration

Each visitor has a first-touch and a last-touch channel. Both reset after the engagement period passes with no activity on that browser.[^4] Adobe now says the separate first-touch and last-touch dimensions are no longer needed: use **Marketing Channel** with an attribution model in Workspace, which offers more models and control over the lookback window. For that approach it suggests setting the engagement period to its minimum, one day, so old values do not persist.[^7]

## Limits to plan around

- **Rules do not change the past.** A new or reordered rule applies only to data collected afterwards.[^6]
- **They run after processing rules**, so a processing rule can prepare a value for them to test.[^5]
- **Classifications apply to both touches.** You cannot classify first touch without last touch.[^8]

For Adobe Advertising traffic, rules can test the **AMO ID** and **AMO EF ID**, its primary and secondary tracking codes. There is also a condition for referrers that are conversational AI tools.[^1] See [Adobe Advertising](doc:adobe-advertising).
