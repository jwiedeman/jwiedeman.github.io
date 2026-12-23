---
title: "Server resource limits"
group: "Servers"
order: 3
summary: "How to tell which limit a server has hit, on shared hosting, your own server or serverless functions."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.cloudlinux.com/cloudlinuxos/limits/
    quotes:
      - "If the limit is reached, then mod_hostinglimits will not be able to place Apache process into LVE, and will return error code 508."
      - "If the site is limited by CPU or IO, then the site will start responding slower."
      - "If the site is limited by memory or number of processes limits, then the user will receive 500 or 503 errors"
      - "The number of inodes indicates the number of files and folders an account has."
  - url: https://www.php.net/manual/en/install.fpm.configuration.php
    quotes:
      - "This option sets the limit on the number of simultaneous requests that will be served."
      - "The timeout for serving a single request after which a PHP backtrace will be dumped to the 'slowlog' file."
  - url: https://www.php.net/manual/en/ini.core.php
    quotes:
      - "This sets the maximum amount of memory in bytes that a script is allowed to allocate."
      - "memory_limit \"128M\" INI_ALL"
  - url: https://nginx.org/en/docs/ngx_core_module.html
    quotes:
      - "worker_connections 512;"
      - "this number includes all connections (e.g. connections with proxied servers, among others), not only connections with clients"
      - "cannot exceed the current limit on the maximum number of open files"
  - url: https://docs.kernel.org/admin-guide/mm/concepts.html
    quotes:
      - "The OOM killer selects a task to sacrifice for the sake of the overall system health."
  - url: https://man7.org/linux/man-pages/man5/proc_loadavg.5.html
    quotes:
      - "giving the number of jobs in the run queue (state R) or waiting for disk I/O (state D) averaged over 1, 5, and 15 minutes"
  - url: https://docs.kernel.org/accounting/psi.html
    quotes:
      - "Pressure information for each resource is exported through the respective file in /proc/pressure/ -- cpu, memory, and io."
      - "indicates the share of time in which at least some tasks are stalled on a given resource"
  - url: https://vercel.com/docs/functions/limitations
    quotes:
      - "Hobby: 300s default and maximum. Pro and Enterprise: 300s default, 800s maximum, and 1800s extended maximum"
      - "If a Vercel Function doesn't complete within the duration, a 504 error code (FUNCTION_INVOCATION_TIMEOUT) is returned."
      - "Function responses are limited to 4.5 MB, except for streamed responses."
  - url: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
    quotes:
      - "1,800 seconds (30 minutes)."
      - "6 MB each for request and response (synchronous)"
      - "200 MB for each streamed response (synchronous)"
      - "Lambda allocates CPU power in proportion to the amount of memory configured."
  - url: https://man7.org/linux/man-pages/man1/df.1.html
    quotes:
      - "list inode information instead of block usage"
---

A site that is slow or failing only at busy times has probably reached a limit. Find out which one before paying for a bigger plan, because the usual cause is one cap or one slow query, and a larger server does not remove either.

## Shared hosting: read the error code

CloudLinux, a system made for shared hosting, gives each account its own caps. If your host uses it, the symptom tells you which one you hit.[^1]

| Symptom | Limit reached |
|---|---|
| 508 "Resource Limit Reached" | Entry processes: too many requests running at the same moment |
| 500 or 503 | Memory, or the number of processes |
| Slow pages, no errors | CPU or disk speed |
| Uploads and updates fail | Disk space, or the number of files (inodes) |

A 508 is about requests that overlap, not visitors per day. Slow pages stay open longer, so they overlap more. Caching pages and blocking abusive [bots](doc:concepts/tracking/bot-traffic) usually help more than an upgrade.

## Your own server: check in this order

```bash
df -h; df -i                      # disk space, then inodes
free -m                           # memory
uptime                            # load average
cat /proc/pressure/{cpu,memory,io}
journalctl -k | grep -i 'out of memory'
```

**Disk.** A full disk breaks sessions, uploads, logs and databases all at once. `df -i` shows inodes.[^10] They can run out while space remains, typically from millions of small cache or session files.

**Memory.** When Linux runs out, it kills a process to save the rest.[^5] The victim may well be the database. If a service "crashes for no reason", look for this first.

**Load average.** On Linux it counts jobs waiting for the disk as well as jobs that want the CPU.[^6] A high load with an idle CPU therefore points to the disk.

**Pressure.** The files in `/proc/pressure` answer the question directly: the share of time in which work was held up for lack of CPU, memory or disk.[^7]

## The caps you set yourself

A server with free memory and CPU can still refuse work, because the software has its own ceilings.

**PHP workers.** `pm.max_children` limits how many requests PHP-FPM serves at once.[^2] When all are busy, further requests have to wait and may time out. Setting it too high is worse, because the server then runs out of memory. Divide the memory you can spare for PHP by the size of a typical PHP process. If the workers are all waiting on something slow, more of them will not help; set `request_slowlog_timeout` to log what they are waiting for.[^2]

**PHP memory.** `memory_limit` applies to one script, and is 128 MB by default.[^3] An "Allowed memory size exhausted" error is about this cap and not the server's memory.

**nginx connections.** `worker_connections` defaults to 512 for each worker process. It counts connections to the application behind nginx as well as those to visitors, and it cannot exceed the limit on open files.[^4]

**Database connections.** Each PHP worker or application process can hold its own. Raising the number of workers can move the failure to the database.

## Serverless functions have limits too

There is no server to fill, but each call has a ceiling.

| | Vercel[^8] | AWS Lambda[^9] |
|---|---|---|
| Response size | 4.5 MB unless streamed | 6 MB, or 200 MB streamed (synchronous calls) |
| Time | 300 seconds by default, which is also the maximum on Hobby; 800 maximum on Pro and Enterprise, or 1,800 in beta | Set per function, up to 30 minutes, and longer for some kinds of call |
| When exceeded | 504, `FUNCTION_INVOCATION_TIMEOUT` | |

On Lambda, CPU power rises with the memory setting,[^9] so a slow function may need more memory even though it does not use it. The database limit above applies here with more force, since a burst of traffic starts many copies at once.

## Upgrade, or fix

Buy more when a resource is steadily full with ordinary traffic. Fix the code when one URL or one query accounts for the load. Add a [CDN cache](doc:concepts/infrastructure/cdn-configuration) when the work is the same page built again and again. Alert on disk space and memory before they run out; the other limits show up first as [5xx errors](doc:concepts/infrastructure/server-errors).
