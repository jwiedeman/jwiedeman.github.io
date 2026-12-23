---
title: "Schema validation"
group: "Pipelines and APIs"
order: 4
summary: "Checking events against a written definition: what analytics tools do with bad events, and the JSON Schema defaults that let mistakes through."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/troubleshooting
    quotes:
      - "accept values with incorrect types, and it silently ignores parameters that"
      - "Google Analytics silently drops parameters beyond this limit"
  - url: https://developer.mixpanel.com/reference/import-events
    quotes:
      - "/import will validate the supplied events and return a 400 status code if any of the events fail validation"
  - url: https://docs.snowplow.io/docs/fundamentals/failed-events/
    quotes:
      - "Failed events are not written to your atomic events table"
      - "These errors occur when an event or an entity does not match its schema."
      - "you can configure continuous loading of any offending events into a separate table"
      - "This feature is not retroactive"
  - url: https://json-schema.org/understanding-json-schema/reference/object
    quotes:
      - "By default, leaving out properties is valid."
      - "By default, providing additional properties is valid"
      - "additionalProperties only recognizes properties declared in"
      - "except that it can recognize properties declared in subschemas"
      - "New in draft 2019-09"
  - url: https://json-schema.org/draft/2020-12/json-schema-validation
    quotes:
      - "widely varying levels of validation, including no validation at all, for some or all format attributes"
      - "by default implementations are not required to support this keyword as an assertion"
  - url: https://json-schema.org/understanding-json-schema/reference/numeric
    quotes:
      - "Numbers as strings are rejected"
  - url: https://json-schema.org/understanding-json-schema/reference/string
    quotes:
      - "string is considered valid if the expression matches anywhere within the string"
  - url: https://docs.snowplow.io/docs/fundamentals/schemas/versioning/
    quotes:
      - "a breaking change is not backward compatible with historical data and increments the major version"
      - "Add / remove / rename an optional field Non-breaking Non-breaking"
      - "Change a field from optional to required Breaking Breaking"
      - "Change the type of an existing field Breaking Breaking"
---

A schema is a written definition of an event: which fields it has, their types, and which are required. Validation compares each event with it. The point is to find out about a renamed field on the day it changes, not when a quarterly report has a hole in it.

## What happens to a bad event

It depends on the tool, and some say nothing:

| Tool | A wrong type or field |
|---|---|
| GA4 Measurement Protocol | May accept a value of the wrong type, and silently drops parameters over its limits[^1] |
| Mixpanel import API | Rejected with reasons, if you ask for strict checking[^2] |
| Snowplow | Kept out of the main events table and set aside as a failed event[^3] |

So `value: "49,99"` can sit in a tool for months as text that no sum includes.

## Defaults in JSON Schema that let mistakes through

JSON Schema is the usual way to write these definitions. An empty rule permits everything, so a schema that looks strict often is not.

| Mistake | What the schema does by default | Fix |
|---|---|---|
| A field is missing | Valid[^4] | List it under `required` |
| A field is misspelled | Valid, as an unknown extra[^4] | `"additionalProperties": false` |
| `"format": "email"` holds nonsense | May be valid. Support for `format` ranges from full to none[^5] | Turn on format checking in your validator, or use `pattern` |
| `pattern` matches only part of the value | Valid if it matches anywhere in the string[^7] | Start with `^` and end with `$` |
| A price is sent as `"49.99"` | Rejected under `"type": "number"`[^6] | Convert it where the event is built |

`additionalProperties` has a catch: it sees only the properties declared beside it.[^4] A strict base schema that you extend with `allOf` rejects the fields you add. Since draft 2019-09, `unevaluatedProperties` does the same job but also sees the fields declared in the parts.[^4]

A purchase definition with these points applied:

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "required": ["event", "transaction_id", "value", "currency"],
  "additionalProperties": false,
  "properties": {
    "event": { "const": "purchase" },
    "transaction_id": { "type": "string", "minLength": 1 },
    "value": { "type": "number", "minimum": 0 },
    "currency": { "type": "string", "pattern": "^[A-Z]{3}$" }
  }
}
```

No schema can tell that a value is wrong but well formed, such as a total that includes tax when it should not. Compare totals with the [shop's own records](doc:concepts/ecommerce-tracking/revenue-discrepancies) for that.

## Where to check

**In the build.** Run the site's test journeys and validate every event they send. This is the cheapest place to stop a mistake, because nothing has been recorded yet.

**On arrival.** Check real events as they reach your server or pipeline, since test journeys never cover everything. Do not throw failures away. Put them in a separate table with the reason, so they can be repaired. Snowplow offers this as a setting, but only for events that fail after you turn it on.[^3]

**Never by blocking the page.** A failed check must not stop a checkout. Log it and carry on.

Alert on the share of events that fail, not on each one. Bots and old cached pages always produce a few.

## Change a schema without breaking history

Adding an optional field is safe. Making an optional field required, or changing a type, is a breaking change and calls for a new major version, according to Snowplow's rules.[^8] In practice, send the old and new fields side by side until nothing reads the old one. Apps need the longest overlap, because people keep old versions for months.

Keep the definitions in version control next to the code that sends the events, and give each one an owner. In Segment, [Protocols](doc:segment/use/protocols) does this job.
