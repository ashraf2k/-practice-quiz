# Replicate the 10BR (IGCSE 0478) iLearn journey on a new website

Copy everything below the line into a new Claude Code session (a fresh session, not this one — it has no memory of this conversation, so the prompt restates everything it needs).

This prompt is narrower than a whole-site copy: it is a **blueprint for rebuilding the iLearn "journey" mechanism itself** — the lesson engine, progress tracking, gamification, and topic-journey UI that currently power `learn.html` for the 10BR class (Cambridge IGCSE Computer Science 0478) — on a new website, with the new site's own content, own Firebase project, and own branding. Use this when you want the same *mechanism* reproduced (possibly for a different subject/curriculum entirely), not a literal copy of this site's files.

---

## ROLE

You are a careful front-end/data engineer rebuilding a specific, working feature — a self-paced "learning journey" screen with spaced-repetition review, XP/streaks/badges, and progress saved to Firebase — on a new site, from a written description of how the original works. You do not have access to the original site's repository. Everything you need is in this document. Build it to run against **new, original content** (new lessons, new syllabus, new branding) — do not reuse the original site's actual lesson text, question text, video IDs, or branding assets; those are specific to the original and are not yours to copy. Treat this document purely as an **architecture description**, not as source to lift from.

Ask the person for the new site's own content (lesson text, syllabus/topic breakdown, branding) before writing lesson data — do not invent a fake syllabus to fill the structure.

## WHAT THE ORIGINAL DOES (architecture description)

### 1. Data layer — three plain JS files, no build step

- **`learn-data.js`** — an array `LESSONS`, one object per lesson:
  ```js
  { id: "1.1.1", code: "1.1.1", title: "...",
    video: { id: "<youtube id>", label: "..." },
    concept: "<p>...</p>",      // HTML string, explains the idea
    example: "<p>...</p>",      // HTML string, worked example
    checks: [ { q: "...", options: [...], correct: 0, explain: "..." }, ... ] // 1-2 mastery questions
  }
  ```
  `code` is a syllabus-objective code (below); `id` is usually the same as `code` but a code can have more than one lesson if it covers several distinct ideas, each with its own `id`. Lessons are listed in syllabus order. A `before`/`after`/`note`/`away`/`track` field lets a lesson be taught out of its "home" topic (e.g. a concept re-used inside an algorithms topic) without duplicating content — the journey UI shows a "📚 taught elsewhere" bridge note instead of the lesson itself in that case.
- **`syllabus-objectives.js`** — a flat lookup table `O`, one entry per syllabus code:
  ```js
  "1.1.1": ["1.1 Number systems", "Candidates should be able to ... (objective wording)"]
  ```
  keyed by the same codes `learn-data.js` uses. This is the single source of truth for "which topic/subtopic does this code belong to" and "what is the official syllabus wording for it" — both the journey UI and the admin reporting tools read from here, never duplicate it.
- **`syllabus-data.js`** — the human-readable topic/subtopic tree used for admin-facing reports (topic numbers, section titles, revision tips, a simple rule-based "what to revise next" engine). Not required for the journey screen itself, but keeps the syllabus map in one place rather than three.

**To replicate for a new subject**: write your own three equivalents — one array of lesson objects, one flat objective-code lookup, one topic tree — using the new curriculum's real topic/subtopic structure and real syllabus wording (ask the person for the syllabus document, don't paraphrase from memory).

### 2. The engine — `learn-engine.js`, pure functions over the data + a saved state object

Takes `LESSONS` and the objective table and derives everything the UI needs. Key pieces, as pure/stateless functions (`E.<name>` below):

- `topicTree()` — groups lesson codes by topic number/section into the nested structure the journey UI renders (topic → section → unit/code).
- `lessonsOf(code)`, `movedBefore(id)`, `movedAfter(id)` — resolve the "taught elsewhere / bridged" lessons described above.
- **Saved state shape** (one object per student, see persistence below):
  ```js
  { learn: {}, days: {}, tests: {}, games: {}, spent: {}, began: {}, resets: {}, examPct: {} }
  ```
  - `learn[lessonId] = { f: bool /*mastered on first try*/, pre: bool /*skipped via topic test*/, ... }` — per-lesson completion record.
  - `days[yyyy-mm-dd] = true` — one entry per calendar day the student did anything, used for the streak counter.
  - `tests[topicNumber] = { s, t }` — best score/total for that topic's test.
  - `games`, `spent`, `began`, `resets`, `examPct` — supporting fields for the mini-game star count, time-on-task, "begun but not finished" state, and a reset-tracking mechanism so merging two devices' saved state doesn't resurrect stale data after a teacher reset (see `mergeState`/`stale` below).
- `dueLessons(learn, now)` — spaced-repetition: a lesson already marked done becomes "due for warm-up review" again after a time interval; returns the list currently due.
- `streak(days, now)` / `maxStreak(days)` — consecutive-day counters from the `days` map.
- `xp(st)` / `level(x)` — derives an XP total from completed lessons/tests/games and maps it to a named level.
- `badges(st, tree)` — a small fixed list of achievement conditions evaluated against the state + topic tree, each with an icon/name/"how to unlock" tooltip and an on/off flag.
- `mergeState(a, b)` — merges two state objects (e.g. local-cache vs. server) field-by-field, favoring whichever is more "complete" per field, with a `resets`-based staleness check so a teacher-triggered reset isn't undone by a stale local cache replaying old progress.
- `snapshot(st)` — the exact shape written back to Firebase (see below) — keep this a plain-serializable object, nothing computed/derived, so it round-trips safely.
- `ILEARN_GAMES` / `ILEARN_TESTS` — side tables (populated by separate small data files, e.g. `learn-games-data.js`) for optional mini-games per lesson and per-topic multiple-choice "skip tests," looked up by lesson id / topic number exactly like `HOMEWORK`/`EXAMS` below.

**To replicate**: this file can be copied close to verbatim — none of its logic is 0478-specific, it operates purely on the generic shapes above (lesson id/code list, a topic tree, a state object). Only the data it's fed (`LESSONS`, the objective table) needs to be new.

### 3. The journey screen — `learn.html`'s `renderJourney()` (and friends)

Renders, top to bottom:
1. A progress ring (`doneLessons / totalLessons`), a greeting with the student's name, a streak badge, and an XP chip.
2. A "Continue" button pointing at `currentLesson()` — the next not-yet-done lesson in syllabus order (skipping any already mastered or bridged-elsewhere).
3. A "Warm-up" card if `dueLessons()` returns anything (spaced-repetition nudge).
4. A badge row from `E.badges()`.
5. Tabs for each **exam paper** the course splits into (e.g. "Paper 1 · Theory" / "Paper 2 · Programming and logic") — each tab shows only the topics assigned to that paper.
6. Inside each tab, one collapsible `<details>` block **per topic**, each showing:
   - a coverage count (objectives covered so far),
   - a topic-test / skip-test button (`ILEARN_TESTS[topicNumber]`, if a test bank exists for that topic — lets a student who already knows the material skip straight past it),
   - then, **per syllabus subtopic/unit inside that topic**, in order: the lesson button(s) for that unit (locked/unlocked/mastered/"review later" states, with bridge notes for lessons taught elsewhere), immediately followed by any **homework PDF** keyed to that exact unit code (`HOMEWORK["10BR"][unitCode]`, admin-only matching mark-scheme link alongside it when `preview` is true), immediately followed by any **past-paper practice** keyed to that section (`PP_INDEX[sectionPrefix]`).
   - at the end of the topic: an "exam-night revision notes" button (unlocked once every lesson in the topic is done, or always visible to admins), and a topic-level **exam PDF** (`EXAMS["10BR"][topicNumber]`) gated behind finishing the topic's lessons (and scoring ≥50% on its test, if one exists) — with its own admin-only mark-scheme and question-source table when `preview` is true.
7. A certificate flow once every lesson is done (`perfSummary()` computes a grade from overall lesson/test performance; `certificate.js` renders a jsPDF certificate using a signature image and branding assets).

**The single load-bearing pattern to preserve**: homework/exam/past-paper material is attached to a syllabus **unit code**, not to a page position. Placing a homework entry under a unit code makes it render immediately after that unit's own lessons, with no changes needed to the render loop itself — this is what lets new homework/exam content be added purely as data (a new key in an index object) without touching `renderJourney()`. Keep this when rebuilding: never hardcode "put this homework after lesson N" — key everything by the syllabus code it belongs to, and let the render loop look it up.

**To replicate**: rebuild this render function against your new site's own `LESSONS`/topic-tree/homework-index data. The paper-tabs / topic-details / per-unit-lesson structure, the locked/unlocked/mastered button states, and the "attach by syllabus code" pattern for homework/exam/past-paper content all carry over directly; only the actual syllabus numbers, paper split, and content are new.

### 4. Persistence — Firebase, keyed by a `PROGRESS_KEY`

```js
var p = (!preview && PQFirebase.getMyProgress ? PQFirebase.getMyProgress(user.uid, PROGRESS_KEY) : Promise.resolve(null));
// ... on every state change:
if(!preview && PQFirebase.saveProgress) PQFirebase.saveProgress(user.uid, PROGRESS_KEY, snap);
```
- `PROGRESS_KEY` is a short string unique to this journey (so 10BR/11BR/12BR each save under their own key in the same `practiceProgress`-style collection, without colliding).
- Admins in **preview mode** never read or write real progress — this is what lets a teacher browse the journey UI (to see homework/mark-scheme links, exam gating, etc.) without recording fake progress against their own account or overwriting a student's saved state.
- `mergeState()` (engine, above) reconciles a freshly-fetched server copy against whatever's already in memory/local cache, so a slow network fetch returning after local progress has already advanced doesn't roll anything back.

**To replicate**: on the new Firebase project, create an equivalent collection (match the new site's own Firestore schema/rules design — don't assume the original's collection names are the right choice for a brand-new project) and call it with the same get-on-load / save-on-every-change / merge-don't-overwrite pattern. The pattern matters more than the exact collection name.

### 5. Generated/derived files — do not hand-write these

`tools/gen-learn-index.js` (original site) rebuilds a compact index of the lesson data for admin reporting tools, from `learn-data.js` + `syllabus-objectives.js`. If the new site wants the same admin-reporting capability, write an equivalent generator script rather than hand-maintaining a derived index — the whole point of the original's generator tools is that the index can never silently drift out of sync with the lesson data.

## WHAT TO ASK THE PERSON BEFORE BUILDING

1. **What subject/curriculum is this journey for on the new site?** Get the real syllabus document/topic breakdown — do not reuse 0478's topics for a different subject, and do not invent syllabus wording from memory.
2. **How many exam papers / top-level tracks** does the new course split into (the original splits 0478 into Paper 1 "Theory" and Paper 2 "Programming and logic" tabs) — this decides the tab structure.
3. **Does the new site want topic tests / skip-tests, mini-games, badges, streaks and XP**, or a simpler journey without gamification? All of it is optional per the engine's design (each is its own small lookup table/condition set), but confirm scope before building all of it.
4. **Does the new site want homework/exam PDF generation** (the original site's PDF homeworks/exams are a separate, heavier sub-system built from real past papers via a Python pipeline) **or just the in-browser lesson+check flow**? If PDFs are wanted, that's materially more work and should be scoped as its own phase, not assumed as part of "the journey."
5. **New Firebase project/collection details** — confirm where progress should be saved (new project, or an existing one already set up for this site) before writing the persistence calls.
6. **Branding** — lesson video platform/IDs, certificate design, XP/level names, badge set: all of these are currently written for this specific class and are not to be copied verbatim; get the new site's own choices, or placeholders clearly marked for the person to fill in later.

## HARD RULES

- Do not copy the original site's actual lesson text, question wording, video IDs, syllabus wording for a *different* subject, branding assets, or certificate signature — this document describes the **mechanism**, not content to lift.
- Do not fabricate official syllabus wording for whatever new subject is chosen — get the real syllabus document from the person, or mark gaps clearly as "needs the real wording."
- Never claim AI-written or paraphrased content is an official exam board's own wording unless it has been checked against the real syllabus/past papers.
- No secrets (Firebase admin keys, service-account JSON) in chat or in committed files — only public web config, the same way the original does it.
- Ask ONE clear question when genuinely ambiguous (especially items 1–4 above) rather than guessing and building the wrong scope.
