---
title: APIs
summary: The browser API's commands, the Data Export API, which returns up to three days of dashboard metrics with 10 calls a day, and the MCP server for AI clients. We found no server-side collection API.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-api
    quotes:
      - "Your Clarity ID serves as your API key. No other client API key is necessary"
      - 'window.clarity("identify", "custom-id", "custom-session-id", "custom-page-id", "friendly-name")'
      - 'window.clarity("set", <key>, <value>)'
      - "<key>: string, <value>: string or an array of strings"
      - 'window.clarity("event", <value>)'
      - 'window.clarity("upgrade", <upgrade reason>)'
      - 'data-clarity-mask="true"'
      - 'data-clarity-unmask="true"'
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2
    quotes:
      - "window.clarity('consentv2',{"
      - "It replaces the older Consent API, which is planned for deprecation and should no longer be used."
      - "You can erase clarity's cookies and start a new session on the users' machine using the following script:"
  - url: https://unpkg.com/clarity-js@0.8.78/src/global.ts
    quotes:
      - "Process anything that was queued up before the script loaded"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode
    quotes:
      - "clarity('metadata', (d, upgrade, consent) => {"
      - "Paste and run the following function in the console:"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-data-export-api
    quotes:
      - "enables users to download their dashboard data programmatically"
      - "Only project admins can manage access tokens."
      - "Select Settings -> Data Export -> Generate new API token."
      - "Each token name must be at least 4 characters long."
      - "Token names should not exceed 32 characters."
      - "hyphens (-), underscores (_), and periods (.) are permitted"
      - "GET https://www.clarity.ms/export-data/api/v1/project-live-insights"
      - "relating to the last 24, 48, or 72 hours, respectively"
      - "Browser Device Country/Region OS Source Medium Campaign Channel URL"
      - "The API returns results in UTC timezone."
      - "Metrics: Scroll Depth Engagement Time Traffic Popular Pages"
      - "Dead Click Count Excessive Scroll Rage Click Count Quickback Click Script Error Count"
      - "Maximum of 10 API requests are allowed per project per day."
      - "Data retrieval is confined to the previous 1 to 3 days."
      - "The response is limited to 1,000 rows and can't be paginated."
      - "Exceeded daily limit"
  - url: https://learn.microsoft.com/en-us/clarity/third-party-integrations/clarity-mcp-server
    quotes:
      - "connects Microsoft Clarity to Visual Studio Code, Claude for Desktop, and other MCP-compatible clients"
      - "Node.js v16 or later."
      - "A Microsoft Clarity account with admin or member access to at least one project."
      - "npx -y --prefer-online @microsoft/clarity-mcp-server@latest"
      - "Data Export API token authentication for the MCP server is being deprecated."
      - "The server uses OAuth to authorize access to your Clarity account."
      - "Access recordings to understand user interactions and identify optimization opportunities."
  - url: https://learn.microsoft.com/en-us/clarity/faq
    quotes:
      - "Bot Activity becomes available after you connect a supported CDN or edge provider, including Fastly, Cloudflare, or Amazon CloudFront."
order: 2
---

Microsoft Clarity has a JavaScript API in the browser and a Data Export API for dashboard numbers, limited to 10 requests per project a day.[^1][^5]

## Browser commands

All are called as `window.clarity(command, ...)`. No key is needed beyond the project ID in the tag.[^1] Calls made after the tag's snippet but before the library has loaded are queued and processed later.[^3]

| Command | Arguments | Use |
|---|---|---|
| `consentv2`[^2] | `{ ad_Storage, analytics_Storage }`, each `'granted'` or `'denied'` | [Pass consent](doc:microsoft-clarity/setup/consent) |
| `consent`[^2] | `true` or `false` | Older consent call, to be retired; `false` erases cookies |
| `identify`[^1] | user ID, then optional session ID, page ID, friendly name | [Identify users](doc:microsoft-clarity/setup/user-id) |
| `set`[^1] | key, value or array of values | [Custom tags](doc:microsoft-clarity/setup/track-events#custom-tags) |
| `event`[^1] | event name | [Custom events](doc:microsoft-clarity/setup/track-events#events-from-code) |
| `upgrade`[^1] | reason | [Prefer this session's recording](doc:microsoft-clarity/setup/track-events#keep-a-sessions-recording) when sampling |
| `metadata`[^4] | callback and flags | Read the consent state. Microsoft shows it only as a [consent check](doc:microsoft-clarity/setup/consent#check-it) |

The HTML attributes `data-clarity-mask="true"` and `data-clarity-unmask="true"` control [masking](doc:microsoft-clarity/setup/masking).[^1]

## Data Export API

Returns the dashboard's aggregate numbers as JSON, not recordings or raw events.[^5]

1. A project Admin creates a token in **Settings → Data Export → Generate new API token**. Names are 4 to 32 characters: letters, digits, `-`, `_`, `.`.[^5]
2. Call the endpoint with the token as a bearer token:

```bash
curl 'https://www.clarity.ms/export-data/api/v1/project-live-insights?numOfDays=1&dimension1=OS' \
  -H 'Authorization: Bearer YOUR_TOKEN'
```

We have not run this request; `YOUR_TOKEN` is a placeholder. The parameters are:[^5]

| Parameter | Values |
|---|---|
| `numOfDays` | `1`, `2` or `3`: the last 24, 48 or 72 hours |
| `dimension1` to `dimension3` | Browser, Device, Country/Region, OS, Source, Medium, Campaign, Channel, URL |

The response is an array of metrics such as traffic, scroll depth, engagement time, dead clicks, rage clicks and script errors, in UTC. A project gets 10 requests a day, then a `429` error. Requests reach back 3 days at most and return up to 1,000 rows with no paging.[^5] A scheduled daily pull is therefore the practical way to build history, and a high-cardinality dimension such as URL can be cut off at the row limit.

When someone leaves the team, [replace the tokens they could see](doc:microsoft-clarity/admin/remove-users#what-removal-leaves-behind).

## MCP server

Microsoft publishes an MCP server that lets AI clients such as VS Code and Claude for Desktop query a project's metrics and find its recordings. It needs Node.js 16 or later and an account with access to the project, and it signs in with OAuth:[^6]

```bash
npx -y --prefer-online @microsoft/clarity-mcp-server@latest
```

The command is Microsoft's; we have not run it. Older setups pass a Data Export token instead of signing in. Microsoft is retiring that.[^6]

## No server-side collection

We found no endpoint in Microsoft's documentation for sending web events from a server. Web data comes from the browser tag, and app data from the [mobile SDKs](doc:microsoft-clarity/setup/mobile-apps). The exception is the Bot Activity report, which needs a connected CDN such as Cloudflare, Fastly or Amazon CloudFront.[^7]
