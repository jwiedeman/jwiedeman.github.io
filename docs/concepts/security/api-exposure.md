---
title: "Exposed API keys"
group: "Attacks and exposure"
order: 5
summary: "Which analytics and advertising keys may appear in page source, which must not, and what to do when one leaks."
status: proven
checked: 2026-12-22
sources:
  - url: https://ppc.land/google-analytics-filter-blocks-data-from-domains-not-on-an-approved-list/
    quotes:
      - "the measurement ID sits in tracking code that anyone viewing a page can read"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events
    quotes:
      - "Important: The api_secret is private. Don't expose it in the client-side code of your website or app."
      - "Exposing the api_secret allows unauthorized parties to send arbitrary or spam data to your Google Analytics property, which can corrupt your reporting."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/get-started
    quotes:
      - "To use the Conversions API, you need to generate an access token. Pass the access token as a parameter in each API call."
  - url: https://posthog.com/docs/api
    quotes:
      - "These don't require authentication, but use your project token to handle the request."
      - "They require authentication and the scopes for the operation."
  - url: https://docs.stripe.com/keys
    quotes:
      - "You can use it on the client side and expose it publicly, but it supports only limited API operations."
      - "A secret key (sk_... or rk_...) authenticates server-side requests."
      - "Never put a secret key directly in your code, or use a secret key from client code such as a browser session or mobile app."
  - url: https://firebase.google.com/docs/projects/api-keys
    quotes:
      - "API keys restricted to Firebase services do not need to be treated as secrets"
      - "data is enforced using Firebase Security Rules"
  - url: https://developers.google.com/maps/api-security-best-practices
    quotes:
      - "You are financially responsible for charges caused by abuse of unrestricted API keys."
  - url: https://vite.dev/guide/env-and-mode
    quotes:
      - "Variables prefixed with VITE_ will be exposed in client-side source code after Vite bundling."
  - url: https://trufflesecurity.com/blog/google-fixes-the-gemini-api-key-privilege-escalation-issue
    quotes:
      - "Nearly 3,000 Google API keys"
      - "had silently gained access to the Gemini API"
      - "Reports piled up of unexpectedly large bills"
  - url: https://ai.google.dev/gemini-api/docs/api-key
    quotes:
      - "The Gemini API rejects requests from **unrestricted standard keys**."
  - url: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository
    quotes:
      - "first revoke or rotate the secret"
      - "you generally don't need to rewrite repository history"
      - "If the commit that introduced the sensitive data exists in any forks, it will continue to be accessible there."
  - url: https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning
    quotes:
      - "When a partner secret is detected, we notify the provider so they can take action, such as revoking the credential."
  - url: https://developers.facebook.com/docs/meta-pixel/get-started
    quotes:
      - "your-pixel-id-goes-here"
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - "https://www.googletagmanager.com/gtm.js?id=GTM-XXXXXX"
---

Anything a browser downloads is public: page source, scripts, the contents of a tag manager container. Some keys are made to be seen there. Others give control over your data or your money, and must stay on a server.

## Which key is which

| Key | In the page? |
|---|---|
| GA4 measurement ID, Meta pixel ID, GTM container ID | Yes. Each sits in the code that the page loads, so anyone can read it[^1][^13][^14] |
| GA4 Measurement Protocol `api_secret` | No. Whoever has it can send false data to your property[^2] |
| Meta Conversions API access token | No. It authorizes each server call[^3] |
| PostHog project token | Yes, it only sends events and reads flags. The keys for the private endpoints: no[^4] |
| Stripe publishable key (`pk_`) | Yes, by design[^5] |
| Stripe secret key (`sk_`, `rk_`) | No, not in any browser or app code[^5] |
| Firebase API key | Yes, if it is restricted to Firebase services. Security Rules protect the data, not the key[^6] |
| Google Maps key | Yes, but only with restrictions. You pay for what others do with an open one[^7] |

For a tool not listed here, ask what the key can do. If it only submits data, it can be public. If it can read, change or spend, it cannot.

A public ID still has a weakness: anyone can copy it and send events with it. That is a matter of [fake traffic](doc:concepts/security/domain-spoofing), not of secrecy.

## Where marketing keys leak

- **Custom HTML tags.** A server-side call, such as a Measurement Protocol or Conversions API request, is pasted into a browser tag to save time. The secret is now in the container that every visitor downloads. Make those calls from a [server](doc:concepts/tracking/server-side-tracking).
- **Front-end environment variables.** Build tools copy some of them into the script file. Vite does so with every variable that starts with `VITE_`.[^8] The name "environment variable" does not make a value private.
- **Repositories, tickets and chat.** A key in a private repository is one permission change away from being public.

To check, open the site, search all loaded scripts in the developer tools for `secret`, `token` and `sk_`, and look through the request addresses in the network panel.

## A public key can gain new powers

Early in 2026 the security firm Truffle Security showed that nearly 3,000 Google API keys, many made years earlier for Maps and similar services, had silently gained access to the Gemini API. Some owners received very large bills.[^9] The Gemini API now rejects standard keys that have no restrictions.[^10]

The lesson outlasts that case. Restrict every key to the one service it was made for, use one key per site, and set a spending limit where the provider has one.

## When a secret has leaked

1. **Revoke or replace it first.** GitHub gives the same advice, and adds that once the secret no longer works you generally need not rewrite the repository's history.[^11] Deleting the file is not enough: the old commit still holds it, and so does every fork that has that commit.[^11]
2. **Put the new key on the server** before you switch the old one off, so that no conversions are lost in between.
3. **Look at what was done with it.** For an analytics secret, search for events that your site could not have sent. For an ad platform or payment key, read the account's change history.
4. **Mark the period in your reports.** False events cannot be told apart later unless somebody wrote down the dates.

Secret scanning on GitHub also tells some providers directly when it finds one of their keys, and they may revoke it themselves.[^12] A server integration that stops without warning can have this cause.
