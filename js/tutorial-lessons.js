// ============================================================
// js/tutorial-lessons.js — 14-Chapter Widescreen CS Academy Data & Engines
// Multi-step sub-lessons, multiple worked examples, custom user inputs,
// step-by-step algorithm math calculations, and predict-first mini-challenges.
// Tracks A (Hardware & Complexity), B (Linear & Recursion), C (Hash, Trees & Graphs)
// ============================================================

const TutorialLessons = {
    TRACKS: {
        A: { id: 'A', name: 'TRACK A: CORE CS & HARDWARE', color: '#22f3d2', range: [0, 3] },
        B: { id: 'B', name: 'TRACK B: LINEAR, BUFFERS & RECURSION', color: '#38bdf8', range: [4, 7] },
        C: { id: 'C', name: 'TRACK C: TREES, GRAPHS & MASTERY CHECK', color: '#e879f9', range: [8, 13] }
    },

    PAGES: [
        {
            id: 'mission', track: 'A', tag: 'MISSION',
            title: '1. STORY & 3-TRACK LEARNING ACADEMY',
            subtitle: 'Master Real Algorithms Before Playing • 4 Stages per Cabinet',
            complexity: { time: '14 LABS', space: '3 TRACKS', bestFor: 'Visual CS Intuition' },
            inputConfig: null,
            subPages: [
                {
                    tab: 'STORY',
                    heading: 'WHY DATA STRUCTURES RULE EVERY APP',
                    body: 'Year 2089: Rogue AI "NULL" corrupted 10 cabinets inside BYTE & BOLT Arcade. Choosing the wrong data structure slows search by 50,000x or crashes servers under load!',
                    insight: 'This Academy uses ALL sides of your screen: Concept & Examples (Left), 3D Simulator + Inputs (Center), Live Math Calculations (Right).'
                },
                {
                    tab: 'LOOP',
                    heading: 'THE 4-STAGE MASTERY PIPELINE',
                    body: 'Every arcade cabinet teaches through 4 steps: 1) Briefing Concept Card, 2) Safe Unbreakable Drill, 3) Real-World Timed 3D Challenge, 4) Boss Architecture Debate.',
                    insight: 'No blind button mashing! You practice each operation visually before facing the clock.'
                },
                {
                    tab: 'TRACKS',
                    heading: '3 PROGRESSIVE COMPUTER SCIENCE TRACKS',
                    body: 'Track A builds hardware & Big-O foundations (RAM cache, Binary Search). Track B masters Arrays, Stacks/Recursion, Ring Queues & Pointers. Track C conquers Hash Tables, Trees, Heaps & Graphs.',
                    insight: 'Explore Sub-Lessons [Q]/[E], switch Examples [TAB], type your own values, and solve Mini-Challenges for +XP!'
                },
                {
                    tab: 'READY',
                    heading: 'ACTIVE LEARNING TIPS FOR THIS ACADEMY',
                    body: 'Click lesson tabs [1]-[4] on the left to read step-by-step explanations. Switch Worked Examples below to compare different scenarios, and watch exact math update live on the right!',
                    insight: 'Press [SPACE] to fire a glowing Cyber Packet through all 4 restoration stages!'
                }
            ],
            examples: [
                { id: 'story', label: 'EX1 Arcade', desc: '4-stage restoration loop from Briefing to Boss Debate.' },
                { id: 'search_ex', label: 'EX2 Search', desc: 'Google-scale lookup: linear O(n) vs index O(log n).' },
                { id: 'er_ex', label: 'EX3 Hospital', desc: 'FIFO waiting room vs Min-Heap ER urgency triage.' }
            ],
            miniQuiz: {
                q: 'Which stage lets you practice safely with zero penalty before the timed game?',
                options: ['Stage 2: Safe Drill', 'Stage 3: Challenge', 'Stage 4: Boss Quiz'],
                correct: 0,
                explain: 'Correct! Stage 2 (Safe Drill) gives instant 3D feedback with unlimited tries.'
            }
        },
        {
            id: 'memory', track: 'A', tag: 'CPU CACHE',
            title: '2. RAM ARCHITECTURE & L1 CACHE LINES',
            subtitle: 'Why Contiguous Arrays Beat Scattered Memory by 100x–400x',
            complexity: { time: '1 ns vs 400 ns', space: '64B LINE', bestFor: 'Fast Sequential Iteration' },
            inputConfig: null,
            subPages: [
                {
                    tab: 'RAM GAP',
                    heading: 'THE CPU vs RAM SPEED BOTTLENECK',
                    body: 'Modern CPUs run at ~3-5 GHz (~0.3 ns/cycle), while main RAM takes ~100 ns per trip. To hide that 300-cycle stall, CPUs keep an ultra-fast L1 Cache right next to the core (~1 ns access).',
                    insight: 'Hardware reality matters! Two O(n) loops can differ by 100x in wall-clock speed due to cache misses.'
                },
                {
                    tab: 'ARRAY',
                    heading: 'CONTIGUOUS MEMORY = FREE PREFETCH BURST',
                    body: 'An Array places elements side-by-side at sequential addresses: 0x100, 0x104, 0x108, 0x10C. Reading [0] grabs a whole 64-byte Cache Line (16 integers at once)! Elements [1],[2],[3] are already in L1.',
                    insight: 'Spatial Locality: accessing one slot loads neighbors for FREE in the same memory burst.'
                },
                {
                    tab: 'NODES',
                    heading: 'POINTER CHASING & CACHE MISS STALLS',
                    body: 'Linked List nodes sit at random heap addresses (0x2A -> 0x8F -> 0x41 -> 0xC2). The CPU cannot prefetch ahead because it must wait for node[i] to arrive just to read the .next address!',
                    insight: '4 scattered nodes = 4 sequential RAM round-trips = 400 cycles stalled waiting!'
                },
                {
                    tab: 'IMPACT',
                    heading: 'REAL GAME ENGINE & DATABASE DESIGN',
                    body: 'Game engines use contiguous Entity-Component Arrays (ECS), and databases use B+ Trees (array blocks inside tree nodes) instead of tiny pointer nodes to avoid RAM stalls.',
                    insight: 'Toggle [M] Mode + [SPACE] FETCH in Center, or switch Worked Examples on the Left!'
                }
            ],
            examples: [
                { id: 'ints', label: 'EX1 Ints 4B', desc: '4 x 4-byte integers fit inside a single 64B cache line.' },
                { id: 'pixels', label: 'EX2 RGBA 16B', desc: '4 x 16-byte GPU sprite tiles fetched in one 64B burst.' },
                { id: 'scatter', label: 'EX3 Pointers', desc: '4 scattered heap pointers forcing 4 sequential cache misses.' }
            ],
            miniQuiz: {
                q: 'How many 4-byte integers are prefetched into one 64-byte L1 Cache Line?',
                options: ['4 integers', '16 integers', '64 integers'],
                correct: 1,
                explain: '64 bytes / 4 bytes per integer = 16 contiguous integers loaded in 1 burst!'
            }
        },
        {
            id: 'search', track: 'A', tag: 'HALVING',
            title: '3. LINEAR SCAN O(n) vs BINARY SEARCH O(log n)',
            subtitle: 'Cut Remaining Work in Half on Every Single Comparison',
            complexity: { time: 'O(log n)', space: 'O(1)', bestFor: 'Sorted Static Datasets' },
            inputConfig: { label: 'TARGET #:', placeholder: '44', numeric: true, maxLen: 2, presets: ['44', '70', '42'] },
            subPages: [
                {
                    tab: 'IDEA',
                    heading: 'WHY SCAN 1 BY 1 WHEN DATA IS SORTED?',
                    body: 'Linear Scan starts at index 0 and checks every box until found (up to N steps). If data is sorted, checking the middle immediately eliminates either all smaller OR all larger items!',
                    insight: 'One single comparison throws away 50% of the remaining search space.'
                },
                {
                    tab: 'FORMULA',
                    heading: 'INDEX HALVING MATH: low, high, mid',
                    body: 'Maintain bounds [low..high]. Compute mid = floor((low + high) / 2). Compare arr[mid] with target: if equal, DONE! If arr[mid] < target, set low = mid + 1; else high = mid - 1.',
                    insight: 'Overflow-safe formula in C/Java: mid = low + floor((high - low) / 2).'
                },
                {
                    tab: 'TRACE',
                    heading: 'WORKED TRACE ON 16 SORTED ITEMS',
                    body: 'Range sizes shrink exponentially: 16 -> 8 -> 4 -> 2 -> 1. Because 2^4 = 16, Binary Search finishes in at most 4 steps while Linear Scan may need all 16 steps.',
                    insight: 'Even if target #42 is NOT in the list, Binary Search proves absence in just 4 checks!'
                },
                {
                    tab: 'SCALE',
                    heading: 'EXPONENTIAL POWER AT 1,000,000+ ITEMS',
                    body: 'For 1 billion sorted users: Linear Scan averages 500,000,000 checks. Binary Search takes log2(1,000,000,000) <= 30 checks! Type ANY number in Center to race them live!',
                    insight: 'Catch: sorting first costs O(n log n), so Binary Search pays off after multiple queries.'
                }
            ],
            examples: [
                { id: 't44', label: 'EX1 Find #44', desc: 'Target 44 located in 4 halvings vs 11 linear steps.' },
                { id: 't70', label: 'EX2 Worst #70', desc: 'Last item: Binary takes 4 checks, Linear crawls all 16!' },
                { id: 't42', label: 'EX3 Miss #42', desc: 'Missing value proves low > high cleanly in 4 checks.' }
            ],
            miniQuiz: {
                q: 'With bounds low = 8 and high = 15, which index does mid = floor((low+high)/2) check?',
                options: ['Index 10', 'Index 11', 'Index 12'],
                correct: 1,
                explain: 'floor((8 + 15) / 2) = floor(23 / 2) = floor(11.5) = index 11!'
            }
        },
        {
            id: 'big-o', track: 'A', tag: 'BIG-O LAB',
            title: '4. BIG-O SCALING & MILLISECOND LATENCY',
            subtitle: 'Why an O(n²) Nested Loop Freezes Production Servers',
            complexity: { time: 'O(1)..O(n²)', space: 'GROWTH RATE', bestFor: 'Comparing Algorithm Scale' },
            inputConfig: null,
            subPages: [
                {
                    tab: 'WHY',
                    heading: 'COUNT OPERATIONS, NOT CLOCK SECONDS',
                    body: 'Hardware speeds change, so Big-O measures how step count grows relative to input size N. Drop constant factors (3n -> O(n)) and keep the dominant term (n^2 + n -> O(n^2)).',
                    insight: 'Small N hides bad algorithms! O(n^2) looks fast at N=16, then explodes at N=10,000.'
                },
                {
                    tab: 'NUMS',
                    heading: 'EXACT STEP MATH: N=16 vs N=1,024',
                    body: 'At N=16: O(log n)=4, O(n)=16, O(n^2)=256. At N=1024 (64x larger): O(log n) barely grows 2.5x to 10 steps, O(n) grows 64x to 1,024, while O(n^2) explodes 4,096x to 1,048,576 steps!',
                    insight: 'Doubling N makes O(n^2) take 4x longer; multiplying N by 10 makes O(n^2) 100x slower!'
                },
                {
                    tab: 'LATENCY',
                    heading: 'CONVERTING OPS TO REAL LATENCY',
                    body: 'Assume a fast CPU executes 1 operation every 10 nanoseconds (10^8 ops/sec). For N=100,000: Binary Search = 0.17 microseconds. O(n) = 1 millisecond. O(n^2) = 10^10 ops = 100 SECONDS freeze!',
                    insight: '100 seconds means HTTP timeouts, angry users, and crashed game lobbies.'
                },
                {
                    tab: 'FIXES',
                    heading: 'HOW ENGINEERS ESCAPE O(n²)',
                    body: 'Common O(n^2) traps: checking all pairs with nested loops or inserting at array front in a loop. Common fixes: use a Hash Set O(n), Sort + Two Pointers O(n log n), or Min-Heap!',
                    insight: 'Cycle Scale [N] in Center to watch live latency bars diverge dramatically!'
                }
            ],
            examples: [
                { id: 'n16', label: 'EX1 N=16', desc: 'Small classroom dataset where even O(n^2)=256 seems fine.' },
                { id: 'n64', label: 'EX2 N=64', desc: 'Quadratic hits 4,096 ops while Binary takes just 6.' },
                { id: 'n1024', label: 'EX3 N=1024', desc: 'Server threshold: O(n^2) surpasses 1 MILLION operations!' }
            ],
            miniQuiz: {
                q: 'If N = 1,024 (which is 2^10), how many operations does an O(n log2 n) sort perform?',
                options: ['~1,024 ops', '~10,240 ops', '~1,048,576 ops'],
                correct: 1,
                explain: '1024 * log2(1024) = 1024 * 10 = 10,240 ops — ~100x faster than O(n^2)!'
            }
        },
        {
            id: 'array', track: 'B', tag: 'DYN ARRAY',
            title: '5. ARRAYS: O(n) SHIFTING & CAPACITY *= 2',
            subtitle: 'Random O(1) Access + How JS Arrays & Python Lists Grow',
            complexity: { time: 'Read O(1) / Ins O(n)', space: 'O(n)', bestFor: 'Indexing & Cache Loops' },
            inputConfig: { label: 'VALUE:', placeholder: 'VIP', numeric: false, maxLen: 4, presets: ['VIP', 'NEO', 'MAX'] },
            subPages: [
                {
                    tab: 'READ',
                    heading: 'ADDRESS MATH FOR O(1) RANDOM ACCESS',
                    body: 'Because slots are contiguous in RAM, reading index i skips traversal completely: address(i) = base_addr + (i * element_bytes). Whether N is 10 or 10 million, reading takes 1 step!',
                    insight: 'Move the cursor with [<-] / [->] to verify instant O(1) slot addressing.'
                },
                {
                    tab: 'SHIFT',
                    heading: 'WHY MIDDLE INSERT/DELETE IS O(n)',
                    body: 'No gaps are allowed between array elements. Inserting "VIP" at index 1 forces elements [1], [2], [3] to copy one slot right: shiftCount = size - index. Deleting shifts them left.',
                    insight: 'Inserting at index 0 shifts ALL N elements! Wait for Queues or Linked Lists if you do that often.'
                },
                {
                    tab: 'RESIZE',
                    heading: 'CAPACITY *= 2 REALLOCATION UNDER THE HOOD',
                    body: 'Static arrays have fixed size. Dynamic Arrays (Python list, C++ vector, JS Array) start with a small buffer (cap=4). When full, they allocate a 2x buffer (cap=8), copy old items, and free the old block.',
                    insight: 'Copying 4 items to double capacity feels slow once, then leaves 4 FREE slots for instant O(1) appends!'
                },
                {
                    tab: 'AMORT',
                    heading: 'AMORTIZED O(1) APPEND PROOF',
                    body: 'Why double (cap *= 2) instead of adding +1 each time? Growing 1->2->4->8 to insert 8 items pays 1+1+2+1+1+1+1+4 = 12 total writes -> 12/8 = 1.5 writes per item! Growing by +1 would pay 1+2+3+...+8 = 36 writes (O(n^2))!',
                    insight: 'Type a custom tag below or press [A] APPEND / [SPACE] SHIFT INSERT to watch live copy counters!'
                }
            ],
            examples: [
                { id: 'cinema', label: 'EX1 Append2x', desc: '4/4 full names array ready to trigger Cap 4 -> 8 migration.' },
                { id: 'scores', label: 'EX2 Scores', desc: 'Leaderboard [99, 85, 72] shifting scores on mid-insert.' },
                { id: 'empty', label: 'EX3 Growth', desc: 'Start with 1 item (cap=2) and trace total writes cleanly.' }
            ],
            miniQuiz: {
                q: 'Inserting into index 1 of a 5-element array shifts how many elements right?',
                options: ['1 element', '4 elements', '5 elements'],
                correct: 1,
                explain: 'Elements at indices [1, 2, 3, 4] must move right -> size - index = 5 - 1 = 4 shifts!'
            }
        },
        {
            id: 'stack', track: 'B', tag: 'RECURSION',
            title: '6. STACKS (LIFO) & CALL STACK TRACING',
            subtitle: 'Last-In First-Out + How Every Recursive Function Works',
            complexity: { time: 'Push/Pop O(1)', space: 'O(depth)', bestFor: 'Undo, Parsing & Recursion' },
            inputConfig: { label: 'PAGE/TAG:', placeholder: 'SHOP', numeric: false, maxLen: 5, presets: ['CART', 'PAY', 'MAPS'] },
            subPages: [
                {
                    tab: 'LIFO',
                    heading: 'ONE END OPEN: LAST-IN, FIRST-OUT',
                    body: 'Think of spring-loaded cafeteria trays or CTRL+Z history: new items Push onto the Top pointer, and Pop only removes the Top item. Both run in strict O(1) time without shifting.',
                    insight: 'Peek lets you read stack[top] without removing it!'
                },
                {
                    tab: 'RECUR',
                    heading: 'HOW YOUR CPU IMPLEMENTS RECURSION',
                    body: 'When fact(3) calls fact(2), the CPU pauses fact(3), pushes a Call Frame (local variables + return line address) onto the hardware Stack, and enters fact(2).',
                    insight: 'Recursion is NOT magic — every recursive call literally pushes a frame onto a Stack!'
                },
                {
                    tab: 'UNWIND',
                    heading: 'BASE CASE & LIFO VALUE PROPAGATION',
                    body: 'At fact(1), the Base Case returns 1 and pops its frame. Now fact(2) resumes cleanly: computes 2 * 1 = 2 and pops. Finally fact(3) multiplies 3 * 2 = 6 back to main().',
                    insight: 'Notice why stack depth reached 4 frames: memory cost is O(n) equal to max call depth!'
                },
                {
                    tab: 'OVERFLW',
                    heading: 'STACK OVERFLOW BUGS & ITERATION',
                    body: 'Missing or unreachable base case (fact(-1)) pushes infinite frames until the fixed ~1-8MB call stack runs out: STACK OVERFLOW! Deep trees (>10k depth) often use an explicit Stack loop instead.',
                    insight: 'Toggle [M] Mode between Recursion Trace & Live Push/Pop Browser Stack!'
                }
            ],
            examples: [
                { id: 'fact3', label: 'EX1 fact(3)', desc: 'Trace 3 * fact(2) * fact(1) -> Base Case 1 -> unwind 6.' },
                { id: 'pow24', label: 'EX2 pow(2,3)', desc: 'Trace exponentiation stack unwinding 1 -> 2 -> 4 -> 8.' },
                { id: 'browser', label: 'EX3 Browser', desc: 'Interactive URL History & CTRL+Z stack (type any page!).' }
            ],
            miniQuiz: {
                q: 'What is the peak Call Stack depth when computing recursive fact(5) from main()?',
                options: ['1 frame (constant)', '5 frames (O(n))', '25 frames (O(n^2))'],
                correct: 1,
                explain: 'fact(5)->fact(4)->fact(3)->fact(2)->fact(1) holds O(n) frames simultaneously before unwinding!'
            }
        },
        {
            id: 'queue', track: 'B', tag: 'RING BUFFER',
            title: '7. QUEUES (FIFO) & CIRCULAR RING MATH',
            subtitle: 'Fair Waiting Lines + Zero-Shift (idx + 1) % CAP Wrapping',
            complexity: { time: 'Enq/Deq O(1)', space: 'O(N)', bestFor: 'Audio, Networks & BFS' },
            inputConfig: { label: 'TICKET:', placeholder: '#104', numeric: false, maxLen: 5, presets: ['#VIP', '#A9', '#JOB'] },
            subPages: [
                {
                    tab: 'FIFO',
                    heading: 'FIRST-IN, FIRST-OUT FAIRNESS',
                    body: 'Queues accept arrivals at TAIL (Enqueue) and serve from HEAD (Dequeue). Essential for printer spoolers, restaurant orders, network packet buffers, and breadth-first shortest-path search.',
                    insight: 'Priority/Line-Jumpers break FIFO! Fairness requires strict Tail admission.'
                },
                {
                    tab: 'NAIVE',
                    heading: 'WHY NAIVE ARRAY DEQUEUE FAILS (O(n))',
                    body: 'If you dequeue index 0 from a plain array and shift indices [1..N-1] left, every single request pays O(n)! Or if you advance HEAD forward without wrapping, you waste freed slots forever.',
                    insight: 'Real-time audio & network cards cannot afford O(n) buffer shifts every packet!'
                },
                {
                    tab: 'RING',
                    heading: 'THE CIRCULAR RING MODULO TRICK',
                    body: 'Wrap the linear array into a circle of capacity N=6! Advance indices cleanly using remainder math: next = (pos + 1) % 6. When index 5 wraps, (5 + 1) % 6 = 0 reuses freed front slots in O(1)!',
                    insight: 'Every Enqueue & Dequeue updates just ONE pointer and ONE slot: strictly O(1)!'
                },
                {
                    tab: 'MATH',
                    heading: 'RING COUNT & FULLNESS INVARIANT',
                    body: 'Notice HEAD and TAIL can point anywhere! Count = (tail - head + cap) % cap (or tracked by a counter). Guard: block Enqueue if count == cap, block Dequeue if count == 0.',
                    insight: 'Type a custom ticket or press [RT] Enqueue / [LT] Serve and trace live modulo equations on the Right!'
                }
            ],
            examples: [
                { id: 'cafe', label: 'EX1 Coffee', desc: 'Standard FIFO orders #101-#103 waiting for barista.' },
                { id: 'wrap', label: 'EX2 Wrapped', desc: 'HEAD=4, TAIL=1 already wrapped around index 5 -> 0!' },
                { id: 'full', label: 'EX3 NearFull', desc: '5/6 occupied slots — one step from buffer overflow!' }
            ],
            miniQuiz: {
                q: 'In a 6-slot Ring Buffer, if TAIL = 5 and we Enqueue one more item (space available), new TAIL is:',
                options: ['Slot 0 -> (5+1)%6', 'Slot 5 -> overwritten', 'Slot 6 -> out of bounds'],
                correct: 0,
                explain: 'Modulo wrap maps (5 + 1) % 6 = 0 seamlessly back to index 0!'
            }
        },
        {
            id: 'list', track: 'B', tag: '3-PTR LIST',
            title: '8. LINKED LISTS: O(1) SPLICE & 3-PTR REVERSE',
            subtitle: 'Rewire .next Pointers In-Place Without Copying Data',
            complexity: { time: 'Splice O(1) / Find O(n)', space: '+PTR/NODE', bestFor: 'Frequent Inserts/Splits' },
            inputConfig: { label: 'NODE:', placeholder: 'SOLO', numeric: false, maxLen: 5, presets: ['SOLO', 'DROP', 'CODA'] },
            subPages: [
                {
                    tab: 'NODES',
                    heading: 'VALUE + .next POINTER SCATTERED IN HEAP',
                    body: 'Unlike contiguous arrays, each Linked List node contains [Value | .next addr] and can live anywhere in RAM. You reach element k only by hopping k .next pointers from HEAD.',
                    insight: 'Memory cost: storing an 8-byte 64-bit pointer per 4-byte int adds 200% pointer overhead!'
                },
                {
                    tab: 'SPLICE',
                    heading: 'O(1) SPLICING ONCE YOU HAVE THE POINTER',
                    body: 'Inserting X after node B needs ZERO data shifts! Step 1: X.next = B.next (connect X forward FIRST!). Step 2: B.next = X. If you overwrite B.next first, the rest of the list leaks forever!',
                    insight: 'Caveat: finding node B from HEAD takes O(n) traversal; only the rewire itself is O(1).'
                },
                {
                    tab: 'REVERSE',
                    heading: '3-POINTER IN-PLACE REVERSAL ALGORITHM',
                    body: 'Classic interview classic! Track 3 pointers: prev=NULL, curr=HEAD, next=NULL. Loop while curr != NULL: 1) next=curr.next, 2) curr.next=prev, 3) prev=curr, curr=next.',
                    insight: 'O(n) time and strictly O(1) extra memory — reverses million-node chains using only 3 variables!'
                },
                {
                    tab: 'TRADEOFF',
                    heading: 'ARRAY vs LINKED LIST VERDICT',
                    body: 'In modern CPUs, Arrays win 95% of loops thanks to L1 Cache prefetching and O(1) indexing. Linked Lists excel for LRU Caches (doubly-linked + Hash Map = O(1) move-to-front!), Undo Deques, and memory allocators.',
                    insight: 'Step [SPACE] in 3-Ptr Reverse OR switch [M] to Splice Mode and insert your own song node!'
                }
            ],
            examples: [
                { id: 'rev', label: 'EX1 3-PtrRev', desc: 'Step-by-step in-place reversal A->B->C->D -> D->C->B->A.' },
                { id: 'splice', label: 'EX2 Playlist', desc: 'Splice a new song right after PTR without shifting tracks.' },
                { id: 'done', label: 'EX3 NullGuard', desc: 'Mid-reversal state showing prev/curr/next invariant live.' }
            ],
            miniQuiz: {
                q: 'When splicing newNode after node B, which pointer MUST be assigned FIRST?',
                options: ['newNode.next = B.next', 'B.next = newNode', 'Order does not matter'],
                correct: 0,
                explain: 'Save the tail by setting newNode.next = B.next BEFORE updating B.next = newNode!'
            }
        },
        {
            id: 'hash', track: 'C', tag: 'HASHING',
            title: '9. HASH TABLES: ASCII MATH, CHAINING & PROBING',
            subtitle: 'O(1) Key Lookup • Collision Resolution & Load Factor Alpha',
            complexity: { time: 'Avg O(1) / Worst O(n)', space: 'O(n / alpha)', bestFor: 'Dictionaries, Sets & DB Index' },
            inputConfig: { label: 'KEY WORD:', placeholder: 'ZED', numeric: false, maxLen: 5, presets: ['ZED', 'RAY', 'ACE'] },
            subPages: [
                {
                    tab: 'HASH FN',
                    heading: 'TURNING TEXT INTO AN ARRAY INDEX',
                    body: 'How do Python dicts look up "AMY" in O(1)? Convert each character to ASCII numbers: A=65, M=77, Y=89. Sum = 231. Apply modulo bucket count: 231 % 5 = bucket 1! Jump straight to index [1]!',
                    insight: 'Same input MUST always return the exact same bucket index (deterministic math).'
                },
                {
                    tab: 'COLLIDE',
                    heading: 'PIGEONHOLE PRINCIPLE: WHY COLLISIONS HAPPEN',
                    body: 'With 5 buckets and thousands of possible strings, different keys collide! Notice "BOB" = 66+79+66 = 211, and 211 % 5 = 1 — same bucket [1] as "AMY"! A good Hash Table handles collisions gracefully.',
                    insight: 'Wait: try typing "ZED" or "CAT" in the Center box to see the live character-by-character ASCII math!'
                },
                {
                    tab: 'CHAIN',
                    heading: 'STRATEGY 1: SEPARATE CHAINING',
                    body: 'Each bucket stores a tiny Linked List (or array) of entries sharing that hash. Collision appends onto that bucket chain. Lookup hashes to the bucket, then scans the short chain (~alpha items).',
                    insight: 'Tolerates Load Factor > 1.0, though long chains hurt cache locality.'
                },
                {
                    tab: 'PROBE',
                    heading: 'STRATEGY 2: LINEAR PROBING & REHASH',
                    body: 'All items sit directly in one flat array! If bucket h is full, probe (h+1)%5, (h+2)%5... Cache-friendly, but beware Primary Clustering! Keep Load Factor alpha = items/buckets < 0.75, or REHASH into a 2x table!',
                    insight: 'Type ANY key below or press [SPACE] to shoot the ASCII laser beam into the bucket!'
                }
            ],
            examples: [
                { id: 'std', label: 'EX1 Names', desc: 'Classic AMY, BOB, CAT, DAN, MAX showing chain vs probe.' },
                { id: 'cluster', label: 'EX2 Collide', desc: 'All keys hash to [1]/[2] showing probing cluster chains!' },
                { id: 'dns', label: 'EX3 Routes', desc: 'Web routes API, CDN, DB, WWW, RPC mapped to server shards.' }
            ],
            miniQuiz: {
                q: 'Which bucket index does key "ZED" (Z=90, E=69, D=68) map to in a 5-bucket table?',
                options: ['Bucket 2', 'Bucket 3', 'Bucket 4'],
                correct: 0,
                explain: '90 + 69 + 68 = 227 -> 227 = 45*5 + 2 -> 227 % 5 = Bucket 2!'
            }
        },
        {
            id: 'bst', track: 'C', tag: 'BST + SKEW',
            title: '10. BINARY SEARCH TREE & THE SKEW TRAP',
            subtitle: 'Dynamic Sorted O(log n) vs Sorted-Input Degradation',
            complexity: { time: 'Bal O(log n) / Skew O(n)', space: 'O(n)', bestFor: 'Range Queries & Ordered Sets' },
            inputConfig: { label: 'PRICE $:', placeholder: '42', numeric: true, maxLen: 2, presets: ['12', '42', '90'] },
            subPages: [
                {
                    tab: 'RULE',
                    heading: 'THE BST ORDERING INVARIANT',
                    body: 'For EVERY node X in a BST: ALL keys in X.left are strictly smaller (< X), and ALL keys in X.right are larger (> X). This generalizes Binary Search to dynamic data that keeps inserting & deleting!',
                    insight: 'Hash Tables cannot find "all prices between $20 and $60" cleanly; BSTs do it effortlessly!'
                },
                {
                    tab: 'ROUTE',
                    heading: 'O(h) INSERT & SEARCH PATHS',
                    body: 'To insert or find $35 starting at root $50: 35 < 50 -> step LEFT to $25. Next: 35 > 25 -> step RIGHT (NULL). Place $35 in just 2 steps! Complexity equals Tree Height h.',
                    insight: 'Steer prices interactively with [<-] / [->] OR type any custom price $1-$99 in Center!'
                },
                {
                    tab: 'SKEW',
                    heading: 'WARNING: THE SORTED-INPUT SKEW TRAP',
                    body: 'What if you insert already-sorted items [10, 20, 30, 40]? Every comparison goes RIGHT, building a skinny linked-list stick of height h = N! Performance collapses from O(log n) to O(n)!',
                    insight: 'Toggle [T] SKEW TRAP to visualize the O(n) straight line disaster.'
                },
                {
                    tab: 'BALANCE',
                    heading: 'HOW AVL & RED-BLACK TREES STAY FAST',
                    body: 'Self-balancing BSTs detect height imbalance after insertion and perform O(1) tree rotations (left/right rotate) to keep h <= 1.44 * log2(N). Used in C++ std::map, Java TreeMap, and Linux schedulers.',
                    insight: 'With 1,000,000 nodes: Balanced h ~ 20 checks; Skewed h = 1,000,000 checks!'
                }
            ],
            examples: [
                { id: 'prices', label: 'EX1 Prices', desc: 'Route $35, $60, $15, $85 interactively around root $50.' },
                { id: 'deep', label: 'EX2 DeepTree', desc: '7-node balanced tree comparing 3 checks vs 7 linear checks.' },
                { id: 'skew', label: 'EX3 SkewTrap', desc: 'Sorted [10, 20, 30, 40] chain illustrating O(n) height failure.' }
            ],
            miniQuiz: {
                q: 'Minimum possible height (edges) vs Skewed height when inserting 7 nodes into a BST:',
                options: ['2 vs 6 (Balanced wins!)', '7 vs 7 (Identical)', '1 vs 3'],
                correct: 0,
                explain: '7 nodes in a perfect binary tree take height 2 (levels 0,1,2 -> 1+2+4=7), whereas skewed is 6 edges tall!'
            }
        },
        {
            id: 'traversal', track: 'C', tag: 'TRAVERSAL',
            title: '11. TREE TRAVERSAL CINEMA: 4 ORDERS COMPARED',
            subtitle: 'In-Order, Pre-Order, Post-Order & BFS Level-Order',
            complexity: { time: 'O(n) Visit All', space: 'O(h) / O(w)', bestFor: 'Sorting, Cloning, Freeing' },
            inputConfig: null,
            subPages: [
                {
                    tab: '4 ORDERS',
                    heading: 'SAME TREE, COMPLETELY DIFFERENT SEQUENCES',
                    body: 'Graphs/Arrays have one natural order, but a branching tree can be linearized 4 ways: In-Order (L-N-R), Pre-Order (N-L-R), Post-Order (L-R-N), and Breadth-First Level Order (top-to-bottom).',
                    insight: 'Every traversal visits every node once -> Time is always O(n), but sequence changes completely!'
                },
                {
                    tab: 'IN & PRE',
                    heading: 'IN-ORDER (SORTED!) & PRE-ORDER (CLONE!)',
                    body: 'In-Order (Left -> Node -> Right) visits a BST in perfect sorted ascending order [25, 35, 50, 60, 75]. Pre-Order (Node -> Left -> Right) prints the root FIRST so inserting that list rebuilds an identical tree!',
                    insight: 'Need sorted items from a BST? Run In-Order without any extra sorting pass!'
                },
                {
                    tab: 'POST',
                    heading: 'POST-ORDER: CHILDREN BEFORE PARENT',
                    body: 'Post-Order (Left -> Right -> Node) finishes BOTH subtrees before processing the parent! Crucial for deleting/freeing tree memory bottom-up, computing folder disk sizes, and evaluating math expression trees!',
                    insight: 'Switch to [EX2 MathExpr] below to watch Post-Order compute (3 + 5) * 2 = 16 in RPN!'
                },
                {
                    tab: 'BFS',
                    heading: 'BFS LEVEL-ORDER USING A QUEUE',
                    body: 'Unlike the 3 recursive DFS orders (which use a Call Stack), BFS uses a Queue to visit level 0 [50], then level 1 [25, 75], then level 2 [35, 60] — finding shortest depth from Root!',
                    insight: 'Click [1]/[2]/[3]/[4] + [SPACE] STEP to watch the glowing scanner orb trace edges!'
                }
            ],
            examples: [
                { id: 'bst_t', label: 'EX1 BST Tree', desc: 'Numeric BST showing sorted In-Order vs BFS level output.' },
                { id: 'expr_t', label: 'EX2 MathExpr', desc: 'Expression tree (*, +, 2, 3, 5): Post-Order = RPN evaluation!' },
                { id: 'dir_t', label: 'EX3 Folders', desc: 'File system size aggregation summing child folders up to Root.' }
            ],
            miniQuiz: {
                q: 'Which traversal order visits children completely BEFORE their parent (e.g. safe folder deletion)?',
                options: ['Pre-Order (N-L-R)', 'In-Order (L-N-R)', 'Post-Order (L-R-N)'],
                correct: 2,
                explain: 'Post-Order processes Left & Right children first, leaving the Parent last — safe to delete!'
            }
        },
        {
            id: 'heap', track: 'C', tag: 'HEAP MATH',
            title: '12. MIN-HEAP: [2i+1] ARRAY MATH & SWAP ARCS',
            subtitle: 'Priority Queues Stored Flat With Zero Node Pointers',
            complexity: { time: 'Peek O(1) / Push,Pop O(log n)', space: 'O(n) Flat', bestFor: 'ER Triage, Dijkstra & K-Top' },
            inputConfig: { label: 'ADMIT P#:', placeholder: '1', numeric: true, maxLen: 2, presets: ['1', '2', '5'] },
            subPages: [
                {
                    tab: 'PROPERTY',
                    heading: 'PARTIALLY ORDERED FOR INSTANT MIN/MAX',
                    body: 'A Min-Heap guarantees ONLY one fast rule: parent <= children. It is NOT fully sorted like a BST — so finding the minimum is O(1) at index [0], and updates take at most tree height O(log n)!',
                    insight: 'Need only the highest-priority item fast? Heaps beat full sorting O(n log n) every time!'
                },
                {
                    tab: 'FORMULAS',
                    heading: 'ZERO-POINTER ARRAY INDEX FORMULAS',
                    body: 'Because a Heap is always a Complete Binary Tree (filled top-left without gaps), store it in a dense array! Index i maps directly: Parent = floor((i-1)/2), Left = 2i+1, Right = 2i+2.',
                    insight: 'Zero .left/.right pointers saves 66% RAM AND gives CPU L1 cache friendliness!'
                },
                {
                    tab: 'BUBBLE',
                    heading: 'INSERT = APPEND + BUBBLE UP SWAP ARCS',
                    body: 'Place new patient P1 at the end of the array (keeping completeness). Compare P1 with parent floor((i-1)/2). While smaller than parent, SWAP them upward until parent <= child!',
                    insight: 'At most log2(N) swaps! In 1,000,000 patients, an emergency P1 reaches Root in <= 20 swaps!'
                },
                {
                    tab: 'EXTRACT',
                    heading: 'TREAT ROOT (EXTRACT-MIN) & SINK DOWN',
                    body: 'Popping index [0] leaves a hole! Trick: move the LAST element into index [0], shrink array size by 1, then SINK DOWN by swapping with its smaller child min(2i+1, 2i+2) until valid.',
                    insight: 'Type ANY Priority # (1-99) and click ADMIT, then watch Bubble-Up Swap Arcs + live index math!'
                }
            ],
            examples: [
                { id: 'er', label: 'EX1 ER Triage', desc: 'Admit critical P1 patient and bubble past P6 and P3.' },
                { id: 'cpu', label: 'EX2 JobSched', desc: 'OS kernel priorities [2, 5, 4, 9] bubbling real-time P1.' },
                { id: 'heapify', label: 'EX3 Extract', desc: 'Large 7-node heap testing Treat Root [DN] & Sink-Down.' }
            ],
            miniQuiz: {
                q: 'In a flat 0-indexed Heap Array, what is the Parent index of element at index i = 5?',
                options: ['Index 1', 'Index 2', 'Index 3'],
                correct: 1,
                explain: 'parent(5) = floor((5 - 1) / 2) = floor(4 / 2) = index 2!'
            }
        },
        {
            id: 'graph', track: 'C', tag: 'BFS / DFS',
            title: '13. GRAPHS: BFS WAVE vs DFS BACKTRACKING',
            subtitle: 'Shortest Unweighted Hops vs Deep Maze Stack Exploration',
            complexity: { time: 'O(V + E)', space: 'BFS O(V) / DFS O(d)', bestFor: 'Maps, Social & Dependencies' },
            inputConfig: null,
            subPages: [
                {
                    tab: 'GRAPH',
                    heading: 'VERTICES (V), EDGES (E) & CYCLES',
                    body: 'Graphs model arbitrary networks: cities & highways, friends, web links. Represented cleanly via Adjacency Lists (each vertex lists neighbors, taking O(V + E) memory) or Matrix (O(V^2)).',
                    insight: 'Crucial rule: Graphs can have cycles! ALWAYS maintain a Visited Set to avoid infinite loops!'
                },
                {
                    tab: 'BFS',
                    heading: 'BREADTH-FIRST SEARCH: QUEUE SONAR WAVES',
                    body: 'BFS pushes Start onto a Queue, then explores ALL 1-hop neighbors before any 2-hop neighbor. Just like expanding concentric radar ripples, the FIRST time BFS touches target F, it guarantees fewest hops!',
                    insight: 'Want weighted road distances? Swap BFS Queue for a Min-Heap -> Dijkstra Algorithm!'
                },
                {
                    tab: 'DFS',
                    heading: 'DEPTH-FIRST SEARCH: STACK & BACKTRACK',
                    body: 'DFS pushes Start onto a Stack (or uses recursion) and charges down the first unvisited path until hitting a dead end [C], then BACKTRACKS cleanly to explore alternate branches!',
                    insight: 'DFS uses less memory on narrow deep graphs and detects cycles / topological build orders.'
                },
                {
                    tab: 'OBSTACLE',
                    heading: 'DYNAMIC REROUTING AROUND BLOCKED EDGES',
                    body: 'If edge B->E gets blocked by roadwork [X], neither BFS nor DFS freezes — checking the Adjacency List finds valid neighbors dynamically. Toggle [B] BLOCK EDGE to test live rerouting!',
                    insight: 'Switch [M] BFS/DFS and step [SPACE] to watch waves vs backtrack arcs + live Queue/Stack trace!'
                }
            ],
            examples: [
                { id: 'maze', label: 'EX1 Shortest', desc: 'Compare BFS 3-hop guarantee vs DFS diving into dead-end C.' },
                { id: 'blocked', label: 'EX2 Blocked!', desc: 'Edge B-E blocked [X]: forces alternate detour routing via D!' },
                { id: 'cycles', label: 'EX3 CycleSet', desc: 'Graph with A-B-D-E-A loop proving why Visited Set prevents hang.' }
            ],
            miniQuiz: {
                q: 'Why must Graph traversals track visited nodes in a Hash Set while Trees do not?',
                options: ['Graphs are always bigger', 'Graphs can contain cycles', 'Sets sort vertices alphabetically'],
                correct: 1,
                explain: 'Graphs have cycles (A->B->A); without marking visited, BFS/DFS would loop forever!'
            }
        },
        {
            id: 'mastery', track: 'C', tag: 'CHECKLIST',
            title: '14. ENGINEERING MASTERY CHECK & 3D WARMUP',
            subtitle: 'Solve All 5 Architecture Puzzles & Test Your 3D Reflexes',
            complexity: { time: 'READY!', space: 'FLOOR 1', bestFor: 'System Design Intuition' },
            inputConfig: { label: 'PUSH 3D:', placeholder: '42', numeric: true, maxLen: 3, presets: ['15', '42', '99'] },
            subPages: [
                {
                    tab: 'TEST',
                    heading: 'PROVE YOUR CS ARCHITECTURE INSTINCTS',
                    body: 'Before entering Floor 1, solve 5 synthesis questions blending calculations, memory cache, data structures, and tradeoffs. Answer with [1]/[2]/[3] or click directly!',
                    insight: 'Think through WHY each wrong choice fails — Boss NULL asks similar tradeoffs inside Floor 1!'
                },
                {
                    tab: 'SANDBOX',
                    heading: 'WARM UP WITH CUSTOM 3D STACK OPS',
                    body: 'Type ANY number into the Center Input Box and press [UP] PUSH or [DN] POP to toss real 3D crates onto your live Stack before Cabinet 1: STACK begins!',
                    insight: 'Hit START FLOOR 1 >> in the bottom right whenever you are ready to save BYTE & BOLT!'
                }
            ],
            examples: [
                { id: 'puzzles', label: 'EX1 Quizzes', desc: '5 engineering tradeoff & calculation puzzles across all tracks.' },
                { id: 'stack3d', label: 'EX2 3D Lab', desc: 'Unlimited interactive 3D crate push/pop physics warmup.' },
                { id: 'summary', label: 'EX3 CheatSheet', desc: 'Final Big-O & best-use-case reference before Floor 1!' }
            ],
            miniQuiz: {
                q: 'You need O(1) key lookup AND strict O(1) move-to-front eviction (LRU Cache). Combine:',
                options: ['Array + BST', 'Hash Map + Doubly Linked List', 'Stack + Min-Heap'],
                correct: 1,
                explain: 'Hash Map gives O(1) lookup to node pointer + Doubly Linked List gives O(1) unlink & move to front!'
            }
        }
    ],

    QUIZ_QUESTIONS: [
        {
            prompt: '1/5: Sorted [10, 20, 30, 40] inserted into an unbalanced BST produces what search complexity?',
            options: ['[1] O(1) Direct Hash', '[2] O(n) Skewed Chain', '[3] O(log n) Balanced'],
            correct: 1,
            explain: 'CORRECT! Without AVL/Red-Black rotations, every sorted item goes RIGHT -> height N (O(n) stick)!'
        },
        {
            prompt: '2/5: A 6-slot Circular Ring Queue has TAIL = 5 and space free. Enqueueing wraps TAIL to:',
            options: ['[1] (5 + 1) % 6 = index 0', '[2] Shift 5 elements left', '[3] Index 6 (crash)'],
            correct: 0,
            explain: 'CORRECT! Modulo arithmetic (tail + 1) % 6 wraps seamlessly back to 0 in O(1)!'
        },
        {
            prompt: '3/5: Which tree traversal prints all BST values sorted from smallest to largest?',
            options: ['[1] BFS Level-Order', '[2] Pre-Order (N-L-R)', '[3] In-Order (L-N-R)'],
            correct: 2,
            explain: 'CORRECT! Visiting Left subtree -> Node -> Right subtree processes every BST key in ascending order!'
        },
        {
            prompt: '4/5: In a flat 0-indexed Min-Heap array [2, 5, 4, 8, 7, 9], what is the parent of index 5 (val 9)?',
            options: ['[1] floor((5-1)/2) = idx 2 (val 4)', '[2] idx 1 (val 5)', '[3] idx 0 (val 2)'],
            correct: 0,
            explain: 'CORRECT! Parent = floor((5 - 1) / 2) = floor(2) = index 2 (val 4), and right child of 2 is 2*2+2 = 5!'
        },
        {
            prompt: '5/5: Why do contiguous Arrays iterate up to 100x faster than Linked Lists of identical size N?',
            options: ['[1] Arrays compress integers', '[2] L1 Cache Line bursts load adjacent slots together', '[3] Pointers slow down Big-O to O(n^2)'],
            correct: 1,
            explain: 'CORRECT! Spatial locality loads 64B cache lines in 1 burst (~1ns), avoiding ~100ns RAM pointer misses!'
        }
    ],

    // Delegated Domain Helpers (Single Source of Truth in DSAlgorithms)
    computeHashDetails(key, cap = 5) {
        return DSAlgorithms.hashAsciiMod(key, cap);
    },

    getBigOTable() {
        return [
            { name: 'O(1)',       n16: 1,    n64: 1,     n1024: 1,       n1m: 1 },
            { name: 'O(log n)',   n16: 4,    n64: 6,     n1024: 10,      n1m: 20 },
            { name: 'O(n)',       n16: 16,   n64: 64,    n1024: 1024,    n1m: 1000000 },
            { name: 'O(n log n)', n16: 64,   n64: 384,   n1024: 10240,   n1m: 20000000 },
            { name: 'O(n^2)',     n16: 256,  n64: 4096,  n1024: 1048576, n1m: 1000000000000 }
        ];
    },

    createInitialState() {
        return {
            // Sub-lesson, example tabs, mini-quizzes, custom input bar, gamification XP
            subPage: {},
            exampleIdx: {},
            miniQuiz: {},
            xp: 0,
            autoPlay: false,
            autoStepAccum: 0,
            inputText: '',
            inputFocused: false,
            inputNotice: '',

            // Ch 1 Mission
            missionPulse: 0,

            // Ch 2 Memory Cache Lab
            memCacheMode: 'array', // 'array' | 'linked'
            memCacheStep: 0,
            memCacheRunning: false,
            memCacheCycles: 0,
            memPacketProg: 0,
            memElemSize: 4,

            // Ch 3 Search Halving Duel
            searchArr: [4, 8, 12, 15, 19, 23, 27, 31, 35, 39, 44, 49, 54, 59, 63, 70],
            searchTarget: 44,
            binLow: 0,
            binHigh: 15,
            binMid: 7,
            binSteps: 0,
            binFound: false,
            binDone: false,
            binHistory: [],
            linIdx: 0,
            linSteps: 0,
            linFound: false,
            linDone: false,

            // Ch 4 Big-O Simulator
            raceProgress: { o1: 0, olog: 0, on: 0, on2: 0, running: true, nSize: 64 },

            // Ch 5 Dynamic Array Resize + Shift + Amortized Cost
            dynArr: ['ANA', 'BEN', 'ZOE', 'KAI'],
            dynCap: 4,
            dynCursor: 1,
            dynResizeAnim: 0,
            dynShiftAnim: 0,
            dynTotalWrites: 4,
            dynTotalOps: 4,
            dynLastShifts: 0,
            dynNote: '4/4 FULL! [A] Append triggers Cap*=2 resize, or [SPC] Mid-Insert!',

            // Ch 6 Stack + Recursion Trace
            stackMode: 'recursion', // 'recursion' | 'browser'
            stackVariant: 'fact3',  // 'fact3' | 'pow23'
            stackItems: ['HOME', 'DOCS'],
            stackAnim: 0,
            stackNote: 'Mode: RECURSION TRACE! Press [SPACE] STEP to watch fact(3) push & unwind!',
            recStep: 0,
            recFrames: [
                { fn: 'main()', arg: 'n=3', status: 'CALLING...', ret: null }
            ],

            // Ch 7 Circular Ring Buffer Queue
            ringCap: 6,
            ringSlots: ['#101', '#102', '#103', null, null, null],
            ringHead: 0,
            ringTail: 3,
            ringCount: 3,
            ringNextOrder: 104,
            ringPacketAnim: 0,
            ringPacketFrom: null,
            ringPacketTo: null,
            ringLastOp: 'INIT: head=0, tail=3',
            ringNote: 'HEAD=0, TAIL=3, Count=3/6. Enqueue [RT] wraps (tail+1)%6 cleanly!',

            // Ch 8 Linked List Splice & 3-Pointer Reversal
            listMode: 'reverse', // 'reverse' | 'splice'
            playlistNodes: [
                { name: 'INTRO', addr: '0x2A' },
                { name: 'BEAT', addr: '0x9F' },
                { name: 'HOOK', addr: '0x41' }
            ],
            listPtr: 1,
            listNote: 'Step [SPACE] to watch PREV / CURR / NEXT reverse links in O(1) space!',
            revNodes: ['A', 'B', 'C', 'D'],
            revLinks: [1, 2, 3, -1],
            revPrev: -1,
            revCurr: 0,
            revNext: 1,
            revDone: false,
            revFlipAnim: 0,
            revStepCount: 0,

            // Ch 9 Hash Table Chaining vs Linear Probing
            hashMode: 'chaining',
            hashKeys: ['AMY', 'BOB', 'CAT', 'DAN', 'MAX'],
            hashIdx: 0,
            hashBuckets: [[], [], [], [], []],
            hashProbeSlots: [null, null, null, null, null],
            hashProbePath: [],
            hashBeamAnim: 0,
            hashCollisions: 0,
            hashLastCalc: null,
            hashNote: 'Press [SPACE] or type any key below to compute ASCII%5 & fire Beam!',

            // Ch 10 BST Price Insert + Skew Trap
            bstMode: 'insert',
            bstRoot: null,
            bstActive: null,
            bstQueue: [35, 60, 15, 85],
            bstFalling: 35,
            bstChecks: 0,
            bstPacketAnim: 0,
            bstNote: 'Compare $35 vs $50: [<-] (<) or [->] (>), or type any price!',

            // Ch 11 Tree Traversal Cinema
            travTreeType: 'bst', // 'bst' | 'expr'
            travOrder: 'inorder', // 'inorder' | 'preorder' | 'postorder' | 'bfs'
            travSeq: [25, 35, 50, 60, 75],
            travStepIdx: -1,
            travVisited: [],
            travOrbFrom: 50,
            travOrbTo: 50,
            travOrbAnim: 1,

            // Ch 12 Min-Heap + Array Math + Swap Arcs
            heapArr: [3, 6, 8],
            heapIncoming: [1, 4],
            heapSwapFrom: -1,
            heapSwapTo: -1,
            heapSwapAnim: 0,
            heapSwapsTotal: 0,
            heapFocusIdx: 0,
            heapNote: 'Press [UP] ADMIT P1 -> [SPACE] BUBBLE UP to watch Swap Arcs & parent math!',

            // Ch 13 Graph BFS Sonar Wave vs DFS Backtracking
            graphMode: 'BFS',
            graphBlocked: false,
            graphStepIdx: 0,
            graphVisited: ['A'],
            graphFrontier: ['A'],
            graphActive: 'A',
            graphBacktrackFlash: 0,
            graphNote: 'BFS (Queue): expands level-by-level sonar rings. Toggle [M] or [B] Block Road!',

            // Ch 14 Knowledge Check + Sandbox Warmup
            quizIdx: 0,
            quizSelected: -1,
            quizScore: 0,
            quizAnsweredMap: {},
            sandboxStack: ['10', '25'],
            sandboxAnim: 0,
            sandboxFeedback: 'Answer 5 Mastery Puzzles ([1]-[3]) & push custom 3D crates, then launch Floor 1!'
        };
    },

    getSubPageCount(pageId) {
        const p = this.PAGES.find(x => x.id === pageId);
        return (p && p.subPages && p.subPages.length) || 1;
    },

    getSubPage(pageId, idx) {
        const p = this.PAGES.find(x => x.id === pageId);
        if (!p || !p.subPages || !p.subPages.length) return { tab: 'INFO', heading: '', body: '', insight: '' };
        const clamped = Math.max(0, Math.min(idx, p.subPages.length - 1));
        return p.subPages[clamped];
    },

    nextSubPage(st, pageId) {
        const cur = st.subPage[pageId] || 0;
        const max = this.getSubPageCount(pageId);
        if (cur < max - 1) {
            st.subPage[pageId] = cur + 1;
            return true;
        }
        return false;
    },

    prevSubPage(st, pageId) {
        const cur = st.subPage[pageId] || 0;
        if (cur > 0) {
            st.subPage[pageId] = cur - 1;
            return true;
        }
        return false;
    },

    answerMiniQuiz(st, pageId, optIdx) {
        const p = this.PAGES.find(x => x.id === pageId);
        if (!p || !p.miniQuiz) return null;
        const prev = st.miniQuiz[pageId];
        const correct = optIdx === p.miniQuiz.correct;
        const firstSolve = correct && !(prev && prev.solved);
        if (firstSolve) {
            st.xp += 50;
            if (typeof EventBus !== 'undefined') EventBus.emit('tutorial:xp', { xp: st.xp, delta: 50, pageId });
        }
        st.miniQuiz[pageId] = {
            selected: optIdx,
            correct,
            solved: correct || (prev && prev.solved) || false
        };
        return { correct, firstSolve, explain: p.miniQuiz.explain };
    },

    /** Delegate scenario setup & custom inputs cleanly to Strategy Registry (TutorialLabRegistry). */
    applyExample(st, pageId, exIdx) {
        st.exampleIdx[pageId] = exIdx;
        const lab = typeof TutorialLabRegistry !== 'undefined' ? TutorialLabRegistry.get(pageId) : null;
        if (lab && lab.applyExample) lab.applyExample(st, exIdx);
    },

    submitCustomInput(st, pageId, rawVal) {
        const val = String(rawVal || '').trim();
        if (!val) return false;
        const lab = typeof TutorialLabRegistry !== 'undefined' ? TutorialLabRegistry.get(pageId) : null;
        if (lab && lab.submitInput) return lab.submitInput(st, val);
        return false;
    },

    hashAndStoreKey(st, key) { _LabHelpers.hashAndStoreKey(st, key); },
    resetSearch(st, target = 44) { _LabHelpers.resetSearch(st, target); },
    resetBst(st) { _LabHelpers.resetBst(st); },
    getBstHeight(node) { return DSAlgorithms.bstHeight(node); },
    setTraversalOrder(st, mode) { _LabHelpers.setTraversalOrder(st, mode); },
    stepRecursion(st) { _LabHelpers.stepRecursion(st); }
};
