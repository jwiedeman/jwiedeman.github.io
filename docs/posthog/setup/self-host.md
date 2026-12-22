---
title: Self-hosting
summary: The free "hobby" deployment runs PostHog on one Ubuntu server with Docker Compose. It has no support, no versions and no paid-plan features, and suits a few hundred thousand events.
status: proven
checked: 2026-12-22
sources:
  - url: https://posthog.com/docs/self-host
    quotes:
      - "complete all pending async migrations on your current version before you upgrade"
      - "Mobile SDKs keep those events queued and retry them."
      - "We offer a free Docker Compose deployment under an MIT license."
      - "We don't publish CVEs for PostHog."
      - "every change, including security fixes, ships continuously from master to PostHog Cloud and to the latest Docker image"
      - "We don't do tagged releases for self-hosted PostHog."
      - "All paid-plan features are Cloud-only."
      - "You have deployed a Linux Ubuntu Virtual Machine."
      - "4 vCPU, 16GB RAM, and more than 30GB storage"
      - "You have set up an A record to connect a custom domain to your instance."
      - "PostHog will automatically create an SSL certificate for your domain using LetsEncrypt"
      - '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/posthog/posthog/HEAD/bin/deploy-hobby)"'
      - '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/posthog/posthog/HEAD/bin/upgrade-hobby)"'
      - "You'll now be asked to provide the release tag you would like to use, as well as the domain you have connected to your instance."
      - "We recommend that you have more than one staff user, so that you can always maintain your instance."
      - "go to the Instance status page (/instance/status)"
      - "Before upgrading, make sure you have created back-ups of all your data!"
      - "Instances serve the capture v1 endpoints from PostHog commit 1d6f4d0 (October 21, 2026) onward. Server SDKs on capture v1 drop events that still get a 404 after their retries."
      - "Do you expect to ingest more than 300k events, 1k recordings, 300k /flags API calls into the instance?"
      - "New deployments of PostHog's paid open source product using Kubernetes are no longer supported."
  - url: https://posthog.com/docs/self-host/open-source/disclaimer
    quotes:
      - "Everything runs on a single machine, and thus is unlikely to scale past a couple 100ks events without significant effort in scaling."
      - "We're unable to support recovery from data loss."
      - "In addition, here's what you'll miss out on in the product itself."
      - "Group analytics Data pipelines"
      - "Lifecycle insights"
      - "Multi environment support Group experiments"
      - "SSO enforcement"
      - "Self-hosted customers cannot receive commercial support from PostHog."
  - url: https://posthog.com/docs/settings/organizations
    quotes:
      - "Multiple organizations and projects aren't available on open source hobby deployments."
  - url: https://posthog.com/docs/data/events-retention
    quotes:
      - "Self-hosted instances are not subject to events retention and keep events until you delete them."
  - url: https://github.com/PostHog/posthog/blob/master/LICENSE
    quotes:
      - 'All content that resides under the "ee/" directory of this repository, if that directory exists, is licensed under the license defined in "ee/LICENSE".'
  - url: https://posthog.com/docs/settings/authentication/sso
    quotes:
      - "Google SSO is not available for open source deployments."
  - url: https://posthog.com/docs/api/capture
    quotes:
      - "your self-hosted domain for self-hosted instances"
order: 7
---

PostHog offers a free Docker Compose deployment, called the hobby deploy, that runs the whole system on one server.[^1] The code is MIT-licensed except for the `ee/` folder.[^5] It makes sense if data may not leave your own machine. It rarely makes sense to save money, because the cloud's free allowance is larger than what the hobby deploy is meant to handle.

## What you give up

- **Paid-plan features.** They exist only on PostHog Cloud.[^1] PostHog's list of what you miss includes group analytics, data pipelines, lifecycle insights and SSO enforcement.[^2] Google sign-in is not available either.[^6]
- **More than one project.** You get one organization and one project,[^3] so staging data needs its own server.
- **Support.** There is no commercial support, and none for recovering lost data.[^2]
- **Versions.** There are no tagged releases and no CVE notices. Security fixes go into the latest Docker image like any other change, so the only safe habit is to upgrade often.[^1]

In return, events are kept until you delete them.[^4]

## Size

Plan for an Ubuntu server with 4 vCPU, 16 GB of RAM and more than 30 GB of storage.[^1] PostHog says one machine is unlikely to get past a couple of hundred thousand events without significant effort.[^2] Its own decision chart puts the line at 300,000 events, 1,000 recordings or 300,000 flag calls, without saying over what period.[^1]

The older paid deployment on Kubernetes is no longer supported for new installs.[^1] Ignore guides that mention Helm charts.

## Install and upgrade

1. Point a domain's `A` record at the server. The installer gets a TLS certificate from Let's Encrypt.[^1]
2. Run the installer. It asks for a Docker release tag and your domain:[^1]

   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/posthog/posthog/HEAD/bin/deploy-hobby)"
   ```

3. Open `/instance/status` and add a second **staff user**, so one lost login does not lock you out of the instance.[^1]
4. Set `api_host` in your SDKs to your own domain.[^7]

To upgrade, back up first, then run:[^1]

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/posthog/posthog/HEAD/bin/upgrade-hobby)"
```

An instance on a versioned release (1.49.x or older) must finish its pending async migrations first, at `/instance/async_migrations`.[^1]

The commands are PostHog's own and were not run for this page.

**Upgrade the server before the SDKs.** Recent major versions of several SDKs send to the capture v1 endpoints, which exist only in PostHog code from October 21, 2026 onward. Against an older instance the server SDKs retry, then drop the events. Mobile SDKs queue them and try again later.[^1] See [which SDKs changed](doc:posthog/setup/server-side#the-capture-api).
