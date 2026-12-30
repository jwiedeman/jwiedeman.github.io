---
title: Common problems
summary: Records that do not show, queries that fail with status 200, rate limits, blank previews, and what suspends a whole DatoCMS project.
status: proven
checked: 2026-12-30
sources:
  - url: https://www.datocms.com/docs/general-concepts/draft-published
    quotes:
      - "If you make a change to a published record, its status will be become Updated."
      - "a published record cannot link to an unpublished draft"
  - url: https://www.datocms.com/docs/content-delivery-api/api-endpoints
    quotes:
      - "If no environment is specified, the primary environment is used."
      - "If you want to make sure that no invalid record is ever returned"
      - "X-Exclude-Invalid: true"
  - url: https://www.datocms.com/docs/content-delivery-api/pagination
    quotes:
      - "Default limit: 20 records"
      - "Maximum limit: 500 records"
      - "executeQueryWithAutoPagination"
  - url: https://www.datocms.com/docs/content-delivery-api/localization
    quotes:
      - "by default it will be returned in the project default locale"
      - "You can also specify a list of fallback locales"
  - url: https://www.datocms.com/docs/general-concepts/deployment
    quotes:
      - "The job of building and deploying your website is not performed directly by DatoCMS"
      - "you can use what we call build triggers"
  - url: https://www.datocms.com/docs/next-js/using-cache-tags
    quotes:
      - "a Next.js cache entry can hold at most 128 cache tags"
      - "DatoCMS can emit up to 500 cache tags per query"
      - "This is a silent failure mode"
      - "between every Next.js query (giving it a unique query ID) and the DatoCMS cache tags that affect it"
  - url: https://www.datocms.com/docs/content-delivery-api/errors
    quotes:
      - "GraphQL query errors will still return a HTTP 200 OK"
      - "The API token is missing, invalid or not allowed to read the environment, or the project or environment can't be used right now."
      - "You also get this error when you set the environment both in the URL and in the X-Environment header."
      - "The project has exceeded the monthly limits of a plan with hard limits."
      - "This error occurs when attempting to access a site that has been deactivated."
      - "Requests served from the cache never count towards the rate limit."
      - "Wait for the number of seconds in X-RateLimit-Reset, then retry."
      - 'use the "Playground" in your project'
  - url: https://www.datocms.com/docs/content-delivery-api/technical-limits
    quotes:
      - "40 requests/second per API token"
      - "1000 requests/min per API token"
      - "shared between all your API tokens"
      - "it does not account for concurrency (parallel Next.js build workers"
  - url: https://www.datocms.com/docs/content-delivery-api/authentication
    quotes:
      - "If an API token can only access specific models, any other field will be completely hidden from the GraphQL schema and response"
      - "On projects created before January 8, 2024"
      - "have not explicitly activated the"
  - url: https://www.datocms.com/docs/next-js/setting-up-next-js-draft-mode
    quotes:
      - "Browsers block the default __prerender_bypass cookie in that context."
  - url: https://www.datocms.com/docs/visual-editing
    quotes:
      - "This can break things like CSS layouts where you use field values like left or right"
      - "use the stripStega() utility"
  - url: https://www.datocms.com/docs/content-delivery-api/seo-and-favicon
    quotes:
      - "A robots noindex tag will be added if either global SEO Preferences or the \"SEO and Social\" field have a"
  - url: https://www.datocms.com/docs/plans-pricing-and-billing/free-developer-plan-limits-and-deactivations
    quotes:
      - "all of its projects will be suspended for the remainder of the calendar month"
      - "The project owner has not logged in for 12 months (365 days), resulting in project and account deletion"
      - "These emails are sent only to the account owner on file"
      - "+30 days later: All projects are deactivated (not deleted yet)."
      - "+91 days later: The account and all of its projects are deleted."
      - "The login must be from the account owner, not any of the collaborators inside a project."
      - "restore access to a deactivated project is to upgrade the owner's account to any paid plan"
  - url: https://www.datocms.com/docs/plans-pricing-and-billing/payment-failures-and-billing-notifications
    quotes:
      - "automatically retry the payment 4 times over the next 21 days"
      - "Failed overage payments will not cause project deactivation."
  - url: https://www.datocms.com/docs/content-modelling/data-migration
    quotes:
      - "the existing articles (including those already published) suddenly become invalid"
      - "this field will be immediately added/eliminated in all record versions of that model"
  - url: https://www.datocms.com/docs/content-delivery-api/complexity
    quotes:
      - "an additional cost of 1,000,000 is added for each type of block model defined in the filter"
      - "10,000,000 by default"
  - url: https://www.datocms.com/docs/content-delivery-api/your-first-request
    quotes:
      - "because the GraphQL response contains an errors array"
      - "the client throws an ApiError exception"
order: 1
---

Run the failing query in the project's API playground first.[^7] If the answer is right there, the fault is in your front end, its cache or its token. If not, it is in the record or the query.

## A record does not show on the site

- **It was edited but not published again.** The record then has the status Updated, and the site keeps the older published version.[^1]
- **Publishing failed because of a link.** A published record cannot link to a draft. Publish the linked record first, or change the link field's validation to publish both.[^1]
- **The site reads another environment.** Without a header, requests go to the primary one.[^2]
- **It is record number 21.** A list returns 20 records unless you ask for more with `first`, and never more than 500. DatoCMS's JavaScript client has `executeQueryWithAutoPagination` for longer lists.[^3]
- **The language is missing.** A query without `locale` returns the project's default language. Add `fallbackLocales` if some records are not translated.[^4]
- **The model changed.** A new required field makes existing records invalid, published ones too.[^15] The new field is added to them at once, and they still arrive without a value in it, unless the request sends `X-Exclude-Invalid: true`, which drops them.[^2]
- **The site was not rebuilt.** DatoCMS does not build your site. A static site needs a build trigger.[^5]

## Next.js keeps showing old content

If you put DatoCMS's cache tags straight on a Next.js cache entry, some updates never arrive. Next.js keeps at most 128 tags per entry and drops the rest without an error, while DatoCMS can send up to 500 for one query. Store a table that maps each query's ID to its DatoCMS tags, and use the query ID as the Next.js tag.[^6]

## The query fails

A wrong query still returns status 200. The body has an `errors` array instead of data, so code that checks only the status shows an empty page.[^7] Check for `errors` and stop the build when there are any. DatoCMS's JavaScript client does this for you: it throws an `ApiError`.[^17]

| Status | Cause |
|---|---|
| 200 with `errors` | Something wrong in the query, often a field that does not exist[^7] |
| 401 | The token is wrong or may not read that environment, or the project is deactivated, for example over an unpaid bill[^7] |
| 404 or 422 `INVALID_ENVIRONMENT` | The environment does not exist, or it is set in both the address and the header[^7] |
| 429 | Too many uncached requests[^7] |
| 509 | A free project used up its month[^7] |

If a field exists in the playground but not for your site, compare the tokens. Models that a token's role cannot read are removed from its schema. Projects created before January 8, 2024 can behave differently, unless someone turned on the "Improved GraphQL Security" update.[^9]

The message "Query has complexity of X" means the query is over the limit, 10,000,000 by default. Filtering inside blocks gets there fastest, at 1,000,000 for each block type in the filter.[^16]

## Builds stop with error 429

Uncached requests are limited to 40 a second and 1,000 a minute for each token. A project can also have only 40 running at once, across all its tokens. The official client retries for you, but it does not know about other build workers running in parallel.[^8] Lower the number of workers, or fetch lists in one query rather than one query per page. Cached answers do not count toward the rate limit.[^7]

## Previews

- **Blank preview:** your site refuses to be framed. [Allow both DatoCMS addresses](doc:datocms/setup/add-scripts#security-headers).
- **Preview shows published content:** the browser blocked the draft cookie inside the iframe.[^10] [Set the cookie again](doc:datocms/setup/add-scripts#switch-tags-off-in-draft-mode) with cross-site attributes.
- **Layout or logic breaks only in preview:** visual editing adds invisible characters to text, so `value === 'left'` is false. Pass the value through `stripStega()` from `@datocms/content-link` before you compare it or use it as a class name.[^11]

## The site is not indexed

DatoCMS adds a `robots noindex` tag to `_seoMetaTags` if it is switched on either in the record's SEO field or in the global SEO preferences.[^12] Check the global one first. It affects every page that prints those tags.

## The whole project stopped

- **Free plan, limit reached.** All projects in the account are suspended until the next month. Upgrading ends the suspension.[^13]
- **Free plan, owner inactive.** After a year without a login by the owner, DatoCMS sends a warning. Thirty days later it switches off all the account's projects, and about two months after that it deletes them and the account. The warnings go to the owner only, and collaborators signing in does not count.[^13] This catches sites that an agency set up and handed over.
- **Paid plan, payment failed.** DatoCMS tries four more times in 21 days, then deactivates the project. A failed charge for extra usage does not do this.[^14]
