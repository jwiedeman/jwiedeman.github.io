---
title: Server-side and offline events
summary: Criteo's server-side route is a pair of Google Tag Manager templates (a web client tag and a server tag, "S2S v2") set up with your Criteo contact; offline sales go in by feed or API.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/criteo/sgtm-criteo-tag-s2sv2
  - https://github.com/criteo/gtm-criteo-client-s2sv2
  - https://help.criteo.com/kb/guide/en/understanding-first-party-data-k2tUNqdhkV.md
  - https://help.criteo.com/llms.txt
order: 4
---

Criteo recommends the browser OneTag first. Its help center says server-side and client-side integrations can add latency and reduce Privacy Sandbox access compared with OneTag. Use the server route when you already run a GTM server container and want to forward events from it.

## Server-side Google Tag Manager (S2S v2)

Criteo publishes two templates on GitHub that work together:

| Template | Container | Does |
|---|---|---|
| **Criteo Client Tag for S2S v2** | Web | Calls Criteo's identification service and keeps Criteo's first-party ID in a cookie named `crto_fpid` |
| **Server-side Criteo Tag for S2S v2** | Server | Forwards web events to Criteo's servers, adding `crto_fpid` and a few fields |

The server tag does not reformat events; Criteo maps them on its side. You need a **partner ID** and an **application ID** (Criteo suggests the form `com.advertisername.sgtm`) from your Criteo contact before it will work. Criteo publishes no public field reference for this route, so plan the setup with them.

## Offline sales

Store and call-center sales can be sent as a flat file feed or through Criteo's offline sales onboarding API. Each line is one item; lines of the same transaction share an `event_id`. Both are set up with Criteo; the help center has guides for each.

## Apps

Criteo publishes Android and iOS events SDKs on GitHub for app retargeting. We have not reviewed them.
