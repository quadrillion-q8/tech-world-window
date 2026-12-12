# Phase 2J — forensic recovery, 2026-12-12

Fresh Search Console final Web data: Oct 24 190 impressions; Oct 25 5 (-97.4%). Historical GitHub commits 3e0d0e27 and 6883bb1b include host redirects and trailingSlash false before collapse. Other Oct 23 changes include navigation, typography, accessibility. Timing is not causation. Production deployment history not verified. Do not roll back blindly.

All 143 current main sitemap URLs inspected: 20 indexed, 102 crawled not indexed, 19 unknown, 2 Google canonical disagreements. Baseline Nov 26: 24/96/21/2. 11 recorded crawls after PR190 merge, only homepage currently indexed. Google last crawl for /testing Oct 30 and /pc-power-supply-problems-symptoms Oct 13; both apex URLs redirect to www in public web retrieval (not a fresh raw HTTP trace). Do not change redirects based solely on stale Google records.

## Indexed path baseline, December 12
- /
- /tools
- /reviews/ssds
- /reviews/cpus
- /best-ssds
- /best-ram
- /tools/bsod-error-code-lookup/critical-process-died
- /tools/bsod-error-code-lookup/irql-not-less-or-equal
- /tools/bsod-error-code-lookup/kmode-exception-not-handled
- /tools/bsod-error-code-lookup/video-scheduler-internal-error
- /tools/bsod-error-code-lookup/video-dxgkrnl-fatal-error
- /tools/bsod-error-code-lookup/thread-stuck-in-device-driver
- /tools/bsod-error-code-lookup/inaccessible-boot-device
- /tools/bsod-error-code-lookup/unmountable-boot-volume
- /tools/bsod-error-code-lookup/whea-uncorrectable-error
- /how-to-check-ram-for-errors-windows
- /windows-11-freezing-randomly-causes-fix
- /pc-game-low-fps-how-to-find-the-cause
- /how-much-ram-do-you-need-gaming
- /ssd-nearly-full-windows-performance

## Remaining owner/connector evidence
- Check Search Console Manual Actions and Security Issues, export screenshots or reports; URL Inspection API cannot establish either. No penalty claimed.
- Export Crawl Stats host status and historical response categories, Vercel project deployment history and verified crawler logs where retained. No fabricated historical timeline.
- Capture URL-level inspection records each run, compare exact paths against this baseline; distinguish new exclusions, newly indexed routes, changed inventory, missing rows. Keep future private Search Console exports outside public repo.
- Review CI content-fingerprint and internal-link artifacts by commit. Similarity flags are candidates, not Google quality judgments. No automatic noindex/deletion.
- PR192 comparison unchanged: first production observation Dec 7, both recrawled Dec 9, baseline Nov 28–Dec 4, post-recrawl Dec 10–16 with final data lag. No modifications to guide or calculator.
- Verify domain/backlink history before any removal/disavow; no speculative disavow.

Changes in this PR are build evidence only, not public content, URLs, metadata, or hosting changes.
