---
title: "Vulnerable dependencies"
group: "Attacks and exposure"
order: 4
summary: "Find and update risky packages, plugins and front-end libraries, and avoid installing a poisoned release."
status: proven
checked: 2026-12-22
sources:
  - url: https://owasp.org/Top10/2025/A03_2025-Software_Supply_Chain_Failures/
    quotes:
      - "the risk has grown in scope to include all supply chain failures, not just ones involving known vulnerabilities"
      - "Reduce attack surface by removing unused dependencies, unnecessary features, components, files, and documentation."
      - "Deliberately choose which version of a dependency you use and upgrade only when there is need."
  - url: https://docs.npmjs.com/cli/v12/commands/npm-audit
    quotes:
      - "The audit command submits a description of the dependencies configured in your project to your default registry and asks for a report of known vulnerabilities."
      - "some vulnerabilities cannot be fixed automatically and will require manual intervention or review"
      - "to include the --audit-level parameter to specify the minimum vulnerability level that will cause the command to fail"
  - url: https://retirejs.github.io/retire.js/
    quotes:
      - "Scan a web app or node app for use of vulnerable JavaScript libraries and/or node modules."
      - "A Chrome extension"
  - url: https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/
    quotes:
      - "91% of new vulnerabilities were found in plugins, and 9% were found in themes."
      - "46% of vulnerabilities did not receive a fix from the developer in time for public disclosure"
      - "Security analysis and insights from 2025"
  - url: https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem
    quotes:
      - "has compromised over 500 packages"
      - "scanned the environment for sensitive credentials"
      - "Immediately rotate all developer credentials."
  - url: https://posthog.com/blog/nov-24-shai-hulud-attack-post-mortem
    quotes:
      - "At 4:11 AM UTC on November 24th, a number of our SDKs and other packages were compromised"
      - "posthog-js 1.297.3"
      - "New versions were published to npm, which contained a preinstall script"
      - "If you are using the script version of PostHog you were not affected"
      - "By 9:30 AM UTC, we had identified the malicious packages, deleted them"
  - url: https://docs.npmjs.com/cli/v12/commands/npm-ci
    quotes:
      - "If dependencies in the package lock do not match those in package.json, npm ci will exit with an error, instead of updating the package lock."
  - url: https://docs.npmjs.com/cli/v12/using-npm/config
    quotes:
      - "only versions that were available more than the given number of days ago will be installed"
      - "If true, npm does not run scripts specified in package.json files."
      - "npm keeps the package at its vulnerable version, warns that the fix was blocked"
  - url: https://github.blog/changelog/2026-07-07-npm-install-time-security-and-gat-bypass2fa-deprecation
    quotes:
      - "As of npm v12, the following npm install behaviors that used to run automatically are now opt-in"
      - "no longer run unless explicitly allowed"
  - url: https://www.infoq.com/news/2026/08/npm-12-released/
    quotes:
      - "npm's own min-release-age in 11.10.0"
---

Your site includes code written by strangers: npm packages, CMS plugins, libraries copied into a theme years ago. Two different things go wrong with it. An old version has a known hole, or a new version has been poisoned. The remedies pull in opposite directions, so you need both: update on purpose, and never automatically on the day of release.

OWASP widened its category to match. In the 2025 Top 10 it covers all failures of the software supply chain, not just known vulnerabilities.[^1]

## Find what is out of date

- **npm projects.** `npm audit` compares the project's dependencies with a list of known vulnerabilities. In an automated build, `--audit-level=high` keeps minor findings from stopping it. Not everything can be fixed automatically.[^2]
- **Libraries on the live site.** `npm audit` knows only what is in the project. A copy of jQuery in a theme, or a script that a tag manager loads, is invisible to it. Retire.js scans a web app for vulnerable libraries and also comes as a browser extension.[^3]
- **CMS plugins.** Patchstack, a security vendor, found that 91% of the new WordPress vulnerabilities in 2025 were in plugins, and that 46% had no fix from the developer when they were made public.[^4] If there is no fix, updating does not help. Remove the plugin.

Rank findings by where the code runs. A hole in a build tool matters less than the same score in something that handles visitor input.

## Do not install a poisoned release

In September 2025 a worm called Shai-Hulud got into more than 500 npm packages and searched the systems it reached for credentials, according to the US agency CISA.[^5]

Analytics was hit too. On 24 November 2025 attackers published infected versions of PostHog's packages, `posthog-js` among them. The code ran at installation, and PostHog had deleted the packages by 9:30 UTC, about five hours after the attack started. Sites that load PostHog with its script snippet were not affected.[^6]

Three habits lower the risk:

1. Commit the lock file and build with `npm ci`, which stops with an error when the lock file and `package.json` disagree and never picks a newer version by itself.[^7]
2. Set a waiting period. `min-release-age=7` in `.npmrc` makes npm ignore anything published in the last seven days.[^8] It needs npm 11.10 or later.[^10] The infected PostHog releases were gone within hours. An urgent security fix is held back as well,[^8] so know how to make an exception.
3. Stop packages from running code while they are being installed. Since version 12 (July 2026), npm blocks the install scripts of dependencies until you allow them.[^9] On an older version, set `ignore-scripts=true` if your build can do without them.[^8]

If you did install an infected version, replace every credential that was on that machine. CISA gave that advice in 2025,[^5] and for a marketing team it includes analytics API secrets and ad platform tokens. See [exposed API keys](doc:concepts/security/api-exposure).

## Tags are dependencies too

A script tag is a dependency without a version number. The vendor can change it at any time, and no audit tool lists it. Keep your own list: vendor, where it loads, who asked for it, and when it was last needed. [Script injection](doc:concepts/security/script-injection) shows what happens when a vendor is broken into.

The cheapest fix is removal. OWASP lists taking out unused dependencies and features among its measures.[^1] A tracking plugin left active after you moved to a tag manager is a security risk, and it may also be [counting events twice](doc:concepts/tracking/duplicate-events).
