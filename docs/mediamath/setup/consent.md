---
title: Consent
summary: MediaMath appears in the old TCF v2.0/2.1 vendor list as vendor 79 but not in the current TCF v2.2 list, so a TCF consent tool cannot pass it consent; gate MediaMath pixels on your own consent decision.
status: reviewed
checked: 2026-12-16
sources:
  - https://vendor-list.consensu.org/v2/vendor-list.json
  - https://vendor-list.consensu.org/v3/vendor-list.json
  - https://vendor-list.consensu.org/v3/archives/vendor-list-v2.json
  - https://apidocs.mediamath.com/guides/audience-onboarding
order: 4
---

## TCF

MediaMath, Inc. is vendor 79 in the IAB Europe Global Vendor List for TCF v2.0 and v2.1, whose last update was in November 2023. It is not in the TCF v2.2 list at all: not in the first v2.2 list from May 2023, nor in the current one (December 2026). Neither Infillion nor MediaMath is listed under another name.

In practice a TCF v2.2 consent tool has no vendor to ask about, and MediaMath has not published how its current pixels handle a TCF string. If you need opt-in consent for advertising cookies, hold MediaMath pixels until your consent tool grants advertising or marketing consent, and list MediaMath (Infillion) in your banner text as a non-TCF vendor.

## Server events

The Event API sends personal data such as device IDs and IP addresses. MediaMath's guide is clear that clients may send their own first-party data under a standard services agreement, and that data partners must follow its audience data policy. Consent for that use is yours to collect.

## Hashed identifiers

`mt_exem` and `mt_excl` take SHA-256 hashes of an email or account ID. Hashing is pseudonymization, not anonymization; the same consent rules apply.
