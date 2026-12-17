---
title: Marketing channels
summary: Marketing channel rules assign each visit's traffic source to a channel such as Paid Search or Email, run in order on every hit, and never change past data.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/marketing-channels/mc-proc-rules.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/marketing-channels/visitor-engagement.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/marketing-channels/c-channels.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/c-marketing-channels/c-faq.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/c-marketing-channels/mchannel-best-practices.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/c-marketing-channels/c-getting-started-mchannel.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
order: 16
---

Adobe Analytics has no fixed channel grouping. Each report suite has its own ordered list of **marketing channel processing rules** that you write, which fill the **Marketing Channel** and **Marketing Channel Detail** dimensions. An **Automatic setup** creates a starting set of rules (paid search, natural search, social, referring domains and so on), which most teams then edit.

## Set up the rules

1. Open [[fact:adobe-analytics#rs_settings_path]] → **Marketing Channels**.
2. Under **Marketing Channel Manager**, create the channels you need, for example Paid Search, Email, Display, Affiliates, Social, Natural Search, Referring Domains, Direct, Internal.
3. Under **Marketing Channel Processing Rules**, add a rule per channel: conditions on page URL, query string parameter, referrer, search engine and similar, plus what to put in the channel detail (often the campaign code or referring domain).
4. Put them in order. Specific rules (paid campaigns identified by a parameter) go first; broad catch-alls (referring domains) go near the end.
5. Set **Override Last-Touch Channel** for each channel.
6. Set [[fact:adobe-analytics#mc_expiration_path]]. The default visitor engagement period is [[fact:adobe-analytics#mc_engagement_default]].

Rules run in order on every hit, not only the first hit of a visit. A rule with a loose condition, such as "page URL exists", matches every page view and steals credit. Text comparisons are not case-sensitive.

## Direct, Internal and overrides

Adobe's recommended last rules are:

- **Direct**: no referrer and first page of the visit.
- **Internal** (also called Session Refresh): referrer matches your internal URL filters and first page of the visit, which happens when a visit times out and the visitor carries on.

Turn **Override Last-Touch Channel** off for both, so a returning visitor who types the address does not erase the email or ad that brought them. Leave it on for the others, which also makes custom attribution models in Workspace work as intended. Adobe now advises against using Direct and Internal at all with custom attribution models.

Hits that match nothing are reported as **No Channel Identified**. A final catch-all rule for external referrers keeps that bucket small.

## First touch, last touch and expiration

Each visitor has a first-touch and last-touch channel. Both reset after the engagement period passes with no activity on that browser. The legacy First Touch and Last Touch dimensions still exist, but the generic **Marketing Channel** dimension used with a Workspace attribution model gives more choice of models and lookback windows.

## What you cannot do

- **Change the past.** New or reordered rules apply from the time you save them. Channel rules run after processing rules, so a processing rule can prepare a value for them to test.
- **Classify only one side.** Classifications on channels apply to first and last touch together.

For Adobe Advertising traffic, rules can test the **AMO ID** and **AMO EF ID** conditions, which read the Adobe Advertising tracking codes. See [Adobe Advertising](doc:adobe-advertising).
