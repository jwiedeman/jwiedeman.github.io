---
title: Events not firing
summary: 'On Ghost, signups happen in an iframe and finish in an email, so ordinary click and form triggers miss them. Track the page members land on instead.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/portal/src/components/frame.tsx
    quotes:
      - '<iframe ref={(node) => (this.node = node)}'
  - url: https://docs.ghost.org/members
    quotes:
      - 'someone who has opted to subscribe, and confirmed their subscription by clicking the link sent to their inbox'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/services/members/middleware.js
    quotes:
      - 'redirectUrl.searchParams.set(''success'', ''true''); redirectUrl.searchParams.set(''action'', ''signup'');'
      - 'customRedirect = mostRecentActiveSubscription.tier.welcome_page_url;'
      - 'redirectUrl.searchParams.set(''success'', String(success));'
      - 'if (action === ''signup'' || action === ''signup-paid'' || action === ''subscribe'') {'
      - 'if (urlUtils.isSiteUrl(redirectUrl)) {'
  - url: https://github.com/TryGhost/Source/blob/v1.7.7/partials/email-subscription.hbs
    quotes:
      - '<form class="gh-form" data-members-form>'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/services/members/members-api/members-api.js
    quotes:
      - 'if (member) { type = ''signin''; } else if (type !== ''subscribe'') { type = ''signup''; }'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/portal/src/utils/api.js
    quotes:
      - 'checkoutSuccessUrl.searchParams.set(''stripe'', ''success'');'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/services/members/members-api/controllers/router-controller.js
    quotes:
      - 'emailType = ''subscribe'';'
      - 'if (!member && !options.isAuthenticated && options.email) {'
      - 'Redirect to the original success url after sign up'
      - 'welcomeUrl.searchParams.set(''action'', ''signup'');'
      - 'if (member) { options.successUrl = this._generateSuccessUrl(options.successUrl, tier.welcomePageURL);'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/portal/src/components/notification.jsx
    quotes:
      - 'if ([''signin'', ''signup'', ''giftRedeem''].includes(type)) { deleteParams.push(''action'', ''success'');'
      - 'deleteParams.push(''stripe'');'
      - 'clearURLParams(deleteParams);'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/portal/src/utils/notifications.ts
    quotes:
      - 'status: successStatus ? ''success'' : ''error'', duration: 3000,'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/portal/src/data-attributes.js
    quotes:
      - 'if (magicLinkRes.ok) { form.classList.add(''success'');'
      - 'reqBody.urlHistory = urlHistory;'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/services/members/api.js
    quotes:
      - 'const MAGIC_LINK_TOKEN_MAX_USAGE_COUNT = 7;'
      - 'const MAGIC_LINK_TOKEN_VALIDITY_AFTER_USAGE = 10 * 60 * 1000;'
  - url: https://docs.ghost.org/themes/members
    quotes:
      - 'when the submission was successful, or when there is an error'
      - 'If a valid email is present, a signin email is sent instead.'
  - url: https://docs.ghost.org/themes/helpers/utility/ghost_head_foot
    quotes:
      - 'Anything added in the Code Injection section globally, or at a page-level'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/frontend/helpers/ghost_head.js
    quotes:
      - 'head.push(globalCodeinjection);'
      - 'if (options.data.root.statusCode >= 500) { return; }'
  - url: https://ghost.org/help/can-i-run-a-headless-site-with-ghost-pro/
    quotes:
      - 'Ghost(Pro) can be used as a Headless CMS with other third-party front-end frameworks'
  - url: https://docs.ghost.org/install/ubuntu
    quotes:
      - 'are not compatible with web analytics'
  - url: https://ghost.org/pricing/
    quotes:
      - 'Monitor your site''s performance with detailed, native analytics built into Ghost, giving you insights into your traffic, engagement, and content - from public visitors to paid subscribers. – No Yes Yes Yes'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/services/settings-helpers/settings-helpers.js
    quotes:
      - 'Web analytics configuration is not available for Ghost (Pro) sites without a custom domain, or hosted on a subdirectory'
  - url: https://ghost.org/help/native-analytics/
    quotes:
      - 'we count unique visitors within 24-hour windows'
      - 'If someone visits your site today and comes back again in a few days, this will count as two unique visitors.'
order: 2
---

If page views are missing, begin with [Nothing fires on some pages](#nothing-fires-on-some-pages). If only signups are missing, the reason is how Ghost signs people up. Behavior described here was read from the code of Ghost 6.85.1.

## Signups do not register

**Portal** is an iframe,[^1] so click and form triggers on your page do not see what happens inside it. More important, submitting the form is not a signup. Someone joining for free becomes a member only after clicking a link in an email.[^2] A new paying member goes through the same kind of link straight from Stripe, without waiting for the email.[^7]

The link brings them back to your site with the result in the address:

| Address contains | Meaning |
|---|---|
| `action=signup&success=true` | A new member confirmed their email[^3] |
| `action=subscribe&success=true` | The same, from a theme form written as plain `data-members-form`, such as the one in Source[^4][^7] |
| `action=signup-paid&success=true` | A paid signup[^3] |
| `action=signin&success=true` | An existing member signed in[^5] |
| `stripe=success` | Someone came back from paying through Portal, if the tier has no welcome page.[^6][^7] A new member also has `action=signup` |
| `success=false` | The link failed, for example because it had expired[^3] |

So count page views whose address contains `success=true` together with `action=signup`, `action=signup-paid` or `action=subscribe`. In Google Tag Manager, use a page view trigger with conditions on the page's query. Do not match `success=true` alone, because sign-ins have it too.

Read the address as the page loads. Portal removes `action=signup` and `success`, or `stripe` after a payment, when its confirmation message closes, after about three seconds.[^8][^9] A tag that waits for a consent choice or a timer finds a clean address. The rest stays: `action=subscribe`, `action=signup-paid`, and `action=signup` on a return from Stripe. There, a reload counts the signup again.[^8]

Three more things affect the count:

- **Welcome pages.** If a tier has a welcome page, new members land there, always with `action=signup`. So does an existing free member who upgrades to that tier.[^7] For new members, the parameters are added only when that page is on your own site.[^3] With a page elsewhere, you have to measure the signup there.
- **Lost source.** The link may open in another browser or on another device than the visit that led to it, and your analytics then cannot connect the two. Ghost's own signup sources are the better record, because the list of pages visited is sent along with the form.[^10]
- **Doubles.** The link works up to seven times within ten minutes of first use.[^11] Count one signup per session or per member.

## Track a signup form in the theme

A form with `data-members-form` is part of your page, so you can watch it. Ghost adds the class `success` when the email has been sent.[^10] This counts requests, not members, and includes people who already had an account, since they get a sign-in email instead.[^12]

```html
<script>
document.querySelectorAll('form[data-members-form]:not([data-members-form="signin"])').forEach(function (form) {
  var sent = false;
  new MutationObserver(function () {
    if (sent || !form.classList.contains('success')) return;
    sent = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'signup_email_requested' });
  }).observe(form, { attributes: true, attributeFilter: ['class'] });
});
</script>
```

Put it in Site Footer, so the forms exist when it runs. We have not tested it on a live site.

## Nothing fires on some pages

Injected code reaches the page through `{{ghost_head}}` and `{{ghost_foot}}`.[^13] A custom template that does not use `default.hbs`, such as a landing page, may lack them. Ghost also leaves Site Header code out of its server error pages.[^14] View the source and search for your tag.

If another front end shows your Ghost content,[^15] code injection does not reach it at all. [Add scripts and tags](doc:ghost/setup/add-scripts) covers where code belongs.

## Ghost's own traffic report is empty

Web analytics is missing by design in three cases: a site installed with Ghost-CLI,[^16] the Starter plan,[^17] and a Ghost(Pro) site with no custom domain or on a subdirectory.[^18]

Its visitor number will not match other tools. Ghost counts people within 24-hour windows, so someone who returns a few days later is a second visitor.[^19]
