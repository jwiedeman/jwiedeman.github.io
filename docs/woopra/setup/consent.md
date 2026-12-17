---
title: Consent and privacy
summary: Woopra tracks from the first page view and offers no consent mode; load it after consent, and use its settings to hide IP addresses, mark sensitive properties, exclude visitors and sign a data processing addendum.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.woopra.com/reference/the-javascript-snippet
  - https://docs.woopra.com/reference/woopraconfig
  - https://docs.woopra.com/docs/hide-ip-addresses
  - https://docs.woopra.com/docs/hide-sensitive-data
  - https://docs.woopra.com/docs/exclusions
  - https://www.woopra.com/gdpr
order: 6
---

The tracker sets its `wooTracker` cookie for two years and sends a page view as soon as `woopra.track()` runs. Woopra's developer documentation describes no consent mode or banner integration.

## Wait for consent

The snippet itself sends nothing: data starts flowing only with `config` and `track`. Load the snippet as usual and make those two calls only after the visitor agrees, or load the whole block only then. This follows from how Woopra describes the snippet; we have not tested it with a consent tool.

## Settings that reduce what is stored

| Need | Setting |
|---|---|
| Do not store IP addresses | **Hide IP Addresses** toggles in the project configuration |
| Hide emails or other personal fields from some colleagues | Mark the property **Sensitive** in the user schema, then hide sensitive information for a [group](doc:woopra/admin/roles). It then disappears from their reports, exports and API calls |
| Keep staff or bots out | **Exclusions** by IP, user name, ID, email, user agent or event property. Excluded requests are refused with `403` |
| Shorter cookie | `cookie_expire` in `woopra.config` |

Hiding a sensitive property is a display control; the data is still stored. To keep it out entirely, do not send it, or send it hashed.

## GDPR

Woopra describes itself as a processor and offers a data processing addendum on request. To erase a person, see [Delete data](doc:woopra/admin/delete-data). Woopra's public documentation does not state where data is hosted.
