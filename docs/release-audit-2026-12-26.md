# Release audit · 26 December 2026 (Asia/Shanghai)

[← Portfolio](../README.md) · [Design case study](../ielts-learning-ecosystem.md)

This is a dated, read-only comparison of the repository's main source, published deployment records and the interface observed in a live browser. It is not a certification of every feature or private data migration.

| Product | Audited main source | Observed live release | Deployment evidence | README / guide at time of audit |
| --- | --- | --- | --- | --- |
| Reading Lab | [V18 · eab48be](https://github.com/wrrrrr030-hub/ielts-reading-lab/commit/eab48be52461b9f70e23e8f8a7db3664499c7c39) | V18; seven-day review check-ins and training visible | [Pages succeeded](https://github.com/wrrrrr030-hub/ielts-reading-lab/actions/runs/50754572466) at the same commit | V18 label matched; guide was still V16 and omitted review memos/check-ins |
| Listening Lab | [V3.0 · fa1da0f](https://github.com/wrrrrr030-hub/ielts-listening-lab/commit/fa1da0fa85622d12efc8df09a18e4c764d58ced4) | V3.0 Follow the Flow; v2 import and option-level evidence preview verified | [Pages succeeded](https://github.com/wrrrrr030-hub/ielts-listening-lab/actions/runs/50773291579); [main QA succeeded](https://github.com/wrrrrr030-hub/ielts-listening-lab/actions/runs/50773293077) | README/guide still described V2.1 and mandatory five-step review; changelog called V3 an isolated preview |
| Writing Lab | [7526570](https://github.com/wrrrrr030-hub/ielts-writing-lab/commit/752657097a473be5726421be085fd6b3293abccf); shell/package V1.5.1, library 4.1 | V1.5.1 footer, Resource Library 4.1, release-stamped runtime script 752657097a473be5 | [CI and Pages release succeeded](https://github.com/wrrrrr030-hub/ielts-writing-lab/actions/runs/50731877455) | V1.5.1 label valid for shell; missing the current Review Workspace 2.0 / Library 4.1 context |
| Spellbook | V9.2.0 (private main) | V9.2.0 on production and fixed deployment entry page | Netlify production deployment ready, published 22 Dec; deploy commit matches audited private main | README V8.8.3 / older V8.8.1 notes were historical; public guide describes V8.8.3 screenshots |

All four products' deployed revision/version are consistent with the audited source and host release metadata. Reading/Listening script references and Writing's release stamp were also checked. This is not an independent byte-for-byte comparison of every deployed asset. Spellbook's commit ID and private source/configuration are intentionally not included in this public document.

## Verification performed

- Read main branch HTML/version labels, relevant source modules, README, guides and recent release commit history. Inspected GitHub Actions and current Netlify production deployment metadata.
- Opened live products, verified visible interfaces and captured four current screenshots. Used original fictional examples for Listening and Writing preview only; neither example was submitted to persistent storage. Reading showed an empty training scope. Spellbook screenshot was taken on the matching fixed deployment while signed out; older screenshots are marked historical.
- Ran the audited public source's local Node suites: Reading feature contracts and 10 training regression groups; Listening architecture/feature contracts, 12 core, 25 acceptance, 15 AI, rendering and performance tests; Writing npm tests, feature contracts, UI stubs, resource library and release-safety tests. All passed in the isolated workspace. These are not real-browser end-to-end results.
- Fresh isolated browser regression could not be run locally because the Chromium executable/runtime was unavailable and the separate browser could not access the local test server. Existing CI records and live observations are reported distinctly.
- No user data was exported, migrated, deleted, or submitted. No application source, schema, runtime configuration, or production deployment was changed by the portfolio documentation work.

## Keeping documentation current

Use the product source/deployment records as the authority for release status; version labels in the shell and feature modules may differ. Covers are illustrative, date screenshots and describe the visible state, use only original or authorised demo material, and never infer user research or measurable learning gains from a screenshot.

## Documentation follow-up

The audited runtime revisions remain the reference for this dated snapshot. On 26 Dec 2026, documentation-only PRs were merged in Reading ([#10](https://github.com/wrrrrr030-hub/ielts-reading-lab/pull/10)), Listening ([#9](https://github.com/wrrrrr030-hub/ielts-listening-lab/pull/9)), and Writing ([#18](https://github.com/wrrrrr030-hub/ielts-writing-lab/pull/18)), plus the private Spellbook repository. Their diffs contained only README and maintenance documents. These new Git commit identifiers do not represent new application functionality. The public reviewer walkthrough now also includes actual synthetic browser-test screenshots retained from the 21 Dec Listening and Writing release CI artifacts, not newly observed production user sessions.
