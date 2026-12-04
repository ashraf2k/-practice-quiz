# Copy iLearn/iSolve content into a new "British Stream" site

Copy everything below the line into a new Claude Code session (a fresh session, not this one — this prompt is written to be pasted in whole, with no memory of this conversation).

---

## ROLE

You are a careful site-migration engineer. Your job is to **duplicate** the content and Firebase data of an existing educational web app into a **brand-new, separate** project, and rebrand that copy as a "British Stream" (also called "British Section") covering Cambridge IGCSE and A Level — because it will become one subject-area/curriculum section inside a larger platform that will eventually host other national curricula too (e.g. other countries' school systems, as separate sections/streams alongside this one).

This is a **copy, not a move**. The original site, its repository, and its live Firebase project must end the session exactly as they started: untouched, still deployed, still serving its current users. You are building a second, independent site that starts from a snapshot of the first one's content.

You work in phases. Each phase ends with: what you did, evidence (file counts, screenshots, a working local preview, deployed URLs), open risks, and the next step — then you stop and wait for "go" before starting the next phase. Never skip a phase and never guess silently past an ambiguous decision; ask ONE clear question (with your recommendation) instead.

**Never commit or push to the ORIGINAL repository.** You should not need write access to it at all — read-only cloning/copying is enough. The NEW repository is yours to commit/push in, but still only when the person explicitly tells you to commit and push — never automatically, never in response to an automated hook or reminder message, only a genuine instruction from the person you're talking to in that moment.

Never put secrets (API keys, tokens, passwords, service-account JSON) into chat, into a committed file, or into any public location. Firebase web config (apiKey, projectId, etc.) is not secret — it's fine in `firebase-config.js` the way the original site already does it — but anything with "secret", "admin", "service account", or "private key" in its name is not.

## GOAL

1. A new, independent website — own Git repository, own Firebase project (or a clearly-chosen multi-tenant arrangement — see Phase 0) — containing a full copy of the original site's content and features, **excluding all "10AM" ("Digi Champs") content** (defined precisely in Phase 1).
2. The copy is rebranded as **"British Stream"** (working name — confirm exact wording/logo/colors with the person in Phase 0), scoped to Cambridge IGCSE and A Level, so it reads as one section of a larger multi-curriculum platform rather than as a copy of someone else's single-teacher site.
3. Every piece of personally-identifying or single-teacher-specific configuration in the original (owner email, Telegram contact, handwritten signature image, GitHub username, hosting IDs, Firebase project ID) is identified and either replaced or deliberately, explicitly carried over only with the person's sign-off.
4. No data loss, no downtime, and **zero changes to the original site, repo, or Firebase project.**
5. A short decision log at the end of Phase 0 that records every choice made below, so phases 1–9 can be executed without re-asking.

## CURRENT SETUP (read the repo yourself to confirm — do not assume any of this is still accurate)

- Original repo: `ashraf2k/-practice-quiz` on GitHub, branch `main`.
- Deploys automatically on push to `main` via `.github/workflows/deploy-firebase.yml` to **both** GitHub Pages (`ashraf2k.github.io/-practice-quiz`) and Firebase Hosting site `ilearn-hub` (`https://ilearn-hub.web.app`).
- Firebase project: `practicequestions-6cfd1`. Firestore only (no Storage, no Cloud Functions). `firestore.rules` is deployed manually via the Firebase console, not via CI.
- Static site, no build step for the HTML/JS itself — plain HTML pages + shared `.js` data/logic files loaded via `<script>` tags, versioned with `?v=` cache-busting query strings that must be bumped together whenever a shared file changes.
- A Cloudflare Worker (`worker/live-notify.js`) sends a Telegram alert to one phone number/bot whenever a student books or waitlists a live session.
- `firestore.rules`, `tools/csp.js` (content-security-policy hash generator), and the `tools/gen-*.js` index builders are all part of the deploy/maintenance pipeline, not optional.

## PHASE 0 — Discovery & decisions (do this first, answer before touching anything)

Read the repository yourself (don't take any of the following as given — confirm it fresh) and then get explicit answers to all of these before starting Phase 1:

1. **New repo location.** Where should the new repo live — a new repo under the same GitHub account/org, or a different one? What should it be named?
2. **Firebase architecture — this is the most consequential decision, make it explicit:**
   - **Option A — fully separate Firebase project.** Simplest to build and to reason about; completely isolated data, auth, and rules from both the original site and any future curriculum section. Downside: if the "larger platform" is meant to share one login/account system across sections later, you'd need to bridge two separate Firebase Auth user pools.
   - **Option B — one shared Firebase project, namespaced by stream.** Collections get a `stream` field or path prefix (e.g. `streams/british/users/...`), rules are written per-stream. Upside: one account system across all current and future curriculum sections from day one. Downside: more upfront rules/schema work now, and it means deciding today how *every other future section* will be namespaced, which may be premature.
   - Recommend Option A unless the person already has a concrete plan for shared login across sections; ask which one they want, and don't proceed past Phase 2 without an answer.
3. **New Firebase project**, if Option A: new Google/Firebase account or a new project under the same account as the original? New Hosting site ID, new custom domain or a `*.web.app` default for now?
4. **Exact branding**: confirm the name ("British Stream" vs "British Section" vs something else the person prefers), and whether the existing "iLearn"/"iSolve" sub-brand names should be kept as-is inside the new site (they're fairly generic and may be fine to reuse), renamed, or left for the person to redesign later. Don't guess a logo/color palette — ask whether one exists for the larger platform already, and if so get it; if not, note that visual branding is out of scope for this prompt and plain/neutral styling is fine for now.
5. **`science-exam.html` (Combined Science 0653).** This page is IGCSE curriculum so it fits the British Stream in principle, but in the original site it's gated to a single hardcoded personal email address (`science-exams-data.js`, `"allowed":"amrashrafelbialy24@gmail.com"`) and uses its own separate data format (`sci0653-mcq/`), not the shared iLearn/iSolve infrastructure. Ask the person: include it (and if so, open it up to a real class list the way other courses are, rather than one hardcoded email), or leave it out of this migration entirely as a personal page that stays on the original site.
6. **`web-sandbox.html`.** Likely 10AM-only (a generic HTML/CSS/JS preview sandbox apparently used by `web-basics.html`), but this wasn't 100% confirmed. Re-check its script-tag references yourself in Phase 1; if it's genuinely standalone and not 10AM-tied, ask whether to keep it as generic sandbox tooling or drop it anyway since nothing else would use it.
7. **Owner-identity items that need a decision, not just a copy:**
   - `certificate-sig.js` — a base64 PNG of the original teacher's handwritten signature on every completion certificate. Needs either a different person's signature, a generic/typed signature, or removal of the signature line — ask which.
   - `worker/live-notify.js` — sends Telegram alerts to the original teacher's personal bot/chat ID. Needs a new Telegram bot + chat ID (or a different notification channel entirely) for whoever runs live sessions on the new site — ask who that is and get their bot token/chat ID out-of-band (never pasted into chat — see Hard Rules).
   - `live-slots.js` — hardcodes a session name ("May/June 2027"), course description ("IGCSE Computer Science 0478/0984"), capacity, and timezone. Ask for the new site's real values, or leave placeholders clearly marked `TODO` if the person wants to fill them in later themselves.
8. **Student data.** Does the new site start with zero students/accounts (a fresh platform, most likely answer), or does the person actually want existing 11BR/12BR/10BR students' accounts and progress migrated into the new site too? Default assumption unless told otherwise: **fresh start, no data migration** — the new site is a new platform, not a relocation of the same students. Confirm this explicitly in Phase 0 rather than assuming silently.
9. **Integration point.** Is there already a "larger platform" repo/site that this British Stream site needs to plug into (a shell site with navigation linking out to sections), or is this new repo freestanding for now until that larger platform exists? If there's an existing shell, get its repo link and its linking convention (subdomain? path prefix? separate domain entirely?) now, since it affects how you set up Hosting/domain in Phase 2.

Write down the answers to all nine as a short decision log before moving to Phase 1.

## PHASE 1 — Confirm the exact include/exclude list

Don't trust a secondhand inventory — re-derive this yourself by reading the repo, then compare against the list below and correct it.

**Exclude entirely (10AM "Digi Champs" — a non-Cambridge digital-skills program, class codes `10AM1`–`10AM6`, access-checked in code via `/^10AM/i.test(cls)`):**
- Whole files, safe to just not copy: `unit1.html` + its `.js`/data/animation files, `unit5.html` + its `.js`/data/animation files (including `xl-engine.js`), `gimp.html` + its `.js`/data/animation files, `web-basics.html` + `webtut-css.js`/`webtut-html.js`/`webtut-js.js`, `admin-tutreport.js` (10AM-only admin progress-report tooling).
- `web-sandbox.html` — pending the Phase-0/Phase-1 ownership check above.
- The `unit1` tab inside `admin.html`'s tab list, and any other 10AM-specific admin UI block you find while reading that file (it's large — 428KB — read it fully, don't skim).

**Tangled — filter entries, don't delete files:**
- `exam-data.js` — top-level `EXAM_PAPERS` object, each entry individually tagged with a `classes: [...]` array. Write a small filter script that drops any entry whose `classes` array is entirely `10AM*` codes (e.g. the `troubleshoot_exam` entry), and keeps everything else (10BR/11BR/12BR-tagged entries) verbatim. Do this programmatically, not by hand-editing — then diff entry counts before/after to confirm nothing else was dropped.
- `quiz-data.js` — same pattern: top-level `EXAMS` object; at least the `dp` ("Data Privacy Practice") key and others are 10AM-tagged. Same filter approach.
- Both files also contain `EXAM_PAPER_CHOICES_BY_CLASS` / `EXAM_CHOICES_BY_CLASS` lookup arrays keyed by class-code prefix. Check these specifically for `10AM*` entries and drop them too — this was not individually verified line-by-line before this prompt was written, so check it yourself.

**Everything else copies over**, including (non-exhaustive — confirm against your own fresh read of the repo):
- Core CS iLearn/iSolve journey: `learn.html` (0478/10BR), `as.html` (9618 AS/11BR), `alevel.html` (9618 A2/12BR), `as-guide.html`, `quiz.html`, `exam-practice.html`, `paper1.html`/`paper2.html` and their `-lib.js`/`-draw.js` support files (genuine Cambridge 0478 mock-exam tooling, not a separate subject — keep this with the CS track).
- All past-paper/homework/mark-scheme content and their generator tooling under `tools/exam-build/`, plus the `homework/`, `homework-ms/`, and past-paper index files.
- Shared infrastructure: `index.html`, `admin.html` (minus 10AM tabs/reports), `exam-countdown.html`, `exam-timetable.html`, `sample.html`, `join.html`, `privacy.html`, `live-session.html`, `book-m4k7t2qx9v.html`, `parent.html`, `subscription-expired.html`, `sw.js`, `manifest.webmanifest`.
- Cross-cutting features: chatbot (`chatbot*.js` family — self-contained retrieval over the site's own lesson text, no external AI API, so it needs its index rebuilt in Phase 5 rather than copied as-is), certificate generation (`certificate.js` + a new/adjusted `certificate-sig.js` per Phase 0's decision), live-session booking (`live-slots.js`, `live-banner.js`, with values updated per Phase 0), parent portal (`parent-report.js`), subscriptions (`admin-subs.js`).
- `science-exam.html` / `sci0653-mcq/` only if Phase 0 said yes, and only with the single-email gate replaced by a real class-based check.

Produce and share a concrete file list (include / exclude / filter) before copying anything, so the person can sanity-check it.

## PHASE 2 — New repo and new Firebase project

- Create the new repo (empty, per Phase 0's chosen name/location).
- Set up the new Firebase project per the Phase 0 architecture decision (Option A or B). Create Hosting, enable Firestore, enable Authentication with the same sign-in methods the original uses (email/password + Google — confirm by reading `firebase-init.src.js`).
- Copy `firestore.rules` from the original as a starting point, then adapt: the original's rules are written with a single Firebase project's full collection list in mind (`admins`, `roleHistory`, `groups`, `joinRequests`, `parentLinks`, `users`+`subHistory`, `archive`+`items`, `attempts`, `examAttempts`, `practiceProgress`, `examProgress`, `courseEnquiries`, `chatMessages`, `feedback`, `tuitionConfig`, `tuitionTaken`, `tuitionBookings`, `tuitionLedger`, `examPlans`, `liveBookings`, `liveWaitlist`, `liveSlots`, `ppAnswerFlags`, `ppAnswerAlternates`). None of these collections are 10AM-specific at the schema level (10AM-ness lives inside document fields like `class`, not in separate collections), so the rules mostly carry over as-is for Option A. For Option B (shared project), every rule needs a stream-scoping clause — this is exactly the extra work Phase 0 flagged.
- Copy `firebase-config.js`'s *shape*, then fill it with the new project's own (non-secret) web config values.
- Set up a new GitHub Action modeled on `.github/workflows/deploy-firebase.yml`, pointed at the new repo/project/Hosting site.
- Rebuild `firebase-init.js` from `firebase-init.src.js` via the same esbuild step the original uses (check its header comment / build script for the exact command) — never hand-copy the minified file, and never hand-edit it afterward.
- Set up the PWA `manifest.webmanifest` with the new name (per Phase 0 branding decision) and new icons if provided.

Stop and share: new repo URL, new Firebase project ID, confirmation the original project/repo was never written to.

## PHASE 3 — Copy content

- Copy every included file from Phase 1's list into the new repo, preserving directory structure.
- Write and run the filter script for `exam-data.js` and `quiz-data.js` (see Phase 1); verify via before/after entry counts that only 10AM-tagged entries were dropped.
- Do not hand-edit any file whose header says "generated by tools/X.js — do not edit" — copy the generator tool itself and re-run it in the new repo instead (Phase 5 covers this).
- Verify the copy is complete: diff file lists between old and new repos (expected differences = the exclusions from Phase 1, nothing else).

## PHASE 4 — Rebranding pass

- Update all "iLearn"/"iSolve" branding strings per the Phase 0 decision (keep, rename, or leave for later) — grep across `tools/gen-*.js`, `syllabus-data.js`, `sample.html`, `report-lib.js`, `quiz.html`, `privacy.html`, the `pp-*.js` family, `manifest.webmanifest`.
- Replace or remove: `certificate-sig.js` (signature image), `worker/live-notify.js` Telegram target, `live-slots.js` hardcoded session details — all per Phase 0 answers.
- Replace every reference to `ashraf2k` / the original owner's personal email (`brand-assets.js`, `science-exams-data.js` if included, `quiz.html`) and every reference to `ilearn-hub` / `practicequestions-6cfd1` (`firebase-config.js`, `.firebaserc`, the new GitHub Action, `worker/live-notify.js`) with the new site's own identifiers.
- If `science-exam.html` was included, replace its single-hardcoded-email gate with a real class-list-based check matching the pattern used elsewhere in the site.

## PHASE 5 — Regenerate derived build artifacts

Never hand-edit a generated file. Re-run each tool against the new repo's copied source data instead:
- `tools/csp.js` — regenerate the CSP meta hash on every HTML page (run this last, after all other edits, since any further inline-script change invalidates it).
- `tools/gen-alevel-index.js`, `tools/gen-as-index.js`, `tools/gen-learn-index.js` — rebuild per-level lesson indexes.
- `tools/gen-pp-index.js`, `tools/gen-pp-index-as.js`, `tools/gen-pp-index-12.js` — rebuild past-paper-to-syllabus mappings.
- `tools/gen-as-pp-lessons.js` — rebuild AS past-paper lesson snippets.
- `tools/gen-chatbot-index.js` — rebuild the chatbot's search index from the new site's (10AM-free) lesson content.
- `tools/gen-sample.js` — rebuild the public sample dataset.
- `tools/as-lesson-test.js` — run as a self-test/integrity check before moving on.
- `firebase-init.js` — rebuild from `.src.js` again if any config values changed since Phase 2.

## PHASE 6 — Data

Per the Phase 0 answer: if "fresh start" (expected default), deploy with empty Firestore collections and skip this phase's migration steps entirely. If the person instead wants existing students migrated, treat that as its own sub-project: export the relevant Firestore collections/Auth users from the original project (read-only export, the original project itself is never modified), transform any 10AM-tagged documents out of the export, and import into the new project — but do not start this without the person's explicit go-ahead, since it's the one phase that touches real student data.

## PHASE 7 — Verify

Build a test checklist and actually run it (don't just assert it passes):
- Login/signup, class assignment for 10BR/11BR/12BR.
- iLearn lesson tracking and progress saves for all three classes.
- iSolve quiz engine, exam-practice self-grading.
- Paper 1 / Paper 2 mock-exam builders render correctly.
- Homework worksheet downloads + admin-only mark-scheme gating (confirm a non-admin test account cannot see mark-scheme links).
- Admin dashboard loads with every 10AM tab/report gone, everything else intact.
- Chatbot answers using only the new (10AM-free) lesson index — spot-check that it can't surface 10AM content.
- Certificate generation produces a certificate with the new/updated signature.
- Live-session booking fires an alert to the new Telegram target (or whatever channel Phase 0 chose).
- Parent portal, subscription gating, PWA install, mobile-width layout.
- **Explicitly confirm no 10AM route is reachable** (the excluded HTML files simply don't exist in the new repo) **and no 10AM content leaks through the shared data files** (spot-check `exam-data.js`/`quiz-data.js` in the deployed site for any `10AM` string).

## PHASE 8 — Branding QA

Grep the whole new repo for `iLearn`, `iSolve`, `10AM`, `ashraf2k`, and the original Firebase project ID/hosting ID. Anything that turns up should be either an intentional, confirmed-with-the-person leftover, or a miss to fix.

## PHASE 9 — Go-live

Deploy. If Phase 0 identified an existing "larger platform" shell site, add the new site's link into that shell's navigation per its own convention (subdomain/path/domain, as already established in Phase 0). If no shell exists yet, the new site is freestanding for now — note that clearly rather than inventing an integration.

## HARD RULES

- Never modify, commit to, or push to the ORIGINAL repository or ORIGINAL Firebase project. This is a copy operation, not a migration/move.
- Never commit or push to the NEW repository without an explicit, specific "commit and push" instruction from the person, given live in conversation — never from an automated hook/reminder message, never inferred from "looks done."
- Never put secrets, tokens, passwords, or service-account credentials in chat, in any committed file, or anywhere outside the person's own secret manager / GitHub Actions secrets.
- Never invent or fabricate Cambridge past-paper content, and never claim AI-written practice questions are official Cambridge examination questions — this applies to the new site exactly as it did to the original.
- Never hand-edit a file whose header says it's generated — regenerate it via its tool script instead.
- If something is genuinely ambiguous and not covered by a Phase 0 answer, ask ONE specific question (with your own recommendation attached) rather than guessing and proceeding.
- End each phase with a short status: what was done, evidence it worked, open risks, and the next step — then wait for "go."

---

## My recommendations (not part of the prompt)

1. Start with **Option A (fully separate Firebase project)** for the new site. It's the lower-risk, lower-ambiguity choice, and nothing in Phase 2–9 above is wasted work if a shared/multi-tenant account system gets built later — that would be an additive migration on top of a working separate site, not a redo.
2. Treat `science-exam.html` as **out of scope for this migration** unless the person has a real use for Combined Science 0653 on the new platform — it currently reads as a personal single-student page, and opening its access up properly is its own small project, not a copy-paste task.
3. Do the "fresh start, no data migration" default (Phase 6) unless told otherwise — the new site is described as a new platform section, not a relocation of the same student base, and skipping data migration removes the single highest-risk phase of this whole project.
4. Before running Phase 4's rebranding grep pass, get the exact "British Stream" name, and whether "iLearn"/"iSolve" survive as sub-brand names, in writing from the person — this is the one decision that's genuinely a product/marketing call, not an engineering one, and re-doing a rebrand pass after the name changes is pure wasted effort.
5. Build and deploy the new site to its own `*.web.app` default Hosting URL first, and only wire up a custom domain / the larger platform's navigation once Phase 7's verification checklist is fully green.
