// ============================================================
// content-bank-extra.js — ContentBank Cabinets 5–8 + Finale
// Hash Table, BST, Heap / Priority Queue, Graph (BFS/DFS), NULL Finale
// ============================================================

Object.assign(ContentBank.cabinets, {
    // =====================================================
    // CABINET 5: HASH TABLE
    // =====================================================
    'hash-table': {
        id: 'hash-table',
        name: 'Hash Table',
        order: 6,
        difficulty: 'Medium',
        color: '#fb923c',
        mechanic: 'hash-lockers',
        bossName: 'Collision Golem',
        bossSprite: 'boss_hash',

        conceptCard: {
            definition: 'Key-to-value map using a hash function to compute bucket index directly',
            example: 'Gym lockers assigned by hash(name) % lockers — walk straight to your locker!',
            timeComplexity: 'O(1) avg insert/search/delete; O(n) worst (collisions)',
            spaceComplexity: 'O(n)',
            comparedTo: 'BST (Hash: faster avg O(1), no sorted order)',
            useCase: 'Caches, dictionaries/maps, de-duplication, password lookup'
        },

        briefing: {
            title: 'THE HASH TABLE',
            subtitle: 'O(1) Lookups via Hash Functions & Chaining',
            script: [
                { speaker: 'PIXEL', text: 'Welcome to the HASH TABLE cabinet! Collision Golem has jammed every locker room in BYTE & BOLT.' },
                { speaker: 'PIXEL', text: 'Instead of searching one by one, a Hash Function turns a key (like "B") into a bucket number: ASCII % 5!' },
                { speaker: 'PIXEL', text: 'Key "B" has ASCII 66. 66 % 5 = 1! We jump straight to Locker [1] in O(1) constant time.' },
                { speaker: 'PIXEL', text: 'Uh oh — "G" is ASCII 71. 71 % 5 = 1 too! Two keys hit the same locker: a COLLISION!' },
                { speaker: 'PIXEL', text: 'We solve it with SEPARATE CHAINING: Locker [1] holds a mini linked list ["B"] -> ["G"]!' },
                { speaker: 'PIXEL', text: 'Let\'s drill! Compute ASCII % 5, pick the matching locker with ↑/↓ (or click), and press [SPACE]!' }
            ]
        },

        drill: {
            instructions: 'Check the incoming key\'s ASCII % 5 value.\nSelect the matching Locker [0..4] with ↑/↓ or click.\nPress [SPACE] to STORE or CHAIN on collision!',
            requiredReps: 4,
            operations: [
                { type: 'store', value: 'A', prompt: 'Hash "A" (65 % 5 = 0) -> Store in Locker [0]' },
                { type: 'store', value: 'B', prompt: 'Hash "B" (66 % 5 = 1) -> Store in Locker [1]' },
                { type: 'store', value: 'F', prompt: 'Hash "F" (70 % 5 = 0) -> COLLISION! Chain into Locker [0]' },
                { type: 'store', value: 'C', prompt: 'Hash "C" (67 % 5 = 2) -> Store in Locker [2]' },
                { type: 'store', value: 'G', prompt: 'Hash "G" (71 % 5 = 1) -> COLLISION! Chain into Locker [1]' }
            ]
        },

        challenge: {
            type: 'lockers',
            timeLimit: 65,
            scoreThreshold: 100,
            description: 'Assign arriving bags to lockers using ASCII % 5 and resolve collisions cleanly with separate chaining!'
        },

        mcqBank: [
            {
                id: 'hash_q1', difficulty: 'easy', concept: 'definition',
                bossClaimPrefix: 'Collision Golem roars:',
                prompt: '"A Hash Function turns keys into random different numbers every time you call it!"',
                options: [
                    'Wrong! A hash function MUST be deterministic — the same key always hashes to the exact same bucket.',
                    'True! Random hashes prevent collisions.',
                    'Hash functions only return 0.',
                    'Hash functions sort keys.'
                ],
                correct: 0,
                explanation: 'If hash("CAT") returned different buckets each call, you could never find stored values again!'
            },
            {
                id: 'hash_q2', difficulty: 'easy', concept: 'complexity',
                bossClaimPrefix: 'Collision Golem boasts:',
                prompt: '"Hash Table average insert, search, and delete take O(log n) time!"',
                options: [
                    'Correct! Always O(log n).',
                    'Wrong! Average insert, search, and delete are O(1) constant time!',
                    'They take O(n^2).',
                    'Delete takes O(n) always.'
                ],
                correct: 1,
                explanation: 'With a good hash function and low load factor, Hash Tables average O(1) for insert, search, and delete.'
            },
            {
                id: 'hash_q3', difficulty: 'easy', concept: 'operation',
                bossClaimPrefix: 'Collision Golem smashes:',
                prompt: '"When two keys hash to the same bucket, the new key simply destroys the old one!"',
                options: [
                    'Yes, collisions always delete old data.',
                    'Wrong! Collisions are resolved via Separate Chaining (linked list per bucket) or Open Addressing (probing).',
                    'Collisions are impossible.',
                    'The CPU halts.'
                ],
                correct: 1,
                explanation: 'Separate Chaining stores colliding entries in a bucket chain; Open Addressing probes for another free slot.'
            },
            {
                id: 'hash_q4', difficulty: 'medium', concept: 'complexity',
                bossClaimPrefix: 'Collision Golem cackles:',
                prompt: '"Even if every key collides into Bucket 0, lookup is STILL O(1)!"',
                options: [
                    'True! Hash lookups never degrade.',
                    'Wrong! If all n keys collide into one chain, searching that chain degrades to O(n) worst-case!',
                    'It degrades to O(log n).',
                    'It becomes O(n^2).'
                ],
                correct: 1,
                explanation: 'Hash Tables are O(1) average, but O(n) worst-case if a bad hash function piles everything in one bucket.'
            },
            {
                id: 'hash_q5', difficulty: 'medium', concept: 'comparison',
                bossClaimPrefix: 'Collision Golem insists:',
                prompt: '"Hash Tables keep keys automatically sorted for fast range queries!"',
                options: [
                    'Correct! Hash buckets are sorted.',
                    'Wrong! Hash Tables are UNORDERED — use a Binary Search Tree (BST) when you need sorted keys or range queries.',
                    'Hash tables only store sorted numbers.',
                    'BSTs cannot sort data.'
                ],
                correct: 1,
                explanation: 'Hash Table vs BST: Hash wins average lookup O(1) vs O(log n), but BST preserves sorted order.'
            },
            {
                id: 'hash_q6', difficulty: 'medium', concept: 'use-case',
                bossClaimPrefix: 'Collision Golem scoffs:',
                prompt: '"Finding duplicate items in a list is fastest using nested loops O(n^2)!"',
                options: [
                    'True, nested loops are best.',
                    'Wrong! Tracking seen elements in a Hash Set finds duplicates in O(n) total time!',
                    'Use a Stack for O(1) deduplication.',
                    'Use Bubble Sort.'
                ],
                correct: 1,
                explanation: 'Each membership check and insert in a Hash Set averages O(1), making deduplication O(n).'
            },
            {
                id: 'hash_q7', difficulty: 'medium', concept: 'operation',
                bossClaimPrefix: 'Collision Golem asks:',
                prompt: '"Load factor = (number of items) / (number of buckets) — higher load factor means FEWER collisions!"',
                options: [
                    'Yes! Packed tables collide less.',
                    'Wrong! Higher load factor means MORE collisions — once load factor passes ~0.75, we rehash into a larger table!',
                    'Load factor is always 1.',
                    'Rehashing shrinks the table.'
                ],
                correct: 1,
                explanation: 'When buckets get too full (high load factor), rehashing doubles capacity and redistributes keys.'
            },
            {
                id: 'hash_q8', difficulty: 'hard', concept: 'common-bug',
                bossClaimPrefix: 'Collision Golem whispers:',
                prompt: '"If you mutate an object\'s key fields AFTER inserting it into a Hash Map, lookup still finds it!"',
                options: [
                    'Yes, the bucket moves automatically.',
                    'Wrong! Mutating a key changes its hash code, stranding the old entry in the wrong bucket!',
                    'Objects cannot be keys.',
                    'Hash maps scan all buckets on lookup.'
                ],
                correct: 1,
                explanation: 'Always use immutable keys (like strings/numbers) in hash maps so their hash bucket never shifts.'
            },
            {
                id: 'hash_q9', difficulty: 'hard', concept: 'operation',
                bossClaimPrefix: 'Collision Golem claims:',
                prompt: '"Open Addressing puts colliding items inside a linked list attached to the bucket!"',
                options: [
                    'True! That\'s open addressing.',
                    'Wrong! Linked lists per bucket is SEPARATE CHAINING; Open Addressing probes for another empty slot inside the array itself.',
                    'Open addressing rejects collisions.',
                    'Open addressing uses a BST.'
                ],
                correct: 1,
                explanation: 'Linear/quadratic probing and double hashing are Open Addressing techniques; bucket lists are Separate Chaining.'
            },
            {
                id: 'hash_q10', difficulty: 'hard', concept: 'complexity',
                bossClaimPrefix: 'Collision Golem asks:',
                prompt: '"Rehashing a table with n items takes O(1) time!"',
                options: [
                    'True! Just change the array length.',
                    'Wrong! Rehashing allocates a larger bucket array and re-computes `hash(key) % newSize` for all n items -> O(n).',
                    'Rehashing takes O(log n).',
                    'Rehashing doesn\'t touch existing items.'
                ],
                correct: 1,
                explanation: 'Individual rehash costs O(n), though doubling capacity keeps average insert O(1) amortized.'
            },
            {
                id: 'hash_q11', difficulty: 'easy', concept: 'use-case',
                bossClaimPrefix: 'Collision Golem sneers:',
                prompt: '"Dictionaries, JSON objects, and memoization caches rarely use Hash Tables!"',
                options: [
                    'True, they use linked lists.',
                    'Wrong! Dictionaries, objects/maps, and caches rely heavily on Hash Tables for O(1) key->value access.',
                    'Caches use Bubble Sort.',
                    'Dictionaries use Stacks.'
                ],
                correct: 1,
                explanation: 'JS Objects/Maps, Python dicts, and Redis caches are powered by hashing.'
            },
            {
                id: 'hash_q12', difficulty: 'medium', concept: 'definition',
                bossClaimPrefix: 'Collision Golem challenges:',
                prompt: '"Modulo `% capacity` ensures a hash code fits within `[0 .. capacity - 1]`!"',
                options: [
                    'Wrong! Modulo makes numbers bigger.',
                    'True! `abs(hash) % bucketCount` maps large hash numbers neatly into valid bucket indices.',
                    'Modulo sorts strings.',
                    'Modulo prevents all collisions.'
                ],
                correct: 1,
                explanation: 'The modulo operator wraps any integer hash cleanly into [0 .. bucketCount - 1].'
            },
            {
                id: 'hash_q13', difficulty: 'hard', concept: 'comparison',
                bossClaimPrefix: 'Collision Golem boasts:',
                prompt: '"Finding the minimum key in a Hash Table takes O(1) time!"',
                options: [
                    'Yes, minimum is always at bucket 0.',
                    'Wrong! Hash tables have no ordering — finding min/max takes O(n) scan (unlike O(1) in a Min-Heap or O(log n) in a BST)!',
                    'It takes O(log n).',
                    'Hash tables cannot store minimums.'
                ],
                correct: 1,
                explanation: 'Hashing scrambles key order for O(1) exact lookup, sacrificing order queries like min/max/range.'
            },
            {
                id: 'hash_q14', difficulty: 'easy', concept: 'complexity',
                bossClaimPrefix: 'Collision Golem says:',
                prompt: '"Space complexity of a Hash Table storing n items is O(1)!"',
                options: [
                    'True! Constant space.',
                    'Wrong! Storing n key-value pairs requires O(n) space.',
                    'Space is O(log n).',
                    'Space is O(n!).'
                ],
                correct: 1,
                explanation: 'Space scales linearly O(n) with stored entries and buckets.'
            },
            {
                id: 'hash_q15', difficulty: 'medium', concept: 'common-bug',
                bossClaimPrefix: 'Collision Golem taunts:',
                prompt: '"In Open Addressing with linear probing, deleting an entry by setting it to EMPTY works without tombstones!"',
                options: [
                    'True! Just clear the slot.',
                    'Wrong! Clearing a slot breaks probe chains for later colliding keys — mark deleted slots with a TOMBSTONE instead!',
                    'Open addressing cannot delete.',
                    'Just delete the entire table.'
                ],
                correct: 1,
                explanation: 'Tombstones tell search loops "keep probing past here" while allowing new inserts to reuse the slot.'
            },
            {
                id: 'hash_q16', difficulty: 'hard', concept: 'use-case',
                bossClaimPrefix: 'Collision Golem asks:',
                prompt: '"To find two numbers in an array summing to Target in O(n), which helper structure fits best?"',
                options: [
                    'A Stack.',
                    'A Hash Map storing `value -> index` so checking `target - x` takes O(1) per element!',
                    'A Queue.',
                    'Nested loops.'
                ],
                correct: 1,
                explanation: 'The classic Two-Sum pattern uses a Hash Map to check complements in O(1), solving it in O(n) total.'
            }
        ]
    },

    // =====================================================
    // CABINET 6: BINARY SEARCH TREE (BST)
    // =====================================================
    'bst': {
        id: 'bst',
        name: 'BST',
        order: 7,
        difficulty: 'Med-Hard',
        color: '#2dd4bf',
        mechanic: 'bst-sorting-hat',
        bossName: 'Unbalanced One',
        bossSprite: 'boss_bst',

        conceptCard: {
            definition: 'Ordered binary tree where every node satisfies Left subtree < Node < Right subtree',
            example: 'A Sorting Hat: smaller values go left, larger values go right — halving choices each step',
            timeComplexity: 'O(log n) avg; O(n) worst (unbalanced skewed tree)',
            spaceComplexity: 'O(n)',
            comparedTo: 'Hash Table (BST keeps sorted order & range queries)',
            useCase: 'Sorted sets/maps, range queries (min..max), autocomplete prefixes'
        },

        briefing: {
            title: 'BINARY SEARCH TREE',
            subtitle: 'Left < Node < Right',
            script: [
                { speaker: 'PIXEL', text: 'Behold Cabinet 6: the BINARY SEARCH TREE! Unbalanced One wants to turn every tree into a crooked O(n) stick.' },
                { speaker: 'PIXEL', text: 'The Golden Rule of BSTs: every value in the LEFT subtree is SMALLER than the node; every value on the RIGHT is LARGER!' },
                { speaker: 'PIXEL', text: 'Let\'s insert 35 starting at Root 50. Since 35 < 50, we branch LEFT to 25!' },
                { speaker: 'PIXEL', text: 'At 25, 35 > 25! So we branch RIGHT — landing 35 cleanly as the right child of 25.' },
                { speaker: 'PIXEL', text: 'Best trick: IN-ORDER traversal (Left -> Node -> Right) prints 25, 35, 50, 75 — ALWAYS sorted!' },
                { speaker: 'PIXEL', text: 'Balanced BSTs search in O(log n)! Let\'s drill by steering falling numbers Left (←) or Right (→)!' }
            ]
        },

        drill: {
            instructions: 'Guide each falling number down the BST.\nPress ← LEFT if value < current node.\nPress → RIGHT if value > current node!',
            requiredReps: 4,
            operations: [
                { type: 'insert', value: 35, prompt: 'Guide 35 down the BST (compare vs node: ← < or → >)' },
                { type: 'insert', value: 15, prompt: 'Guide 15 down the BST (← < or → >)' },
                { type: 'insert', value: 60, prompt: 'Guide 60 down the BST (← < or → >)' },
                { type: 'insert', value: 85, prompt: 'Guide 85 down the BST (← < or → >)' }
            ]
        },

        challenge: {
            type: 'bst',
            timeLimit: 65,
            scoreThreshold: 110,
            description: 'Act as the BST Sorting Hat! Steer incoming numbers Left (<) or Right (>) before time runs out!'
        },

        mcqBank: [
            {
                id: 'bst_q1', difficulty: 'easy', concept: 'definition',
                bossClaimPrefix: 'Unbalanced One creaks:',
                prompt: '"In a Binary Search Tree, left children must be GREATER than their parent!"',
                options: [
                    'Wrong! In a BST, LEFT < NODE < RIGHT.',
                    'True! Left is always greater.',
                    'Children have no order.',
                    'Both children must be smaller.'
                ],
                correct: 0,
                explanation: 'The BST invariant: all keys in left subtree < node.val < all keys in right subtree.'
            },
            {
                id: 'bst_q2', difficulty: 'easy', concept: 'operation',
                bossClaimPrefix: 'Unbalanced One whispers:',
                prompt: '"Which traversal prints a BST\'s values in ascending SORTED order?"',
                options: [
                    'Pre-Order (Node, Left, Right)',
                    'In-Order (Left, Node, Right)!',
                    'Post-Order (Left, Right, Node)',
                    'Level-Order (BFS)'
                ],
                correct: 1,
                explanation: 'In-Order visits smaller left nodes, then the node, then larger right nodes -> sorted output!'
            },
            {
                id: 'bst_q3', difficulty: 'easy', concept: 'complexity',
                bossClaimPrefix: 'Unbalanced One claims:',
                prompt: '"Searching a BALANCED BST takes O(n) time!"',
                options: [
                    'True! Trees always scan everything.',
                    'Wrong! A balanced BST eliminates half the tree per step -> O(log n) average search!',
                    'Balanced BST search is O(1).',
                    'Balanced BST search is O(n^2).'
                ],
                correct: 1,
                explanation: 'Halving the search space at each tree level gives O(log n) height and search.'
            },
            {
                id: 'bst_q4', difficulty: 'medium', concept: 'common-bug',
                bossClaimPrefix: 'Unbalanced One laughs:',
                prompt: '"Inserting 10, 20, 30, 40, 50 in order creates a perfectly balanced O(log n) BST!"',
                options: [
                    'True! Sorted inserts stay balanced.',
                    'Wrong! Sorted inserts all go RIGHT, skewing the BST into a linked-list chain with O(n) worst-case search!',
                    'It fails to insert.',
                    'It creates a Min-Heap.'
                ],
                correct: 1,
                explanation: 'Skewed trees degrade to O(n) height — self-balancing trees (AVL, Red-Black) rotate to stay O(log n).'
            },
            {
                id: 'bst_q5', difficulty: 'medium', concept: 'operation',
                bossClaimPrefix: 'Unbalanced One asks:',
                prompt: '"Where is the MINIMUM value located inside any valid BST?"',
                options: [
                    'At the root.',
                    'At the leftmost node — keep going LEFT until left is null!',
                    'At the rightmost node.',
                    'Anywhere at random.'
                ],
                correct: 1,
                explanation: 'Smaller values always go left, so the leftmost node holds the minimum (and rightmost holds maximum).'
            },
            {
                id: 'bst_q6', difficulty: 'medium', concept: 'comparison',
                bossClaimPrefix: 'Unbalanced One argues:',
                prompt: '"Hash Tables are better than BSTs for finding all keys between 100 and 200!"',
                options: [
                    'True! Hash tables do range queries in O(1).',
                    'Wrong! BSTs keep keys ordered so range queries `[100..200]` run efficiently via In-Order pruning!',
                    'Neither supports range queries.',
                    'Queues are best for range queries.'
                ],
                correct: 1,
                explanation: 'Range queries, predecessor/successor, and sorted iteration are key strengths of BSTs over Hash Tables.'
            },
            {
                id: 'bst_q7', difficulty: 'medium', concept: 'operation',
                bossClaimPrefix: 'Unbalanced One tests:',
                prompt: '"Pre-Order traversal visits nodes in order: Left -> Right -> Node!"',
                options: [
                    'Correct!',
                    'Wrong! Pre-Order is NODE -> Left -> Right (root first; useful to clone/serialize a tree).',
                    'Pre-Order is Left -> Node -> Right.',
                    'Pre-Order only visits leaves.'
                ],
                correct: 1,
                explanation: 'Pre = root before children (N,L,R); In = root in middle (L,N,R); Post = root after children (L,R,N).'
            },
            {
                id: 'bst_q8', difficulty: 'hard', concept: 'operation',
                bossClaimPrefix: 'Unbalanced One challenges:',
                prompt: '"Post-Order traversal (Left -> Right -> Node) is best for deleting/freeing a tree from bottom up!"',
                options: [
                    'Wrong! Delete root first.',
                    'True! Deleting children BEFORE the parent avoids dangling child memory or orphaned nodes.',
                    'In-Order deletes bottom-up.',
                    'Trees cannot be deleted.'
                ],
                correct: 1,
                explanation: 'Post-Order processes both subtrees before the parent node — classic for freeing memory or expression eval.'
            },
            {
                id: 'bst_q9', difficulty: 'hard', concept: 'comparison',
                bossClaimPrefix: 'Unbalanced One sneers:',
                prompt: '"A Binary Search Tree and a Min-Heap satisfy the exact same ordering rule!"',
                options: [
                    'Yes, both have left < parent < right.',
                    'Wrong! BST orders Left < Node < Right globally; Heap only requires Parent <= Children (partial order)!',
                    'Heaps are strictly sorted.',
                    'BSTs only track the minimum.'
                ],
                correct: 1,
                explanation: 'BST supports full sorted search; Heap only guarantees root is min/max for O(1) priority peek.'
            },
            {
                id: 'bst_q10', difficulty: 'hard', concept: 'operation',
                bossClaimPrefix: 'Unbalanced One schemes:',
                prompt: '"Deleting a BST node that has TWO children leaves a broken tree!"',
                options: [
                    'True! Two-child delete is impossible.',
                    'Wrong! Replace it with its In-Order Successor (smallest node in right subtree) or In-Order Predecessor!',
                    'Delete both subtrees too.',
                    'Move its left child to root.'
                ],
                correct: 1,
                explanation: 'Replacing with the In-Order Successor preserves Left < Node < Right across the entire tree!'
            },
            {
                id: 'bst_q11', difficulty: 'easy', concept: 'definition',
                bossClaimPrefix: 'Unbalanced One says:',
                prompt: '"Each node in a Binary Tree can have up to 5 children!"',
                options: [
                    'True!',
                    'Wrong! "Binary" means each node has AT MOST 2 children (left and right).',
                    'Binary means 0 children.',
                    'Binary means exactly 2 children always.'
                ],
                correct: 1,
                explanation: 'Binary tree nodes have 0, 1, or 2 children.'
            },
            {
                id: 'bst_q12', difficulty: 'medium', concept: 'use-case',
                bossClaimPrefix: 'Unbalanced One mocks:',
                prompt: '"Database indexes (like B-Trees) and sorted sets have nothing to do with Search Trees!"',
                options: [
                    'True! Databases use stacks.',
                    'Wrong! Balanced Search Trees & B-Trees power sorted sets/maps and database range indexes.',
                    'Databases use Bubble Sort per query.',
                    'Search trees only work in games.'
                ],
                correct: 1,
                explanation: 'Ordered trees (Red-Black Trees, B+ Trees) allow O(log n) search plus fast range scans.'
            },
            {
                id: 'bst_q13', difficulty: 'hard', concept: 'complexity',
                bossClaimPrefix: 'Unbalanced One calculates:',
                prompt: '"Balanced trees like AVL and Red-Black Trees maintain O(log n) height using..."',
                options: [
                    'Bubble swaps.',
                    'Tree rotations (left/right rotations) during insert and delete!',
                    'Hash functions.',
                    'Deleting half the nodes.'
                ],
                correct: 1,
                explanation: 'Rotations rebalance tree height locally in O(1) while preserving the BST In-Order sequence.'
            },
            {
                id: 'bst_q14', difficulty: 'easy', concept: 'complexity',
                bossClaimPrefix: 'Unbalanced One asks:',
                prompt: '"How much space does a BST storing n nodes use?"',
                options: [
                    'O(1)',
                    'O(log n)',
                    'O(n) — one node object per stored element.',
                    'O(n^2)'
                ],
                correct: 2,
                explanation: 'Each of the n values lives in its own tree node -> O(n) space.'
            },
            {
                id: 'bst_q15', difficulty: 'medium', concept: 'definition',
                bossClaimPrefix: 'Unbalanced One insists:',
                prompt: '"In a valid BST, checking `left.val < node.val < right.val` locally at each parent is ALWAYS sufficient!"',
                options: [
                    'Yes, local check guarantees a valid BST!',
                    'Wrong! EVERY node in the entire left subtree must be < parent (e.g. a right-grandchild of left child can violate the root)!',
                    'Right children can be smaller than root.',
                    'Only root needs checking.'
                ],
                correct: 1,
                explanation: 'Every node must stay within `(minBound, maxBound)` passed down from all ancestors!'
            },
            {
                id: 'bst_q16', difficulty: 'hard', concept: 'use-case',
                bossClaimPrefix: 'Unbalanced One asks:',
                prompt: '"If you need to continuously check exact equality `has(key)` without ever sorting, which is faster on average?"',
                options: [
                    'Hash Table: O(1) avg vs BST: O(log n) avg!',
                    'BST is always faster for exact lookup.',
                    'Linked List: O(1).',
                    'Queue: O(1).'
                ],
                correct: 0,
                explanation: 'When you don\'t need ordering, Hash Table O(1) avg beats BST O(log n).'
            }
        ]
    },

    // =====================================================
    // CABINET 7: HEAP / PRIORITY QUEUE
    // =====================================================
    'heap': {
        id: 'heap',
        name: 'Heap / PQ',
        order: 8,
        difficulty: 'Hard',
        color: '#f472b6',
        mechanic: 'heap-triage',
        bossName: 'Chaos Patient',
        bossSprite: 'boss_heap',

        conceptCard: {
            definition: 'Complete binary tree keeping the min (or max) element always at the root',
            example: 'Hospital ER triage: critical patient P1 is ALWAYS treated before minor P7',
            timeComplexity: 'O(1) peek top; O(log n) insert/extract-top; O(n) heapify build',
            spaceComplexity: 'O(n) stored compactly in an array',
            comparedTo: 'BST (Heap: O(1) min/max peek, not fully sorted)',
            useCase: 'Priority scheduling, Dijkstra\'s shortest path, Top-K problems, Heap Sort'
        },

        briefing: {
            title: 'HEAP & PRIORITY QUEUE',
            subtitle: 'Always Treat Highest Priority First',
            script: [
                { speaker: 'PIXEL', text: 'Cabinet 7 is the HEAP (Priority Queue)! Chaos Patient is scrambling hospital triage order.' },
                { speaker: 'PIXEL', text: 'In a Min-Heap, the SMALLEST number (highest urgency, P1) MUST stay at the ROOT! Parent <= Children.' },
                { speaker: 'PIXEL', text: 'Admitting P1 places it at the next bottom-left leaf first to keep the tree a COMPLETE binary tree.' },
                { speaker: 'PIXEL', text: 'P1 < P5! So P1 BUBBLES UP (swaps with parents) until it reaches the root — only O(log n) swaps!' },
                { speaker: 'PIXEL', text: 'Peeking the most urgent patient is O(1)! Treating the root swaps the last leaf to top & sinks down O(log n).' },
                { speaker: 'PIXEL', text: 'Time to drill! Admit patients (↑), fix violations with BUBBLE UP ([SPACE]), and Treat Root (↓)!' }
            ]
        },

        drill: {
            instructions: 'Press ↑ ADMIT to add patient at bottom leaf.\nPress [SPACE] BUBBLE UP whenever child < parent!\nPress ↓ TREAT ROOT to treat the P_min patient!',
            requiredReps: 4,
            operations: [
                { type: 'admit', priority: 2, prompt: 'Press ↑ ADMIT Patient P2 into the Heap leaf' },
                { type: 'bubble', prompt: 'Violation! P2 < P6! Press [SPACE] BUBBLE UP to swap P2 with P6!' },
                { type: 'bubble', prompt: 'Still P2 < P3! Press [SPACE] BUBBLE UP to move P2 to ROOT!' },
                { type: 'treat', prompt: 'Press ↓ TREAT ROOT (P2) — smallest urgency treated first!' },
                { type: 'admit', priority: 1, prompt: 'Press ↑ ADMIT Critical Patient P1!' }
            ]
        },

        challenge: {
            type: 'heap',
            timeLimit: 65,
            scoreThreshold: 110,
            description: 'Run the ER Min-Heap! Admit incoming patients, Bubble Up violations with [SPACE], and Treat Root!'
        },

        mcqBank: [
            {
                id: 'heap_q1', difficulty: 'easy', concept: 'definition',
                bossClaimPrefix: 'Chaos Patient shouts:',
                prompt: '"A Min-Heap stores elements in complete sorted order left-to-right like an array!"',
                options: [
                    'Wrong! A Min-Heap only guarantees Parent <= Children (partial order), keeping the minimum at the ROOT.',
                    'True! Heaps are completely sorted.',
                    'Heaps put the maximum at the root of a Min-Heap.',
                    'Heaps cannot have duplicate values.'
                ],
                correct: 0,
                explanation: 'Siblings in a heap have no required order relative to each other — only Parent <= Children!'
            },
            {
                id: 'heap_q2', difficulty: 'easy', concept: 'complexity',
                bossClaimPrefix: 'Chaos Patient claims:',
                prompt: '"Peeking the minimum item in a Min-Heap takes O(log n) time!"',
                options: [
                    'True! Must walk down the tree.',
                    'Wrong! PEEK is O(1) because the min (or max) is ALWAYS sitting right at root index [0]!',
                    'Peek takes O(n).',
                    'Peek removes the root.'
                ],
                correct: 1,
                explanation: 'Root [0] always holds the extreme priority -> O(1) peek!'
            },
            {
                id: 'heap_q3', difficulty: 'easy', concept: 'complexity',
                bossClaimPrefix: 'Chaos Patient argues:',
                prompt: '"Inserting or removing the top item in a Heap takes O(n) time!"',
                options: [
                    'True! Everything shifts.',
                    'Wrong! Bubble-up and Sink-down only travel the height of the complete tree -> O(log n)!',
                    'Both take O(1).',
                    'Both take O(n^2).'
                ],
                correct: 1,
                explanation: 'Because a heap is always a complete binary tree, its height is O(log n), capping swaps to O(log n).'
            },
            {
                id: 'heap_q4', difficulty: 'medium', concept: 'operation',
                bossClaimPrefix: 'Chaos Patient boasts:',
                prompt: '"To implement a Binary Heap, you MUST allocate left/right node pointer objects!"',
                options: [
                    'True! Trees need node pointers.',
                    'Wrong! Because a Heap is a COMPLETE binary tree, it packs cleanly into a plain array: left=2i+1, right=2i+2!',
                    'Heaps use hash tables.',
                    'Heaps cannot live in arrays.'
                ],
                correct: 1,
                explanation: 'Array-backed heaps avoid pointer overhead and get great cache performance via simple index arithmetic!'
            },
            {
                id: 'heap_q5', difficulty: 'medium', concept: 'comparison',
                bossClaimPrefix: 'Chaos Patient insists:',
                prompt: '"A normal Queue and a Priority Queue serve elements identically!"',
                options: [
                    'True! Both use FIFO.',
                    'Wrong! A Queue serves by arrival time (FIFO); a Priority Queue serves by highest priority (usually backed by a Heap)!',
                    'Priority Queues use LIFO.',
                    'Neither supports removal.'
                ],
                correct: 1,
                explanation: 'Priority Queue abstracts priority-first removal, and a Binary Heap is its classic O(log n) implementation.'
            },
            {
                id: 'heap_q6', difficulty: 'medium', concept: 'use-case',
                bossClaimPrefix: 'Chaos Patient laughs:',
                prompt: '"Dijkstra\'s shortest-path algorithm uses a FIFO Queue instead of a Min-Heap!"',
                options: [
                    'True! Dijkstra uses a FIFO queue.',
                    'Wrong! Dijkstra uses a Min-Heap / Priority Queue to repeatedly pop the closest unvisited node in O(log V)!',
                    'Dijkstra uses a Stack.',
                    'Dijkstra scans unsorted arrays in O(1).'
                ],
                correct: 1,
                explanation: 'BFS uses a Queue for unweighted graphs; Dijkstra uses a Min-Heap for weighted shortest paths!'
            },
            {
                id: 'heap_q7', difficulty: 'medium', concept: 'operation',
                bossClaimPrefix: 'Chaos Patient schemes:',
                prompt: '"When extracting the root of a Heap, promote whichever child is larger directly without swapping from the bottom!"',
                options: [
                    'True! That keeps it complete.',
                    'Wrong! Move the LAST leaf to the root first (preserving completeness), then SINK DOWN (Heapify-Down)!',
                    'Leave the root empty.',
                    'Sort the array from scratch.'
                ],
                correct: 1,
                explanation: 'Moving the last element to index 0 preserves the complete tree shape before sinking it into place.'
            },
            {
                id: 'heap_q8', difficulty: 'hard', concept: 'complexity',
                bossClaimPrefix: 'Chaos Patient calculates:',
                prompt: '"Building a Heap from an existing unsorted array of n items MUST take O(n log n)!"',
                options: [
                    'Yes, inserting n items takes n log n.',
                    'Wrong! Bottom-up Floyd\'s Heapify builds a valid heap in O(n) linear time!',
                    'It takes O(1).',
                    'It takes O(n^2).'
                ],
                correct: 1,
                explanation: 'Most nodes are near the bottom and sink 0–1 levels, summing to O(n) total work!'
            },
            {
                id: 'heap_q9', difficulty: 'hard', concept: 'comparison',
                bossClaimPrefix: 'Chaos Patient challenges:',
                prompt: '"Searching for an arbitrary element `x` inside a Min-Heap takes O(log n)!"',
                options: [
                    'Yes, just go left or right.',
                    'Wrong! Heaps have no Left < Right order, so searching for arbitrary `x` takes O(n) worst-case (unlike BST O(log n))!',
                    'It takes O(1).',
                    'It is impossible.'
                ],
                correct: 1,
                explanation: 'Heaps optimize fast min/max extraction, NOT arbitrary search — that\'s why BSTs still shine for search.'
            },
            {
                id: 'heap_q10', difficulty: 'hard', concept: 'use-case',
                bossClaimPrefix: 'Chaos Patient asks:',
                prompt: '"To find the Top K LARGEST elements in a stream of 10 million numbers, you MUST sort all 10 million!"',
                options: [
                    'True! Sorting takes O(n log n).',
                    'Wrong! Keep a Min-Heap of size K — pop whenever size > K, taking only O(n log K) time and O(K) memory!',
                    'Use a Max-Heap of size 10 million.',
                    'Use a Stack.'
                ],
                correct: 1,
                explanation: 'A size-K Min-Heap evicts the smallest contender in O(log K), leaving the K largest at the end!'
            },
            {
                id: 'heap_q11', difficulty: 'easy', concept: 'operation',
                bossClaimPrefix: 'Chaos Patient tests:',
                prompt: '"In an array-backed Heap (0-indexed), the parent of node `i` is at `(i + 1) * 2`!"',
                options: [
                    'True!',
                    'Wrong! Parent is `Math.floor((i - 1) / 2)`, left child is `2*i + 1`, right child is `2*i + 2`.',
                    'Parent is `i - 1`.',
                    'Parent is always 0.'
                ],
                correct: 1,
                explanation: '0-based heap math: parent = floor((i-1)/2), left = 2i+1, right = 2i+2.'
            },
            {
                id: 'heap_q12', difficulty: 'medium', concept: 'use-case',
                bossClaimPrefix: 'Chaos Patient boasts:',
                prompt: '"Heap Sort takes O(n^2) worst-case time just like Quick Sort!"',
                options: [
                    'True! Heap Sort degrades to O(n^2).',
                    'Wrong! Heap Sort guarantees O(n log n) worst-case time AND O(1) extra in-place space!',
                    'Heap Sort is O(n).',
                    'Heap Sort uses O(n) extra arrays.'
                ],
                correct: 1,
                explanation: 'Heap Sort builds a Max-Heap O(n) then pops max n times O(n log n) in place.'
            },
            {
                id: 'heap_q13', difficulty: 'hard', concept: 'common-bug',
                bossClaimPrefix: 'Chaos Patient tricks:',
                prompt: '"During Sink-Down (Heapify-Down) in a Min-Heap, always swap with the LEFT child if smaller!"',
                options: [
                    'True! Left is always best.',
                    'Wrong! Compare BOTH left & right children and swap with the SMALLER child so parent <= BOTH children!',
                    'Swap with the larger child.',
                    'Only swap leaves.'
                ],
                correct: 1,
                explanation: 'Swapping with the larger child would violate Parent <= smallerChild immediately!'
            },
            {
                id: 'heap_q14', difficulty: 'easy', concept: 'definition',
                bossClaimPrefix: 'Chaos Patient asks:',
                prompt: '"In a Max-Heap, which element sits at the root?"',
                options: [
                    'The minimum element.',
                    'The maximum (largest) element!',
                    'The median element.',
                    'The oldest element.'
                ],
                correct: 1,
                explanation: 'Max-Heap keeps Parent >= Children, placing the global maximum at root [0].'
            },
            {
                id: 'heap_q15', difficulty: 'medium', concept: 'definition',
                bossClaimPrefix: 'Chaos Patient insists:',
                prompt: '"A Binary Heap is allowed to leave missing gaps in middle tree levels!"',
                options: [
                    'True! Shape doesn\'t matter.',
                    'Wrong! A Binary Heap MUST be a COMPLETE binary tree (all levels full except possibly the bottom, filled left-to-right).',
                    'Heaps are always skewed right.',
                    'Only odd sizes are allowed.'
                ],
                correct: 1,
                explanation: 'Completeness guarantees O(log n) height and zero wasted gaps in the array.'
            },
            {
                id: 'heap_q16', difficulty: 'hard', concept: 'complexity',
                bossClaimPrefix: 'Chaos Patient states:',
                prompt: '"A Priority Queue backed by a Heap uses O(n) space!"',
                options: [
                    'True — storing n elements requires O(n) array space.',
                    'False — it uses O(1) space.',
                    'False — it uses O(n^2) space.',
                    'False — it uses O(log n) space.'
                ],
                correct: 0,
                explanation: 'Operations are O(1) peek and O(log n) insert/extract, while storing n elements takes O(n) space.'
            }
        ]
    },

    // =====================================================
    // CABINET 8: GRAPH (BFS / DFS)
    // =====================================================
    'graph': {
        id: 'graph',
        name: 'Graph',
        order: 9,
        difficulty: 'Hard',
        color: '#a855f7',
        mechanic: 'graph-delivery',
        bossName: 'Disconnected',
        bossSprite: 'boss_graph',

        conceptCard: {
            definition: 'Vertices (nodes) connected by edges (directed or undirected, weighted or unweighted)',
            example: 'City road network: intersections (vertices) linked by roads (edges)',
            timeComplexity: 'O(V + E) for BFS and DFS traversals',
            spaceComplexity: 'O(V + E) for adjacency list',
            comparedTo: 'Tree (Graphs allow cycles & multiple parents; Trees do not)',
            useCase: 'GPS maps/routing, social networks, package dependencies, web crawlers'
        },

        briefing: {
            title: 'GRAPHS: BFS & DFS',
            subtitle: 'Exploring Connected Networks',
            script: [
                { speaker: 'PIXEL', text: 'Cabinet 8 is the GRAPH! Disconnected has scrambled all city delivery roads.' },
                { speaker: 'PIXEL', text: 'A Graph has Vertices (nodes A..F) connected by Edges (roads). Unlike Trees, Graphs can have cycles!' },
                { speaker: 'PIXEL', text: 'BFS (Breadth-First Search) uses a QUEUE to explore ring-by-ring — guaranteed SHORTEST path in unweighted graphs!' },
                { speaker: 'PIXEL', text: 'DFS (Depth-First Search) uses a STACK (or recursion) to plunge deep down one branch before backtracking!' },
                { speaker: 'PIXEL', text: 'Both BFS and DFS visit every vertex and edge once -> O(V + E) time! Always track VISITED to dodge infinite cycles.' },
                { speaker: 'PIXEL', text: 'Let\'s drill! Pick connected neighbors to trace BFS and DFS paths from A to F!' }
            ]
        },

        drill: {
            instructions: 'Guide the delivery truck across connected graph edges.\nClick buttons [1] or [2] to traverse to the prompted neighbor.\nObserve BFS (wide) vs DFS (deep)!',
            requiredReps: 4,
            operations: [
                { type: 'visit', mode: 'BFS', expected: 'B', prompt: 'BFS from A: visit neighbor "B" [1]', note: 'Queue explores depth-1 neighbors first' },
                { type: 'visit', mode: 'BFS', expected: 'D', prompt: 'Next hop toward F: visit neighbor "D" [2]', note: 'Moving closer to target F' },
                { type: 'visit', mode: 'DFS', expected: 'F', prompt: 'Arrive at destination "F" [2]!', note: 'Reached F in 3 hops!' },
                { type: 'visit', mode: 'DFS', expected: 'E', prompt: 'Explore back edge to "E" [2]', note: 'Adjacent edge E <-> F' }
            ]
        },

        challenge: {
            type: 'graph',
            timeLimit: 65,
            scoreThreshold: 120,
            description: 'Drive the City Delivery Truck across Graph edges using BFS/DFS routing to deliver packages!'
        },

        mcqBank: [
            {
                id: 'graph_q1', difficulty: 'easy', concept: 'definition',
                bossClaimPrefix: 'Disconnected taunts:',
                prompt: '"Graphs CANNOT contain cycles — only Trees can have cycles!"',
                options: [
                    'Wrong! It\'s the exact opposite: Graphs CAN have cycles and multiple paths, while Trees are acyclic connected graphs!',
                    'True! Trees always have cycles.',
                    'Neither Graphs nor Trees allow edges.',
                    'Graphs must always be directed.'
                ],
                correct: 0,
                explanation: 'A Tree is simply a connected, acyclic Graph. Graphs generalize trees with cycles and multiple paths.'
            },
            {
                id: 'graph_q2', difficulty: 'easy', concept: 'operation',
                bossClaimPrefix: 'Disconnected insists:',
                prompt: '"BFS (Breadth-First Search) uses a Stack, and DFS uses a Queue!"',
                options: [
                    'True!',
                    'Wrong! BFS uses a QUEUE (level by level); DFS uses a STACK or recursion (deep first)!',
                    'Both use heaps.',
                    'Neither uses any auxiliary structure.'
                ],
                correct: 1,
                explanation: 'Queue = BFS (FIFO breadth); Stack = DFS (LIFO depth).'
            },
            {
                id: 'graph_q3', difficulty: 'easy', concept: 'complexity',
                bossClaimPrefix: 'Disconnected calculates:',
                prompt: '"BFS and DFS with an Adjacency List take O(V * E) time!"',
                options: [
                    'True! Multiply vertices by edges.',
                    'Wrong! Traversing each vertex and edge once takes O(V + E) linear time!',
                    'They take O(1).',
                    'They take O(V^3).'
                ],
                correct: 1,
                explanation: 'Each vertex V and adjacency edge E is visited at most once (or twice if undirected) -> O(V + E).'
            },
            {
                id: 'graph_q4', difficulty: 'medium', concept: 'use-case',
                bossClaimPrefix: 'Disconnected challenges:',
                prompt: '"To find the SHORTEST path (fewest hops) in an unweighted graph, use DFS!"',
                options: [
                    'True! DFS finds shortest unweighted paths.',
                    'Wrong! Use BFS — exploring layer by layer guarantees the first time you reach target is the fewest hops!',
                    'Use a Stack.',
                    'DFS and BFS find identical paths.'
                ],
                correct: 1,
                explanation: 'BFS visits all distance-1 nodes, then distance-2, guaranteeing shortest unweighted paths.'
            },
            {
                id: 'graph_q5', difficulty: 'medium', concept: 'common-bug',
                bossClaimPrefix: 'Disconnected cackles:',
                prompt: '"In a cyclic graph, BFS/DFS don\'t need a `visited` set!"',
                options: [
                    'True! Loops stop naturally.',
                    'Wrong! Without tracking `visited` nodes, cycles trap BFS/DFS in an infinite loop!',
                    'Only directed graphs need visited.',
                    'Visited sets make BFS O(V^3).'
                ],
                correct: 1,
                explanation: 'Always mark nodes visited (ideally when enqueueing in BFS to avoid duplicate queue entries!).'
            },
            {
                id: 'graph_q6', difficulty: 'medium', concept: 'comparison',
                bossClaimPrefix: 'Disconnected argues:',
                prompt: '"An Adjacency Matrix takes less memory than an Adjacency List on sparse graphs!"',
                options: [
                    'True! Matrix is tiny.',
                    'Wrong! Adjacency Matrix always uses O(V^2) space, whereas Adjacency List uses only O(V + E) — much smaller for sparse graphs!',
                    'Lists use O(V^2).',
                    'Both use O(V).'
                ],
                correct: 1,
                explanation: 'For sparse graphs (like road maps where E << V^2), Adjacency Lists save huge memory and speed up neighbor scans.'
            },
            {
                id: 'graph_q7', difficulty: 'medium', concept: 'comparison',
                bossClaimPrefix: 'Disconnected says:',
                prompt: '"Checking if an edge `(u, v)` exists takes O(1) in an Adjacency List!"',
                options: [
                    'True! Lists check edges in O(1).',
                    'Wrong! Adjacency Matrix checks `(u, v)` in O(1) via `mat[u][v]`; Adjacency List scans `adj[u]` in O(deg(u))!',
                    'Matrix takes O(V) per edge check.',
                    'Neither checks edges.'
                ],
                correct: 1,
                explanation: 'Trade-off: Matrix = O(V^2) space, O(1) edge check; List = O(V+E) space, O(V+E) traversal.'
            },
            {
                id: 'graph_q8', difficulty: 'hard', concept: 'use-case',
                bossClaimPrefix: 'Disconnected schemes:',
                prompt: '"Topological sorting (build order with dependencies) works on ANY graph with cycles!"',
                options: [
                    'True! Cycles can still be ordered.',
                    'Wrong! Topological sort ONLY exists for DAGs (Directed Acyclic Graphs) — cycles create impossible dependencies!',
                    'Topological sort only works on undirected trees.',
                    'Use a Min-Heap without edges.'
                ],
                correct: 1,
                explanation: 'If A depends on B and B depends on A, no valid linear build order exists -> must be a DAG!'
            },
            {
                id: 'graph_q9', difficulty: 'hard', concept: 'use-case',
                bossClaimPrefix: 'Disconnected asks:',
                prompt: '"Does plain unweighted BFS find the cheapest path when roads have DIFFERENT weights/tolls?"',
                options: [
                    'Yes, BFS always finds cheapest weighted paths.',
                    'Wrong! Unweighted BFS counts hops only — use Dijkstra\'s algorithm (with a Min-Heap) for non-negative weighted shortest paths!',
                    'Use DFS for weighted shortest paths.',
                    'Use a Hash Table.'
                ],
                correct: 1,
                explanation: 'A 2-hop path (weight 1+1=2) beats a 1-hop path (weight 100); Dijkstra handles weights via Priority Queue.'
            },
            {
                id: 'graph_q10', difficulty: 'hard', concept: 'operation',
                bossClaimPrefix: 'Disconnected tests:',
                prompt: '"If a graph has 2 disconnected islands, calling BFS(A) once visits every vertex!"',
                options: [
                    'True! BFS jumps across gaps.',
                    'Wrong! One BFS only reaches A\'s connected component — loop over all unvisited vertices to visit every component!',
                    'DFS jumps across gaps.',
                    'Disconnected graphs have 0 vertices.'
                ],
                correct: 1,
                explanation: 'Counting connected components runs BFS/DFS inside a `for (v of V) if (!visited[v])` outer loop.'
            },
            {
                id: 'graph_q11', difficulty: 'easy', concept: 'definition',
                bossClaimPrefix: 'Disconnected boasts:',
                prompt: '"In a Directed Graph, edge `A -> B` automatically means `B -> A` exists too!"',
                options: [
                    'True! All edges are two-way.',
                    'Wrong! Directed edges are one-way streets (`A -> B`); Undirected edges are two-way.',
                    'Undirected edges are one-way.',
                    'Graphs only have one edge.'
                ],
                correct: 1,
                explanation: 'Think Twitter follows (directed) vs Facebook friendships (undirected).'
            },
            {
                id: 'graph_q12', difficulty: 'medium', concept: 'use-case',
                bossClaimPrefix: 'Disconnected scoffs:',
                prompt: '"DFS is useless for maze solving, cycle detection, and topological sorting!"',
                options: [
                    'True! DFS has no real uses.',
                    'Wrong! DFS excels at path backtracking, cycle detection, connected components, and topological sort.',
                    'Only arrays solve mazes.',
                    'DFS only runs on sorted lists.'
                ],
                correct: 1,
                explanation: 'DFS naturally explores full paths and backtracks when blocked.'
            },
            {
                id: 'graph_q13', difficulty: 'hard', concept: 'common-bug',
                bossClaimPrefix: 'Disconnected whispers:',
                prompt: '"In BFS, marking `visited[v] = true` only when POPPING from the queue never adds duplicates!"',
                options: [
                    'True! Popping marks it safely.',
                    'Wrong! Mark `visited[v] = true` BEFORE pushing `v` into the queue so multiple neighbors don\'t enqueue `v` twice!',
                    'Queues reject duplicates automatically.',
                    'Mark visited only at the end.'
                ],
                correct: 1,
                explanation: 'Marking upon enqueue prevents exponential duplicate queue entries in dense graphs!'
            },
            {
                id: 'graph_q14', difficulty: 'easy', concept: 'definition',
                bossClaimPrefix: 'Disconnected asks:',
                prompt: '"What are the two fundamental components of any Graph `G = (V, E)`?"',
                options: [
                    'Rows and Columns',
                    'Vertices (nodes) and Edges (connections)',
                    'Keys and Hashes',
                    'Top and Bottom'
                ],
                correct: 1,
                explanation: 'A graph is defined by a set of Vertices V and Edges E connecting pairs of vertices.'
            },
            {
                id: 'graph_q15', difficulty: 'medium', concept: 'complexity',
                bossClaimPrefix: 'Disconnected asks:',
                prompt: '"What is the space complexity of BFS/DFS on an Adjacency List graph?"',
                options: [
                    'O(1)',
                    'O(V + E) for graph + O(V) for visited/queue/stack.',
                    'O(V^3)',
                    'O(log E)'
                ],
                correct: 1,
                explanation: 'Adjacency list uses O(V + E) and traversal structures hold up to V vertices.'
            },
            {
                id: 'graph_q16', difficulty: 'hard', concept: 'comparison',
                bossClaimPrefix: 'Disconnected challenges:',
                prompt: '"Checking if an undirected graph is Bipartite (2-colorable) is impossible with BFS!"',
                options: [
                    'True! Needs O(2^V) brute force.',
                    'Wrong! BFS alternates colors (0 / 1) across edge levels in O(V + E) to verify bipartiteness!',
                    'Only heaps check bipartiteness.',
                    'Trees are never bipartite.'
                ],
                correct: 1,
                explanation: 'BFS 2-coloring detects odd-length cycles cleanly in O(V + E).'
            }
        ]
    },

    // =====================================================
    // FINALE BOSS: NULL (SYSTEM CORE)
    // =====================================================
    'finale': {
        id: 'finale',
        name: 'System Core',
        order: 10,
        isBossCheckpoint: true,
        isFinale: true,
        difficulty: 'Capstone',
        color: '#ff4d6d',
        mechanic: 'finale-core',
        bossName: 'NULL (System Core)',
        bossSprite: 'boss_null',

        conceptCard: {
            definition: 'System Design synthesis: selecting & combining all 8 data structures by Big-O trade-offs',
            example: 'Web app: Hash cache + BST autocomplete + Queue jobs + Graph routing + Heap priority',
            timeComplexity: 'O(1) Hash/Top/Index vs O(log n) BST/Heap vs O(V+E) Graph',
            spaceComplexity: 'O(n) / O(V+E)',
            comparedTo: 'Guessing blindly vs engineering with complexity trade-offs',
            useCase: 'Full-stack architecture, caches, schedulers, databases, routing engines'
        },

        briefing: {
            title: 'THE SYSTEM CORE — NULL',
            subtitle: 'Capstone Composite Challenge',
            script: [
                { speaker: 'PIXEL', text: 'This is it, Rookie! All 8 arcade cabinets are humming with power — the System Core door is open!' },
                { speaker: 'PIXEL', text: 'Inside hides NULL, feeding on slow O(n^2) code and mismatched data structures.' },
                { speaker: 'PIXEL', text: 'To defeat NULL, synthesize EVERYTHING: Stack, Queue, Array, Linked List, Hash Table, BST, Heap, and Graph!' },
                { speaker: 'PIXEL', text: 'Ask yourself on every problem: Do I need O(1) lookup (Hash), sorted order (BST), top priority (Heap), or connected paths (Graph)?' },
                { speaker: 'PIXEL', text: 'Let\'s stabilize the System Core and break NULL\'s lock on BYTE & BOLT once and for all!' }
            ]
        },

        drill: {
            instructions: 'Match each System Core architecture problem to its optimal data structure!\nUse keys [1-4] or click the buttons.',
            requiredReps: 4,
            operations: [
                { scenario: 'Design an O(1) avg session cache mapping sessionId -> userProfile.', prompt: 'Pick best structure for session cache', expected: 'hash-table', reason: 'Exact key->value lookup with no sorting needed -> Hash Table O(1) avg!', hint: 'Needs O(1) key lookup.' },
                { scenario: 'Build search-bar autocomplete returning all words between "ap" and "aq" sorted.', prompt: 'Pick best structure for sorted range autocomplete', expected: 'bst', reason: 'Ordered Tree keeps keys sorted for O(log n) prefix/range traversal!', hint: 'Needs sorted order & range scan.' },
                { scenario: 'Run an emergency dispatch queue always pulling the highest-severity alert first.', prompt: 'Pick best structure for priority dispatch', expected: 'heap', reason: 'Min/Max-Heap gives O(1) top peek and O(log n) priority extraction!', hint: 'Always pull extreme priority.' },
                { scenario: 'Find the shortest hop path between two routers in an unweighted network.', prompt: 'Pick best structure for network routing', expected: 'graph', reason: 'Model routers as a Graph and run BFS in O(V+E)!', hint: 'Connected nodes + edges.' }
            ]
        },

        challenge: {
            type: 'finale',
            timeLimit: 60,
            scoreThreshold: 140,
            description: 'Stabilize all System Core modules by picking the optimal data structure under pressure!'
        },

        mcqBank: [
            {
                id: 'fin_q1', difficulty: 'easy', concept: 'comparison',
                bossClaimPrefix: 'NULL echoes:',
                prompt: '"You need O(1) lookup by username AND never need sorted order — pick a BST over a Hash Table!"',
                options: [
                    'Wrong! Hash Table gives O(1) average lookup vs BST O(log n).',
                    'True! BST is O(1).',
                    'Use a Stack.',
                    'Use an unsorted Linked List.'
                ],
                correct: 0,
                explanation: 'Hash Table wins exact key lookup O(1) avg when sorting is unnecessary.'
            },
            {
                id: 'fin_q2', difficulty: 'medium', concept: 'use-case',
                bossClaimPrefix: 'NULL surges:',
                prompt: '"Build an LRU Cache with O(1) get AND O(1) put — which combo solves it?"',
                options: [
                    'Stack + Array',
                    'Hash Map (O(1) lookup) + Doubly Linked List (O(1) move-to-front & evict)!',
                    'BST + Queue',
                    'Bubble Sort + Array'
                ],
                correct: 1,
                explanation: 'Hash Map + Doubly Linked List is the canonical O(1) LRU Cache architecture.'
            },
            {
                id: 'fin_q3', difficulty: 'medium', concept: 'comparison',
                bossClaimPrefix: 'NULL distorts:',
                prompt: '"Always choose a Heap over a BST when you need sorted range queries [min..max]!"',
                options: [
                    'True! Heaps are fully sorted.',
                    'Wrong! Heap only tracks the top min/max; BST provides full sorted order & range queries!',
                    'Use a Queue for range queries.',
                    'Use a Hash Table.'
                ],
                correct: 1,
                explanation: 'Heaps are partially ordered; BSTs maintain full In-Order sorting.'
            },
            {
                id: 'fin_q4', difficulty: 'medium', concept: 'use-case',
                bossClaimPrefix: 'NULL challenges:',
                prompt: '"Which structures power BFS and DFS respectively?"',
                options: [
                    'BFS = Stack, DFS = Queue',
                    'BFS = Queue (FIFO), DFS = Stack (LIFO / recursion)!',
                    'BFS = Heap, DFS = Array',
                    'Both use Hash Tables only'
                ],
                correct: 1,
                explanation: 'BFS explores breadth via Queue; DFS explores depth via Stack.'
            },
            {
                id: 'fin_q5', difficulty: 'hard', concept: 'complexity',
                bossClaimPrefix: 'NULL calculates:',
                prompt: '"Finding the K smallest elements in a massive unsorted dataset of n items is best done with..."',
                options: [
                    'A size-K Max-Heap: O(n log K) time and only O(K) space!',
                    'O(n^2) selection loops.',
                    'A Linked List scan per K.',
                    'An unordered Hash Table.'
                ],
                correct: 0,
                explanation: 'Keep the K smallest seen in a Max-Heap; whenever a smaller item arrives, pop the largest in O(log K).'
            },
            {
                id: 'fin_q6', difficulty: 'hard', concept: 'comparison',
                bossClaimPrefix: 'NULL mocks:',
                prompt: '"Arrays and Linked Lists have identical time complexities for index lookup and middle insertion!"',
                options: [
                    'True! Both are O(1).',
                    'Wrong! Array: O(1) access, O(n) mid-insert; Linked List: O(n) access, O(1) insert at a known node!',
                    'Both are O(log n).',
                    'Arrays are slower at indexing.'
                ],
                correct: 1,
                explanation: 'Classic trade-off: contiguous indexing vs pointer splicing.'
            },
            {
                id: 'fin_q7', difficulty: 'medium', concept: 'use-case',
                bossClaimPrefix: 'NULL asks:',
                prompt: '"A compiler checks balanced `({[]})` brackets and manages function calls using..."',
                options: [
                    'A Queue',
                    'A Stack (LIFO)!',
                    'A Min-Heap',
                    'An Adjacency Matrix'
                ],
                correct: 1,
                explanation: 'Nested scopes & function call frames unwind in strict LIFO order via the Call Stack.'
            },
            {
                id: 'fin_q8', difficulty: 'hard', concept: 'use-case',
                bossClaimPrefix: 'NULL glitches:',
                prompt: '"Shortest unweighted path in a social network (degrees of separation) uses..."',
                options: [
                    'DFS on a Stack',
                    'BFS on a Graph with a Queue -> O(V + E)!',
                    'Binary Search on a Heap',
                    'Separate Chaining'
                ],
                correct: 1,
                explanation: 'BFS finds minimum-hop connections in O(V + E).'
            },
            {
                id: 'fin_q9', difficulty: 'hard', concept: 'complexity',
                bossClaimPrefix: 'NULL roars:',
                prompt: '"What happens to BST search and Hash Table search in their respective WORST cases?"',
                options: [
                    'Both stay O(1).',
                    'Both degrade to O(n) — skewed unbalanced BST and 100%-colliding Hash Table!',
                    'Both stay O(log n).',
                    'Both degrade to O(n^2).'
                ],
                correct: 1,
                explanation: 'Self-balancing BSTs prevent skewed O(n); good hashing + low load factor prevents O(n) collision chains.'
            },
            {
                id: 'fin_q10', difficulty: 'easy', concept: 'definition',
                bossClaimPrefix: 'NULL tests:',
                prompt: '"Every Tree is a Graph, AND every Graph is a Tree!"',
                options: [
                    'True! Same exact thing.',
                    'Wrong! Every Tree is a connected acyclic Graph, NOT every Graph is a Tree (graphs allow cycles)!',
                    'Neither is related.',
                    'Trees allow cycles; graphs do not.'
                ],
                correct: 1,
                explanation: 'A Tree is a special Graph with no cycles and N-1 edges for N connected vertices.'
            },
            {
                id: 'fin_q11', difficulty: 'hard', concept: 'operation',
                bossClaimPrefix: 'NULL boasts:',
                prompt: '"In a Min-Heap, the largest element is ALWAYS at the last array index!"',
                options: [
                    'True! Min at 0, Max at n-1.',
                    'Wrong! The largest element could be at ANY leaf node (second half of the heap array) — only root [0] is guaranteed min!',
                    'Max is at index 1.',
                    'Heaps store max at index 0.'
                ],
                correct: 1,
                explanation: 'In a Min-Heap, the max element can sit at any leaf (`floor(n/2) .. n-1`).'
            },
            {
                id: 'fin_q12', difficulty: 'medium', concept: 'common-bug',
                bossClaimPrefix: 'NULL laughs:',
                prompt: '"Deleting a key in a linear-probing Hash Table by setting it to EMPTY never breaks lookups!"',
                options: [
                    'True!',
                    'Wrong! Setting EMPTY breaks the probe chain for later colliding keys — use a TOMBSTONE marker!',
                    'Linear probing has no collisions.',
                    'Rehash on every delete in O(1).'
                ],
                correct: 1,
                explanation: 'Tombstones preserve probe chain continuity.'
            },
            {
                id: 'fin_q13', difficulty: 'medium', concept: 'complexity',
                bossClaimPrefix: 'NULL claims:',
                prompt: '"You want O(1) push, O(1) pop, AND O(1) getMin() — impossible!"',
                options: [
                    'Impossible without O(n) scan.',
                    'Solvable! Maintain a parallel Min-Stack tracking the minimum-so-far at every depth in O(1)!',
                    'Use a Hash Table.',
                    'Use Bubble Sort on push.'
                ],
                correct: 1,
                explanation: 'A Min-Stack pushes `(val, min(val, topMin))` so push, pop, and getMin are all O(1)!'
            },
            {
                id: 'fin_q14', difficulty: 'hard', concept: 'comparison',
                bossClaimPrefix: 'NULL asks:',
                prompt: '"For dense graphs with O(V^2) edges where you check `hasEdge(u,v)` constantly, choose..."',
                options: [
                    'Adjacency Matrix — O(1) edge check with reasonable memory since E ~ V^2!',
                    'Linked List.',
                    'Stack.',
                    'Binary Search Tree.'
                ],
                correct: 0,
                explanation: 'Adjacency Matrix shines on dense graphs and instant O(1) edge existence checks.'
            },
            {
                id: 'fin_q15', difficulty: 'easy', concept: 'use-case',
                bossClaimPrefix: 'NULL taunts:',
                prompt: '"Task queues for background email workers should use a Stack so the oldest emails wait forever!"',
                options: [
                    'True!',
                    'Wrong! Background job queues use FIFO Queues (or Priority Queues when urgent tasks jump ahead)!',
                    'Use a Graph.',
                    'Use a 2D array.'
                ],
                correct: 1,
                explanation: 'FIFO Queues ensure fair processing; Priority Queues handle urgent tiers.'
            },
            {
                id: 'fin_q16', difficulty: 'hard', concept: 'complexity',
                bossClaimPrefix: 'NULL makes its final stand:',
                prompt: '"Mastering data structures is just memorizing definitions — Big-O trade-offs don\'t matter!"',
                options: [
                    'True!',
                    'Wrong! Choosing between O(1), O(log n), O(n), and O(V+E) based on workload trade-offs is the heart of engineering!',
                    'All structures run in O(1).',
                    'Only arrays exist in real software.'
                ],
                correct: 1,
                explanation: 'Congratulations Rookie — understanding trade-offs turns code from sluggish to rock-solid!'
            }
        ]
    }
});
