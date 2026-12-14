# TPW Grooming Report: rules for working on this repo

There are TWO versions of the report form, and both are live:

- `index.html`: version 1, the main form the groomers use (https://m-mcal.github.io/tpw-report/).
- `v2/index.html`: version 2 test, Mark's own copy for several pets at once (https://m-mcal.github.io/tpw-report/v2/).

## Keep both versions in step (Mark, 6 Dec 2026)
Any change to the report form itself must be made in BOTH files in the same push. That includes pick lists (`SVC`, `H`), Chinese words (`ZH`), labels and hints, validation, the report image drawing, festive themes, the disclaimer, the report log, and the save flow.

The only things that stay different are the v2 multi-pet parts: the "All pets" list, autosave on the phone (IndexedDB `tpw-report-v2`), the "‹ All pets" bar, the v2 buttons, and the "V2 TEST" badge. If a change only makes sense for one version, say so to Mark and don't copy it.

When you change both files:
- Bump BOTH versions. v1: `APP_VERSION` and the "Form version …" line. v2: `APP_VERSION` and both "Version 2 test · …" lines. Format "6 Dec 2026 · 1" (date · count that day, per file).
- Test both (phone-sized browser, no console errors, make a report image) before pushing.
- Wording: say "pet", not "cat", in any new text.

## Editing tip
Each file embeds fonts and the logo as long base64 lines. Move those out into placeholders before editing, then put them back. Never retype them.

## Deploy
Push straight to main. GitHub Pages publishes in about a minute. Pull first in case someone else changed it.

## Test area (Mark, 14 Dec 2026)
v2 is now used company wide, so there is a third copy: `test/index.html` (https://m-mcal.github.io/tpw-report/test/), Mark's own test area.
- Every change goes into `test/index.html` FIRST. Mark tries it there. Only when he says it's good, copy the change into `v2/index.html` (and `index.html` for v1 when it applies), bump versions and push.
- The test copy has its own saved data (IndexedDB `tpw-report-test`, localStorage `tpwtest-current`), a red "TEST AREA" badge, and logging OFF (`LOG_URL=''`, the real link is kept in `LOG_URL_LIVE`). Keep those differences when syncing code from v2 into test.

## Version numbers (Mark, 14 Dec 2026) — replaces the date format above
- v2 (live) shows "Report 2.1", "Report 2.2", … : one step up for every live push. `APP_VERSION='2.1'`, both version lines say "Report 2.1", the log's Form version is "Report 2.1". No "V2 TEST" badge.
- Test area: the NEXT live number plus a test count: `APP_VERSION='2.2.1'`, then 2.2.2, 2.2.3… for each test push. Version line: "Report test 2.2.1 · Mark only, not for groomers"; log Form version "Report test 2.2.1". When Mark okays it, live becomes "2.2".
- v1 (not shared with staff): "Report 1.1", "1.2", … if it ever changes.
- `verNum()` compares these: a release (2.2) beats any test of the same number (2.2.x).
