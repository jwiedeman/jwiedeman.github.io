---
title: "DNS TXT verification"
group: "Site health"
order: 6
summary: "Verify a whole domain in Google Search Console with a TXT record, what Bing wants instead, and which records to keep."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/blog/2019/02/announcing-domain-wide-data-in-search
    quotes:
      - "Domain properties show data for all URLs under the domain name, including all protocols, subdomains, and paths."
      - "add a new domain property, and use DNS verification"
      - "We recommend using domain properties where possible going forward."
  - url: https://developers.google.com/search/blog/2019/09/auto-dns-verification
    quotes:
      - "To verify your domain using the new flow, click 'add property' from the property selector"
      - "Then, choose the 'Domain' option."
  - url: https://developers.google.com/search/blog/2010/03/dns-verification-ftw
    quotes:
      - "I'll be a verified owner of example.com and any associated websites and subdomains"
      - "We'll periodically check, and when we find the record we'll make you a verified owner without any further action from you."
  - url: https://developers.google.com/search/blog/2012/08/domain-verification-using-cname-records
    quotes:
      - "To maintain your verification status don't remove the record, even after verification succeeds."
  - url: https://knowledge.workspace.google.com/admin/domains/verify-your-domain-with-a-txt-record
    quotes:
      - "Leave this blank, or enter @"
      - "Example: google-site-verification=abcdef123_456wx789yz"
      - "Once verified, the TXT record can be safely removed."
      - "It can take up to 72 hours for the new TXT records to be recognized."
  - url: https://knowledge.workspace.google.com/admin/domains/troubleshoot-txt-records
    quotes:
      - "this tells us that solarmora.com has two text records"
  - url: https://developers.google.com/search/blog/2024/04/search-console-ownership-token-management
    quotes:
      - "in Search Console, Merchant Center, and other Google products"
      - "remove all verification tokens for that user"
      - "Unused ownership tokens"
      - "so that removed owners cannot regain access to the property"
  - url: https://blogs.bing.com/webmaster/august-2019/Bing-Webmaster-Tools-simplifies-site-verification-using-Domain-Connect
    quotes:
      - "edit the CNAME record to hold the verification code provided by Bing Webmaster Tools"
  - url: https://www.hostinger.com/support/5844144-how-to-add-a-domain-to-the-bing-search-console-at-hostinger/
    quotes:
      - "verify it with a CNAME record in your Hostinger DNS zone, or import it from Google Search Console"
  - url: https://blogs.bing.com/webmaster/september-2019/Import-sites-from-Search-Console-to-Bing-Webmaster-Tools
    quotes:
      - "Sign-in with your Google Search Console account and click Allow"
      - "Bing Webmaster Tools will periodically validate your site ownership status by syncing with your Google Search Console account."
      - "if access to your Google Search Console account is revoked, you will need to reconnect or verify your sites using an alternative verification method"
---

A TXT record at your DNS host proves to Google that you control the whole domain. It makes you an owner of every subdomain as well,[^3] and since it is not part of the website, a redesign or a new CMS does not remove it.

## Verify the domain in Search Console

DNS is the method for a **Domain** property, which gathers the data for `http`, `https`, `www` and all other subdomains in one place. Google recommends that type where possible.[^1]

1. In Search Console, open the property selector and click **Add property**.
2. Choose **Domain**[^2] and enter the name without `https://` or `www`.
3. Copy the value Google shows.
4. At your DNS host, add a TXT record on the bare domain. Leave the name empty or enter `@`, whichever your host accepts.[^5]
5. Go back and click **Verify**.

If Google does not find the record at once, leave it in place. Google checks again by itself and completes the verification when the record appears.[^3]

## Keep the record

Google's instruction for site verification is to leave the DNS record where it is, even after it has worked. It was written in 2012 for the CNAME version of the check.[^4] The help page for Google Workspace says that its record can safely be removed once verified.[^5] Merchant Center and other Google products use ownership tokens too.[^7] So if you find a `google-site-verification=` record that you cannot place, keep it until you know who relies on it.

A domain can hold several TXT records. Google's own example shows a verification record next to an SPF record.[^6] Add yours; do not replace what is there. The records are easily lost when [DNS moves to a new provider](doc:concepts/infrastructure/dns-configuration#move-the-dns-itself).

## Remove the records of people who left

Taking someone off the user list is not enough, because a token that stays in place can let them back in. Google advises removing all of that person's tokens. In Search Console, **Users and permissions** has an **Unused ownership tokens** list, where you can also confirm that a token is gone.[^7] Check it when you change agencies or buy a domain.

## Bing uses a CNAME

Bing Webmaster Tools also verifies by DNS, but with a CNAME record.[^8] The announcement is from 2019, but the web host Hostinger still documents the same method.[^9] The TXT record you made for Google is not a substitute.

It is quicker to import: choose the Google Search Console import when you add the site,[^9] and sign in with the Google account that has access. Bing keeps checking that connection. If the Google account loses access, you have to reconnect or verify another way.[^10] For a site that will change hands, set up Bing's own record.

## When verification fails

```bash
dig TXT example.com +short
```

| Result | Cause |
|---|---|
| Your value is not listed | Not published yet, or added at a company that no longer runs your DNS. `dig NS example.com +short` shows who does |
| Nothing, but `dig TXT example.com.example.com +short` finds it | The host adds the domain by itself. Enter `@` or leave the name empty |
| Nothing, but `dig TXT www.example.com +short` finds it | It must be on the bare domain for a Domain property |
| It is listed but does not match | Copy the value again, from the Google account you are signed in with |

Google's Workspace help allows up to 72 hours for a new TXT record to be recognized.[^5] Wait that long before you conclude that something is wrong.
