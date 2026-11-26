// ============================================================
// content-bank.js — ContentBank for Data Quest Arcade
// Finalized schema for Stage 0 (Stack) & Stage 1 (Queue)
// ============================================================

const ContentBank = {
    cabinets: {
        // =====================================================
        // CABINET 1: STACK
        // =====================================================
        'stack': {
            id: 'stack',
            name: 'Stack',
            order: 1,
            difficulty: 'Easy',
            color: '#38e58d',
            mechanic: 'stack-conveyor',
            bossName: 'The Infinite Loop',
            bossSprite: 'boss_stack',

            conceptCard: {
                definition: 'LIFO list — add/remove only at one end (the "top")',
                example: 'A stack of plates: you always take the top plate first',
                timeComplexity: 'O(1) push/pop/peek; O(n) search',
                spaceComplexity: 'O(n)',
                comparedTo: 'Queue (opposite order — FIFO)',
                useCase: 'Undo history, call stack, expression parsing, DFS'
            },

            briefing: {
                title: 'THE STACK',
                subtitle: 'Last In, First Out (LIFO)',
                script: [
                    { speaker: 'PIXEL', text: 'Hey Rookie! This cabinet is haunted by The Infinite Loop. To beat it, you need to master the STACK.' },
                    { speaker: 'PIXEL', text: 'A Stack is like a pile of crates. You can only add or remove from the TOP. This is called LIFO — Last In, First Out.' },
                    { speaker: 'PIXEL', text: 'Watch... I PUSH crate A onto the stack, then PUSH crate B. Notice how B sits directly on top of A.' },
                    { speaker: 'PIXEL', text: 'Now if I POP? The LAST crate I pushed (B) is the FIRST one that comes off! You cannot pull A from underneath.' },
                    { speaker: 'PIXEL', text: 'Both PUSH and POP take O(1) — instant constant time — because you only ever touch the top element.' },
                    { speaker: 'PIXEL', text: 'Real world: your browser BACK button and text editor UNDO button both push actions onto a stack!' },
                    { speaker: 'PIXEL', text: 'Let\'s DRILL! You\'ll practice pushing and popping yourself before the timed challenge.' }
                ]
            },

            drill: {
                instructions: 'Press ↑ (or click PUSH) to add to the TOP.\nPress ↓ (or click POP) to remove from the TOP.\nPractice both PUSH and POP to unlock the Challenge!',
                requiredReps: 5,
                operations: [
                    { type: 'push', prompt: 'PUSH crate "A" onto the stack', value: 'A' },
                    { type: 'push', prompt: 'PUSH crate "B" onto the stack', value: 'B' },
                    { type: 'pop', prompt: 'POP the top crate (LIFO: should be "B")', expected: 'B' },
                    { type: 'push', prompt: 'PUSH crate "C" onto the stack', value: 'C' },
                    { type: 'pop', prompt: 'POP the top crate (LIFO: should be "C")', expected: 'C' },
                    { type: 'pop', prompt: 'POP the remaining crate (should be "A")', expected: 'A' }
                ]
            },

            challenge: {
                type: 'conveyor',
                timeLimit: 60,
                scoreThreshold: 100,
                description: 'Crates arrive on the conveyor! PUSH crates in the zone and POP requested ship orders.',
                cratePool: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
            },

            mcqBank: [
                {
                    id: 'stack_q1',
                    difficulty: 'easy',
                    concept: 'definition',
                    bossClaimPrefix: 'The Infinite Loop glitches:',
                    prompt: '"A Stack lets you remove elements from BOTH ends!"',
                    options: [
                        'Wrong! A Stack only allows access at the TOP — it\'s LIFO, not a deque.',
                        'True! Stacks work from both ends like a queue.',
                        'Stacks remove from the bottom first.',
                        'Stacks only work with numbers.'
                    ],
                    correct: 0,
                    explanation: 'A Stack follows LIFO (Last In, First Out) — you can only push/pop from the top. A structure allowing both ends is a Deque.'
                },
                {
                    id: 'stack_q2',
                    difficulty: 'easy',
                    concept: 'operation',
                    bossClaimPrefix: 'The Infinite Loop insists:',
                    prompt: '"PUSH adds an element to the BOTTOM of the stack!"',
                    options: [
                        'Yes, push always goes to the bottom.',
                        'Wrong! PUSH always adds to the TOP of the stack.',
                        'Push adds to a random position.',
                        'Push removes the top element.'
                    ],
                    correct: 1,
                    explanation: 'PUSH always adds a new element to the TOP of the stack.'
                },
                {
                    id: 'stack_q3',
                    difficulty: 'easy',
                    concept: 'definition',
                    bossClaimPrefix: 'The Infinite Loop claims:',
                    prompt: '"LIFO means Last In, First Out — that\'s how QUEUES work!"',
                    options: [
                        'Correct! Queues are LIFO.',
                        'No, LIFO doesn\'t exist.',
                        'Wrong! LIFO describes STACKS. Queues are FIFO (First In, First Out).',
                        'LIFO and FIFO are the same thing.'
                    ],
                    correct: 2,
                    explanation: 'LIFO is the defining property of a STACK. Queues use FIFO — the opposite order.'
                },
                {
                    id: 'stack_q4',
                    difficulty: 'easy',
                    concept: 'complexity',
                    bossClaimPrefix: 'The Infinite Loop argues:',
                    prompt: '"Push and Pop are O(n) because you have to shift all elements!"',
                    options: [
                        'True, stacks require shifting like arrays.',
                        'Push is O(1) but Pop is O(n).',
                        'Wrong! Both Push and Pop are O(1) — constant time — because you only touch the top.',
                        'They are O(log n) like binary search.'
                    ],
                    correct: 2,
                    explanation: 'Push and Pop operate only on the top element, so both are O(1) regardless of stack size.'
                },
                {
                    id: 'stack_q5',
                    difficulty: 'medium',
                    concept: 'use-case',
                    bossClaimPrefix: 'The Infinite Loop taunts:',
                    prompt: '"Stacks are useless — no real programs use them!"',
                    options: [
                        'True, stacks are only for theory.',
                        'Wrong! Stacks power undo/redo, the call stack, expression parsing, and backtracking.',
                        'Stacks are only used in databases.',
                        'Stacks are only used in CSS.'
                    ],
                    correct: 1,
                    explanation: 'The CPU call stack, undo history, bracket matching, and DFS all rely on stacks.'
                },
                {
                    id: 'stack_q6',
                    difficulty: 'medium',
                    concept: 'operation',
                    bossClaimPrefix: 'The Infinite Loop whispers:',
                    prompt: '"If you push A, B, C in order, popping gives you A first!"',
                    options: [
                        'Correct! First pushed = first popped.',
                        'Wrong! Popping gives C first because LIFO means the LAST pushed comes out FIRST.',
                        'You get B first, then A, then C.',
                        'The order is random.'
                    ],
                    correct: 1,
                    explanation: 'LIFO: Push A, B, C → Pop gives C, B, A.'
                },
                {
                    id: 'stack_q7',
                    difficulty: 'medium',
                    concept: 'comparison',
                    bossClaimPrefix: 'The Infinite Loop glitches:',
                    prompt: '"A Stack and a Queue are the exact same data structure!"',
                    options: [
                        'Yes, they store and remove identically.',
                        'They differ only in speed.',
                        'Wrong! Stack is LIFO (newest out first), Queue is FIFO (oldest out first).',
                        'They differ only in memory type.'
                    ],
                    correct: 2,
                    explanation: 'Stack (LIFO) removes the newest item first; Queue (FIFO) removes the oldest item first.'
                },
                {
                    id: 'stack_q8',
                    difficulty: 'medium',
                    concept: 'common-bug',
                    bossClaimPrefix: 'The Infinite Loop challenges:',
                    prompt: '"Popping from an empty stack just returns NULL safely — no check needed!"',
                    options: [
                        'Correct, it always succeeds.',
                        'It returns 0.',
                        'It returns the bottom item.',
                        'Wrong! Popping an empty stack causes Stack Underflow — always check isEmpty() first.'
                    ],
                    correct: 3,
                    explanation: 'Popping an empty stack triggers Stack Underflow. Always check isEmpty() before popping!'
                },
                {
                    id: 'stack_q9',
                    difficulty: 'medium',
                    concept: 'use-case',
                    bossClaimPrefix: 'The Infinite Loop demands:',
                    prompt: '"To check if parentheses are balanced, you should use a Queue!"',
                    options: [
                        'Correct! Queues match brackets.',
                        'You need a graph for that.',
                        'Wrong! Balanced brackets use a STACK — push opening brackets and pop on closing brackets.',
                        'You need a hash table.'
                    ],
                    correct: 2,
                    explanation: 'Push "(" onto the stack; on ")" pop and check match. LIFO mirrors nested brackets.'
                },
                {
                    id: 'stack_q10',
                    difficulty: 'hard',
                    concept: 'complexity',
                    bossClaimPrefix: 'The Infinite Loop calculates:',
                    prompt: '"The space complexity of a stack with n elements is O(1)!"',
                    options: [
                        'Yes, stacks use constant space.',
                        'Space complexity is O(log n).',
                        'Space complexity is O(n^2).',
                        'Wrong! Space complexity is O(n) — storing n elements requires O(n) memory.'
                    ],
                    correct: 3,
                    explanation: 'A stack holding n elements takes O(n) space even though push/pop take O(1) time.'
                },
                {
                    id: 'stack_q11',
                    difficulty: 'hard',
                    concept: 'operation',
                    bossClaimPrefix: 'The Infinite Loop glitches:',
                    prompt: '"PEEK is identical to POP — both remove the top element!"',
                    options: [
                        'Correct! Peek and Pop do the exact same thing.',
                        'Wrong! PEEK reads the top element WITHOUT removing it; POP removes and returns it.',
                        'Peek removes from the bottom.',
                        'Neither is a valid stack operation.'
                    ],
                    correct: 1,
                    explanation: 'PEEK inspects the top without mutating the stack; POP removes and returns the top. Both are O(1).'
                },
                {
                    id: 'stack_q12',
                    difficulty: 'hard',
                    concept: 'use-case',
                    bossClaimPrefix: 'The Infinite Loop insists:',
                    prompt: '"DFS (Depth-First Search) uses a Queue, not a Stack!"',
                    options: [
                        'Correct! DFS requires a queue.',
                        'DFS uses a hash table.',
                        'Wrong! DFS uses a Stack (explicit or via recursion). BFS uses a Queue.',
                        'DFS uses no structure.'
                    ],
                    correct: 2,
                    explanation: 'DFS explores depth-first via a Stack (or call stack). BFS explores breadth-first via a Queue.'
                },
                {
                    id: 'stack_q13',
                    difficulty: 'hard',
                    concept: 'comparison',
                    bossClaimPrefix: 'The Infinite Loop argues:',
                    prompt: '"An array is always better than a stack because arrays allow random access!"',
                    options: [
                        'True! Arrays are strictly better everywhere.',
                        'Wrong! Stacks intentionally restrict access to the top, enforcing LIFO order and preventing bugs.',
                        'Arrays cannot implement stacks.',
                        'Stacks also provide O(1) random indexing.'
                    ],
                    correct: 1,
                    explanation: 'Restricting access to the top is a feature, not a flaw: it prevents invalid middle edits.'
                },
                {
                    id: 'stack_q14',
                    difficulty: 'easy',
                    concept: 'definition',
                    bossClaimPrefix: 'The Infinite Loop claims:',
                    prompt: '"LIFO stands for Last In, Furthest Out!"',
                    options: [
                        'Yes, that is correct.',
                        'LIFO stands for Linked In, Freed Out.',
                        'Wrong! LIFO stands for Last In, First Out.',
                        'LIFO stands for Linear Input, Fast Output.'
                    ],
                    correct: 2,
                    explanation: 'LIFO = Last In, First Out.'
                },
                {
                    id: 'stack_q15',
                    difficulty: 'medium',
                    concept: 'common-bug',
                    bossClaimPrefix: 'The Infinite Loop whispers:',
                    prompt: '"Stack Overflow happens when you pop too many times!"',
                    options: [
                        'Correct! Too many pops cause overflow.',
                        'Wrong! Stack Overflow happens when pushing exceeds capacity (e.g. infinite recursion); popping empty causes Underflow.',
                        'Stack Overflow is just a website name.',
                        'Only queues overflow.'
                    ],
                    correct: 1,
                    explanation: 'Stack Overflow = exceeding max stack capacity. Stack Underflow = popping an empty stack.'
                },
                {
                    id: 'stack_q16',
                    difficulty: 'hard',
                    concept: 'operation',
                    bossClaimPrefix: 'The Infinite Loop calculates:',
                    prompt: '"To reverse a string, enqueue each character into a Queue and dequeue!"',
                    options: [
                        'Correct! Queues reverse strings.',
                        'You must use a heap.',
                        'Wrong! Use a Stack — pushing then popping reverses the order via LIFO.',
                        'Queues sort characters.'
                    ],
                    correct: 2,
                    explanation: 'Queue preserves original order (FIFO); Stack reverses order (LIFO).'
                },
                {
                    id: 'stack_q17',
                    difficulty: 'easy',
                    concept: 'definition',
                    bossClaimPrefix: 'The Infinite Loop insists:',
                    prompt: '"A pure Stack lets you read element [2] directly by index!"',
                    options: [
                        'Yes, stacks have O(1) index lookup.',
                        'Wrong! A pure Stack only exposes the TOP element — no random access by index.',
                        'Stacks allow reading the bottom directly.',
                        'Stacks sort themselves automatically.'
                    ],
                    correct: 1,
                    explanation: 'Random index access belongs to Arrays, not pure Stacks.'
                },
                {
                    id: 'stack_q18',
                    difficulty: 'medium',
                    concept: 'use-case',
                    bossClaimPrefix: 'The Infinite Loop challenges:',
                    prompt: '"Your browser\'s BACK button stores visited pages in a Queue!"',
                    options: [
                        'Correct! Browsers use queues for Back.',
                        'Browsers don\'t track pages.',
                        'Wrong! BACK uses a Stack — clicking Back pops the most recently visited page.',
                        'Browsers use a min-heap.'
                    ],
                    correct: 2,
                    explanation: 'Every new page is pushed; clicking Back pops the most recent page.'
                },
                {
                    id: 'stack_q19',
                    difficulty: 'hard',
                    concept: 'complexity',
                    bossClaimPrefix: 'The Infinite Loop argues:',
                    prompt: '"Searching for an arbitrary value inside a Stack takes O(1) time!"',
                    options: [
                        'Correct! Everything on a stack is O(1).',
                        'Searching is O(log n).',
                        'Wrong! Searching a stack is O(n) because you may have to pop every element to inspect it.',
                        'Searching is O(n^2).'
                    ],
                    correct: 2,
                    explanation: 'Only push, pop, and peek are O(1). Searching requires traversing up to all n elements: O(n).'
                },
                {
                    id: 'stack_q20',
                    difficulty: 'hard',
                    concept: 'comparison',
                    bossClaimPrefix: 'The Infinite Loop glitches:',
                    prompt: '"A Stack can ONLY be built with arrays — linked lists cannot implement stacks!"',
                    options: [
                        'Correct! Stacks require contiguous arrays.',
                        'Stacks can only use linked lists.',
                        'Wrong! Stacks can be implemented using arrays OR linked lists (push/pop at head in O(1)).',
                        'Stacks require trees.'
                    ],
                    correct: 2,
                    explanation: 'Both dynamic arrays (top at end) and singly linked lists (top at head) give O(1) push/pop.'
                }
            ]
        },

        // =====================================================
        // CABINET 2: QUEUE (Stage 1 — Same Engine, Zero One-off Code)
        // =====================================================
        'queue': {
            id: 'queue',
            name: 'Queue',
            order: 2,
            difficulty: 'Easy',
            color: '#38bdf8',
            mechanic: 'queue-airport',
            bossName: 'Cutter Bot',
            bossSprite: 'boss_queue',

            conceptCard: {
                definition: 'FIFO list — add at the back (enqueue), remove from the front (dequeue)',
                example: 'An airport check-in line: the first passenger in line is served first',
                timeComplexity: 'O(1) enqueue/dequeue/peek; O(n) search',
                spaceComplexity: 'O(n)',
                comparedTo: 'Stack (opposite order — LIFO)',
                useCase: 'Task scheduling, print/job queues, BFS traversal, request buffering'
            },

            briefing: {
                title: 'THE QUEUE',
                subtitle: 'First In, First Out (FIFO)',
                script: [
                    { speaker: 'PIXEL', text: 'Next up: the QUEUE! Guarded by Cutter Bot — a glitch that hates waiting its turn in line.' },
                    { speaker: 'PIXEL', text: 'A Queue works just like an airport check-in line. The FIRST person to arrive is the FIRST served. That\'s FIFO!' },
                    { speaker: 'PIXEL', text: 'Watch! ENQUEUE adds passengers A, B, and C to the BACK of the line — never cutting in front.' },
                    { speaker: 'PIXEL', text: 'When the desk calls DEQUEUE, passenger A (at the FRONT) gets served first, then B, then C!' },
                    { speaker: 'PIXEL', text: 'With a linked list or circular buffer, both ENQUEUE and DEQUEUE run in O(1) constant time.' },
                    { speaker: 'PIXEL', text: 'Breadth-First Search (BFS), OS CPU schedulers, and print spoolers all rely on queues for fair order.' },
                    { speaker: 'PIXEL', text: 'Time to DRILL! Use → to ENQUEUE at the back and ← to DEQUEUE from the front.' }
                ]
            },

            drill: {
                instructions: 'Press → (or click ENQUEUE) to add to the BACK.\nPress ← (or click DEQUEUE) to serve from the FRONT.\nPractice both operations to unlock the Challenge!',
                requiredReps: 5,
                operations: [
                    { type: 'enqueue', prompt: 'ENQUEUE passenger "A" at the BACK', value: 'A' },
                    { type: 'enqueue', prompt: 'ENQUEUE passenger "B" at the BACK', value: 'B' },
                    { type: 'dequeue', prompt: 'DEQUEUE from FRONT (FIFO: should be "A")', expected: 'A' },
                    { type: 'enqueue', prompt: 'ENQUEUE passenger "C" at the BACK', value: 'C' },
                    { type: 'dequeue', prompt: 'DEQUEUE from FRONT (FIFO: should be "B")', expected: 'B' },
                    { type: 'dequeue', prompt: 'DEQUEUE remaining passenger (should be "C")', expected: 'C' }
                ]
            },

            challenge: {
                type: 'airport',
                timeLimit: 60,
                scoreThreshold: 100,
                description: 'Passengers arrive at Check-In! ENQUEUE arrivals at the back and DEQUEUE the front passenger to board.',
                passengerPool: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
            },

            mcqBank: [
                {
                    id: 'queue_q1', difficulty: 'easy', concept: 'definition',
                    bossClaimPrefix: 'Cutter Bot buzzes:',
                    prompt: '"A Queue removes elements from the BACK — last in, first out!"',
                    options: [
                        'Wrong! A Queue removes from the FRONT — it\'s FIFO, First In First Out.',
                        'Correct! Queues remove from the back.',
                        'Queues remove from the middle.',
                        'Queues remove randomly.'
                    ],
                    correct: 0,
                    explanation: 'Queues follow FIFO: added at the back (enqueue) and removed from the front (dequeue).'
                },
                {
                    id: 'queue_q2', difficulty: 'easy', concept: 'operation',
                    bossClaimPrefix: 'Cutter Bot claims:',
                    prompt: '"ENQUEUE adds an element to the FRONT of the queue!"',
                    options: [
                        'Correct! Enqueue cuts to the front.',
                        'Wrong! ENQUEUE adds to the BACK (rear); DEQUEUE removes from the FRONT.',
                        'Enqueue removes from the back.',
                        'Enqueue is a stack operation.'
                    ],
                    correct: 1,
                    explanation: 'ENQUEUE joins the BACK of the line. DEQUEUE leaves from the FRONT.'
                },
                {
                    id: 'queue_q3', difficulty: 'easy', concept: 'comparison',
                    bossClaimPrefix: 'Cutter Bot insists:',
                    prompt: '"Stacks and Queues use the exact same removal order!"',
                    options: [
                        'Yes, both are FIFO.',
                        'Yes, both are LIFO.',
                        'Wrong! Stack is LIFO (last in, first out); Queue is FIFO (first in, first out).',
                        'Neither enforces order.'
                    ],
                    correct: 2,
                    explanation: 'Stack = LIFO (newest out first). Queue = FIFO (oldest out first).'
                },
                {
                    id: 'queue_q4', difficulty: 'medium', concept: 'complexity',
                    bossClaimPrefix: 'Cutter Bot calculates:',
                    prompt: '"Enqueue is O(1) but Dequeue MUST always be O(n)!"',
                    options: [
                        'Correct! Dequeue is always O(n).',
                        'Both are O(n^2).',
                        'Wrong! With a linked list (head/tail pointers) or circular buffer, BOTH enqueue and dequeue are O(1).',
                        'Both are O(log n).'
                    ],
                    correct: 2,
                    explanation: 'Using head+tail pointers or a circular array avoids shifting, making enqueue and dequeue both O(1).'
                },
                {
                    id: 'queue_q5', difficulty: 'medium', concept: 'use-case',
                    bossClaimPrefix: 'Cutter Bot argues:',
                    prompt: '"BFS (Breadth-First Search) uses a Stack, not a Queue!"',
                    options: [
                        'Correct! BFS uses a stack.',
                        'BFS uses a hash table.',
                        'Wrong! BFS uses a Queue to explore level by level; DFS uses a Stack.',
                        'BFS doesn\'t use any structure.'
                    ],
                    correct: 2,
                    explanation: 'BFS uses a Queue so closer vertices are visited before farther ones.'
                },
                {
                    id: 'queue_q6', difficulty: 'medium', concept: 'operation',
                    bossClaimPrefix: 'Cutter Bot glitches:',
                    prompt: '"If you enqueue A, B, C — dequeuing once gives you C!"',
                    options: [
                        'Correct! C comes out first.',
                        'B comes out first.',
                        'Wrong! Dequeuing gives A first because FIFO means First In, First Out.',
                        'It returns A, B, and C at once.'
                    ],
                    correct: 2,
                    explanation: 'FIFO: Enqueue A, B, C → Dequeue yields A, then B, then C.'
                },
                {
                    id: 'queue_q7', difficulty: 'hard', concept: 'use-case',
                    bossClaimPrefix: 'Cutter Bot demands:',
                    prompt: '"Printer spooling and OS ready queues use LIFO Stacks so old jobs wait forever!"',
                    options: [
                        'Correct! Printers use LIFO stacks.',
                        'Wrong! Print jobs and OS ready queues use FIFO Queues (or priority queues) so waiting jobs get served fairly.',
                        'Printers use binary trees.',
                        'Printers process jobs in alphabetical order.'
                    ],
                    correct: 1,
                    explanation: 'FIFO guarantees fairness — older requests don\'t starve behind newer ones.'
                },
                {
                    id: 'queue_q8', difficulty: 'hard', concept: 'common-bug',
                    bossClaimPrefix: 'Cutter Bot taunts:',
                    prompt: '"Dequeuing from an empty queue is harmless and never causes errors!"',
                    options: [
                        'Correct! Empty dequeue always returns 0.',
                        'It automatically invents a new item.',
                        'Wrong! Dequeuing an empty queue causes Queue Underflow — always check isEmpty() first.',
                        'Queues can never become empty.'
                    ],
                    correct: 2,
                    explanation: 'Always check isEmpty() before dequeuing to prevent Queue Underflow.'
                },
                {
                    id: 'queue_q9', difficulty: 'easy', concept: 'definition',
                    bossClaimPrefix: 'Cutter Bot claims:',
                    prompt: '"FIFO stands for First In, Farthest Out!"',
                    options: [
                        'Yes, that\'s right.',
                        'FIFO means Fast In, Fast Out.',
                        'Wrong! FIFO stands for First In, First Out.',
                        'FIFO means Fixed Input, Fixed Output.'
                    ],
                    correct: 2,
                    explanation: 'FIFO = First In, First Out.'
                },
                {
                    id: 'queue_q10', difficulty: 'hard', concept: 'comparison',
                    bossClaimPrefix: 'Cutter Bot argues:',
                    prompt: '"A circular queue wastes MORE memory than a naive linear-array queue!"',
                    options: [
                        'Correct! Circular queues waste memory.',
                        'Wrong! A circular queue wraps around to reuse freed front slots, avoiding wasted space.',
                        'They behave identically.',
                        'Circular queues take O(n^2) space.'
                    ],
                    correct: 1,
                    explanation: 'Wrapping head/tail indices modulo capacity reuses freed slots in O(1) without shifting.'
                },
                {
                    id: 'queue_q11', difficulty: 'easy', concept: 'operation',
                    bossClaimPrefix: 'Cutter Bot buzzes:',
                    prompt: '"FRONT / PEEK on a queue removes the first element!"',
                    options: [
                        'True! Peek removes the front element.',
                        'Wrong! PEEK inspects the front element WITHOUT removing it; DEQUEUE removes it.',
                        'Peek looks at the back element only.',
                        'Peek reverses the queue.'
                    ],
                    correct: 1,
                    explanation: 'Peek reads the front element without removing it; Dequeue removes and returns it.'
                },
                {
                    id: 'queue_q12', difficulty: 'medium', concept: 'complexity',
                    bossClaimPrefix: 'Cutter Bot calculates:',
                    prompt: '"A queue storing n elements has O(1) space complexity!"',
                    options: [
                        'Correct! Queues take O(1) memory.',
                        'Space complexity is O(log n).',
                        'Wrong! Space complexity is O(n) because each of the n stored elements occupies memory.',
                        'Space complexity is O(n!).'
                    ],
                    correct: 2,
                    explanation: 'Storing n elements takes O(n) space; enqueue/dequeue operations take O(1) time.'
                },
                {
                    id: 'queue_q13', difficulty: 'medium', concept: 'common-bug',
                    bossClaimPrefix: 'Cutter Bot glitches:',
                    prompt: '"If you implement a queue with a linked list, you only need a head pointer — no tail pointer!"',
                    options: [
                        'True, head is enough for O(1) enqueue and dequeue.',
                        'Wrong! Without a tail pointer, enqueueing at the back requires traversing all n nodes — making enqueue O(n) instead of O(1).',
                        'Linked lists can\'t store queues.',
                        'Only a tail pointer is needed.'
                    ],
                    correct: 1,
                    explanation: 'Dequeue from head is O(1); keeping a tail pointer makes enqueue at the rear O(1) too!'
                },
                {
                    id: 'queue_q14', difficulty: 'medium', concept: 'use-case',
                    bossClaimPrefix: 'Cutter Bot claims:',
                    prompt: '"Web servers buffering incoming requests in arrival order should use a Stack!"',
                    options: [
                        'Yes, serve the newest request and starve early users.',
                        'Wrong! Request buffers use a Queue so earlier requests are handled first (FIFO).',
                        'Servers shouldn\'t buffer requests.',
                        'Servers must sort requests alphabetically.'
                    ],
                    correct: 1,
                    explanation: 'Message brokers and request queues use FIFO queues to serve traffic fairly in arrival order.'
                },
                {
                    id: 'queue_q15', difficulty: 'hard', concept: 'comparison',
                    bossClaimPrefix: 'Cutter Bot insists:',
                    prompt: '"A Deque (double-ended queue) only lets you insert at one end!"',
                    options: [
                        'Correct, Deque is slower than Queue.',
                        'Wrong! A Deque allows O(1) insertion AND removal at BOTH front and back ends.',
                        'Deque is another word for Stack.',
                        'Deque stands for Deleted Queue.'
                    ],
                    correct: 1,
                    explanation: 'Deque (Double-Ended Queue) supports add/remove at both front and back, generalizing Stack & Queue.'
                },
                {
                    id: 'queue_q16', difficulty: 'hard', concept: 'complexity',
                    bossClaimPrefix: 'Cutter Bot argues:',
                    prompt: '"Finding whether value X is inside a queue takes O(1) time!"',
                    options: [
                        'Yes, queues support instant lookup.',
                        'Searching takes O(log n) time.',
                        'Wrong! Searching an unsorted queue takes O(n) time because you must inspect elements sequentially.',
                        'Searching takes O(1) with FIFO.'
                    ],
                    correct: 2,
                    explanation: 'Queues optimize O(1) front/back access, not searching. Finding an arbitrary item takes O(n).'
                },
                {
                    id: 'queue_q17', difficulty: 'easy', concept: 'operation',
                    bossClaimPrefix: 'Cutter Bot asks:',
                    prompt: '"If queue is [B, C] and we ENQUEUE D, the new queue is [D, B, C]!"',
                    options: [
                        'Correct, D enters at index 0.',
                        'Wrong! ENQUEUE adds to the BACK, so the queue becomes [B, C, D].',
                        'D replaces B.',
                        'The queue becomes [B, D, C].'
                    ],
                    correct: 1,
                    explanation: 'Enqueue appends to the back/rear of the queue: [B, C] + D → [B, C, D].'
                },
                {
                    id: 'queue_q18', difficulty: 'hard', concept: 'comparison',
                    bossClaimPrefix: 'Cutter Bot boasts:',
                    prompt: '"A regular FIFO Queue and a Priority Queue always serve elements in arrival order!"',
                    options: [
                        'Yes, both strictly use arrival order.',
                        'Wrong! A regular Queue serves by arrival time (FIFO), while a Priority Queue serves highest-priority element first!',
                        'Priority Queues only use LIFO.',
                        'Neither uses ordering.'
                    ],
                    correct: 1,
                    explanation: 'FIFO Queue orders strictly by arrival; Priority Queue (typically a Heap) orders by priority value.'
                }
            ]
        },

        // =====================================================
        // CABINET 3: ARRAY
        // =====================================================
        'array': {
            id: 'array',
            name: 'Array',
            order: 3,
            difficulty: 'Easy-Med',
            color: '#ffb703',
            mechanic: 'array-slots',
            bossName: 'Index OutOfBounds',
            bossSprite: 'boss_array',

            conceptCard: {
                definition: 'Contiguous block of same-type elements stored at numbered indices (0..n-1)',
                example: 'Numbered lockers in a row: knowing locker #3 takes you straight there',
                timeComplexity: 'O(1) index access; O(n) middle insert/delete',
                spaceComplexity: 'O(n)',
                comparedTo: 'Linked List (Array: fast access, slow mid-insert)',
                useCase: 'Lookup tables, matrices, fixed buffers, image pixel grids'
            },

            briefing: {
                title: 'THE ARRAY',
                subtitle: 'Contiguous Indexed Memory',
                script: [
                    { speaker: 'PIXEL', text: 'Cabinet 3 is the ARRAY! Guarded by Index OutOfBounds — a glitch that loves crashing programs at arr[length].' },
                    { speaker: 'PIXEL', text: 'An Array reserves side-by-side memory slots numbered 0, 1, 2, 3, 4. Every element sits right next to its neighbor.' },
                    { speaker: 'PIXEL', text: 'Because slots are side-by-side, reading arr[2] is O(1) instant! The CPU simply calculates: baseAddress + 2 * itemSize.' },
                    { speaker: 'PIXEL', text: 'The catch? Inserting "X" at index [1] forces B and C to physically SHIFT right — that takes O(n) work!' },
                    { speaker: 'PIXEL', text: 'And NEVER access an index outside 0..length-1, or you trigger an Index OutOfBounds crash!' },
                    { speaker: 'PIXEL', text: 'Ready to drill? Use ←/→ to move the cursor, [SPACE] to Read, ↑ to Insert, ↓ to Delete!' }
                ]
            },

            drill: {
                instructions: 'Move index cursor with ← / → (or click any slot).\nPress [SPACE] to READ, ↑ to INSERT, ↓ to DELETE.\nExperience O(1) random access and O(n) shifting!',
                requiredReps: 4,
                operations: [
                    { type: 'read', index: 2, prompt: 'O(1) READ: Move cursor to [2] and press [SPACE] READ' },
                    { type: 'insert', index: 1, value: 'X', prompt: 'INSERT "X" at [1] (↑) — watch B & C shift right!' },
                    { type: 'delete', index: 0, prompt: 'DELETE at [0] (↓) — watch elements shift left!' },
                    { type: 'read', index: 1, prompt: 'O(1) READ: Move to [1] and press [SPACE] READ' },
                    { type: 'insert', index: 2, value: 'Z', prompt: 'INSERT "Z" at [2] (↑)' }
                ]
            },

            challenge: {
                type: 'slots',
                timeLimit: 60,
                scoreThreshold: 90,
                description: 'Manage contiguous memory slots! Jump to indices in O(1), insert & delete with shifts, and avoid OutOfBounds!'
            },

            mcqBank: [
                {
                    id: 'array_q1', difficulty: 'easy', concept: 'definition',
                    bossClaimPrefix: 'Index OutOfBounds laughs:',
                    prompt: '"Array elements are scattered randomly across memory like linked lists!"',
                    options: [
                        'Wrong! Arrays store elements in a CONTIGUOUS (side-by-side) block of memory.',
                        'True! Arrays scatter nodes anywhere.',
                        'Arrays use pointers between every element.',
                        'Arrays have no indices.'
                    ],
                    correct: 0,
                    explanation: 'Contiguous layout allows base + i * size math, giving O(1) random access and great CPU cache locality.'
                },
                {
                    id: 'array_q2', difficulty: 'easy', concept: 'complexity',
                    bossClaimPrefix: 'Index OutOfBounds claims:',
                    prompt: '"Reading arr[500] takes O(n) time because you walk from index 0!"',
                    options: [
                        'Correct! You must scan 0..500.',
                        'Wrong! Random access by index arr[i] is O(1) constant time!',
                        'Reading arr[i] is O(log n).',
                        'Reading arr[i] is O(n^2).'
                    ],
                    correct: 1,
                    explanation: 'Direct address arithmetic (base + index * elementSize) finds any index in O(1).'
                },
                {
                    id: 'array_q3', difficulty: 'easy', concept: 'common-bug',
                    bossClaimPrefix: 'Index OutOfBounds tempts:',
                    prompt: '"In a 5-element array, the last valid element is at index 5!"',
                    options: [
                        'Yes, indices run 1..5.',
                        'Yes, indices run 0..5.',
                        'Wrong! Zero-based indexing means valid indices for length 5 are 0, 1, 2, 3, and 4 — index 5 is OutOfBounds!',
                        'Arrays don\'t have a last index.'
                    ],
                    correct: 2,
                    explanation: 'Zero-indexed arrays span [0 .. length - 1]. Off-by-one errors at arr[length] cause OutOfBounds!'
                },
                {
                    id: 'array_q4', difficulty: 'medium', concept: 'complexity',
                    bossClaimPrefix: 'Index OutOfBounds argues:',
                    prompt: '"Inserting at index 0 of an array takes O(1) time — zero shifting!"',
                    options: [
                        'Correct! Index 0 insert is instant.',
                        'Wrong! Inserting at index 0 shifts ALL n existing elements right by 1 slot -> O(n).',
                        'It takes O(log n).',
                        'It overwrites index 0 safely.'
                    ],
                    correct: 1,
                    explanation: 'Prepending to an array requires shifting every existing element one slot right: O(n).'
                },
                {
                    id: 'array_q5', difficulty: 'medium', concept: 'comparison',
                    bossClaimPrefix: 'Index OutOfBounds insists:',
                    prompt: '"Linked Lists have faster random access by index than Arrays!"',
                    options: [
                        'True! Linked lists jump to [i] in O(1).',
                        'Wrong! Arrays have O(1) random access; Linked Lists take O(n) traversal to reach index i.',
                        'Both are O(log n).',
                        'Neither supports access.'
                    ],
                    correct: 1,
                    explanation: 'Array vs Linked List trade-off: Array excels at O(1) indexing; Linked List excels at O(1) splice with a node pointer.'
                },
                {
                    id: 'array_q6', difficulty: 'medium', concept: 'operation',
                    bossClaimPrefix: 'Index OutOfBounds glitches:',
                    prompt: '"Deleting an element from the middle of an array leaves an invisible hole with zero work!"',
                    options: [
                        'True, nothing shifts on delete.',
                        'Wrong! Removing at index k shifts subsequent elements left to keep the array contiguous -> O(n).',
                        'Deleting at index k shrinks memory in O(1).',
                        'Deleting deletes the entire array.'
                    ],
                    correct: 1,
                    explanation: 'To keep elements contiguous without gaps, elements after index k must shift left: O(n).'
                },
                {
                    id: 'array_q7', difficulty: 'medium', concept: 'use-case',
                    bossClaimPrefix: 'Index OutOfBounds mocks:',
                    prompt: '"Lookup tables and 2D pixel grids should use Linked Lists, not Arrays!"',
                    options: [
                        'Correct! Linked lists are best for grids.',
                        'Wrong! Arrays give O(1) lookup by row/col and superior CPU cache locality for matrices & buffers.',
                        'Hash tables cannot store numbers.',
                        'Stacks are best for 2D images.'
                    ],
                    correct: 1,
                    explanation: 'Contiguous arrays maximize cache hits and give instant [row][col] offset calculation.'
                },
                {
                    id: 'array_q8', difficulty: 'easy', concept: 'definition',
                    bossClaimPrefix: 'Index OutOfBounds asks:',
                    prompt: '"Array indices start at 1 in C, Java, Python, and JavaScript!"',
                    options: [
                        'True! All major languages start at 1.',
                        'Wrong! Almost all mainstream languages use 0-based indexing (arr[0] is the first item).',
                        'Arrays start at -1.',
                        'Arrays start at 100.'
                    ],
                    correct: 1,
                    explanation: 'Index 0 means "offset 0 from baseAddress", so arr[0] is the first element.'
                },
                {
                    id: 'array_q9', difficulty: 'hard', concept: 'complexity',
                    bossClaimPrefix: 'Index OutOfBounds calculates:',
                    prompt: '"Appending to the end of a dynamic array is ALWAYS O(n)!"',
                    options: [
                        'True! Every append copies the array.',
                        'Wrong! Appending to the end is O(1) AMORTIZED — it only resizes & copies occasionally when capacity doubles.',
                        'Appending is O(n^2).',
                        'Dynamic arrays can never grow.'
                    ],
                    correct: 1,
                    explanation: 'Doubling capacity on resize spreads O(n) copy cost across n appends, yielding O(1) amortized append.'
                },
                {
                    id: 'array_q10', difficulty: 'hard', concept: 'comparison',
                    bossClaimPrefix: 'Index OutOfBounds sneers:',
                    prompt: '"Arrays waste MORE memory per element on pointers than Linked Lists!"',
                    options: [
                        'True! Every array slot stores a next pointer.',
                        'Wrong! Arrays store raw elements back-to-back with ZERO per-element pointer overhead, unlike Linked Lists.',
                        'They use identical memory.',
                        'Arrays store two pointers per item.'
                    ],
                    correct: 1,
                    explanation: 'Linked lists pay an extra pointer per node; arrays store pure element data contiguously.'
                },
                {
                    id: 'array_q11', difficulty: 'medium', concept: 'complexity',
                    bossClaimPrefix: 'Index OutOfBounds claims:',
                    prompt: '"Searching for an UNSORTED target value inside an array takes O(1) time!"',
                    options: [
                        'Yes, arrays find any value in O(1).',
                        'Wrong! Index access is O(1), but finding an unknown value in an unsorted array requires linear scan O(n).',
                        'Unsorted search takes O(log n).',
                        'Unsorted arrays cannot be searched.'
                    ],
                    correct: 1,
                    explanation: 'Only accessing by known index is O(1); searching by value in unsorted data is O(n).'
                },
                {
                    id: 'array_q12', difficulty: 'hard', concept: 'use-case',
                    bossClaimPrefix: 'Index OutOfBounds argues:',
                    prompt: '"Binary Search works identically on Linked Lists and Arrays!"',
                    options: [
                        'True! Both achieve O(log n) binary search.',
                        'Wrong! Binary search needs O(1) jump to the midpoint arr[mid], which Arrays support and Linked Lists do not!',
                        'Linked lists do binary search faster.',
                        'Binary search does not need midpoints.'
                    ],
                    correct: 1,
                    explanation: 'Finding the middle node in a linked list takes O(n) hops, destroying binary search\'s O(log n) benefit.'
                },
                {
                    id: 'array_q13', difficulty: 'easy', concept: 'operation',
                    bossClaimPrefix: 'Index OutOfBounds states:',
                    prompt: '"Updating arr[3] = 99 requires shifting elements!"',
                    options: [
                        'Yes, modifying any element shifts neighbors.',
                        'Wrong! Overwriting an existing slot arr[3] = 99 only touches index 3 in O(1) time.',
                        'Updating takes O(log n).',
                        'Arrays are always read-only.'
                    ],
                    correct: 1,
                    explanation: 'Reading AND overwriting at an existing index are both O(1).'
                },
                {
                    id: 'array_q14', difficulty: 'hard', concept: 'complexity',
                    bossClaimPrefix: 'Index OutOfBounds says:',
                    prompt: '"An array storing n integers uses O(1) space!"',
                    options: [
                        'Yes, arrays always use constant memory.',
                        'Wrong! Storing n elements requires O(n) space.',
                        'Space is O(log n).',
                        'Space is O(n^2).'
                    ],
                    correct: 1,
                    explanation: 'An array of length n occupies O(n) space proportional to n.'
                },
                {
                    id: 'array_q15', difficulty: 'medium', concept: 'common-bug',
                    bossClaimPrefix: 'Index OutOfBounds cackles:',
                    prompt: '"Static fixed-size arrays automatically expand when you insert past capacity!"',
                    options: [
                        'True! Fixed arrays grow silently.',
                        'Wrong! Static arrays have a fixed capacity — dynamic arrays (like ArrayList/vector) allocate a larger block and copy.',
                        'Static arrays convert into trees.',
                        'Static arrays shrink instead.'
                    ],
                    correct: 1,
                    explanation: 'Fixed-size arrays overflow if full; dynamic arrays handle resizing by allocating a new block (usually 2x).'
                },
                {
                    id: 'array_q16', difficulty: 'hard', concept: 'comparison',
                    bossClaimPrefix: 'Index OutOfBounds boasts:',
                    prompt: '"Linked Lists have better CPU cache performance than Arrays!"',
                    options: [
                        'Yes, scattered pointers are cache-friendly.',
                        'Wrong! Arrays sit in contiguous memory, so CPU prefetchers load adjacent elements into cache together.',
                        'Cache ignores memory layout.',
                        'Both have identical cache behavior.'
                    ],
                    correct: 1,
                    explanation: 'Spatial locality in contiguous arrays makes sequential iteration blazingly fast in real hardware.'
                }
            ]
        },

        // =====================================================
        // CABINET 4: LINKED LIST
        // =====================================================
        'linked-list': {
            id: 'linked-list',
            name: 'Linked List',
            order: 4,
            difficulty: 'Medium',
            color: '#22f3d2',
            mechanic: 'linked-list-train',
            bossName: 'NullPointer',
            bossSprite: 'boss_linked_list',

            conceptCard: {
                definition: 'Nodes scattered in memory, each holding data + a pointer (next) to the next node',
                example: 'Train cars coupled by hooks: unhook & re-hook anywhere without moving the whole train',
                timeComplexity: 'O(1) insert/delete at known node; O(n) access/search',
                spaceComplexity: 'O(n) + pointer overhead',
                comparedTo: 'Array (Linked List: fast splice, slow index access)',
                useCase: 'Implementing stacks/queues, LRU caches, frequent middle insert/delete'
            },

            briefing: {
                title: 'THE LINKED LIST',
                subtitle: 'Nodes Connected by Pointers',
                script: [
                    { speaker: 'PIXEL', text: 'Next up: the LINKED LIST! Haunted by NullPointer — a phantom born when someone follows a broken link.' },
                    { speaker: 'PIXEL', text: 'Unlike arrays, Linked List nodes can live ANYWHERE in memory! Each node stores a value plus a NEXT pointer.' },
                    { speaker: 'PIXEL', text: 'To splice "X" after "A", we just rewire two arrows: X.next = A.next, then A.next = X. Zero shifting — O(1)!' },
                    { speaker: 'PIXEL', text: 'The trade-off? Want the 4th node? No arr[3] shortcut! You must hop HEAD -> A -> X -> B -> C -> O(n)!' },
                    { speaker: 'PIXEL', text: 'And the last node ALWAYS points to NULL. Never dereference NULL, or NullPointer crashes your code!' },
                    { speaker: 'PIXEL', text: 'Time to build! Use ←/→ to move PTR, ↑ to Prepend at HEAD, [SPACE] to Splice, ↓ to Unlink!' }
                ]
            },

            drill: {
                instructions: 'Move PTR with ← / →.\n↑ PREPEND at HEAD, [SPACE] SPLICE after PTR, ↓ UNLINK node.\nPractice pointer manipulation safely!',
                requiredReps: 4,
                operations: [
                    { type: 'prepend', value: 'Z', prompt: 'O(1) PREPEND: Press ↑ to attach "Z" at HEAD' },
                    { type: 'splice', after: 'B', value: 'X', prompt: 'Move PTR to "B" (→), then press [SPACE] SPLICE "X"' },
                    { type: 'unlink', target: 'X', prompt: 'Move PTR to "X" (→), then press ↓ UNLINK "X"' },
                    { type: 'prepend', value: 'K', prompt: 'O(1) PREPEND: Press ↑ to attach "K" at HEAD' },
                    { type: 'unlink', target: 'C', prompt: 'Move PTR to "C", then press ↓ UNLINK "C"' }
                ]
            },

            challenge: {
                type: 'train',
                timeLimit: 65,
                scoreThreshold: 100,
                description: 'Couple and uncouple train cars! Prepend at HEAD, splice behind nodes, and never dereference NULL!'
            },

            mcqBank: [
                {
                    id: 'll_q1', difficulty: 'easy', concept: 'definition',
                    bossClaimPrefix: 'NullPointer hisses:',
                    prompt: '"Every node in a Linked List must sit side-by-side in contiguous RAM!"',
                    options: [
                        'Wrong! Nodes can sit anywhere in memory because NEXT pointers chain them together.',
                        'Correct! Linked lists are always contiguous.',
                        'Nodes are indexed 0..n-1 like arrays.',
                        'Linked lists store no pointers.'
                    ],
                    correct: 0,
                    explanation: 'Pointers connect arbitrary heap locations, eliminating contiguous reallocation.'
                },
                {
                    id: 'll_q2', difficulty: 'easy', concept: 'definition',
                    bossClaimPrefix: 'NullPointer whispers:',
                    prompt: '"The final node in a standard singly linked list points back to HEAD!"',
                    options: [
                        'Yes, all singly linked lists loop forever.',
                        'Wrong! In a standard singly linked list, the tail node\'s next pointer is NULL (empty).',
                        'It points to index 0.',
                        'It points to itself.'
                    ],
                    correct: 1,
                    explanation: 'NULL marks the end of traversal in a standard linked list (a loop would be a circular list).'
                },
                {
                    id: 'll_q3', difficulty: 'easy', concept: 'complexity',
                    bossClaimPrefix: 'NullPointer boasts:',
                    prompt: '"Reading the 1000th node in a Linked List takes O(1) time via list[999]!"',
                    options: [
                        'Correct! Linked lists have O(1) indexing.',
                        'Wrong! Linked Lists lack random access — reaching node k requires O(n) pointer hopping from HEAD.',
                        'It takes O(log n).',
                        'It takes O(1) with a tail pointer.'
                    ],
                    correct: 1,
                    explanation: 'Only arrays offer O(1) random indexing; linked lists must traverse node by node in O(n).'
                },
                {
                    id: 'll_q4', difficulty: 'medium', concept: 'operation',
                    bossClaimPrefix: 'NullPointer schemes:',
                    prompt: '"When inserting node X after node A, do `A.next = X` FIRST, then `X.next = A.next`!"',
                    options: [
                        'Yes, order does not matter.',
                        'Wrong! Setting A.next = X first loses the rest of the list! Set X.next = A.next FIRST, then A.next = X.',
                        'Just set X.next = null.',
                        'Delete A first.'
                    ],
                    correct: 1,
                    explanation: 'Always save the link to the rest of the chain (X.next = A.next) before overwriting A.next!'
                },
                {
                    id: 'll_q5', difficulty: 'medium', concept: 'complexity',
                    bossClaimPrefix: 'NullPointer argues:',
                    prompt: '"Prepending a new node at HEAD takes O(n) time!"',
                    options: [
                        'True! All nodes must shift right.',
                        'Wrong! Prepending at HEAD is O(1): newNode.next = head; head = newNode.',
                        'Prepending takes O(log n).',
                        'You cannot add at HEAD.'
                    ],
                    correct: 1,
                    explanation: 'No elements shift in a linked list — updating two references takes O(1).'
                },
                {
                    id: 'll_q6', difficulty: 'medium', concept: 'comparison',
                    bossClaimPrefix: 'NullPointer insists:',
                    prompt: '"Linked Lists have ZERO memory overhead compared to Arrays!"',
                    options: [
                        'True! Nodes store only data.',
                        'Wrong! Every node stores at least one pointer (next, plus prev in doubly linked lists), using extra memory.',
                        'Arrays store more pointers.',
                        'Linked lists use O(1) total memory.'
                    ],
                    correct: 1,
                    explanation: 'Each node pays extra bytes for its pointer reference(s).'
                },
                {
                    id: 'll_q7', difficulty: 'medium', concept: 'definition',
                    bossClaimPrefix: 'NullPointer asks:',
                    prompt: '"A Doubly Linked List node only has a NEXT pointer — never a PREV pointer!"',
                    options: [
                        'True! Both singly and doubly only have next.',
                        'Wrong! Doubly Linked List nodes store BOTH `prev` and `next` pointers for 2-way traversal & O(1) deletion.',
                        'Doubly linked lists have 2 values instead.',
                        'Doubly linked lists cannot have a head.'
                    ],
                    correct: 1,
                    explanation: 'Having `prev` lets you walk backward and unlink a known node directly in O(1) without searching for its predecessor.'
                },
                {
                    id: 'll_q8', difficulty: 'hard', concept: 'common-bug',
                    bossClaimPrefix: 'NullPointer giggles:',
                    prompt: '"Accessing `node.next.val` when `node.next` is NULL is completely safe!"',
                    options: [
                        'Yes, it returns 0 cleanly.',
                        'Wrong! Dereferencing NULL causes a NullPointer / TypeError crash — always check `node.next !== null` first!',
                        'It jumps back to HEAD.',
                        'NULL has a .val field.'
                    ],
                    correct: 1,
                    explanation: 'Guarding against NULL before reading `.next` or `.val` prevents the classic NullPointer crash.'
                },
                {
                    id: 'll_q9', difficulty: 'medium', concept: 'use-case',
                    bossClaimPrefix: 'NullPointer scoffs:',
                    prompt: '"Linked Lists are NEVER used to build Stacks or Queues!"',
                    options: [
                        'True! Stacks and queues require arrays.',
                        'Wrong! Linked Lists easily implement O(1) Stacks (push/pop at head) and Queues (head+tail pointers).',
                        'Only hash tables build queues.',
                        'Linked lists can only build trees.'
                    ],
                    correct: 1,
                    explanation: 'A singly linked list gives O(1) stack operations at HEAD, and with a TAIL pointer gives O(1) queue operations!'
                },
                {
                    id: 'll_q10', difficulty: 'hard', concept: 'use-case',
                    bossClaimPrefix: 'NullPointer challenges:',
                    prompt: '"An LRU Cache moves accessed items to the front in O(1) using an Array!"',
                    options: [
                        'Yes, arrays move middle items in O(1).',
                        'Wrong! LRU Caches combine a Hash Map + Doubly Linked List so promoting/evicting any node is O(1)!',
                        'LRU Caches use a single stack.',
                        'LRU Caches sort on every access.'
                    ],
                    correct: 1,
                    explanation: 'Hash Map gives O(1) node lookup; Doubly Linked List gives O(1) unlink and move-to-front.'
                },
                {
                    id: 'll_q11', difficulty: 'hard', concept: 'complexity',
                    bossClaimPrefix: 'NullPointer calculates:',
                    prompt: '"Deleting a given node in a SINGLY linked list when you ONLY have a pointer to the node before it takes O(n)!"',
                    options: [
                        'True! Even with prev, deletion is O(n).',
                        'Wrong! If you already hold `prev`, `prev.next = prev.next.next` deletes in O(1)!',
                        'It takes O(log n).',
                        'Singly linked lists cannot delete nodes.'
                    ],
                    correct: 1,
                    explanation: 'Once you have the predecessor node, rewiring one `.next` pointer is O(1). Searching for it from HEAD is O(n).'
                },
                {
                    id: 'll_q12', difficulty: 'easy', concept: 'operation',
                    bossClaimPrefix: 'NullPointer says:',
                    prompt: '"HEAD is a pointer that tracks the very LAST node of a linked list!"',
                    options: [
                        'True! Head is at the end.',
                        'Wrong! HEAD points to the FIRST node; TAIL (if maintained) points to the LAST node.',
                        'Head points to the middle.',
                        'Head is always null.'
                    ],
                    correct: 1,
                    explanation: 'HEAD is the entry point (first node) of the list.'
                },
                {
                    id: 'll_q13', difficulty: 'hard', concept: 'common-bug',
                    bossClaimPrefix: 'NullPointer laughs:',
                    prompt: '"If two nodes point to each other in a cycle, a `while (cur !== null)` loop still terminates!"',
                    options: [
                        'Yes, it stops after 10 steps.',
                        'Wrong! A cycle means `cur` never becomes NULL -> infinite loop! Use Tortoise & Hare or a visited set to detect cycles.',
                        'Cycles auto-break in memory.',
                        'Linked lists cannot form cycles.'
                    ],
                    correct: 1,
                    explanation: 'Floyd\'s slow/fast (tortoise & hare) pointers detect linked-list cycles in O(1) extra space.'
                },
                {
                    id: 'll_q14', difficulty: 'medium', concept: 'comparison',
                    bossClaimPrefix: 'NullPointer claims:',
                    prompt: '"Choose a Linked List over an Array whenever you mostly do random indexing arr[i]!"',
                    options: [
                        'Correct! Linked lists win at indexing.',
                        'Wrong! Choose an Array for O(1) indexing; choose a Linked List when frequent O(1) head/known-node splices dominate.',
                        'They tie at random indexing.',
                        'Neither can store numbers.'
                    ],
                    correct: 1,
                    explanation: 'Match structure to workload: Array = fast indexing; Linked List = fast splicing without resizing.'
                },
                {
                    id: 'll_q15', difficulty: 'hard', concept: 'complexity',
                    bossClaimPrefix: 'NullPointer asks:',
                    prompt: '"Appending at the end of a singly linked list WITHOUT a tail pointer takes O(1)!"',
                    options: [
                        'Yes, always O(1).',
                        'Wrong! Without a tail pointer, you must walk all n nodes from HEAD to find the end -> O(n).',
                        'It takes O(log n).',
                        'You cannot append without a tail pointer.'
                    ],
                    correct: 1,
                    explanation: 'Maintaining a `tail` pointer turns O(n) tail append into O(1)!'
                },
                {
                    id: 'll_q16', difficulty: 'easy', concept: 'complexity',
                    bossClaimPrefix: 'NullPointer states:',
                    prompt: '"A Linked List with n nodes uses O(1) total space!"',
                    options: [
                        'Yes, only one head pointer.',
                        'Wrong! Storing n nodes takes O(n) total memory.',
                        'It takes O(n^2) space.',
                        'It takes O(log n) space.'
                    ],
                    correct: 1,
                    explanation: 'Each of the n nodes occupies memory, so space complexity is O(n).'
                }
            ]
        },

        // =====================================================
        // MIDPOINT CHECKPOINT: CORRUPTED PIXEL (MIXED 1-4)
        // =====================================================
        'midpoint': {
            id: 'midpoint',
            name: 'Midpoint',
            order: 5,
            isBossCheckpoint: true,
            difficulty: 'Integrative',
            color: '#e879f9',
            mechanic: 'midpoint-mix',
            bossName: 'Corrupted PIXEL',
            bossSprite: 'boss_pixel_corrupted',

            conceptCard: {
                definition: 'Choosing among Stack (LIFO), Queue (FIFO), Array (O(1) index), and Linked List (O(1) splice)',
                example: 'Matching each engineering problem to the structure whose trade-offs fit best',
                timeComplexity: 'O(1) top/ends/index/splice vs O(n) scan/shift',
                spaceComplexity: 'O(n) across linear structures',
                comparedTo: 'Picking blindly vs justifying with Big-O trade-offs',
                useCase: 'System routing: Undo=Stack, Jobs=Queue, Grids=Array, Splice=Linked List'
            },

            briefing: {
                title: 'MIDPOINT CHECKPOINT',
                subtitle: 'NULL Has Corrupted PIXEL!',
                script: [
                    { speaker: 'PIXEL', text: 'G-g-glitch!! Rookie... NULL hijacked my CRT circuits halfway through the arcade!' },
                    { speaker: 'PIXEL', text: 'To purge the corruption, prove you didn\'t just memorize — show you can CHOOSE between Stack, Queue, Array, and Linked List!' },
                    { speaker: 'PIXEL', text: 'Need LIFO (newest out first, undo, DFS)? Pick STACK! Need FIFO (oldest out first, BFS)? Pick QUEUE!' },
                    { speaker: 'PIXEL', text: 'Need O(1) index[i] lookup & cache speed? Pick ARRAY! Need O(1) pointer splice without shifting? Pick LINKED LIST!' },
                    { speaker: 'PIXEL', text: 'Drill the 4-way matcher, survive the System Router, and reboot me back to normal!' }
                ]
            },

            drill: {
                instructions: 'Read each real-world scenario carefully.\nPick [1] STACK, [2] QUEUE, [3] ARRAY, or [4] LINKED LIST!\nProve you know WHY each structure fits.',
                requiredReps: 4,
                operations: [
                    { scenario: 'Build an Undo/Redo history for a pixel-art editor.', prompt: 'Select best structure for Undo/Redo', expected: 'stack', reason: 'Undo pops the MOST RECENT action first (LIFO)!', hint: 'Last action done is first undone.' },
                    { scenario: 'Store a 1920x1080 pixel buffer with instant [x][y] reads.', prompt: 'Select best structure for instant [x][y] lookup', expected: 'array', reason: 'Contiguous memory gives O(1) random index access & cache speed!', hint: 'Needs O(1) indexing.' },
                    { scenario: 'Fairly schedule incoming print jobs in arrival order.', prompt: 'Select best structure for fair arrival order', expected: 'queue', reason: 'First job sent prints first (FIFO)!', hint: 'First In, First Out.' },
                    { scenario: 'Splice music tracks in the middle given a node pointer with zero shifting.', prompt: 'Select best structure for O(1) middle splice', expected: 'linked-list', reason: 'Rewiring .next/.prev pointers takes O(1) without shifting!', hint: 'Avoid O(n) shifting using pointers.' }
                ]
            },

            challenge: {
                type: 'midpoint',
                timeLimit: 55,
                scoreThreshold: 120,
                description: 'Route incoming system requests to the right linear data structure before NULL scrambles them!'
            },

            mcqBank: [
                {
                    id: 'mid_q1', difficulty: 'easy', concept: 'comparison',
                    bossClaimPrefix: 'Corrupted PIXEL glitches:',
                    prompt: '"You need a browser BACK button — a FIFO Queue is better than a Stack!"',
                    options: [
                        'Wrong! Back pops the MOST RECENT page visited -> use a LIFO Stack.',
                        'Yes! Queues are great for Back.',
                        'Use a fixed array without indices.',
                        'Use nothing.'
                    ],
                    correct: 0,
                    explanation: 'Visiting pages pushes them; clicking Back pops the newest one (LIFO).'
                },
                {
                    id: 'mid_q2', difficulty: 'easy', concept: 'comparison',
                    bossClaimPrefix: 'Corrupted PIXEL warns:',
                    prompt: '"To serve web server requests fairly in arrival order, use a LIFO Stack!"',
                    options: [
                        'True! Serve newest users first.',
                        'Wrong! Use a FIFO Queue so early requests aren\'t starved.',
                        'Use an unsorted array scan.',
                        'Use a linked list without head/tail.'
                    ],
                    correct: 1,
                    explanation: 'FIFO Queues ensure fairness by serving oldest arrivals first.'
                },
                {
                    id: 'mid_q3', difficulty: 'medium', concept: 'complexity',
                    bossClaimPrefix: 'Corrupted PIXEL asks:',
                    prompt: '"Which structure gives O(1) lookup of the 500th element WITHOUT walking 0..499?"',
                    options: [
                        'Singly Linked List',
                        'Stack',
                        'Array — direct offset base + 500 * size in O(1)!',
                        'Queue'
                    ],
                    correct: 2,
                    explanation: 'Contiguous Arrays uniquely provide O(1) random index access among these four.'
                },
                {
                    id: 'mid_q4', difficulty: 'medium', concept: 'comparison',
                    bossClaimPrefix: 'Corrupted PIXEL claims:',
                    prompt: '"Inserting at the FRONT (index 0) is faster in an Array than in a Linked List!"',
                    options: [
                        'True! Arrays prepend in O(1).',
                        'Wrong! Array prepend shifts n elements O(n); Linked List prepend updates HEAD in O(1)!',
                        'Both take O(log n).',
                        'Neither supports prepend.'
                    ],
                    correct: 1,
                    explanation: 'Linked Lists excel at O(1) front insertion; Arrays must shift every item right.'
                },
                {
                    id: 'mid_q5', difficulty: 'medium', concept: 'use-case',
                    bossClaimPrefix: 'Corrupted PIXEL tests:',
                    prompt: '"BFS explores graphs level-by-level using a Stack, while DFS uses a Queue!"',
                    options: [
                        'Correct! BFS=Stack, DFS=Queue.',
                        'Wrong! BFS uses a QUEUE (FIFO) and DFS uses a STACK (LIFO / recursion).',
                        'Both use arrays only.',
                        'Neither uses queues or stacks.'
                    ],
                    correct: 1,
                    explanation: 'Remember: BFS = Queue (breadth/levels), DFS = Stack (depth/backtracking).'
                },
                {
                    id: 'mid_q6', difficulty: 'hard', concept: 'complexity',
                    bossClaimPrefix: 'Corrupted PIXEL calculates:',
                    prompt: '"Binary search runs in O(log n) on a sorted Linked List!"',
                    options: [
                        'Yes, binary search is always O(log n).',
                        'Wrong! You cannot jump to the middle node in O(1) on a Linked List — you need a sorted Array!',
                        'Linked lists beat arrays at binary search.',
                        'Arrays cannot be sorted.'
                    ],
                    correct: 1,
                    explanation: 'Binary search requires O(1) midpoint indexing, which arrays provide and linked lists lack.'
                },
                {
                    id: 'mid_q7', difficulty: 'hard', concept: 'common-bug',
                    bossClaimPrefix: 'Corrupted PIXEL whispers:',
                    prompt: '"Stack Underflow, Queue Underflow, IndexOutOfBounds, and NullPointer are all harmless!"',
                    options: [
                        'Yes, modern CPUs ignore them.',
                        'Wrong! All four are real boundary bugs — check isEmpty(), bounds 0..len-1, and non-null pointers!',
                        'Only IndexOutOfBounds crashes.',
                        'Only NullPointer happens in real code.'
                    ],
                    correct: 1,
                    explanation: 'Boundary checks (empty, bounds, null) prevent the most common linear-structure bugs.'
                },
                {
                    id: 'mid_q8', difficulty: 'medium', concept: 'use-case',
                    bossClaimPrefix: 'Corrupted PIXEL challenges:',
                    prompt: '"You want to validate nested HTML tags `<div><p></p></div>` — pick a Queue!"',
                    options: [
                        'Yes, queues match nested tags.',
                        'Wrong! Nested tags close in reverse order of opening -> use a LIFO Stack!',
                        'Use a circular array.',
                        'Use two linked lists.'
                    ],
                    correct: 1,
                    explanation: 'Innermost tag opens last and must close first (LIFO -> Stack).'
                },
                {
                    id: 'mid_q9', difficulty: 'hard', concept: 'comparison',
                    bossClaimPrefix: 'Corrupted PIXEL boasts:',
                    prompt: '"A Circular Array Queue still shifts all elements on every dequeue!"',
                    options: [
                        'True! Arrays must always shift.',
                        'Wrong! Moving `head = (head + 1) % cap` makes circular array dequeue O(1) with zero shifting!',
                        'Circular arrays are O(n^2).',
                        'Circular arrays can only hold 1 item.'
                    ],
                    correct: 1,
                    explanation: 'Modulo index wrap-around gives O(1) enqueue & dequeue inside a fixed contiguous buffer.'
                },
                {
                    id: 'mid_q10', difficulty: 'easy', concept: 'operation',
                    bossClaimPrefix: 'Corrupted PIXEL asks:',
                    prompt: '"Both Stack PEEK and Queue FRONT remove the inspected element!"',
                    options: [
                        'True! Peek always deletes.',
                        'Wrong! Both PEEK/FRONT read the element WITHOUT removing it, in O(1).',
                        'Only Queue front removes.',
                        'Peek takes O(n).'
                    ],
                    correct: 1,
                    explanation: 'Peeking is read-only O(1) inspection.'
                },
                {
                    id: 'mid_q11', difficulty: 'medium', concept: 'complexity',
                    bossClaimPrefix: 'Corrupted PIXEL insists:',
                    prompt: '"Appending to the end of a dynamic array is O(n) every single time!"',
                    options: [
                        'True, every push copies everything.',
                        'Wrong! Geometric resizing (doubling capacity) gives O(1) AMORTIZED append.',
                        'Dynamic arrays never copy.',
                        'Linked lists copy on append.'
                    ],
                    correct: 1,
                    explanation: 'Doubling capacity makes occasional copies rare enough that average append is O(1).'
                },
                {
                    id: 'mid_q12', difficulty: 'hard', concept: 'operation',
                    bossClaimPrefix: 'Corrupted PIXEL tempts:',
                    prompt: '"To unlink node B in `A -> B -> C`, set `A.next = C` BEFORE or AFTER freeing B — wait, what if you lose C?"',
                    options: [
                        'Set A.next = null first.',
                        'Point A.next = B.next (which is C) cleanly BEFORE dropping B so C is never lost!',
                        'Delete A instead.',
                        'Shift C left.'
                    ],
                    correct: 1,
                    explanation: 'Always bridge `prev.next = target.next` before discarding `target`.'
                },
                {
                    id: 'mid_q13', difficulty: 'easy', concept: 'definition',
                    bossClaimPrefix: 'Corrupted PIXEL states:',
                    prompt: '"LIFO = Queue and FIFO = Stack!"',
                    options: [
                        'Yes, exactly!',
                        'Wrong! Stack = LIFO (Last In First Out), Queue = FIFO (First In First Out).',
                        'Both are FIFO.',
                        'Both are LIFO.'
                    ],
                    correct: 1,
                    explanation: 'Never swap them: Stack is LIFO; Queue is FIFO.'
                },
                {
                    id: 'mid_q14', difficulty: 'hard', concept: 'comparison',
                    bossClaimPrefix: 'Corrupted PIXEL says:',
                    prompt: '"For iterating sequentially over 1 million numbers, Linked Lists beat Arrays in hardware speed!"',
                    options: [
                        'Yes, pointers are faster than contiguous RAM.',
                        'Wrong! Arrays win big thanks to contiguous memory and CPU cache prefetching!',
                        'They have identical cache behavior.',
                        'Arrays cannot hold 1 million numbers.'
                    ],
                    correct: 1,
                    explanation: 'Cache locality makes contiguous arrays dramatically faster to scan than pointer chasing.'
                },
                {
                    id: 'mid_q15', difficulty: 'medium', concept: 'use-case',
                    bossClaimPrefix: 'Corrupted PIXEL asks:',
                    prompt: '"Which pair of structures has O(1) push/pop AND O(1) enqueue/dequeue using head+tail pointers?"',
                    options: [
                        'A singly linked list with head + tail pointers (or doubly linked list)!',
                        'An unsorted matrix.',
                        'A naive single-pointer array without tail index.',
                        'None exist.'
                    ],
                    correct: 0,
                    explanation: 'Head + tail pointers support O(1) add/remove for stacks and queues cleanly.'
                }
            ]
        }
    },

    getCabinet(id) {
        return this.cabinets[id] || null;
    },

    getCabinetOrder() {
        return Object.values(this.cabinets)
            .sort((a, b) => a.order - b.order)
            .map(c => c.id);
    },

    // Draw questions weighted by spaced-repetition mistakes and escalated by difficulty
    getBossQuestions(cabinetId, count = 6) {
        const cabinet = this.cabinets[cabinetId];
        if (!cabinet) return [];

        const wrongAnswers = (typeof GameState !== 'undefined' && GameState.wrongAnswers) || {};
        const questions = cabinet.mcqBank.map(q => ({
            ...q,
            weight: 1 + (wrongAnswers[q.id] || 0) * 3
        }));

        const easy = questions.filter(q => q.difficulty === 'easy');
        const medium = questions.filter(q => q.difficulty === 'medium');
        const hard = questions.filter(q => q.difficulty === 'hard');

        const selected = [];
        const tierSchedule = [easy, easy, medium, medium, hard, hard, hard, medium, hard, easy];

        const pickWeighted = (pool) => {
            const totalWeight = pool.reduce((s, q) => s + q.weight, 0);
            let r = Math.random() * totalWeight;
            for (const q of pool) {
                r -= q.weight;
                if (r <= 0) return q;
            }
            return pool[0];
        };

        for (let i = 0; i < count; i++) {
            const tierPool = (tierSchedule[i % tierSchedule.length] || questions)
                .filter(q => !selected.some(s => s.id === q.id));
            const fallbackPool = questions.filter(q => !selected.some(s => s.id === q.id));
            const pool = tierPool.length > 0 ? tierPool : fallbackPool;
            if (pool.length === 0) break;
            selected.push(pickWeighted(pool));
        }

        return selected;
    }
};

