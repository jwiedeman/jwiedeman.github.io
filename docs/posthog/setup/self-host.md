---
title: Self-hosting
summary: The free open-source "hobby" deployment runs all of PostHog on one machine with Docker Compose; it is unsupported, has no tagged releases, and suits a few hundred thousand events.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/docs/self-host
  - https://posthog.com/docs/self-host/open-source/disclaimer
  - https://posthog.com/docs/settings/organizations
  - https://posthog.com/handbook/story
  - https://posthog.com/docs/data/events-retention
  - https://github.com/PostHog/posthog/blob/master/LICENSE
order: 7
---

PostHog's code is public, mostly under the MIT license (the `ee` folder has its own license). PostHog offers a free Docker Compose deployment, called the hobby deploy, that runs the whole stack on one server.

## What you get and do not get

- The same product as PostHog Cloud, built from the same `master` branch. There are no version numbers or tagged releases.
- No support beyond the community, no guarantees, and no CVE announcements. Security fixes ship continuously, so you must upgrade often.
- No multiple organizations or projects.
- No events retention limit: events stay until you delete them.

PostHog sold a supported Kubernetes (Helm) deployment until February 2023, when it ended paid self-hosting to focus on cloud and the open-source version.

## Size

PostHog asks for a machine like a Hetzner VM with 4 vCPU, 16 GB RAM and more than 30 GB of storage. Because everything runs on one machine, PostHog says it is unlikely to scale past a few hundred thousand events without significant effort. Its own guidance points most people to Cloud.

## Install

PostHog's [self-hosting guide](https://posthog.com/docs/self-host) gives the current install command and a beta installer binary. You need a domain pointed at the server for TLS.

## Running it

- Add more than one **staff user** on the instance status page (`/instance/status`), so you are not locked out.
- Upgrade regularly; new SDK features such as capture v1 need a recent instance.
- Point SDKs' `api_host` at your own domain.
