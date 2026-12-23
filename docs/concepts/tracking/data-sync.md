---
title: "Syncing platforms"
group: "Pipelines and APIs"
order: 3
summary: "Keeping customers, orders and products the same in two systems: how changes get missed, how records overwrite each other, and how to prove they match."
status: proven
checked: 2026-12-22
sources:
  - url: https://shopify.dev/docs/apps/build/webhooks/best-practices
    quotes:
      - "Webhook delivery isn't always guaranteed, and your app can miss or mishandle events for other reasons"
      - "Use these filters to build a job that fetches all objects updated since the last time the job ran."
      - "use reconciliation jobs to periodically fetch data from Shopify"
  - url: https://docs.airbyte.com/platform/using-airbyte/core-concepts/sync-modes/incremental-append
    quotes:
      - "if modifications to the underlying records are made without properly updating the cursor field, then the updated records won't be picked up"
      - "By convention, sources should prefer resending data if the cursor field is ambiguous."
      - "Incremental will never delete or mutate existing records."
      - "Only the state of data at the time the sync runs will be reflected in the destination."
      - "A cursor is the value used to track whether a record should be replicated in an incremental sync."
  - url: https://www.rfc-editor.org/rfc/rfc9110.html
    quotes:
      - "to prevent accidental overwrites when multiple user agents might be acting in parallel on the same resource"
      - "prevent the request method from being applied if the target resource is in an unexpected state"
  - url: https://docs.airbyte.com/platform/using-airbyte/core-concepts/sync-modes/incremental-append-deduped
    quotes:
      - "if your source supports emitting deleting records (e.g. an CDC database source)"
---

Two systems that hold the same customers or orders drift apart unless something keeps them together. Before choosing a tool, decide which system owns each field. The worst trouble comes from two systems that both believe they own the email address.

## Decide who owns what

Write it down for each field, not for each system. The shop may own the order total while the CRM owns the account manager. Copy each field in one direction only, and make it read-only on the receiving side if you can.

Match records on an ID that does not change. Store the other system's ID next to your own when the link is first made. Matching on email creates a second person each time somebody changes address.

## Webhooks, polling, or both

A webhook tells you about a change at once, but can be lost. A regular fetch arrives late but catches what was missed. Shopify advises using both: webhooks for speed, and a job that asks for everything updated since its last run, because delivery is not guaranteed.[^1] [Webhook failures](doc:concepts/tracking/webhook-failures) covers the first half.

## How the regular job misses changes

Such a job remembers a cursor, usually the latest `updated_at` it has seen, and asks for anything newer. It has known gaps:

| Gap | What to do |
|---|---|
| A change that does not touch `updated_at`, such as a direct edit in the database, is never picked up[^2] | Fetch everything again from time to time |
| Two records share a timestamp and only one had been saved when the job ran | Ask for "at or after" the cursor, and overlap by a few minutes |
| A record changed twice between runs, and only its final state is copied[^2] | Use an event log if you need the history |
| A deleted record is no longer there to be returned | Compare the lists of IDs, or use a source that reports deletions, such as a database change log[^4] |

The overlap means that some records arrive twice, which is the right trade. Airbyte's convention, too, is to send again when in doubt.[^2] It is harmless as long as you write each record by its ID, updating if it exists and inserting if not.

Move the cursor forward only after the batch is safely stored. If you move it first and the write fails, that batch is lost without an error. Take the cursor from the source's timestamps, not from your server's clock.

## Stop records overwriting each other

If both sides can edit a field, two people will sooner or later change it at the same moment. "Last write wins" is simple and throws one change away without telling anyone.

HTTP has a guard against this. The server gives each version of a record a tag, and you send it back in an `If-Match` header with your update. If the record has changed since you read it, the server refuses with `412`, and you read it again before deciding.[^3] Check whether your API supports it. If not, compare the update time just before you write, which narrows the gap without closing it.

**Loops** are the other trap in two-way syncs. System A updates B, B announces a change, and that updates A, which announces a change. Before writing, compare the values and skip the write if nothing differs. Mark the changes your integration makes, and ignore them when they come back.

## Prove that they match

A sync that reports "success" has only said that it did not crash. Once a day, compare the two systems themselves:

1. Count the records created on a day that is already complete, in both.
2. Compare a sum that matters, such as order value by day.
3. Pick some recently changed records and compare them field by field.
4. Alert on the difference, and on the age of the newest record. A job that stopped running raises no errors.

Before you call a difference a fault, rule out the time zone. One system that closes its day at midnight UTC and another at midnight local time will disagree every day, by a different amount. Rules about test orders, cancellations and tax are the next suspects.

Customer data copied to a second system must also be [deleted there](doc:concepts/consent-and-privacy/data-retention) when someone asks. A sync that ignores deletions keeps people you promised to forget.
