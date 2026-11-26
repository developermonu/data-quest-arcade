<div align="center">

# 🕹️ DATA QUEST ARCADE — **BYTE & BOLT (3D Edition)**

**Learn Data Structures & Algorithms inside a 3D Cyber-Synth Retro Arcade.**  
*Zero frameworks. Zero build steps. Pure Vanilla JavaScript, Custom 3D Software Rendering, Chiptune Web Audio, 14 Interactive Algorithm Labs, and 10 Playable Cabinets.*

[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero%20(Vanilla%20JS)-22f3d2?style=for-the-badge)](#quick-start)
[![Engine](https://img.shields.io/badge/Engine-HTML5%20Canvas%20%2B%203D%20Gfx3D-38bdf8?style=for-the-badge)](#architecture--design-patterns)
[![Curriculum](https://img.shields.io/badge/CS%20Academy-14%20Interactive%20Chapters-ffb703?style=for-the-badge)](#the-14-chapter-interactive-cs-academy)
[![Question Bank](https://img.shields.io/badge/Boss%20Debates-165%20MCQs%20%2B%20Spaced%20Repetition-ff4d6d?style=for-the-badge)](#10-playable-arcade-cabinets-floor-1)
[![Tests](https://img.shields.io/badge/Tests-13%20Unit%20%2B%202%20E2E%20Passing-38e58d?style=for-the-badge)](#testing--verification)

<br/>

<img src="docs/screenshots/title.png" alt="Data Quest Arcade — BYTE & BOLT 3D Title Screen" width="880" />

</div>

---

## ⚡ Why Play Data Quest Arcade?

Most CS tools either throw dry textbook walls of text at you, or gamify trivia without showing how memory, pointers, and Big-O math actually behave underneath.

**BYTE & BOLT** flips that around: **learning comes first**. Rogue AI **NULL** has corrupted all 8 core Data Structure cabinets in the arcade. To restore power to 100%, you first step inside a **14-chapter Widescreen Interactive CS Academy** with live custom inputs and step-by-step formulas, then battle through **4 mastery stages per cabinet** using real-world engineering simulations.

### ✨ Highlights at a Glance
- 🎓 **14-Chapter, 3-Wing Widescreen CS Academy:** Study RAM cache lines, Binary Search halving, Dynamic Array amortization, Recursion frames, Hash math, BST skew traps, 4 Tree Traversals, Heap index formulas, and Graph BFS/DFS — all **interactive on a 16:9 studio screen**.
- 🧮 **Live Algorithm Calculations & Custom User Inputs:** Type your own strings (e.g., `"ZED"`), numbers, heap priorities, or toggle blocked edges and watch ASCII sums, modulo wraparounds, step logs, and CPU latency estimates update live.
- 🧊 **Custom Software 3D Engine (`Gfx3D`):** Real-time perspective cyber-synth horizon, rotating 3D wireframe/solid polyhedra, extruded arcade cabinets & crates, glowing signal beams, swap arcs, and cyber-portal shutter transitions — rendered cleanly on `<canvas>`.
- 🛠️ **10 Playable Cabinets Across Floor 1:** 8 core Data Structures (**Stack, Queue, Array, Linked List, Hash Table, Binary Search Tree, Min-Heap, Graph**) plus the **Midpoint 4-Bay Router** and **System Core Finale**.
- 🧠 **Spaced Repetition Boss Battles:** **165 curated MCQs** across 6 concept categories (`definition`, `operation`, `complexity`, `use-case`, `comparison`, `common-bug`). Missed questions are tracked in your **Codex Weak Topics Log** and automatically resurface in future Boss Fights.
- 🔊 **Procedural Web Audio Synthesizer:** 100% synthesis-based retro chiptune sound effects and stage music (`hub`, `challenge`, `battle`) with adjustable volume, mute (`[M]`), and HUD audio captions (`[SFX]`).

---

## 📸 Visual Tour & Game Snapshots

### 1. The Widescreen 3-Wing Interactive CS Academy (`[T]`)
Every academy chapter splits your landscape screen into three synchronized panels:
- **Left Wing:** Multi-step Sub-Lessons (`[Q]/[E]`), `KEY` takeaways, 3 clickable **Worked Examples (`[TAB]`)**, and predict-before-reveal **Brain Checks (`+50 XP`)**.
- **Center Stage:** Hands-on **3D visualization**, live telemetry status, custom user input bar (`[I]`), quick presets, and **Auto-Demo mode (`[P]`)**.
- **Right Wing:** Governing **Algorithm Formula**, real-time **Step-by-Step Substituted Math**, and a live hardware/complexity benchmark bar.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/academy-binary-search.png" alt="Binary Search vs Linear Scan Academy Chapter" />
      <br /><sub><b>Ch 3 — Binary Search O(log n) vs Linear Scan O(n):</b> Live [low..high] halving log & custom target race</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/academy-hash-table.png" alt="Hash Tables ASCII Math & Chaining/Probing Lab" />
      <br /><sub><b>Ch 9 — Hash Tables:</b> Type any key (e.g. <code>"ZED"</code>) for live ASCII sum, <code>% 5</code> math, chaining/probing & Load Factor &alpha;</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/academy-tree-traversal.png" alt="Tree Traversal Cinema — Post-Order RPN Math Tree" />
      <br /><sub><b>Ch 11 — 4-Order Traversal Cinema:</b> Switch In-Order, Pre-Order, Post-Order RPN <code>(* + 2 3 5)</code> & BFS level scan</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/academy-heap-math.png" alt="Min-Heap Dual Tree + Flat Array Math" />
      <br /><sub><b>Ch 12 — Min-Heap Dual View:</b> Simultaneous Tree + Flat Array with <code>parent=(i-1)/2</code>, <code>2i+1</code>, <code>2i+2</code> & curved swap arcs</sub>
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <img src="docs/screenshots/academy-graph-dfs.png" alt="Graph BFS Wave vs DFS Backtracking Academy Lab" width="760" />
      <br /><sub><b>Ch 13 — Graphs (BFS vs DFS):</b> Toggle blocked edges dynamically and trace the live Stack, Visited Set, and <code>|V| + |E|</code> cost</sub>
    </td>
  </tr>
</table>

---

### 2. Real-World 3D Gameplay Challenges
No generic abstract boxes — every cabinet puts you in charge of a live engineering system with real edge cases, obstacles, and live data-structure inspectors.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/challenge-queue-cutter.png" alt="Queue Airport Check-In & Cutter Bot Challenge" />
      <br /><sub><b>Stage 2 — Airport Express Queue:</b> Enforce FIFO <code>(index + 1) % 6</code> circular ring buffer & block Line-Jumper bots</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/challenge-heap-triage.png" alt="Hospital ER Min-Heap Triage Challenge" />
      <br /><sub><b>Stage 8 — Hospital ER Priority Triage:</b> Admit critical <code>P1</code> patients, bubble-up min-heap violations & treat root in <code>O(1)</code> peek</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/challenge-graph-drone.png" alt="Cyber-City Drone Graph Routing Challenge" />
      <br /><sub><b>Stage 9 — City Delivery Mesh:</b> Route autonomous drones around <code>X BLOCKED</code> corridors using the live Adjacency List</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/challenge-system-core.png" alt="System Core Finale 4-Engine Cloud Router" />
      <br /><sub><b>Stage 10 — System Core Finale:</b> Dispatch Discord, Amazon, Uber ER & Google Maps workloads to the optimal data structure engine</sub>
    </td>
  </tr>
</table>

---

### 3. Arcade Floor Hub, Concept Codex, Boss Debates & Restoration Finale

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/arcade-hub.png" alt="Floor 1 Arcade Hub — 100% Power Restored" />
      <br /><sub><b>Floor 1 Hub (2x5 3D Cabinets):</b> Sequential unlocks, power meter, score tracking & 5 unlockable suit cosmetics</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/boss-battle-null.png" alt="Turn-Based Boss Debate vs NULL" />
      <br /><sub><b>Stage 4/4 Boss Debate vs NULL:</b> Turn-based technical refutation battle powered by 165 MCQs & rotating 3D combat auras</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/concept-codex.png" alt="Concept Card Codex & Weak Topics Log" />
      <br /><sub><b>Concept Card Codex (<code>[C]</code>):</b> Quick-reference complexity cheatsheets & Spaced Repetition Weak Topics tracker</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/victory-restored.png" alt="BYTE & BOLT 100% Restored Victory Screen" />
      <br /><sub><b>Arcade Restored:</b> Full breakdown of challenge score, boss bonus, difficulty tier, and Floor 1 completion</sub>
    </td>
  </tr>
</table>

---

## 🎓 Curriculum Overview

### The 14-Chapter Interactive CS Academy
| Track | Chapters | Concepts & Live Math Covered |
|---|---|---|
| **Track A: Core CS & Hardware** | `1` Arcade Loop · `2` RAM & L1 Cache · `3` Binary vs Linear Search · `4` Big-O Latency Lab | Contiguous `0x100 + i * stride` vs `400ns` cache-miss pointer chasing; `mid = floor((low + high)/2)` halving; CPU `10^8 ops/s` scaling math (`N = 16 .. 1,000,000`) |
| **Track B: Linear & Recursion** | `5` Dynamic Arrays · `6` Stacks & Recursion · `7` Circular Queues · `8` Linked Lists | `O(n)` element shifting & amortized `capacity *= 2`; live `fact(3)` / `pow(2,3)` stack frames (`depth * 64B`); `(idx + 1) % 6` ring buffer pointers; `PREV / CURR / NEXT` in-place reversal |
| **Track C: Hashing, Trees & Graphs** | `9` Hash Tables · `10` BST & Skew Trap · `11` Tree Traversals · `12` Min-Heap · `13` Graphs · `14` Mastery Check | Custom string ASCII sum `% 5` + chaining/probing + Load Factor $\alpha$; BST height vs sorted-input $O(n)$ skew trap; In/Pre/Post RPN/BFS orb cinema; `floor((i-1)/2)` swaps; BFS Queue vs DFS Stack + 5-puzzle capstone |

### 10 Playable Arcade Cabinets (Floor 1)
Every cabinet completes a structured **4-Stage Loop** (**Briefing → Safe Drill → Timed 3D Challenge → Boss Quiz**):

| # | Cabinet | Real-World Simulation | Boss Opponent | Key Mastery Outcome |
|---|---|---|---|---|
| **1** | **Stack** | Parcel Loading Dock (`PUSH / POP / PEEK`) | *The Infinite Loop* | LIFO order, overflow/underflow bounds, call stacks |
| **2** | **Queue** | Airport Express Boarding (`% 6` Ring + Cutter Bots) | *Deadlock* | FIFO fairness, modulo wraparound, BFS queues |
| **3** | **Array** | Cinema VIP Seat Row (`INSERT / DELETE / ACCESS`) | *Null Pointer* | $O(1)$ base+offset lookup vs $O(n)$ index shifts |
| **4** | **Linked List** | Express Train Carriages (`PREPEND / SPLICE / CUT`) | *The Segfault* | $O(1)$ pointer rewiring vs $O(n)$ sequential walk |
| **5** | **Midpoint** | 4-Bay Real-World System Router | *Corrupted PIXEL* | Choosing Stack vs Queue vs Array vs Linked List under pressure |
| **6** | **Hash Table** | Handle Lockers (`STORE / LOOKUP` + Chaining) | *Hash Collider* | Deterministic hashing, collision resolution, load factor |
| **7** | **BST** | E-Commerce Price Filter (`PLACE < vs >` & `FIND`) | *Unbalanced Binary* | Binary comparison branching & in-order sorted extraction |
| **8** | **Heap / PQ** | Hospital ER Critical Triage (`ADMIT / BUBBLE / TREAT`) | *Priority Inverter* | Partial heap ordering, $O(1)$ urgent peek, $O(\log n)$ swaps |
| **9** | **Graph** | Autonomous Drone Delivery Mesh (Avoid `X BLOCKED`) | *Cycle Fiend* | Adjacency list traversal, cycle guards, detour routing |
| **10** | **System Core** | Cloud Subsystem Architect Router | *NULL* | Synthesizing all 8 structures for Discord, Amazon, Uber & Maps |

---

## 🚀 Quick Start

No `npm install`, bundler, or backend required!

### Option 1: Open Directly in Browser
Clone the repository and open [`index.html`](index.html) in any modern desktop browser (**Chrome, Firefox, Edge, Safari**).

### Option 2: Run via Local Static Server *(Recommended)*
```bash
git clone <your-repo-url>
cd "Data Quest Arcade"
python3 -m http.server 8080
```
Then open **`http://localhost:8080`** in your browser.

---

## 🎮 Controls & Shortcuts

| Screen | Controls |
|---|---|
| **Global** | `M` Toggle Audio Mute · `F` Toggle Fullscreen · `Mouse Click` Interactive HUD, bays, cards & canvas nodes |
| **Title & Hub** | `Arrows` / `WASD` Select Cabinet · `Enter` / `Space` Launch · `T` Academy · `C` Codex · `S` Settings · `L` Leaderboard · `V` Suit Color · `N` Player Name |
| **14-Ch Academy** | `PgUp` / `Enter` Prev/Next Chapter · `Q` / `E` Step Sub-Lessons · `TAB` Cycle Examples · `I` Focus Custom Input · `7` `8` `9` Answer Brain Check · `C` Syllabus Grid · `P` Auto-Demo |
| **Briefing / Drill / Challenge** | `Space` / `Enter` / `Arrows` / `1-4` Stage Actions · `P` Pause Overlay (displays full Concept Card cheat sheet!) · `Esc` Back |
| **Boss Quiz** | `Up` / `Down` or `1-4` / Click to select & refute claims |

---

## 🏗️ Architecture & Design Patterns

The codebase (`30` modular Vanilla JS files) follows clean, decoupled GoF and game-architecture patterns:

```text
├── index.html                  # Cyber-arcade monitor shell, script pipeline & CRT layers
├── CHANGELOG.md                # Release notes across agile sprints (v1.0 -> v5.0)
├── DEVELOPMENT_LOG.md          # Living sprint tracker, module inventory & test gate logs
├── docs/screenshots/           # Curated gameplay & CS Academy snapshots
├── js/
│   ├── core/
│   │   ├── event-bus.js        # Observer / Pub-Sub (audio:cue, cabinet:cleared, scene:changed, tutorial:xp_earned)
│   │   ├── ds-algorithms.js    # Single Source of Truth pure domain math (Hash, Ring, BinSearch, Heap, BST)
│   │   ├── mechanic-factory.js # StructureMechanics registry + MechanicFactory.createClassifierMechanic()
│   │   └── scene-base.js       # Template lifecycle (initStage, updateStage, renderBackdrop) & Command controls
│   ├── scenes/                 # Scene modules (BossQuiz State handlers, Settings Strategy map, etc.)
│   ├── gfx3d.js                # 3D perspective projection, rotating polyhedra, beams, swap arcs & orbs
│   ├── renderer.js             # Sprites + 3D shapes + shared Composite Renderer.drawConceptCardFields()
│   ├── mechanics.js            # Core Stage 1-5 interactive mechanics
│   ├── mechanics-advanced.js   # Advanced Stage 6-10 interactive mechanics
│   ├── tutorial-lessons.js     # 14-Chapter Academy curriculum content, worked examples & quizzes
│   ├── tutorial-labs.js        # Strategy + Registry (TutorialLabRegistry across all 14 chapter labs)
│   ├── content-bank*.js        # 10 Concept Cards, Drills, and 165 Boss Quiz MCQs
│   ├── state.js, audio.js, input.js, utils.js, scene-manager.js, game.js
└── tests/
    ├── unit-tests.js           # 13 comprehensive unit & pattern test suites
    └── integration-tests.js    # Headless Cairo E2E playthrough + PNG screenshot verification
```

| Design Pattern | Implementation | Benefit |
|---|---|---|
| **Observer / Pub-Sub** | [`EventBus`](js/core/event-bus.js) | Decouples `AudioManager` cues, `GameState` progress events, `SceneManager` transitions & Academy XP notifications |
| **Domain Service** | [`DSAlgorithms`](js/core/ds-algorithms.js) | Eliminates duplicated Hash, Linear Probe, Binary Search, Heap, and BST algorithms across mechanics and tutorials |
| **Factory Method + Registry** | [`MechanicFactory`](js/core/mechanic-factory.js) | Eliminates duplicate 4-bay classifier logic between `midpoint-mix` and `finale-core` |
| **Template Method + Command** | [`SceneBase`](js/core/scene-base.js) | Standardizes backdrop lifecycles and prevents button hitbox/render drift via `ControlSpec` arrays |
| **Strategy + Registry** | [`TutorialLabRegistry`](js/tutorial-labs.js) | Replaces 14-branch conditionals with clean polymorphic lab modules per chapter |
| **State & Dispatch Maps** | [`BossQuizScene`](js/scenes/boss-quiz.js) · [`SettingsScene`](js/scenes/settings.js) | Explicit `_PHASE_HANDLERS` and `_TYPE_HANDLERS` replace nested phase/option `switch` and `if/else` blocks |
| **Composite UI Component** | [`Renderer.drawConceptCardFields`](js/renderer.js) | Unifies Concept Card rendering across Briefing, Codex, and the Pause modal |

---

## 🧪 Testing & Verification

Automated tests run headlessly via **GNOME JavaScript (`gjs`)** + **Cairo**:

```bash
# Run all 13 unit & design-pattern tests
gjs tests/unit-tests.js

# Run full E2E integration playthrough across the 14-Ch Academy & all 10 stages
gjs tests/integration-tests.js
```

**Latest Verified Results:**
- **`tests/unit-tests.js`:** `13 passed, 0 failed` *(module loading, 165 MCQs schema, unlocks, save/load, all 10 cabinet mechanics, 14-chapter academy math & inputs, `EventBus`, `DSAlgorithms`, `MechanicFactory`, and `TutorialLabRegistry`)*
- **`tests/integration-tests.js`:** `2 passed, 0 failed` *(Title → Cyber-Portal transition → 14-Chapter Academy walkthrough → 10-Stage E2E loop + PNG frame rendering)*

---

## 🗺️ Roadmap

- ✅ **Floor 1 (Data Structures Wing):** All 8 structures + Midpoint + System Core + 14-Ch Widescreen Academy *(Complete & Verified)*
- ⬜ **Floor 2 (Algorithms Wing):** 9 dedicated Algorithm cabinets (Sorting Visualizer Races, Recursion, Dynamic Programming, Greedy, Dijkstra) + Floor 2 Finale *(Planned in [`DEVELOPMENT_LOG.md`](DEVELOPMENT_LOG.md))*

---

<div align="center">

*Built for hands-on visual learners — read the math, interact with live memory, defend against NULL!*

</div>
