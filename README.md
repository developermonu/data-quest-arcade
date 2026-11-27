<div align="center">

# 🕹️ DATA QUEST ARCADE — **BYTE & BOLT (3D Edition)**

### *If you miss the classic era of VHS cassettes, CRT glow, and plugging cartridges into consoles — and you want to truly master Data Structures — this arcade is built for you.*

[![Play Live](https://img.shields.io/badge/▶_PLAY_LIVE-GitHub_Pages-22f3d2?style=for-the-badge)](https://developermonu.github.io/data-quest-arcade/)
[![Zero Dependencies](https://img.shields.io/badge/Plug_%26_Play-Zero%20Dependencies-38bdf8?style=for-the-badge)](#boot-up-the-console-quick-start)
[![Engine](https://img.shields.io/badge/Hardware-HTML5%20Canvas_%2B_3D%20Gfx3D-a855f7?style=for-the-badge)](#under-the-hood-architecture--design-patterns)
[![Academy](https://img.shields.io/badge/Training%20Cartridges-14%20Interactive%20Chapters-ffb703?style=for-the-badge)](#tape-1-the-14-chapter-interactive-cs-academy)
[![Boss Fights](https://img.shields.io/badge/Boss%20Debates-165%20MCQs_%2B_Spaced%20Repetition-ff4d6d?style=for-the-badge)](#the-10-arcade-cabinets-floor-1)
[![Tests](https://img.shields.io/badge/QA%20Check-13%20Unit_%2B_2%20E2E%20Passing-38e58d?style=for-the-badge)](#testing--qa)

<br/>

<img src="docs/screenshots/title.png" alt="BYTE & BOLT — Data Quest Arcade 3D Title Screen" width="880" />

</div>

---

## 📼 Remember That Feeling?

Remember rewinding a heavy **VHS cassette** just to catch your favorite scene one more time? Remember sliding a **game cartridge** into your console, hearing the CRT monitor hum to life, grabbing the D-pad, and figuring out the rules just by *playing* until everything clicked?

**We know that feeling — and we know you want to learn Data Structures the exact same way.**

Too many Computer Science tutorials feel like reading a dusty repair manual in silence. Static diagrams don't move, formulas sit dead on the page, and before long you're memorizing terms instead of *understanding how memory works*.

So we built **Data Quest Arcade (`BYTE & BOLT`)** — a full-screen, retro 3D cyber-synth arcade where **learning comes first and boredom never loads**:
- 🎓 Before chasing high scores, you pop in **14 interactive training cartridges** in a wide 3-column CS studio — typing your own inputs, triggering live animations, and watching Big-O & index formulas calculate right beside you.
- 🕹️ Then you walk up to **10 glowing arcade cabinets** corrupted by Rogue AI **NULL**, clearing every machine through a classic 4-stage arcade run: **Briefing → Safe Practice → Timed 3D Game → Boss Fight**.

No frameworks. No build tools. No cloud login. Just **double-click [`index.html`](index.html), flip on Classic CRT Scanlines, turn up the chiptune synth**, and play your way to real CS intuition.

---

## 📺 Pop In the Tape & Watch It Run

### Tape A — The 3-Wing Widescreen CS Academy (`[T]`)
Every academy chapter turns your whole landscape screen into a live engineering console:
- **Left Console Panel:** Step-by-step mini-lessons (`[Q]/[E]`), bite-sized `KEY` insights, **3 switchable Worked Examples (`[TAB]`)**, and predict-before-reveal **Brain Checks (`+50 XP`)**.
- **Center CRT Viewport:** Hands-on **3D animated simulators** where you type your own words or numbers (`[I]`), toggle obstacles, or hit **Auto-Demo (`[P]`)** like hitting *Play* on a tutorial VHS tape.
- **Right Telemetry Board:** The governing **Formula**, live **Step-by-Step Substituted Math** for whatever you just typed, and real CPU latency benchmarks.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/academy-binary-search.png" alt="Binary Search vs Linear Scan Interactive Lab" />
      <br /><sub><b>Tape 03 — Binary Search O(log n) vs Linear Scan:</b> Punch in any target number and watch the <code>mid = floor((low+high)/2)</code> bounds slice the array in half live.</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/academy-hash-table.png" alt="Hash Tables Custom ASCII Calculation Lab" />
      <br /><sub><b>Tape 09 — Hash Tables:</b> Type any word (like <code>"ZED"</code>) to watch ASCII codes sum to <code>227 % 5 = [2]</code>, switch Chaining vs Probing & track Load Factor &alpha;.</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/academy-tree-traversal.png" alt="Tree Traversal Cinema — Post-Order RPN Math Tree" />
      <br /><sub><b>Tape 11 — 4-Order Traversal Cinema:</b> Switch between In-Order, Pre-Order, Post-Order RPN <code>(* + 2 3 5)</code> & BFS level scan with an animated scanner orb.</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/academy-heap-math.png" alt="Min-Heap Dual Tree and Flat Array Math" />
      <br /><sub><b>Tape 12 — Min-Heap Dual View:</b> Watch nodes float cleanly between a 3D tree and a flat array using <code>parent=(i-1)/2</code>, <code>2i+1</code> & <code>2i+2</code>.</sub>
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <img src="docs/screenshots/academy-graph-dfs.png" alt="Graph BFS Wave vs DFS Backtracking Academy Lab" width="760" />
      <br /><sub><b>Tape 13 — Graphs (BFS Wave vs DFS Maze):</b> Block edges on the fly and watch the DFS stack backtrack dead-ends while the Visited Set &amp; <code>|V| + |E|</code> math update live.</sub>
    </td>
  </tr>
</table>

---

### Tape B — Step Up to the 3D Arcade Cabinets
Once you've practiced on the training tapes, insert a virtual quarter into Floor 1's real-world 3D cabinets — airport express lines, hospital ER triage boards, autonomous delivery drones, and cloud servers under siege:

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/challenge-queue-cutter.png" alt="Airport Queue & Line-Jumper Cutter Bot Stage" />
      <br /><sub><b>Cabinet 2 — Airport Express Queue:</b> Keep passengers flowing through a circular <code>(index + 1) % 6</code> buffer while intercepting rogue Line-Jumper bots!</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/challenge-heap-triage.png" alt="Hospital ER Min-Heap Priority Triage Stage" />
      <br /><sub><b>Cabinet 8 — Hospital ER Priority Triage:</b> Admit critical <code>P1</code> patients, swap violations up the Min-Heap, and treat the highest-urgency case in <code>O(1)</code> peek time.</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/challenge-graph-drone.png" alt="Autonomous Drone Graph Routing Stage" />
      <br /><sub><b>Cabinet 9 — Cyber-City Drone Mesh:</b> Steer delivery bots around <code>X BLOCKED</code> highways using your live right-side Adjacency List.</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/challenge-system-core.png" alt="System Core Finale Cloud Architecture Router" />
      <br /><sub><b>Cabinet 10 — System Core Finale:</b> Under time pressure from NULL, route Discord, Amazon, Uber ER &amp; Maps to the right Data Structure engine!</sub>
    </td>
  </tr>
</table>

---

### Tape C — The Arcade Hall, Cheat-Sheet Codex, Boss Battles & Ending Screen

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/arcade-hub.png" alt="BYTE & BOLT Floor 1 Arcade Hub at 100% Restored" />
      <br /><sub><b>The Arcade Floor (2x5 Cabinets):</b> Unlock machines sequentially, restore Arcade Power to 100%, earn top scores &amp; equip 5 cyber-suit colors.</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/boss-battle-null.png" alt="Boss Debate Battle against Rogue AI NULL" />
      <br /><sub><b>Stage 4/4 Boss Debate vs NULL:</b> Defeat each cabinet's villain in a retro RPG-style MCQ refutation battle with 3D rotating combat shields.</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/concept-codex.png" alt="Concept Card Codex & Spaced Repetition Tracker" />
      <br /><sub><b>Strategy Guide / Codex (<code>[C]</code>):</b> Flip through every Concept Card cheat sheet and review missed boss topics tracked automatically via Spaced Repetition.</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/victory-restored.png" alt="BYTE & BOLT 100% Restored Victory Finale" />
      <br /><sub><b>100% Restored!</b> Watch the celebratory 3D victory screen tally your Challenge score, Boss bonus, difficulty tier &amp; leaderboard rank.</sub>
    </td>
  </tr>
</table>

---

## 🗂️ What You'll Learn Inside This Console

### Tape 1: The 14-Chapter Interactive CS Academy
| Track | Training Cartridges | Hands-On Concepts & Live Formulas |
|---|---|---|
| **Track A: Hardware & Search** | `1` The 4-Stage Loop · `2` RAM & L1 Cache · `3` Linear vs Binary Search · `4` Big-O Speed Lab | Contiguous array addresses `0x100 + i * stride` vs `400ns` cache-miss pointers; `mid = floor((low + high) / 2)` halving; CPU `10^8 ops/s` runtime race (`N = 16 .. 1,000,000`) |
| **Track B: Linear & Recursion** | `5` Dynamic Arrays · `6` Stacks & Call Frames · `7` Circular Queues · `8` Linked Lists | `O(n)` shifting & amortized `capacity *= 2` resizing; animated `fact(3)` / `pow(2,3)` stack frames (`depth * 64B`); `(idx + 1) % 6` wraparound; 3-pointer `PREV / CURR / NEXT` list reversal |
| **Track C: Hashing, Trees & Graphs** | `9` Hash Tables · `10` BST & Skew Trap · `11` Tree Traversals · `12` Min-Heap · `13` Graphs · `14` Mastery Check | Custom word ASCII sum `% 5` + chaining/probing + Load Factor $\alpha$; BST height vs $O(n)$ skew chain; In/Pre/Post RPN/BFS orb cinema; `floor((i-1)/2)` swaps; BFS Queue vs DFS Stack + 5-puzzle capstone |

### The 10 Arcade Cabinets (Floor 1)
Every cabinet has **Briefing → Safe Drill → Timed 3D Challenge → Boss Battle** powered by **165 curated MCQs** and automatic **Weak Topics Spaced Repetition**:

| Slot | Cabinet | Real-World Simulation | Boss Villain | Core Intuition Unlocked |
|---|---|---|---|---|
| **1** | **Stack** | Parcel Loading Dock (`PUSH / POP / PEEK`) | *The Infinite Loop* | LIFO order, overflow/underflow safety & call stacks |
| **2** | **Queue** | Airport Express Boarding (`% 6` Ring + Cutter Bots) | *Deadlock* | FIFO fairness, modulo wraparound & BFS queues |
| **3** | **Array** | Cinema VIP Seat Row (`INSERT / DELETE / ACCESS`) | *Null Pointer* | $O(1)$ instant index lookup vs $O(n)$ memory shifts |
| **4** | **Linked List** | Express Train Carriages (`PREPEND / SPLICE / CUT`) | *The Segfault* | $O(1)$ pointer rewiring vs $O(n)$ sequential walk |
| **5** | **Midpoint** | 4-Bay Real-World System Router | *Corrupted PIXEL* | Picking Stack vs Queue vs Array vs Linked List fast |
| **6** | **Hash Table** | Handle Lockers (`STORE / LOOKUP` + Chaining) | *Hash Collider* | Deterministic hashing, collisions & load factor $\alpha$ |
| **7** | **BST** | E-Commerce Price Filter (`PLACE < vs >` & `FIND`) | *Unbalanced Binary* | Binary comparison splits & in-order sorted prices |
| **8** | **Heap / PQ** | Hospital ER Critical Triage (`ADMIT / BUBBLE / TREAT`) | *Priority Inverter* | Partial heap ordering, $O(1)$ urgent peek & $O(\log n)$ swaps |
| **9** | **Graph** | Autonomous Drone Delivery Mesh (Avoid `X BLOCKED`) | *Cycle Fiend* | Adjacency lists, visited cycle guards & detour routing |
| **10** | **System Core** | Cloud Subsystem Architect Router | *NULL* | Combining Hash, BST, Heap & Graph like a systems engineer |

---

## 🎮 Boot Up the Console (Quick Start)

No npm packages, compilers, or accounts needed — just insert and play.

### Option 1: Play Right in Your Browser (GitHub Pages)
Open **[https://developermonu.github.io/data-quest-arcade/](https://developermonu.github.io/data-quest-arcade/)** and hit **`[F]`** for fullscreen.

### Option 2: Instant Local Launch
Clone this repo and open [`index.html`](index.html) directly in **Chrome, Firefox, Edge, or Safari**, or start a local static server:
```bash
git clone https://github.com/developermonu/data-quest-arcade.git
cd data-quest-arcade
python3 -m http.server 8080
```
Open **`http://localhost:8080`**, pick **Classic CRT Scanlines** in Settings (`[S]`), and start with the **Academy Tutorial (`[T]`)**.

---

## 🕹️ Controller Guide

| Screen | Controls |
|---|---|
| **Anywhere** | `M` Mute Synth Audio · `F` Fullscreen · `Mouse Click` Direct UI, cabinets, bays & nodes |
| **Title & Arcade Hall** | `Arrows` / `WASD` Move Cursor · `Enter` / `Space` Launch Cabinet · `T` CS Academy · `C` Codex · `S` Settings (`Easy/Normal/Hard`, `CRT Mode`, `Resolution`) · `L` High Scores · `V` Suit Color · `N` Player Name |
| **14-Ch CS Academy** | `PgUp` / `Enter` Prev/Next Chapter · `Q` / `E` Step Sub-Lessons · `TAB` Switch Examples · `I` Type Custom Input · `7` `8` `9` Solve Brain Check · `C` 14-Ch Syllabus · `P` Auto-Demo |
| **In-Game Stages** | `Space` / `Enter` / `Arrows` / `1-4` Operate Machine · `P` Pause Overlay *(shows full Concept Card cheat sheet!)* · `Esc` Exit |
| **Boss Debate** | `Up` / `Down` or `1-4` / Click to refute NULL's claims |

---

## 🏗️ Under the Hood (Architecture & Design Patterns)

Even behind the pixels and chiptunes, all **30 Vanilla JS modules** follow clean object-oriented design patterns:

```text
├── index.html                  # CRT monitor shell, script loader & resolution scaling
├── CHANGELOG.md                # Release history from v1.0 through v5.0
├── DEVELOPMENT_LOG.md          # Agile sprint log, module inventory & test gates
├── docs/screenshots/           # Curated gameplay & CS Academy snapshots
├── js/
│   ├── core/
│   │   ├── event-bus.js        # Observer / Pub-Sub (audio:cue, cabinet:cleared, scene:changed, tutorial:xp_earned)
│   │   ├── ds-algorithms.js    # Single Source of Truth math (Hash, Ring, BinSearch, Heap, BST)
│   │   ├── mechanic-factory.js # StructureMechanics registry + MechanicFactory.createClassifierMechanic()
│   │   └── scene-base.js       # Template lifecycle & unified Command ControlSpec dispatch
│   ├── scenes/                 # Scene state machines (BossQuiz _PHASE_HANDLERS, Settings _TYPE_HANDLERS, etc.)
│   ├── gfx3d.js                # Custom 3D projection, wireframe polyhedra, beams, swap arcs & orbs
│   ├── renderer.js             # Pixel sprites + 3D shapes + Composite Renderer.drawConceptCardFields()
│   ├── mechanics*.js           # All 10 real-world playable cabinet mechanics
│   ├── tutorial-lessons.js     # 14-Chapter multi-step curriculum, worked examples & Brain Checks
│   ├── tutorial-labs.js        # Strategy + Registry (TutorialLabRegistry across all 14 labs)
│   ├── content-bank*.js        # 10 Concept Cards, Drills & 165 Boss Quiz MCQs
│   └── audio.js, state.js, input.js, utils.js, scene-manager.js, game.js
└── tests/
    ├── unit-tests.js           # 13 unit & design-pattern suites
    └── integration-tests.js    # Headless Cairo E2E playthrough + PNG verification
```

---

## 🧪 Testing & QA

Every cabinet, 14-chapter calculation, and design pattern abstraction is verified headlessly via **GNOME JavaScript (`gjs`)** + **Cairo**:

```bash
gjs tests/unit-tests.js
gjs tests/integration-tests.js
```

- **`tests/unit-tests.js`:** `13 passed, 0 failed` *(all 30 JS modules, 165 MCQs schema, unlocks, save/load, challenge mechanics, 14-chapter math & custom inputs, `EventBus`, `DSAlgorithms`, `MechanicFactory`, and `TutorialLabRegistry`)*
- **`tests/integration-tests.js`:** `2 passed, 0 failed` *(Title → Cyber-Portal transition → all 14 CS Academy chapters → complete 10-Stage E2E playthrough & PNG renders)*

---

## 🗺️ Next Cartridge in Development

- ✅ **Floor 1 — Data Structures Wing:** All 8 core Data Structures + Midpoint + System Core + 14-Ch Widescreen Academy *(Complete & Verified)*
- ⬜ **Floor 2 — Algorithms Wing:** 9 dedicated Algorithm cabinets (Sorting Races, Recursion, Dynamic Programming, Greedy, Dijkstra) + Floor 2 Finale *(Track progress in [`DEVELOPMENT_LOG.md`](DEVELOPMENT_LOG.md))*

---

<div align="center">

**Grab the controller, rewind a concept as many times as you need, and take down NULL.**

</div>
