---
title: "Webhook failures"
group: "Pipelines and APIs"
order: 8
summary: "Why webhooks are lost, refused or processed twice, with the time limits and retry rules of Shopify, Stripe and GitHub."
status: proven
checked: 2026-12-22
sources:
  - url: https://shopify.dev/docs/apps/build/webhooks/subscribe/https
    quotes:
      - "Any response outside the 200 range, including 3XX codes, is treated as an error."
      - "Shopify has a one-second connection timeout and a five-second timeout for the entire request."
      - "it retries 8 times over the next 4 hours"
      - "After 8 consecutive failures, the subscription is automatically deleted if it was configured using the Admin API."
      - "Shopify generates the signature using your app's client secret and the raw request body."
      - "For classic webhooks, retries keep the same X-Shopify-Webhook-Id"
      - "For Events, use Shopify-Webhook-Id"
  - url: https://docs.stripe.com/webhooks
    quotes:
      - "Stripe attempts to deliver events to your destination for up to three days with an exponential back off in live mode."
      - "Any manipulation to the raw body of the request causes the verification to fail."
      - "Our libraries have a default tolerance of 5 minutes between the timestamp and the current time."
      - "Stripe doesn't guarantee the delivery of events in the order that they're generated."
      - "Quickly returns a successful status code (2xx) before any complex logic that might cause a timeout."
      - "logging the event IDs you've processed, and then not processing already-logged events"
      - "This works for up to 30 days after the event creation."
  - url: https://docs.github.com/en/webhooks/using-webhooks/handling-failed-webhook-deliveries
    quotes:
      - "GitHub does not automatically redeliver failed deliveries."
      - "takes longer than 10 seconds to respond"
  - url: https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks
    quotes:
      - "If you request a redelivery, the X-GitHub-Delivery header will be the same as in the original delivery."
  - url: https://shopify.dev/docs/apps/build/webhooks/best-practices
    quotes:
      - "Your app shouldn't rely on receiving data from Shopify webhooks."
      - "use reconciliation jobs to periodically fetch data from Shopify"
      - "Shopify doesn't guarantee ordering within a topic"
  - url: https://shopify.dev/docs/apps/build/webhooks/troubleshoot
    quotes:
      - "Removed webhook subscriptions won't receive any deliveries unless you create them again."
      - "over the past 7 days"
  - url: https://docs.github.com/en/webhooks/testing-and-troubleshooting-webhooks/redelivering-webhooks
    quotes:
      - "You can redeliver webhook deliveries that occurred in the past 3 days."
---

A webhook is a request that another system sends to your server when something happens. Your side has a few seconds to answer. If it does not, what happens next is the sender's decision, and in some cases the event is simply gone.

## Know the sender's rules

| Sender | Time to answer | If you fail |
|---|---|---|
| Shopify | 5 seconds, and 1 second to connect[^1] | 8 retries over 4 hours. After 8 failures in a row, a subscription made through the Admin API is deleted[^1] |
| Stripe | Answer before doing any slow work[^2] | Retries for up to three days in live mode[^2] |
| GitHub | 10 seconds[^3] | No automatic retry. You can resend deliveries from the past 3 days yourself[^3] [^7] |

So a broken deploy on a Friday evening can cost nothing with Stripe, an unknown number of orders with Shopify, and every event with GitHub unless you resend them by Monday. After a Shopify outage, check that the subscription still exists. A removed one stays silent until you create it again.[^6]

## Find out which side failed

Start in the sender's delivery log, which shows whether the request was made and what your server answered. Shopify's covers the past 7 days.[^6]

| The log shows | Likely cause |
|---|---|
| No delivery | The subscription is missing, or it listens for another event, store or test mode |
| Timeout | You do the work before answering |
| `301` or `302` | The address changed: `http` to `https`, `www`, or a trailing slash. Shopify counts any redirect as a failure[^1] |
| `401` or `403` | Your signature check, a login wall, or a firewall that takes the sender for a bot |
| `404` or `405` | Wrong path, or a route that accepts only `GET` |
| `200`, but nothing happened | Your code accepted the event and failed later. Look in your own logs |

A connection error with no status points to DNS, a firewall or an [SSL certificate](doc:concepts/infrastructure/ssl-certificates). A browser can hide a missing intermediate certificate that a sender's server will not accept.

## Answer first, work later

Check the signature, save the event, return `200`, and process it from a queue. This removes most timeouts. It also means that a fault in your own logic does not use up the sender's retries, because you already hold the event.

## Why a signature check fails

The signature is calculated over the exact bytes of the body. Shopify and Stripe both need the raw body.[^1] [^2] A framework that parses the JSON for you, and a check that turns it back into text, produce different bytes. Read the raw body before any parser runs.

Other causes, in rough order of likelihood:

- The secret belongs to another endpoint, or to test mode.
- The server's clock is off. By default, Stripe's libraries tolerate a gap of 5 minutes.[^2]
- The secret was replaced on one side only.

Do not switch the check off to get events flowing. Without it, anyone who finds the address can post a fake order.

## Expect repeats and the wrong order

The same event can arrive twice, for example when your answer was lost on the way. Record each event ID and skip those you have seen.[^2] Shopify keeps the same `X-Shopify-Webhook-Id` when it retries a classic webhook (its newer Events use `Shopify-Webhook-Id`),[^1] and GitHub the same `X-GitHub-Delivery`.[^4] Make the ID a unique key in the database, so that two copies arriving together cannot both pass.

Neither Stripe nor Shopify promises order.[^2] [^5] An "updated" event can come before its "created". Take the event as a hint that something changed and fetch the current record, or compare its update time with the one you stored.

## Have a second route

Shopify says plainly not to rely on webhooks alone, and to run a job that regularly fetches data to fill the gaps.[^5] Do that for anything tied to money. [Syncing platforms](doc:concepts/tracking/data-sync) describes the job. To recover from an outage, resend from the sender's side where you can: Stripe's command-line tool can do it for 30 days after an event.[^2]
