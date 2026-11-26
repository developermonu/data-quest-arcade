# Data Quest Arcade — Product Requirements Document & Development Prompt

Nov 21, 2026 · @Monu Kumar

## 1. Story Bible

**Title:** *Data Quest Arcade*

**Premise:** The player is a rookie Data Engineer who falls asleep at a dusty, long-closed arcade called BYTE & BOLT while chasing a rumor about a legendary Core Algorithm hidden inside. The arcade is haunted by a rogue AI fragment called NULL, a corrupted process that escaped a research lab decades ago and has been feeding on bad code ever since. NULL has infected every cabinet in the arcade, twisting each data structure into a glitching Boss that only someone who truly understands that structure can defeat.

The front door is sealed. The only way out is through.

**Cast**

- **The Player** — silent protagonist, customizable 8-bit sprite, referred to in-game as "Rookie."
- **PIXEL** — the Arcade Keeper, a flickering CRT-faced NPC who acts as mentor/tutorial guide. Delivers lore, hints, and comic relief between levels in short, punchy retro text-box lines.
- **NULL** — the overarching villain, never fully seen, only heard as distorted text/audio glitches. Appears as a boss only in the finale.
- **The Boss Glitches** — one corrupted entity per data structure (see Section 5), each a twisted mini-version of NULL that argues false claims about its own structure, which the player must refute via combat MCQs.

**Story arc**

1. Arrival — Rookie wakes inside BYTE & BOLT; PIXEL explains the curse and the escape condition: restore all cabinets.
2. Rising mastery — Each cabinet cleared repairs part of the arcade (lights flicker back on, hub music improves) and weakens NULL slightly.
3. Midpoint twist — After roughly half the cabinets are cleared, NULL corrupts PIXEL briefly, forcing a surprise checkpoint boss mixing every structure learned so far.
4. Finale — All structures mastered; the arcade's power core, a composite System Design boss combining stacks, queues, trees and graphs, is challenged. Defeating it restores BYTE & BOLT, frees PIXEL, and reveals the exit, and unlocks the arcade's second floor, the Algorithms Wing (Section 5), where NULL's deepest fragment hides.

**Tone:** Light, witty, Saturday-morning-cartoon energy, never condescending. Failure is funny, not punishing — losing a life triggers a silly glitch animation, not a guilt trip.

## 2. Product Vision & Goals

**Vision:** Turn rote memorization of data structures into muscle memory through gameplay — teach the operation, let the player drill it, then test mastery under pressure, so the concept is learned by doing it fast, not reading about it slowly.

**Primary user:** a self-learner (student or early-career developer) who already tried textbooks/videos and loses focus on dry theory, but responds well to game-like feedback loops, scoring and competition.

**Learning objectives (by end of v1):**

- Correctly explain and implement push/pop, enqueue/dequeue operations (Stack, Queue)
- Reason about pointer manipulation in singly/doubly linked lists
- Compare array vs linked-list trade-offs (insertion cost, random access)
- Perform BST insert/search and identify traversal orders (pre/in/post-order)
- Maintain heap-order property and explain priority-queue use cases
- Run BFS/DFS on a graph and explain when each applies
- Explain hashing, collisions and at least one resolution strategy (chaining)

* For every structure AND algorithm: state its definition in one sentence, give a real-world example, name its Big-O time complexity (best/average/worst) and space complexity, compare it against its closest alternative, and name at least one practical use case
* Classic algorithms: trace and explain linear vs binary search, bubble/selection/insertion/merge/quick sort, basic recursion, a simple dynamic-programming problem (e.g. Fibonacci/knapsack), a greedy example, and Dijkstra's shortest path
* Choose the right structure or algorithm for a stated problem and justify the choice using complexity trade-offs, not guesswork

**Product goals**

- A single HTML page playable instantly in Chrome, no install, no login required for v1
- Average session teaches + drills + tests one full data structure in 10–15 minutes
- Replayability via score chasing (local leaderboard) and unlockable cosmetics
- Clear retro arcade identity (visuals + audio) strong enough to be memorable, not just "quiz with a skin"

**Non-goals (v1):** multiplayer, server backend/accounts, mobile app store builds, content beyond the 7 core structures listed in Section 5.

## 3. Tech Stack & Architecture

**Target runtime:** single self-contained web page, desktop Chrome (and other evergreen browsers as a bonus), no backend server, no build pipeline required to run — playable by opening one HTML file or visiting one static URL.

**Core stack**

- **Rendering:** HTML5 Canvas (2D context) for the arcade/hub and timed challenge mini-games — gives full control over retro pixel rendering, sprite animation and screen-shake/CRT effects
- **UI overlays (briefing text, MCQ boss fights, menus):** plain HTML/CSS layered over the canvas, styled with a pixel font (e.g. "Press Start 2P") and a CRT scanline overlay via CSS
- **Logic/state:** vanilla JavaScript (ES2020+) organized as small modules — no framework required for v1 to keep it a single portable file; React is an option only if the project grows past one file and a build step becomes acceptable
- **Audio:** Web Audio API for chiptune SFX (correct/incorrect blips, boss hit, victory jingle) and a looping background chiptune track
- **Persistence:** `localStorage` for progress, high scores, unlocked cosmetics and settings (no server, no accounts in v1)
- **Assets:** hand-drawn or AI-generated pixel-art sprite sheets (PNG, indexed/limited palette), stored alongside the HTML/JS

**High-level architecture**

- `GameState` — single source of truth: current cabinet, lives, score, unlocked content, settings — read/written by every screen, persisted to `localStorage` on change
- `SceneManager` — swaps between Hub, Briefing, Drill, Challenge, BossQuiz, and GameOver/Victory screens; each screen is its own module with `enter()`, `update(dt)`, `render(ctx)`, `exit()`
- `ContentBank` — static data describing each cabinet: structure name, briefing script, drill steps, challenge parameters, and its MCQ question pool (see Section 5) — kept as plain JS/JSON so new cabinets can be added without touching engine code
- `InputManager` — keyboard (and optional on-screen touch buttons) mapped to arcade-style controls (arrows/WASD + one or two action buttons)
- `AudioManager` — preloads and plays SFX/music, respects a mute setting

**Why this stack:** zero install friction (matches the stated goal of "web browser Chrome"), no ongoing hosting cost beyond static file hosting, and simple enough that content (new cabinets, new questions) can be added by editing data files rather than engine code.

## 4. Core Game Loop Spec

Every cabinet (data structure) runs the same four-stage loop so the interface stays predictable while content changes underneath it.

&#91;embedded content: core loop · Briefing, Drill, Challenge, Boss Quiz, looping on failure\]

**1. Briefing (Learn) — \~60–90 seconds**

- A short animated "cutscene" inside the cabinet's screen: sprites act out the structure's core operation (e.g. crates popping on/off a stack) while PIXEL narrates in 1–2 short caption lines at a time, advanced by tap/click
- No paragraphs of theory — concept is shown, not told
- Ends with a one-line restatement of the operation the player is about to practice

**2. Drill (Guided Practice) — \~1–2 minutes**

- Player performs the operation themselves via keyboard/click (e.g. press ↑ to push, ↓ to pop)
- Every action gets instant visual + text feedback (correct action = satisfying "clunk" + green flash; invalid action, e.g. popping an empty stack, = red flash + a one-line explanation of why it's invalid)
- No score pressure here — this stage cannot be "failed," it only unlocks the next stage once 3 correct reps are done

**3. Arcade Challenge (Timed Gameplay) — \~90 seconds**

- The actual arcade mini-game for that structure (see Section 5 table) — score-based, 3 lives, increasing speed/difficulty
- Visualizes the underlying structure live on-screen as the player plays (e.g. the literal stack of crates on the side of the screen) so the mental model keeps reinforcing during play, not just during the Briefing
- Passing threshold: a minimum score (tuned per cabinet) to advance to the Boss Quiz; falling short loses a life and loops back into another Challenge attempt (not back to Briefing, to respect the player's time)

**4. Boss Quiz (MCQ Battle) — \~2–3 minutes**

- A retro "fighting game" screen: player sprite vs Boss Glitch sprite, both with health bars
- Each question is an MCQ the Boss states as a (deliberately wrong) claim about the structure; picking the correct refutation lands a hit on the boss, picking a wrong answer lets the boss hit the player
- 5–7 questions per boss, escalating difficulty; defeating the boss (depleting its health bar) clears the cabinet and returns to the Hub with a victory jingle, unlock animation, and score tally
- Losing all lives mid-fight returns the player only to the start of the Boss Quiz for that cabinet (not the whole level), keeping retries fast and low-friction

## 5. Content Spec

**Floor 1 — Data Structures Wing** (cabinets, in unlock order). Every cabinet's Briefing + Boss Quiz also teaches a *Concept Card*: Definition, a real-world Example, Time/Space Complexity, a direct Comparison to its closest alternative, and a Use Case — the reference table right after this one:

| # | Structure | Arcade Challenge | Boss Glitch | Difficulty |
| --- | --- | --- | --- | --- |
| 1 | Stack | Conveyor belt push/pop under time pressure | The Infinite Loop | Easy |
| 2 | Queue | Airport check-in counter, serve first-in-first-out before overflow | Cutter Bot | Easy |
| 3 | Array | Tetris-like slot filler, shift elements physically | Index OutOfBounds | Easy–Medium |
| 4 | Linked List | Train-car builder, connect next-pointers before track gaps | NullPointer | Medium |
| 5 | Hash Table | Locker-room assignment, handle collisions via chaining | Collision Golem | Medium |
| 6 | Binary Search Tree | Sorting Hat, left/right decisions as items fall | Unbalanced One | Medium–Hard |
| 7 | Heap / Priority Queue | Hospital triage, always treat highest priority first | Chaos Patient | Hard |
| 8 | Graph (BFS/DFS) | City delivery truck, route discovery animated live | Disconnected | Hard |
| — | *Midpoint checkpoint* | Mixed mini-challenges from cabinets 1–4 | Corrupted PIXEL | Integrative |
| — | *Finale* | Composite challenge touching every structure | NULL (System Core) | Capstone |

**Concept Cards (Data Structures Wing):**

| Structure | Definition | Typical time (avg) | Space | Compared to | Use case |
| --- | --- | --- | --- | --- | --- |
| Stack | LIFO list, add/remove only at one end ("top") | O(1) push/pop | O(n) | Queue (opposite order) | Undo history, call stack, expression parsing |
| Queue | FIFO list, add at back, remove from front | O(1) enqueue/dequeue | O(n) | Stack (opposite order) | Task scheduling, print/job queues, BFS traversal |
| Array | Fixed, contiguous block of same-type elements, indexed | O(1) access, O(n) insert/delete | O(n) | Linked List (fast access, slow insert) | Lookup tables, matrices, fixed-size buffers |
| Linked List | Nodes linked by pointers, no contiguous memory | O(n) access, O(1) insert/delete at a known node | O(n) | Array (opposite trade-off) | Implementing stacks/queues, frequent insert/delete |
| Hash Table | Key-to-value map using a hash function to index buckets | O(1) avg insert/search/delete, O(n) worst | O(n) | BST (no order, faster average) | Caches, dictionaries, de-duplication |
| Binary Search Tree | Ordered binary tree, left < node < right | O(log n) avg, O(n) worst (unbalanced) | O(n) | Hash Table (keeps order, range queries) | Sorted data, range queries, autocomplete |
| Heap / Priority Queue | Complete binary tree keeping min/max at the root | O(log n) insert/remove-top, O(1) peek | O(n) | BST (fast min/max, not fully ordered) | Priority scheduling, Dijkstra's algorithm, heap sort |
| Graph | Vertices connected by edges, directed/undirected/weighted | O(V+E) BFS/DFS traversal | O(V+E) | Tree (graph allows cycles, multiple parents) | Maps/routing, social networks, dependency resolution |

**MCQ bank structure (per cabinet):**

- 15–20 questions stored in `ContentBank`, tagged by difficulty (easy/medium/hard) and concept (definition, operation, complexity, use-case, common-bug)
- Boss Quiz draws 5–7 per playthrough, weighted so difficulty escalates as the boss's health drops (easy questions early, hardest questions in the boss's final health segment)
- Wrong answers are logged per-player (in `localStorage`) and resurface with higher weight next playthrough of that cabinet — lightweight spaced repetition
- Each question includes: prompt (boss's false claim), 3 distractors + 1 correct refutation, a one-line explanation shown after answering (reinforces the Briefing's concept), and a difficulty tag

Question tags map 1:1 to the Concept Card columns — Definition, Complexity, Comparison, Use-case, plus Operation/Bug — so a player's wrong-answer history shows exactly which sub-topic to re-drill, not just which cabinet.

**Difficulty curve:** cabinets are ordered by prerequisite complexity (Stack/Queue → Array → Linked List → Hash Table → BST → Heap → Graph), matching how most CS curricula sequence these topics. Clearing the Data Structures Wing unlocks Floor 2 below.

**Floor 2 — Algorithms Wing** (unlocked after Floor 1 is cleared). Each cabinet here teaches a technique rather than a container, with the same Concept Card format (Definition, Example, Complexity, Comparison, Use case):

| Algorithm | Category | Arcade Challenge | Boss Glitch | Time complexity | Difficulty |
| --- | --- | --- | --- | --- | --- |
| Linear Search | Searching | "Treasure hunt" grid scan, one cell at a time | Scanner Glitch | O(n) | Easy |
| Binary Search | Searching | "Guess the number," repeatedly halve a sorted range | Half-Truth | O(log n) | Easy |
| Bubble / Selection / Insertion Sort | Sorting (basic) | "Card shuffler," compare-and-swap passes | Swap Spectre | O(n²) | Easy–Medium |
| Merge Sort | Sorting (divide & conquer) | "Assembly line," split-sort-merge halves | Splitter | O(n log n) | Medium |
| Quick Sort | Sorting (divide & conquer) | "Pivot duel," partition around a pivot | Pivot Phantom | O(n log n) avg, O(n²) worst | Medium |
| Recursion | Technique | "Russian doll" call-stack visualizer | Stack Overflow | Depends on the problem | Medium |
| Dynamic Programming | Technique | "Vault cracker," fill a memo table | Repeat Offender | Often O(n) or O(n²) with memoization | Hard |
| Greedy Algorithms | Technique | "Coin change," pick the locally-best option each step | Shortsighted | Depends on the problem | Hard |
| Dijkstra's Shortest Path | Graph algorithm | Reuses the city delivery-truck game, now with weighted roads | Longest Way Round | O((V+E) log V) with a min-heap | Hard |

**Concept Card comparisons worth calling out explicitly in the Boss Quizzes:** Linear vs Binary Search (unsorted vs sorted data), the O(n²) sorts vs Merge/Quick Sort (simplicity vs scalability), Dynamic Programming vs plain Recursion (memoized vs repeated work), and Greedy vs Dynamic Programming (locally optimal vs globally optimal).

## 6. Development Roadmap

| Phase | Focus | Key deliverables | Exit gate |
| --- | --- | --- | --- |
| 0 — Foundation (Wk 1–2) | Engine skeleton | `SceneManager`, `GameState`, `InputManager`, `AudioManager` scaffolded; hub screen renders; one cabinet (Stack) playable end-to-end as a vertical slice | Stack cabinet fully playable, Briefing → Drill → Challenge → Boss Quiz |
| 1 — Core Loop Hardening (Wk 3–4) | Reusable loop | Second cabinet (Queue) built using the same engine with zero one-off code; `ContentBank` schema finalized; save/load via `localStorage` | Two cabinets playable from a shared, unmodified engine |
| 2 — Content Build-out (Wk 5–7) | Remaining cabinets | Array, Linked List, Hash Table, BST, Heap, Graph cabinets + their bosses + full MCQ banks written and tagged | All 8 cabinets + midpoint checkpoint playable start to finish |
| 3 — Finale & Meta-progression (Wk 8) | Story wrap-up | Finale boss (NULL/System Core), hub restoration animations, cosmetic unlock system, leaderboard screen | Full game completable, intro to credits |
| 4 — Polish (Wk 9) | Juice & retro feel | Pixel-art pass, chiptune SFX/music, screen-shake/CRT overlay, animation timing tuned, copy edit on PIXEL's dialogue | Playtesters rate "feels like a real arcade game" |
| 5 — QA & Hardening (Wk 10) | Testing (Section 7) | All test types in Section 7 executed, critical/high bugs fixed, performance profiled | Test sign-off checklist (Section 7) fully green |
| 6 — Launch (Wk 11) | Ship | Deploy as static site, open for public playtesting, feedback form embedded | Public URL live, analytics (Section 8) confirmed reporting |
| 7 — Post-launch (Wk 12+) | Iterate | Triage feedback, patch top bugs/confusions, plan "Algorithms Arcade" sequel content | Backlog groomed, v1.1 scoped |

Weeks are planning estimates for a small team (1–2 developers + 1 artist/sound part-time); adjust pace to actual velocity rather than the calendar.

## 7. Testing Strategy

| Test type | What it covers | Approach / tooling | When |
| --- | --- | --- | --- |
| Unit tests | `ContentBank` data integrity (every cabinet has required fields, every question has exactly 1 correct answer), pure logic (score calc, heap/BST validity checkers used by Drill feedback) | Jest or Vitest, run against extracted logic modules | Every PR, Phases 0–3 |
| Integration tests | Scene transitions (Briefing→Drill→Challenge→BossQuiz→Hub), save/load round-trip via `localStorage`, unlock logic | Playwright or Cypress driving the built page in headless Chrome | End of each phase |
| Manual playtesting | Fun factor, difficulty curve, confusion points, whether the Drill actually teaches the operation before the Challenge | 5–10 external testers per cabinet, think-aloud sessions, a short post-level survey ("Did you understand X before the boss fight?") | Phase 2 (per-cabinet) and Phase 4 (full run) |
| Educational efficacy check | Whether the game actually improves recall, not just engagement | Pre/post 5-question quiz on paper or a separate form, taken before first play and again after completing a cabinet | Phase 2–4, sampled |
| Performance testing | Frame rate stability during Canvas-heavy Challenge stages, load time of sprite/audio assets, memory leaks over long play sessions | Chrome DevTools Performance tab, target 60fps on a mid-range laptop, cold load under 3s on broadband | Phase 4–5 |
| Browser/device compatibility | Primary target is desktop Chrome; verify graceful behavior (not full support) on Firefox, Edge, Safari, and common screen sizes | Manual pass on each browser + responsive check at 1366×768 and 1920×1080 | Phase 5 |
| Accessibility pass | Keyboard-only playability, color contrast of pixel-font UI text, captioned/visual cues for audio feedback (not audio-only signals) | Manual keyboard-only run-through per cabinet; axe DevTools scan on the HTML/CSS overlay layer | Phase 4–5 |
| Regression testing | New cabinet content doesn't break the shared engine | Re-run the full integration suite whenever `ContentBank` or `SceneManager` changes | Continuous from Phase 1 onward |

**Bug severity triage:** Critical (softlock/crash/save-data loss) blocks the phase exit gate; High (wrong answer marked correct, broken MCQ logic) fixed before Phase 5 sign-off; Medium/Low (visual glitches, audio timing) tracked in a backlog and batched into post-launch patches.

## 8. Success Metrics

- **Completion rate:** % of players who clear at least one full cabinet loop (Briefing→Boss Quiz) in their first session — target 70%+
- **Full-game completion:** % of players who clear all 8 cabinets + finale — tracked, no hard target in v1 (exploratory)
- **Retry rate on Boss Quiz:** average attempts per boss — signals whether MCQ difficulty is well-tuned (too low = too easy, too high = frustrating)
- **Pre/post quiz lift:** average score improvement on the efficacy check (Section 7) — the core signal that the game is actually teaching
- **Session length:** average and median minutes per session — sanity-check against the 10–15 min per-cabinet target
- **Return rate:** % of players who open the game again within 7 days — proxy for whether the arcade/score-chasing loop is compelling on its own
- **Qualitative feedback:** free-text "what was confusing" collected post-cabinet, reviewed weekly during Phases 4–7

All events logged client-side (localStorage) in v1; if a lightweight analytics endpoint is added post-launch, no personally identifying data should be collected without explicit consent.

## 9. Appendix: Development Prompt (hand this to an AI coding assistant)

```
Build "Data Quest Arcade": a single-file, browser-based (Chrome-first) retro arcade
game that teaches data structures through a Learn → Drill → Play → Quiz loop.

STORY: Rookie Data Engineer wakes inside a haunted retro arcade, BYTE & BOLT,
infected by a rogue AI called NULL. An NPC guide, PIXEL, narrates. Each arcade
cabinet is a corrupted data structure guarded by a "Boss Glitch" who makes false
claims about how that structure works; the player must refute them to escape.

TECH STACK: vanilla HTML5 + Canvas (2D context) for the hub and arcade
mini-games, plain CSS-styled HTML overlays for dialogue/MCQ screens, vanilla
JavaScript (ES2020+, no framework, no build step), Web Audio API for chiptune
SFX/music, localStorage for save data. Must run by opening one HTML file (with
adjacent JS/CSS/asset files) directly in Chrome — no server required.

CORE LOOP (identical structure for every cabinet):
1. Briefing — short animated explainer of the operation, narrated by PIXEL
2. Drill — guided hands-on practice of the operation, instant right/wrong
   feedback, unlocks after 3 correct reps, cannot be failed
3. Arcade Challenge — a 90-second timed mini-game using that structure, 3
   lives, live on-screen visualization of the structure's state, must hit a
   score threshold to advance
4. Boss Quiz — a fighting-game-style MCQ battle: boss states a false claim,
   player picks the correct refutation to land a hit; 5–7 escalating-difficulty
   questions per boss; winning clears the cabinet and returns to the hub

CABINETS (build in this order): Stack (conveyor push/pop), Queue (airport
check-in), Array (Tetris-like slot filler), Linked List (train-car builder),
Hash Table (locker assignment + collisions), Binary Search Tree (sorting hat),
Heap/Priority Queue (hospital triage), Graph/BFS-DFS (delivery truck routing).
Each has its own Boss Glitch with a themed name and dialogue (see PRD Section 5
for the full table and difficulty order).

ARCHITECTURE: a GameState singleton (current cabinet, lives, score, unlocks,
settings, persisted to localStorage), a SceneManager swapping Hub / Briefing /
Drill / Challenge / BossQuiz / GameOver screens (each with enter/update/render/
exit), a ContentBank of plain data objects describing each cabinet's briefing
script, drill steps, challenge parameters and MCQ pool (so new content can be
added without touching engine code), an InputManager for keyboard controls, and
an AudioManager for SFX/music with a mute toggle.

VISUAL STYLE: limited 8-bit palette (4–8 colors per sprite), pixel font (e.g.
"Press Start 2P"), CRT scanline overlay, screen-shake on wrong answers/hits,
retro "insert coin" / "game over" screens, local high-score leaderboard.

BUILD IN STAGES:
Stage 0 — Engine skeleton + one fully playable cabinet (Stack) end-to-end.
Stage 1 — Second cabinet (Queue) built purely from the existing engine/content
  schema, to prove the architecture generalizes with zero one-off code.
Stage 2 — Remaining 6 cabinets + midpoint checkpoint boss (mixes structures
  learned so far) built out using the proven schema.
Stage 3 — Finale boss (composite "System Core" challenge) + meta-progression
  (unlocks, hub restoration visuals, leaderboard).
Stage 4 — Polish pass: art, audio, animation timing, copy/dialogue editing.
Stage 5 — Testing pass (see TESTING below) and bug fixing.
Stage 6 — Ship as a static site; confirm it runs standalone in Chrome with no
  console errors and no network dependency beyond the initial asset load.

TESTING REQUIREMENTS:
- Unit tests for ContentBank data integrity and pure game logic (scoring,
  structure-validity checks) using Jest or Vitest
- Integration tests for scene transitions and localStorage save/load using
  Playwright or Cypress against the built page in headless Chrome
- Manual playtesting checklist per cabinet: is the Drill understandable before
  the Challenge starts, is the Challenge's difficulty fair, does the Boss
  Quiz's explanation after each answer actually teach the concept
- Performance check: stable 60fps during Canvas gameplay on a mid-range laptop,
  under 3s cold load
- Accessibility check: fully keyboard-playable, adequate color contrast, no
  audio-only feedback signals (always pair with a visual cue)
- Cross-browser smoke test on Firefox, Edge and Safari after the Chrome build
  is stable, documenting any degraded (not necessarily fixed) behavior

DELIVER: a working, playable build after Stage 0 and after every subsequent
stage, so progress can be reviewed incrementally rather than all at once at
the end.
```

This prompt can be pasted as-is into a coding assistant (or used as a standing brief for a human dev team) to kick off Stage 0.
