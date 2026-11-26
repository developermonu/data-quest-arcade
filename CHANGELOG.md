# Changelog — Data Quest Arcade

All notable agile sprint changes, fixes, and features are recorded in this file.

## [v5.0.0] — Software Design Patterns & Modular Architecture Refactor
### Core Pattern Modules (`js/core/`, `js/tutorial-labs.js`)
- **Observer / Pub-Sub (`js/core/event-bus.js` — `EventBus`):** Decoupled cross-module notifications (`on`, `once`, `off`, `emit`, `clear`) across `AudioManager` (`audio:cue` -> `Utils.pushAudioCue`), `GameState` (`cabinet:cleared`, `progress:reset`), `SceneManager` (`scene:changed`), and `TutorialLessons` (`tutorial:xp_earned`).
- **Domain Service / Single Source of Truth (`js/core/ds-algorithms.js` — `DSAlgorithms`):** Extracted pure shared algorithmic logic (`hashAsciiMod`, `linearProbe`, `ringNext`, `binarySearchStep`, `heapParent`, `heapLeft`, `heapRight`, `heapFindViolation`, `heapBubbleStep`, `heapSinkDown`, `heapNodePosition`, `bstHeight`, `bstInOrder`) shared by `mechanics-advanced.js` and interactive Tutorial labs without duplication.
- **Registry + Factory Method (`js/core/mechanic-factory.js` — `StructureMechanics`, `MechanicFactory`):** Consolidated `StructureMechanics` registry into `js/core/mechanic-factory.js` and added `MechanicFactory.createClassifierMechanic(cfg)`, replacing duplicated 4-bay classifier mechanics in `midpoint-mix` (`js/mechanics.js`) and `finale-core` (`js/mechanics-advanced.js`).
- **Template Method + Command Spec (`js/core/scene-base.js` — `SceneBase`):** Standardized backdrop lifecycle (`initStage`, `updateStage`, `renderBackdrop`) and unified clickable/keyboard button layout + input dispatch (`dispatchControls`, `renderControls`) to prevent click-hitbox/render drift.
- **Strategy + Registry (`js/tutorial-labs.js` — `TutorialLabRegistry`):** Replaced seven multi-branch 14-chapter `if/else if` dispatch chains across `js/scenes/tutorial.js` and `js/tutorial-lessons.js` with polymorphic chapter strategy objects (`controls`, `execute`, `autoStep`, `applyExample`, `submitInput`, `calcReport`, `renderCenter`).

### Scene & Component Cleanups
- **Composite UI Component (`js/renderer.js`):** Extracted `Renderer.drawConceptCardFields(ctx, card, opts)` and reused it across [briefing.js](js/scenes/briefing.js), [codex.js](js/scenes/codex.js), and [scene-manager.js](js/scene-manager.js) pause modal.
- **State Pattern (`js/scenes/boss-quiz.js`):** Replaced `switch (this.phase)` chains in `update` and `render` with explicit `_PHASE_HANDLERS` state handlers (`intro`, `question`, `result`, `victory`, `defeat`).
- **Strategy Dispatch (`js/scenes/settings.js`):** Replaced `opt.type` `if/else if` chains with `_TYPE_HANDLERS` (`select`, `slider`, `toggle`, `action`).
- **Scene Lifecycle Adoption:** Adopted `SceneBase` helpers cleanly across `tutorial.js`, `title.js`, `codex.js`, `briefing.js`, `settings.js`, `leaderboard.js`, `game-over.js`, and `victory.js`.

### Verification (`index.html`, `tests/unit-tests.js`, `tests/integration-tests.js`)
- Wired new pattern modules into `index.html`, `tests/unit-tests.js`, and `tests/integration-tests.js` (30 JS modules total).
- Added unit tests for `EventBus`, `DSAlgorithms`, `MechanicFactory`, and all 14 `TutorialLabRegistry` chapters.
- Verified **13 / 13 unit tests passed** and **2 / 2 E2E integration suites passed**; visually verified regenerated screenshots (`v3_challenge_midpoint.png`, `v3_challenge_finale.png`, `v2_08_codex_3d.png`, `v2_boss_finale_null.png`, `v5_tut_*.png`).

---

## [v4.0.0] — Widescreen 3-Column Interactive CS Academy, Algorithm Math & Custom User Inputs
### Full Landscape 3-Column Studio (`index.html`, `js/game.js`, `js/scenes/tutorial.js`)
- **Expanded Viewport Utilization:** Reduced bezel chrome padding (`index.html`, `js/game.js`) so the 16:9 widescreen canvas fills landscape laptop/desktop monitors cleanly, and redesigned the Tutorial scene from a single center box into a **full `960x540` 3-Wing Landscape Engineering Studio**:
  - **LEFT WING (`x: 16..282`):** Multi-step Sub-Lesson Tabs (`LESSON 1/4 .. 4/4` via clicks or `[Q]/[E]`), instant crisp paragraphs + `KEY` insights, **3 selectable Worked Examples (`[TAB]`) per chapter**, and an interactive **`BRAIN CHECK (+50 XP)`** predict-before-reveal mini-challenge (`[7]/[8]/[9]` or click).
  - **CENTER STAGE (`x: 290..672`):** Enlarged 3D animated visualization area, wrapped 2-line telemetry toast, contextual interactive buttons, and a **Live Custom User Input Bar + Quick Presets** (`[I]` focus, keyboard typing + `APPLY` / `Enter`).
  - **RIGHT WING (`x: 680..944`):** Dedicated **Algorithm Calculations & Telemetry Board** displaying the governing formula, real-time substituted step-by-step math trace, and live hardware/complexity benchmark bar.
  - Cleared `[SFX]` badge row (`y=516`) completely beneath the bottom nav bar (`y=480`) and guarded `'m'` mute shortcut when typing inside custom tutorial inputs (`js/scene-manager.js`).

### Comprehensive Multi-Step Lessons, Worked Examples & Live Calculations (`js/tutorial-lessons.js`)
- Added **2–4 deep sub-lessons + 3 worked examples + a prediction Brain Check (+50 XP)** for every one of the 14 chapters (**54 total interactive lesson steps** across the Academy).
- Added **Auto-Demo mode (`[P]`)**, header **Academy XP & Quiz tracker**, and expanded Ch 14 Knowledge Check to **5 architecture puzzles**.
- Live chapter-specific user inputs & step-by-step calculations:
  - **Ch 2 RAM/Cache:** `4B` Int vs `16B` Pixel vs Scattered Pointers; address stride `0x100 + i*size` & `64B/stride` line math vs `400 ns` cache misses.
  - **Ch 3 Binary Search:** Custom numeric target input (`0–99`), `44 / 70 / 42` presets, live iteration history log (`#step [low..high] mid -> action`) & speedup ratio.
  - **Ch 4 Big-O Lab:** Live CPU `10^8 ops/s` microsecond/millisecond/minute latency derivation (`N=16 / 64 / 1024 / 10^6`).
  - **Ch 5 Dynamic Array:** Custom tag insert + Delete shift-left `[D]` + live **Amortized Write Cost proof** (`Writes / Ops` average).
  - **Ch 6 Recursion:** `fact(3)` & `pow(2,3)` recurrence equations + stack RAM byte usage (`depth * 64B`) + custom Browser Stack push input.
  - **Ch 7 Circular Queue:** Custom ticket input + Coffee/Wrapped/Near-Full examples + live substituted modulo indices `nextEnq=(tail+1)%6`, `nextDeq=(head+1)%6`.
  - **Ch 8 Linked Lists:** Live `PREV / CURR / NEXT` pointer assignments + 12B node vs 4B array RAM overhead math + custom splice node input.
  - **Ch 9 Hash Tables:** **Custom word typing (`"ZED"`, `"RAY"`, etc.)** with live character-by-character ASCII calculation board (`Sum`, `% 5`, Load Factor `alpha`, Collision counter).
  - **Ch 10 BST & Skew Trap:** Custom numeric price input (`$1–$99`), 7-node deep tree example, and live Tree Height `h` comparison vs `O(n)` skew chain.
  - **Ch 11 Tree Traversal:** Added **Post-Order (`[3] POST`)** alongside In-Order/Pre-Order/BFS + **Math Expression Tree (`(* + 2 3 5)` RPN evaluation)** example!
  - **Ch 12 Min-Heap:** Custom `P#` admit input, auto Sink-Down on Treat Root `[DN]`, and live `parent = floor((i-1)/2)`, `L = 2i+1`, `R = 2i+2` index math.
  - **Ch 13 Graphs:** Interactive **Blocked Edge toggle (`[B]`)** forcing detour routing + live `|V|+|E|` and Queue/Stack Visited Set trace.

### Verification (`tests/unit-tests.js`, `tests/integration-tests.js`)
- Updated unit tests (covering sub-lessons, worked examples, typed custom input `"ZED"` ASCII calculation, mini-quiz XP, and 5-question mastery) and E2E integration tests (`v5_tut_*.png`).
- Verified **12 / 12 unit tests passed** and **2 / 2 E2E integration suites passed**; visually inspected updated `v5_tut_*.png` PNGs across all 3 wings with zero overlapping text or clipped borders.

---

## [v3.0.0] — Deep Priority Learning Academy, Creative Animations & Non-Basic Algorithmic Gameplay
### Deep Priority Upfront Learning (`js/tutorial-lessons.js`, `js/scenes/tutorial.js`)
- **Expanded onboarding into a 14-Chapter, 3-Track Interactive CS Academy** with smooth horizontal slide transitions (`slideOffset` lerp) and a clickable 14-card **`[C] INDEX / TOPICS (14)`** syllabus grid:
  - **Track A — Core CS & Hardware (Ch 1–4):**
    1. *Story & 3-Track Academy* (4-stage pipeline with traveling animated cyber packet)
    2. *RAM Architecture, L1 Cache Lines & Pointer Chasing* (`[M]` Contiguous `0x100..0x10C` 1-burst hit vs Scattered `@0x2A..0xC2` 4-miss latency)
    3. *Linear Scan O(n) vs Binary Search O(log n) Halving* (live parallel `[LOW] [MID] [HIGH]` range-halving vs linear crawl)
    4. *Big-O Scaling & Millisecond Latency Lab* (`N = 16 / 64 / 1024` animated step/latency race)
  - **Track B — Linear Structures, Buffers & Recursion (Ch 5–8):**
    5. *Dynamic Arrays: O(n) Shifting & `capacity *= 2` Resizing* (`4 -> 8` animated buffer expansion + glow ring)
    6. *Stacks (LIFO) & Live Recursion Call Frame Tracing* (`[M]` toggle between Browser Back/Undo and animated `fact(3) -> fact(2) -> fact(1)` frame push/base-case unwind)
    7. *Queues (FIFO) & Circular Ring-Buffer `(idx + 1) % 6`* (radial `HEAD`/`TAIL` orbit pointers + packet animation)
    8. *Linked Lists: O(1) Splice & 3-Pointer In-Place Reversal* (`[M]` toggle between Playlist Splice and live `PREV / CURR / NEXT` edge flip animation)
  - **Track C — Hashing, Trees, Heaps, Graphs & Check (Ch 9–14):**
    9. *Hash Tables: Separate Chaining vs Linear Probing + Load Factor* (`[M]` strategy toggle, flying key packet, live `alpha` rehash warning gauge)
    10. *Binary Search Tree & The Sorted-Input Skew Trap* (interactive price routing + `[T]` Skew Trap comparing sorted `[10,20,30,40]` O(n) stick vs balanced tree)
    11. *Tree Traversal Cinema (`[1]` In-Order, `[2]` Pre-Order, `[3]` BFS Level)* (glowing scanner orb traversing edges + live output stream)
    12. *Min-Heap Dual View: Binary Tree <-> Flat Backing Array `[2i+1, 2i+2]`* (curved bidirectional `drawSwapArc` promotion arrows)
    13. *Graphs: BFS Sonar Wave vs DFS Backtracking Maze* (`[M]` algorithm switcher with expanding BFS rings vs DFS dead-end backtrack arc)
    14. *Concept Mastery Check & Live 3D Warmup* (3 predict-the-outcome engineering puzzles `[1]/[2]/[3]` + interactive 3D stack before Floor 1 launch).

### Creative Animations & Cyber-Portal Transitions (`js/gfx3d.js`, `js/scene-manager.js`)
- Added animation primitives in `js/gfx3d.js`: `drawGlowRing`, `drawSignalBeam`, `drawSwapArc`, and `drawAnimatedPacket`.
- Replaced basic fade in `SceneManager.render` (`js/scene-manager.js`) with a **Dual-Shutter Cyber-Portal Wipe & Concentric Iris Ring**.
- Added `Utils.spawnParticles` convenience helper (`js/utils.js`).

### Non-Basic Algorithmic Challenge Upgrades (`js/mechanics.js`, `js/mechanics-advanced.js`)
- **Queue (`queue-airport`):** Added **Line-Jumper Cutter Bot interception (`[SPACE]`/`click CUT!`)** protecting FIFO fairness plus circular `HEAD`/`TAIL % 6` telemetry.
- **Stack (`stack-conveyor`):** Added unwind-depth callouts and animated flying crate arcs into the 3D Call Stack.
- **Array (`array-slots`) & Linked List (`linked-list-train`):** Added animated curved shift-overhead arcs (`shiftAnim`) and pointer hop beams (`hopAnim`).
- **Midpoint (`midpoint-mix`) & Finale (`finale-core`):** Added flying animated packet beams from prompt core into target 3D Bays / Cloud Racks.
- **Hash (`hash-lockers`):** Mixed **`STORE` and `LOOKUP @HANDLE`** tasks with flying hash packet animations and Load Factor `alpha` alerts.
- **BST (`bst-sorting-hat`):** Mixed **`PRICE INSERT` and `FIND $X`** O(log n) search tasks with animated orb descent and live Tree Height telemetry.
- **Heap (`heap-triage`):** Added animated curved swap arcs (`swapAnim`) and `(i-1)/2` / `2i+1, 2i+2` index math readout.
- **Graph (`graph-delivery`):** Added dynamic **Blocked Road Edge obstacles (`X BLOCKED`)** requiring BFS/DFS rerouting plus glowing Drone Bot travel packet animation.

### Verification (`tests/unit-tests.js`, `tests/integration-tests.js`)
- Added Cairo canvas helpers (`translate`, `rect`) for faithful offscreen E2E rendering of slide/clip animations.
- Verified **12 / 12 unit tests passed** and **2 / 2 E2E integration suites passed**; visually inspected updated `v4_*.png` screenshots cleanly with zero text overlaps or glyph artifacts.

---

## [v2.5.0] — 12-Lesson Interactive Per-Topic Academy & Creative Real-World 3D Mechanics
### Tutorial & Learning Depth (`js/scenes/tutorial.js`)
- **Expanded Tutorial from 7 Overview Screens into 12 Dedicated Interactive Lessons (Never Clogged Together):**
  - Added a clickable **`[C] TOPICS (i/12)` Syllabus Modal** so learners can follow lessons 1–12 sequentially OR jump straight to any individual concept.
  - **Every single topic gets its own animated 3D simulator:**
    1. *Story & How the Game Works* (4-Stage loop + real-world curriculum map)
    2. *Interactive Library Search Lab* (compare O(n) unsorted pile vs O(1)/indexed lookup step-by-step)
    3. *RAM Memory vs Pointers* (shift cost counter & contiguous addresses)
    4. *Big-O Scaling Race Lab* (`N=16 / 64` live bar race)
    5. *Stack — Browser Back & Ctrl+Z Undo* (interactive Visit Page `[UP]` / Back `[DN]`)
    6. *Queue — Coffee Shop Order Line* (interactive Join Back `[RT]` / Serve Front `[LT]`)
    7. *Array — Cinema Seats & Index Math* (interactive seat cursor + live shift count display)
    8. *Linked List — Spotify Play-Next Queue* (scattered RAM tags `@0x2A/@0x9F` + O(1) splice simulator)
    9. *Hash Table — Instagram `@Username` Cache* (real multi-char ASCII sum `% 5` + collision chaining trigger)
    10. *Binary Search Tree — E-Commerce Price Filter* (interactive `$50 / $25 / $75` Left/Right branching)
    11. *Heap / Priority Queue — ER Hospital Triage* (admit `P1:CRIT`, repair red violation via Bubble-Up, treat Root)
    12. *Graph Metro Router + Interactive 3D Warmup* (test 3D Stack `[UP]/[DN]` + Graph routes `[1]/[2]` right before launching into the Hub).

### Real-World Interactivity & Gameplay Creativity (`js/mechanics.js`, `js/mechanics-advanced.js`)
- Replaced abstract single-letter tokens in Challenges with tangible real-world domains and added **direct mouse-click canvas interactions** alongside keyboard shortcuts:
  - **Stack (`stack-conveyor`):** Editor actions (`TYPE`, `BOLD`, `CROP`, `ZOOM`, `DRAW`, `SAVE`) + `CTRL+Z` Undo targets; click crates directly inside Push Zone.
  - **Queue (`queue-airport`):** Ticket & Café items (`VIP1`, `PAX2`, `BREW`, `G-07`, `F104`, `DOCS`); click arrivals directly in Check-In Zone.
  - **Array (`array-slots`):** Stadium Seat row (`ANA`, `BEN`, `ZOE`, `VIP`, `MAX`, `LEO`) displaying live `0x100 + idx*4` formula and explicit **`O(n) Shift Cost` vs `O(1) Jump Cost`** telemetry; click any 3D slot directly.
  - **Linked List (`linked-list-train`):** Spotify track chain (`INTRO`, `BEAT`, `HOOK`, `DROP`, `BASS`, `JAZZ`) with unique `@0x2A..@0xB3` non-contiguous RAM addresses; click any 3D node card to move `PTR`.
  - **Midpoint (`midpoint-mix`):** Rebuilt Challenge around **4 Clickable Live 3D Structure Bays** (`UNDO STACK`, `CAFE QUEUE`, `ARRAY [i]`, `SONG LIST`) displaying routed real-world tasks inside each bay.
  - **Hash Table (`hash-lockers`):** Challenge hashes 3-letter handles (`@AMY`, `@BOB`, `@EVE`, etc.) showing the live `sum(ASCII) % 5` math card + clickable 3D lockers `[0]..[4]` and chaining (`@AMY -> @BOB`).
  - **BST (`bst-sorting-hat`):** E-Commerce `$` price tree with clickable `< LESS` / `> GREATER` screen halves and comparison counter vs linear scan.
  - **Heap (`heap-triage`):** Ambulance Waiting Bay with clickable admission & urgency badges (`P1:CRIT`, `P3:URG`, `P7:MILD`) and red hazard halos on heap violations.
  - **Graph (`graph-delivery`):** Cyber-City Drone stations (`A:HUB`, `B:LAB`, `C:MALL`, `D:PORT`, `E:DOCK`, `F:CORE`) with clickable station orbs and hop counter.
  - **System Core Finale (`finale-core`):** Cloud Architecture challenge featuring **4 Live Clickable Engine Racks** (`HASH CACHE`, `SORTED BST`, `PRIORITY HEAP`, `GRAPH MESH`) deploying real app subsystems (`DISCORD`, `AMAZON`, `UBER ER`, `GOOGLE MAPS`).

### Polish & Verification (`js/utils.js`, `js/scenes/tutorial.js`, `tests/*.js`)
- Limited visual audio caption toast to a crisp single bottom-left pill (`[SFX] ...`) and shifted Tutorial's `< PREV` button cleanly (`x=184`) so audio badges never touch buttons on any screen.
- Verified **11/11 unit tests** + **2/2 full E2E integration suites** (12 tutorial lessons + all 10 Floor-1 stages) and visually inspected `v3_*.png` screenshots.

---

## [v2.0.0] — 3D Cyber-Arcade Graphics, Modern UI/Typography & Guided Onboarding
- Added `js/gfx3d.js` software 3D projection, synthwave perspective grids, 3D extruded cabinets/cubes, lit 3D sphere nodes, Midnight Cyber-Synth palette, and 3-tier Noto Sans Display/UI/Mono typography.

---

## [v1.0.0] — Beginner Interactive Visual Tutorial + Complete Floor 1 (All 8 Structures, Midpoint & NULL Finale)
- Completed all 10 Floor-1 stages with 165 tagged MCQs, custom boss pixel sprites, and 2x5 Hub/Codex layouts.

---

## [v0.2.0] — Stage 0 Hardening & Stage 1 (Shared Engine + Queue)
- Modular `StructureMechanics` registry, Queue cabinet, multi-resolution scaling, difficulty presets, Concept Card Codex, Pause menu, cosmetics, and offline readiness.

---

## [v0.1.0] — Stage 0 (Initial Prototype)
- Initial engine scaffold and Stack cabinet.
