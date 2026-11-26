// ============================================================
// tests/unit-tests.js — Comprehensive Unit & Logic Tests
// Covers all 10 Floor 1 stages, Tutorial, State, Mechanics
// Run with: gjs tests/unit-tests.js
// ============================================================

const Gio = imports.gi.Gio;

function readText(path) {
    const file = Gio.File.new_for_path(path);
    const [ok, bytes] = file.load_contents(null);
    if (!ok) throw new Error('Failed to read: ' + path);
    return new TextDecoder().decode(bytes);
}

const mockStorage = {};
globalThis.localStorage = {
    getItem: (k) => (k in mockStorage ? mockStorage[k] : null),
    setItem: (k, v) => { mockStorage[k] = String(v); },
    removeItem: (k) => { delete mockStorage[k]; }
};
if (typeof globalThis.window === 'undefined') globalThis.window = globalThis;
globalThis.window.innerWidth = 1280;
globalThis.window.innerHeight = 720;
globalThis.window.addEventListener = () => { };
globalThis.window.removeEventListener = () => { };
globalThis.document = {
    hidden: false,
    fullscreenElement: null,
    addEventListener: () => { },
    removeEventListener: () => { },
    getElementById: () => ({
        style: {},
        classList: { add: () => { }, remove: () => { }, contains: () => false },
        getContext: () => ({ imageSmoothingEnabled: false, setTransform: () => { }, clearRect: () => { }, fillRect: () => { }, strokeRect: () => { } }),
        addEventListener: () => { },
        removeEventListener: () => { },
        getBoundingClientRect: () => ({ left: 0, top: 0, width: 960, height: 540 })
    })
};
globalThis.performance = { now: () => 0 };
globalThis.requestAnimationFrame = () => { };
globalThis.setTimeout = () => 0;
globalThis.clearTimeout = () => { };

const scripts = [
    'js/core/event-bus.js',
    'js/utils.js',
    'js/gfx3d.js',
    'js/audio.js',
    'js/input.js',
    'js/state.js',
    'js/renderer.js',
    'js/core/ds-algorithms.js',
    'js/core/scene-base.js',
    'js/core/mechanic-factory.js',
    'js/content-bank.js',
    'js/content-bank-extra.js',
    'js/mechanics.js',
    'js/mechanics-advanced.js',
    'js/tutorial-lessons.js',
    'js/tutorial-labs.js',
    'js/scenes/tutorial.js',
    'js/scenes/title.js',
    'js/scenes/hub.js',
    'js/scenes/briefing.js',
    'js/scenes/drill.js',
    'js/scenes/challenge.js',
    'js/scenes/boss-quiz.js',
    'js/scenes/codex.js',
    'js/scenes/settings.js',
    'js/scenes/leaderboard.js',
    'js/scenes/game-over.js',
    'js/scenes/victory.js',
    'js/scene-manager.js',
    'js/game.js'
];

for (const script of scripts) {
    const code = readText(script).replace(/^const ([A-Za-z0-9_]+)\s*=/gm, 'globalThis.$1 =');
    (0, eval)(code);
}

let passed = 0;
let failed = 0;
function test(name, fn) {
    try {
        fn();
        passed++;
        print('PASS: ' + name);
    } catch (e) {
        failed++;
        print('FAIL: ' + name + ' -> ' + e.message);
    }
}
function assert(cond, msg) {
    if (!cond) throw new Error(msg || 'Assertion failed');
}
function assertEq(a, b, msg) {
    if (a !== b) throw new Error((msg || '') + ` Expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`);
}

test('All core, pattern & scene JS modules load without syntax or reference errors', () => {
    assert(typeof EventBus === 'object', 'EventBus missing');
    assert(typeof DSAlgorithms === 'object', 'DSAlgorithms missing');
    assert(typeof SceneBase === 'object', 'SceneBase missing');
    assert(typeof MechanicFactory === 'object', 'MechanicFactory missing');
    assert(typeof TutorialLabRegistry === 'object', 'TutorialLabRegistry missing');
    assert(typeof Gfx3D === 'object', 'Gfx3D missing');
    assert(typeof TutorialScene === 'object', 'TutorialScene missing');
    assert(typeof ContentBank === 'object', 'ContentBank missing');
    assert(typeof StructureMechanics === 'object', 'StructureMechanics missing');
    assert(typeof Game === 'object', 'Game missing');
});

test('ContentBank integrity: ALL 10 Floor 1 stages have complete schema & 15+ valid MCQs', () => {
    const order = ContentBank.getCabinetOrder();
    assertEq(order.length, 10, 'Expected 8 structures + midpoint + finale = 10 stages');
    const expectedOrder = ['stack', 'queue', 'array', 'linked-list', 'midpoint', 'hash-table', 'bst', 'heap', 'graph', 'finale'];
    assertEq(JSON.stringify(order), JSON.stringify(expectedOrder), 'Stage order mismatch');

    const seenIds = new Set();
    const validConcepts = ['definition', 'operation', 'complexity', 'use-case', 'comparison', 'common-bug'];

    for (const id of order) {
        const cab = ContentBank.getCabinet(id);
        assert(cab && cab.id === id, `Missing cabinet ${id}`);
        assert(cab.name && cab.bossName && cab.color, `Metadata missing on ${id}`);
        assert(StructureMechanics.get(cab.mechanic), `Mechanic ${cab.mechanic} not registered`);
        assert(Renderer.sprites[cab.bossSprite], `Boss sprite ${cab.bossSprite} missing`);

        for (const field of ['definition', 'example', 'timeComplexity', 'spaceComplexity', 'comparedTo', 'useCase']) {
            assert(typeof cab.conceptCard[field] === 'string' && cab.conceptCard[field].length >= 3, `ConceptCard.${field} invalid on ${id}`);
        }

        assert(cab.briefing.script.length >= 5, `Briefing too short on ${id}`);
        assert(cab.drill.operations.length >= 4, `Drill ops too short on ${id}`);

        assert(cab.mcqBank.length >= 15 && cab.mcqBank.length <= 25, `${id} MCQ count=${cab.mcqBank.length} expected >=15`);
        for (const q of cab.mcqBank) {
            assert(!seenIds.has(q.id), `Duplicate MCQ ID: ${q.id}`);
            seenIds.add(q.id);
            assert(['easy', 'medium', 'hard'].includes(q.difficulty), `Invalid difficulty on ${q.id}`);
            assert(validConcepts.includes(q.concept), `Invalid concept tag on ${q.id}: ${q.concept}`);
            assert(Array.isArray(q.options) && q.options.length === 4, `Options must be length 4 on ${q.id}`);
            assert(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < 4, `Invalid correct idx on ${q.id}`);
            assert(typeof q.explanation === 'string' && q.explanation.length > 10, `Missing explanation on ${q.id}`);
        }
    }
});

test('Sequential unlock progression across all 10 stages & cosmetic rewards', () => {
    GameState.resetProgress();
    const order = ContentBank.getCabinetOrder();
    assert(GameState.isCabinetUnlocked('stack'), 'Stack starts unlocked');
    for (let i = 1; i < order.length; i++) {
        assert(!GameState.isCabinetUnlocked(order[i]), `${order[i]} should start locked`);
    }

    for (let i = 0; i < order.length; i++) {
        GameState.startCabinet(order[i]);
        GameState.clearCabinet(order[i], 200);
        if (i + 1 < order.length) {
            assert(GameState.isCabinetUnlocked(order[i + 1]), `${order[i + 1]} should unlock after ${order[i]}`);
        }
    }
    assertEq(GameState.hubRestored, 100, 'Clearing all 10 should reach 100%');
    assert(GameState.unlockedCosmetics.includes('cyan'));
    assert(GameState.unlockedCosmetics.includes('blue'));
    assert(GameState.unlockedCosmetics.includes('gold'));
    assert(GameState.unlockedCosmetics.includes('magenta'));
});

test('GameState save/load round-trip preserves tutorial, settings, and progress', () => {
    GameState.resetProgress();
    GameState.difficulty = 'hard';
    GameState.resolution = '1920x1080';
    GameState.tutorialCompleted = true;
    GameState.playerName = 'ARCHITECT';
    GameState.save();

    GameState.difficulty = 'easy';
    GameState.resolution = 'auto';
    GameState.tutorialCompleted = false;
    GameState.playerName = 'NONE';
    assert(GameState.load());
    assertEq(GameState.difficulty, 'hard');
    assertEq(GameState.resolution, '1920x1080');
    assertEq(GameState.tutorialCompleted, true);
    assertEq(GameState.playerName, 'ARCHITECT');
});

test('StructureMechanics: Array shifting & OutOfBounds guard', () => {
    const arrMech = StructureMechanics.get('array-slots');
    const ops = ContentBank.getCabinet('array').drill.operations;
    const state = arrMech.drillInit();

    // Move to index 2 and read
    arrMech.drillAction(state, 'right', ops[0]);
    arrMech.drillAction(state, 'right', ops[0]);
    let res = arrMech.drillAction(state, 'read', ops[0]);
    assert(res.correct && res.advance, 'Read arr[2] should succeed');

    // Move to index 1 and insert X -> shifts B, C right!
    arrMech.drillAction(state, 'left', ops[1]);
    res = arrMech.drillAction(state, 'insert', ops[1]);
    assert(res.correct && res.advance);
    assertEq(state.slots[1], 'X');
    assertEq(state.slots[2], 'B');
    assertEq(state.slots[3], 'C');
});

test('StructureMechanics: Linked List pointer prepend, splice, & unlink', () => {
    const llMech = StructureMechanics.get('linked-list-train');
    const ops = ContentBank.getCabinet('linked-list').drill.operations;
    const state = llMech.drillInit();

    let res = llMech.drillAction(state, 'prepend', ops[0]);
    assert(res.correct && res.advance && state.nodes[0] === 'Z');

    // Move ptr to B and splice X after B
    state.ptr = state.nodes.indexOf('B');
    res = llMech.drillAction(state, 'splice', ops[1]);
    assert(res.correct && res.advance);
    assertEq(state.nodes[state.nodes.indexOf('B') + 1], 'X');

    // Unlink X
    state.ptr = state.nodes.indexOf('X');
    res = llMech.drillAction(state, 'unlink', ops[2]);
    assert(res.correct && res.advance && !state.nodes.includes('X'));
});

test('StructureMechanics: Hash Table ASCII%5 hashing & Separate Chaining collision', () => {
    const hashMech = StructureMechanics.get('hash-lockers');
    const ops = ContentBank.getCabinet('hash-table').drill.operations;
    const state = hashMech.drillInit();

    // Store A (65%5=0), then F (70%5=0) -> collision chains in bucket 0!
    state.selectedBucket = 0;
    let res = hashMech.drillAction(state, 'store', ops[0]);
    assert(res.correct && res.advance);
    res = hashMech.drillAction(state, 'store', ops[2]); // F -> bucket 0
    assert(res.correct && res.advance && res.message.includes('COLLISION'));
    assertEq(state.buckets[0].length, 2);
});

test('StructureMechanics: BST ordering & In-Order sorted output', () => {
    const bstMech = StructureMechanics.get('bst-sorting-hat');
    const ops = ContentBank.getCabinet('bst').drill.operations; // op 0 inserts 35
    const state = bstMech.drillInit();

    let res = bstMech.drillAction(state, 'left', ops[0]); // 35 < 50 -> 25
    assert(!res.advance && state.currentNode.val === 25);
    res = bstMech.drillAction(state, 'right', ops[0]); // 35 > 25 -> places 35!
    assert(res.correct && res.advance);
    const sorted = bstMech._inOrder(state.root);
    assertEq(JSON.stringify(sorted), JSON.stringify([25, 35, 50, 75]));
});

test('StructureMechanics: Min-Heap Admit, Bubble-Up, & Treat Root', () => {
    const heapMech = StructureMechanics.get('heap-triage');
    const ops = ContentBank.getCabinet('heap').drill.operations;
    const state = heapMech.drillInit(); // [3, 6, 8]

    let res = heapMech.drillAction(state, 'admit', ops[0]); // +P2 -> [3, 6, 8, 2]
    assert(res.correct && res.advance);
    assert(heapMech._findViolation(state.heap) > 0, 'P2 < P6 should flag violation');

    res = heapMech.drillAction(state, 'bubble', ops[1]); // [3, 2, 8, 6]
    assert(res.correct && res.advance);
    res = heapMech.drillAction(state, 'bubble', ops[2]); // [2, 3, 8, 6]
    assert(res.correct && res.advance);
    assertEq(state.heap[0], 2, 'Root must now be P2');

    res = heapMech.drillAction(state, 'treat', ops[3]); // Treat P2 -> next min P3 at root
    assert(res.correct && res.advance);
    assertEq(state.heap[0], 3, 'Sink-down should promote P3 to root');
});

test('StructureMechanics: Graph BFS/DFS delivery traversal & Spaced Repetition', () => {
    const gMech = StructureMechanics.get('graph-delivery');
    const ops = ContentBank.getCabinet('graph').drill.operations;
    const state = gMech.drillInit();
    let res = gMech.drillAction(state, 'B', ops[0]);
    assert(res.correct && res.advance && state.current === 'B');

    GameState.resetProgress();
    GameState.trackWrongAnswer('graph_q4', 'graph', 'use-case');
    GameState.trackWrongAnswer('graph_q4', 'graph', 'use-case');
    assertEq(GameState.getWeakTopics()[0].cabinetId, 'graph');
});

test('Gfx3D projection/rotation & Tutorial 14-chapter deep interactive academy', () => {
    const rot = Gfx3D.rotatePoint([1, 0, 0], 0, Math.PI / 2, 0);
    assert(Math.abs(rot[0]) < 0.01 && Math.abs(rot[2] + 1) < 0.01, 'Y rotation 90deg incorrect');
    const p = Gfx3D.project([0, 0, 0], 480, 270, 300, 5);
    assertEq(p.x, 480);
    assertEq(p.y, 270);

    TutorialScene.enter();
    assertEq(TutorialScene.totalPages, 14, 'Tutorial should have 14 deep interactive chapters across 3 tracks');
    assert(TutorialLessons.getSubPageCount('memory') === 4, 'Memory chapter should have 4 sub-lessons');
    assert(TutorialLessons.PAGES[8].examples.length === 3, 'Each chapter should provide 3 worked examples');

    // Verify Dynamic Array cap*=2 resize (Ch 5, idx 4)
    TutorialScene._loadPage(4);
    assertEq(TutorialScene.st.dynCap, 4);
    InputManager.justPressed['a'] = true;
    TutorialScene.update(0.016);
    InputManager.endFrame();
    assertEq(TutorialScene.st.dynCap, 8, 'Append on 4/4 full array must double capacity to 8');

    // Verify Recursion Call Stack tracing (Ch 6, idx 5)
    TutorialScene._loadPage(5);
    assertEq(TutorialScene.st.recStep, 0);
    for (let s = 0; s < 3; s++) {
        InputManager.justPressed[' '] = true;
        TutorialScene.update(0.016);
        InputManager.endFrame();
    }
    assertEq(TutorialScene.st.recStep, 3, 'Should reach base case fact(1) after 3 steps');
    assertEq(TutorialScene.st.recFrames.length, 4, 'Stack depth at base case should be 4 frames');

    // Verify Hash Lesson 9 (index 8) live hashing + custom typed word input + calculation breakdown
    TutorialScene._loadPage(8);
    InputManager.justPressed[' '] = true;
    TutorialScene.update(0.016);
    InputManager.endFrame();
    assertEq(TutorialScene.st.hashIdx, 1, 'Hash simulator should process key on Space');

    InputManager.justPressed['i'] = true;
    TutorialScene.update(0.016);
    InputManager.endFrame();
    assert(TutorialScene.st.inputFocused, 'Pressing i should focus custom input bar');
    InputManager.typedChars = ['Z', 'E', 'D'];
    InputManager.justPressed['Enter'] = true;
    TutorialScene.update(0.016);
    InputManager.endFrame();
    assert(!TutorialScene.st.inputFocused, 'Enter should submit custom word and unfocus');
    assertEq(TutorialScene.st.hashLastCalc.key, 'ZED');
    assertEq(TutorialScene.st.hashLastCalc.sum, 227);
    assertEq(TutorialScene.st.hashLastCalc.bucket, 2);

    // Verify Sub-Lesson stepping, Worked Examples, and Mini-Quiz XP
    InputManager.justPressed['e'] = true;
    TutorialScene.update(0.016);
    InputManager.endFrame();
    assertEq(TutorialScene.st.subPage.hash, 1, 'Pressing e should advance to Sub-Lesson 2');
    InputManager.justPressed['7'] = true; // Bucket 2 for ZED mini-quiz
    TutorialScene.update(0.016);
    InputManager.endFrame();
    assertEq(TutorialScene.st.xp, 50, 'Solving Mini-Quiz must award +50 XP');

    // Verify Mastery Check + Sandbox Ch 14 (index 13)
    TutorialScene._loadPage(13);
    const startLen = TutorialScene.st.sandboxStack.length;
    InputManager.justPressed['ArrowUp'] = true;
    TutorialScene.update(0.016);
    InputManager.endFrame();
    assertEq(TutorialScene.st.sandboxStack.length, startLen + 1, 'Sandbox stack should push on ArrowUp');
    InputManager.justPressed['2'] = true; // Correct answer for Q1/5 (skewed stick)
    TutorialScene.update(0.016);
    InputManager.endFrame();
    assertEq(TutorialScene.st.quizScore, 1, 'Knowledge Check Q1 should score 1');
});

test('Non-Basic Challenge Mechanics: Queue Cutter Bot, Hash Lookup, BST Search, Heap Swap, Graph Blocked Edge', () => {
    const diff = GameState.getDifficultySettings();
    const mockApi = {
        scores: [], lost: [],
        addScore(pts, msg) { this.scores.push({ pts, msg }); },
        loseLife(msg) { this.lost.push(msg); },
        feedback() { },
        spawnParticles() { }
    };

    // Queue Cutter-Bot block & modulo ring indices
    const qMech = StructureMechanics.get('queue-airport');
    const qState = qMech.challengeInit(ContentBank.getCabinet('queue'), diff);
    qState.cutter = { x: 250, speed: 90 };
    qMech.challengeAction(qState, 'block', mockApi);
    assertEq(qState.cutter, null, 'Block action must clear cutter bot');
    assert(mockApi.scores.length > 0 && mockApi.scores[0].msg.includes('LINE-JUMPER'), 'Should award fairness bonus');

    // Hash Lookup
    const hMech = StructureMechanics.get('hash-lockers');
    const hState = hMech.challengeInit(ContentBank.getCabinet('hash-table'), diff);
    hState.opMode = 'lookup';
    hState.currentKey = 'AMY';
    hState.selectedBucket = hMech._hash('AMY').bucket;
    hMech.challengeAction(hState, 'store', mockApi);
    assert(mockApi.scores.some(s => s.msg.includes('FOUND "@AMY"')), 'Hash lookup should find existing @AMY');

    // BST Find Search & _treeHeight
    const bMech = StructureMechanics.get('bst-sorting-hat');
    const bState = bMech.challengeInit(ContentBank.getCabinet('bst'), diff);
    assertEq(bMech._treeHeight(bState.root), 2, 'Initial tree height must be 2');
    bState.opMode = 'find';
    bState.fallingVal = 25;
    bMech.challengeAction(bState, 'left', mockApi);
    assert(mockApi.scores.some(s => s.msg.includes('FOUND $25')), 'BST FIND mode should locate existing $25');

    // Heap swapAnim & Graph blocked edge
    const hpMech = StructureMechanics.get('heap-triage');
    const hpState = hpMech.challengeInit(ContentBank.getCabinet('heap'), diff);
    hpState.heap = [3, 6, 8, 1];
    hpMech.challengeAction(hpState, 'bubble', mockApi);
    assert(hpState.swapAnim > 0 && hpState.swapFrom === 3 && hpState.swapTo === 1, 'Heap bubble should record animated swap endpoints');

    const gMech = StructureMechanics.get('graph-delivery');
    const gState = gMech.challengeInit();
    gState.current = 'B';
    const validFromB = gMech._validNeighbors(gState, 'B');
    assert(!validFromB.includes('D'), 'Blocked edge B-D must exclude D from valid neighbors of B');
});

test('Design Patterns: EventBus, DSAlgorithms, MechanicFactory & TutorialLabRegistry', () => {
    // 1. Observer Pattern (EventBus)
    const received = [];
    const unsub = EventBus.on('test:ping', (p) => received.push(p));
    EventBus.emit('test:ping', 42);
    unsub();
    EventBus.emit('test:ping', 99);
    assertEq(received.length, 1, 'Unsubscribed EventBus handler should not fire');
    assertEq(received[0], 42, 'EventBus should deliver payload');

    let onceCount = 0;
    EventBus.once('test:once', () => onceCount++);
    EventBus.emit('test:once');
    EventBus.emit('test:once');
    assertEq(onceCount, 1, 'EventBus.once must fire exactly once');
    EventBus.clear('test:once');

    const prevCaps = GameState.audioCaptions;
    GameState.audioCaptions = true;
    Utils.audioCues = [];
    AudioManager._cue('TEST CUE', '#22f3d2');
    assert(Utils.audioCues.some(c => c.label === 'TEST CUE'), 'AudioManager._cue must reach Utils.audioCues via EventBus');
    Utils.audioCues = [];
    GameState.audioCaptions = prevCaps;

    // 2. Single Source of Truth (DSAlgorithms)
    const h = DSAlgorithms.hashAsciiMod('ZED', 5);
    assertEq(h.sum, 227, 'ASCII sum for ZED should be 227');
    assertEq(h.bucket, 2, '227 mod 5 should equal 2');
    const probe = DSAlgorithms.linearProbe(['A', 'B', null, 'C', null], 0);
    assertEq(probe.slot, 2, 'Linear probe from occupied 0 -> 1 -> free 2');
    assertEq(DSAlgorithms.ringNext(5, 6), 0, 'Ring buffer wraparound mod capacity');

    const bStep = DSAlgorithms.binarySearchStep([10, 20, 30, 40, 50], 40, 0, 4);
    assertEq(bStep.mid, 2);
    assertEq(bStep.low, 3);

    const heap = [10, 30, 20, 5];
    assertEq(DSAlgorithms.heapFindViolation(heap), 3, 'Index 3 value 5 violates parent 30');
    const swap = DSAlgorithms.heapBubbleStep(heap);
    assertEq(swap.promoted, 5, 'Bubble step should promote 5 above 30');
    DSAlgorithms.heapSinkDown([50, 10, 20, 30, 40]);

    const bstRoot = { val: 50, left: { val: 25, left: null, right: null }, right: { val: 75, left: null, right: null } };
    assertEq(DSAlgorithms.bstHeight(bstRoot), 2);
    assertEq(JSON.stringify(DSAlgorithms.bstInOrder(bstRoot)), JSON.stringify([25, 50, 75]));

    // 3. Factory Method (MechanicFactory)
    const midMech = StructureMechanics.get('midpoint-mix');
    const finMech = StructureMechanics.get('finale-core');
    assert(midMech && midMech.challengeButtons().length === 4, 'midpoint-mix built cleanly via MechanicFactory');
    assert(finMech && finMech.challengeButtons().length === 4, 'finale-core built cleanly via MechanicFactory');

    // 4. Strategy + Registry (TutorialLabRegistry)
    const labIds = TutorialLabRegistry.ids();
    assertEq(labIds.length, 14, 'Expected all 14 chapter labs registered in TutorialLabRegistry');
    for (const id of labIds) {
        assert(TutorialLabRegistry.get(id), `Missing lab strategy for ${id}`);
    }
});

print(`\n=== UNIT TEST SUMMARY: ${passed} passed, ${failed} failed ===`);
if (failed > 0) throw new Error(`${failed} test(s) failed`);
