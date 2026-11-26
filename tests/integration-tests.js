// ============================================================
// tests/integration-tests.js — Full 10-Stage E2E + Visual Render Tests
// Run with: gjs tests/integration-tests.js
// Renders actual scene PNGs via Cairo to verify layout & visuals
// ============================================================

const Gio = imports.gi.Gio;
const GLib = imports.gi.GLib;
const Cairo = imports.cairo;

const SCREENSHOT_DIR = '/home/dhanno/.gemini/antigravity/brain/288ac8da-cd97-4654-bb43-84e86af7c549/screenshots';
GLib.mkdir_with_parents(SCREENSHOT_DIR, 0o755);

function readText(path) {
    const file = Gio.File.new_for_path(path);
    const [ok, bytes] = file.load_contents(null);
    if (!ok) throw new Error('Failed to read: ' + path);
    return new TextDecoder().decode(bytes);
}

function parseColor(str) {
    if (!str) return [1, 1, 1, 1];
    str = String(str).trim();
    if (str[0] === '#') {
        const hex = str.slice(1);
        if (hex.length === 3) {
            return [
                parseInt(hex[0] + hex[0], 16) / 255,
                parseInt(hex[1] + hex[1], 16) / 255,
                parseInt(hex[2] + hex[2], 16) / 255,
                1
            ];
        }
        if (hex.length >= 6) {
            return [
                parseInt(hex.slice(0, 2), 16) / 255,
                parseInt(hex.slice(2, 4), 16) / 255,
                parseInt(hex.slice(4, 6), 16) / 255,
                hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1
            ];
        }
    }
    const m = str.match(/rgba?\(([^)]+)\)/);
    if (m) {
        const parts = m[1].split(',').map(s => parseFloat(s.trim()));
        return [parts[0] / 255, parts[1] / 255, parts[2] / 255, parts.length > 3 ? parts[3] : 1];
    }
    return [1, 1, 1, 1];
}

function createCairoCanvas(width, height) {
    const surface = new Cairo.ImageSurface(Cairo.Format.ARGB32, width, height);
    const cr = new Cairo.Context(surface);
    const stateStack = [];
    let state = {
        fillStyle: '#ffffff', strokeStyle: '#ffffff', lineWidth: 1,
        font: 'bold 12px monospace', textAlign: 'left', textBaseline: 'top',
        globalAlpha: 1, shadowColor: 'transparent', shadowBlur: 0, imageSmoothingEnabled: false
    };
    const parseFontSize = (f) => {
        const m = String(f).match(/(\d+(?:\.\d+)?)px/);
        return m ? parseFloat(m[1]) : 12;
    };

    const pickCairoFont = (fontStr) => {
        const s = String(fontStr || '');
        if (s.includes('Noto Sans Display')) return ['Noto Sans Display', Cairo.FontWeight.BOLD];
        if (s.includes('Noto Mono') || s.includes('monospace')) return ['Noto Mono', Cairo.FontWeight.BOLD];
        if (s.includes('Noto Sans') || s.includes('sans-serif')) return ['Noto Sans', Cairo.FontWeight.BOLD];
        return ['monospace', Cairo.FontWeight.BOLD];
    };

    const applyFillSource = () => {
        if (state.fillStyle && state.fillStyle._cairoPat) {
            cr.setSource(state.fillStyle._cairoPat);
        } else {
            const [r, g, b, a] = parseColor(state.fillStyle);
            cr.setSourceRGBA(r, g, b, a * state.globalAlpha);
        }
    };

    const makeGrad = (pat) => ({
        _cairoPat: pat,
        addColorStop(offset, color) {
            const [r, g, b, a] = parseColor(color);
            pat.addColorStopRGBA(offset, r, g, b, a * state.globalAlpha);
        }
    });

    const ctx = {
        get fillStyle() { return state.fillStyle; },
        set fillStyle(v) { state.fillStyle = v; },
        get strokeStyle() { return state.strokeStyle; },
        set strokeStyle(v) { state.strokeStyle = v; },
        get lineWidth() { return state.lineWidth; },
        set lineWidth(v) { state.lineWidth = v; },
        get font() { return state.font; },
        set font(v) { state.font = v; },
        get textAlign() { return state.textAlign; },
        set textAlign(v) { state.textAlign = v; },
        get textBaseline() { return state.textBaseline; },
        set textBaseline(v) { state.textBaseline = v; },
        get globalAlpha() { return state.globalAlpha; },
        set globalAlpha(v) { state.globalAlpha = v; },
        get shadowColor() { return state.shadowColor; },
        set shadowColor(v) { state.shadowColor = v; },
        get shadowBlur() { return state.shadowBlur; },
        set shadowBlur(v) { state.shadowBlur = v; },
        get imageSmoothingEnabled() { return state.imageSmoothingEnabled; },
        set imageSmoothingEnabled(v) { state.imageSmoothingEnabled = v; },

        createLinearGradient(x0, y0, x1, y1) { return makeGrad(new Cairo.LinearGradient(x0, y0, x1, y1)); },
        createRadialGradient(x0, y0, r0, x1, y1, r1) { return makeGrad(new Cairo.RadialGradient(x0, y0, r0, x1, y1, r1)); },

        save() { stateStack.push({ ...state }); cr.save(); },
        restore() { cr.restore(); if (stateStack.length) state = stateStack.pop(); },
        translate(x, y) { cr.translate(x, y); },
        setTransform(a, b, c, d, e, f) {
            cr.identityMatrix();
            if (e || f) cr.translate(e, f);
            if (a !== 1 || d !== 1) cr.scale(a, d);
        },
        rect(x, y, w, h) { cr.rectangle(x, y, w, h); },
        clearRect(x, y, w, h) {
            cr.save(); cr.setOperator(Cairo.Operator.CLEAR);
            cr.rectangle(x, y, w, h); cr.fill(); cr.restore();
        },
        fillRect(x, y, w, h) {
            applyFillSource();
            cr.rectangle(x, y, w, h); cr.fill();
        },
        strokeRect(x, y, w, h) {
            const [r, g, b, a] = parseColor(state.strokeStyle);
            cr.setSourceRGBA(r, g, b, a * state.globalAlpha);
            cr.setLineWidth(state.lineWidth); cr.rectangle(x, y, w, h); cr.stroke();
        },
        beginPath() { cr.newPath(); },
        closePath() { cr.closePath(); },
        moveTo(x, y) { cr.moveTo(x, y); },
        lineTo(x, y) { cr.lineTo(x, y); },
        arc(x, y, r, s, e) { cr.arc(x, y, r, s, e); },
        clip() { cr.clip(); },
        setLineDash(arr) { cr.setDash(arr || [], 0); },
        stroke() {
            const [r, g, b, a] = parseColor(state.strokeStyle);
            cr.setSourceRGBA(r, g, b, a * state.globalAlpha);
            cr.setLineWidth(state.lineWidth); cr.stroke();
        },
        fill() {
            applyFillSource();
            cr.fill();
        },
        measureText(text) {
            const sz = parseFontSize(state.font);
            const [fam, wt] = pickCairoFont(state.font);
            cr.selectFontFace(fam, Cairo.FontSlant.NORMAL, wt);
            cr.setFontSize(sz);
            const ext = cr.textExtents(String(text));
            return { width: ext.xAdvance || String(text).length * sz * 0.56 };
        },
        fillText(text, x, y) {
            const txt = String(text);
            const sz = parseFontSize(state.font);
            const [fam, wt] = pickCairoFont(state.font);
            cr.selectFontFace(fam, Cairo.FontSlant.NORMAL, wt);
            cr.setFontSize(sz);
            const ext = cr.textExtents(txt);
            let drawX = x;
            if (state.textAlign === 'center') drawX -= (ext.xAdvance / 2);
            else if (state.textAlign === 'right') drawX -= ext.xAdvance;
            let drawY = y;
            if (state.textBaseline === 'top') drawY += sz * 0.82;
            else if (state.textBaseline === 'middle') drawY += sz * 0.32;
            const [r, g, b, a] = parseColor(state.fillStyle);
            cr.setSourceRGBA(r, g, b, a * state.globalAlpha);
            cr.moveTo(drawX, drawY);
            cr.showText(txt);
        },
        getImageData() { return { data: [] }; },
        putImageData() {}
    };

    return { surface, ctx, savePng(f) { surface.writeToPNG(`${SCREENSHOT_DIR}/${f}`); } };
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
globalThis.window.addEventListener = () => {};
globalThis.window.removeEventListener = () => {};

const canvasWrap = createCairoCanvas(960, 540);
const mockCanvasEl = {
    width: 960, height: 540, style: {},
    getContext: () => canvasWrap.ctx,
    addEventListener: () => {}, removeEventListener: () => {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 960, height: 540 })
};
const mockEl = { style: {}, classList: { add: () => {}, remove: () => {}, contains: () => false } };
globalThis.document = {
    hidden: false, fullscreenElement: null,
    addEventListener: () => {}, removeEventListener: () => {},
    getElementById: (id) => (id === 'gameCanvas' ? mockCanvasEl : mockEl)
};
globalThis.performance = { now: () => 0 };
globalThis.requestAnimationFrame = () => {};
globalThis.setTimeout = () => 0;
globalThis.clearTimeout = () => {};

const scripts = [
    'js/core/event-bus.js',
    'js/utils.js', 'js/gfx3d.js', 'js/audio.js', 'js/input.js', 'js/state.js', 'js/renderer.js',
    'js/core/ds-algorithms.js', 'js/core/scene-base.js', 'js/core/mechanic-factory.js',
    'js/content-bank.js', 'js/content-bank-extra.js',
    'js/mechanics.js', 'js/mechanics-advanced.js', 'js/tutorial-lessons.js', 'js/tutorial-labs.js',
    'js/scenes/tutorial.js', 'js/scenes/title.js', 'js/scenes/hub.js',
    'js/scenes/briefing.js', 'js/scenes/drill.js', 'js/scenes/challenge.js',
    'js/scenes/boss-quiz.js', 'js/scenes/codex.js', 'js/scenes/settings.js',
    'js/scenes/leaderboard.js', 'js/scenes/game-over.js', 'js/scenes/victory.js',
    'js/scene-manager.js', 'js/game.js'
];
for (const script of scripts) {
    const code = readText(script).replace(/^const ([A-Za-z0-9_]+)\s*=/gm, 'globalThis.$1 =');
    (0, eval)(code);
}

function stepFrames(count, dt = 0.05) {
    for (let i = 0; i < count; i++) {
        SceneManager.update(dt);
        canvasWrap.ctx.setTransform(1, 0, 0, 1, 0, 0);
        SceneManager.render(canvasWrap.ctx, 960, 540);
        InputManager.endFrame();
    }
}
function pressKey(key) { InputManager.justPressed[key] = true; stepFrames(1, 0.016); }
function completeTransition() { for (let i = 0; i < 25 && SceneManager.transitioning; i++) stepFrames(1, 0.05); }
function assert(cond, msg) { if (!cond) throw new Error(msg || 'Assertion failed'); }
function assertEq(a, b, msg) { if (a !== b) throw new Error((msg || '') + ` Expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`); }

let passed = 0, failed = 0;
function test(name, fn) {
    try { fn(); passed++; print('PASS: ' + name); }
    catch (e) { failed++; print('FAIL: ' + name + ' -> ' + e.message + '\n' + e.stack); }
}

test('E2E: 3D Title -> Portal Wipe -> 14-Chapter Deep Interactive Academy -> Hub', () => {
    Game.init();
    stepFrames(25, 0.05);
    canvasWrap.savePng('v3_01_title_3d.png');

    // First-time player pressing Enter goes automatically into Tutorial first!
    assert(!GameState.tutorialCompleted, 'Fresh player starts with tutorialCompleted=false');
    pressKey('Enter');
    stepFrames(6, 0.05);
    canvasWrap.savePng('v4_portal_transition.png');
    completeTransition();
    assertEq(SceneManager.currentSceneId, 'tutorial');
    stepFrames(22, 0.05);

    for (let idx = 0; idx < TutorialScene.totalPages; idx++) {
        // Exercise rich widescreen sub-lessons, custom inputs, mini-quizzes & calculations!
        if (idx === 0) { pressKey(' '); stepFrames(8, 0.05); canvasWrap.savePng('v5_tut_ch01_mission.png'); }
        if (idx === 1) { pressKey('e'); pressKey(' '); pressKey('8'); stepFrames(8, 0.05); canvasWrap.savePng('v5_tut_ch02_cache.png'); }
        if (idx === 2) { pressKey(' '); pressKey(' '); pressKey(' '); pressKey('e'); pressKey('8'); stepFrames(8, 0.05); canvasWrap.savePng('v5_tut_ch03_binary_search.png'); }
        if (idx === 3) { pressKey('Tab'); stepFrames(12, 0.05); canvasWrap.savePng('v5_tut_ch04_bigo.png'); }
        if (idx === 4) { pressKey('a'); pressKey('e'); stepFrames(8, 0.05); canvasWrap.savePng('v5_tut_ch05_dynarray.png'); }
        if (idx === 5) { pressKey(' '); pressKey(' '); pressKey(' '); pressKey('8'); stepFrames(8, 0.05); canvasWrap.savePng('v5_tut_ch06_recursion.png'); }
        if (idx === 6) { pressKey('Tab'); pressKey('ArrowRight'); stepFrames(8, 0.05); canvasWrap.savePng('v5_tut_ch07_ringbuffer.png'); }
        if (idx === 7) { pressKey(' '); pressKey(' '); stepFrames(8, 0.05); canvasWrap.savePng('v5_tut_ch08_revlist.png'); }
        if (idx === 8) {
            pressKey('i');
            InputManager.typedChars = ['Z', 'E', 'D'];
            pressKey('Enter');
            pressKey('7');
            stepFrames(8, 0.05);
            canvasWrap.savePng('v5_tut_ch09_hash.png');
        }
        if (idx === 10) { pressKey('Tab'); pressKey(' '); pressKey(' '); stepFrames(8, 0.05); canvasWrap.savePng('v5_tut_ch11_traversal.png'); }
        if (idx === 11) { pressKey('ArrowUp'); pressKey(' '); pressKey('8'); stepFrames(8, 0.05); canvasWrap.savePng('v5_tut_ch12_heap_math.png'); }
        if (idx === 12) { pressKey('m'); pressKey('b'); pressKey(' '); pressKey(' '); stepFrames(8, 0.05); canvasWrap.savePng('v5_tut_ch13_graph_blocked.png'); }
        if (idx === 13) { pressKey('ArrowUp'); pressKey('2'); stepFrames(10, 0.05); canvasWrap.savePng('v5_tut_ch14_mastery.png'); }

        if (TutorialScene.typewriter && !TutorialScene.typewriter.done) pressKey('Enter');
        pressKey('Enter');
        stepFrames(18, 0.05);
    }

    completeTransition();
    assertEq(SceneManager.currentSceneId, 'hub');
    assert(GameState.tutorialCompleted, 'Tutorial should mark completed');

    // Returning player on Title jumps straight to Hub!
    SceneManager.setInitialScene('title');
    stepFrames(15, 0.05);
    pressKey('Enter');
    completeTransition();
    assertEq(SceneManager.currentSceneId, 'hub');
});

test('E2E: All 10 Stages 3D Render (Briefing -> Drill -> Challenge -> BossQuiz -> Victory)', () => {
    // Dismiss PIXEL welcome in Hub
    if (HubScene.showDialog && !HubScene.pixelDialog.done) pressKey('Enter');
    if (HubScene.showDialog) pressKey('Enter');
    canvasWrap.savePng('v2_06_hub_3d.png');

    const order = ContentBank.getCabinetOrder();

    for (let idx = 0; idx < order.length; idx++) {
        const id = order[idx];
        // Enter current unlocked stage
        HubScene.selectedCabinet = idx;
        pressKey('Enter');
        completeTransition();
        assertEq(SceneManager.currentSceneId, 'briefing', `Expected briefing for ${id}`);
        stepFrames(25, 0.05);
        // Step through lines to trigger animations
        pressKey('Enter'); pressKey('Enter'); pressKey('Enter'); pressKey('Enter');
        stepFrames(25, 0.05);
        if (['stack', 'array', 'bst', 'finale'].includes(id)) {
            canvasWrap.savePng(`v2_briefing_${id}.png`);
        }

        // Skip to Drill
        pressKey('Escape');
        completeTransition();
        assertEq(SceneManager.currentSceneId, 'drill');
        stepFrames(10, 0.05);
        pressKey('Enter'); // dismiss instructions

        const ops = ContentBank.getCabinet(id).drill.operations;
        const mech = StructureMechanics.get(ContentBank.getCabinet(id).mechanic);
        if (id === 'bst') canvasWrap.savePng('v2_drill_bst_3d.png');

        // Simulate clearing drill reps via valid actions
        while (!DrillScene.completed) {
            const op = ops[DrillScene.opIndex % ops.length];
            if (id === 'stack') pressKey(op.type === 'push' ? 'ArrowUp' : 'ArrowDown');
            else if (id === 'queue') pressKey(op.type === 'enqueue' ? 'ArrowRight' : 'ArrowLeft');
            else if (id === 'array') {
                DrillScene.mechState.cursor = op.index;
                pressKey(op.type === 'read' ? ' ' : (op.type === 'insert' ? 'ArrowUp' : 'ArrowDown'));
            } else if (id === 'linked-list') {
                if (op.type === 'splice') DrillScene.mechState.ptr = DrillScene.mechState.nodes.indexOf(op.after);
                if (op.type === 'unlink') DrillScene.mechState.ptr = DrillScene.mechState.nodes.indexOf(op.target);
                pressKey(op.type === 'prepend' ? 'ArrowUp' : (op.type === 'splice' ? ' ' : 'ArrowDown'));
            } else if (id === 'midpoint') {
                const map = { stack: '1', queue: '2', array: '3', 'linked-list': '4' };
                pressKey(map[op.expected]);
            } else if (id === 'hash-table') {
                DrillScene.mechState.selectedBucket = op.value.charCodeAt(0) % 5;
                pressKey(' ');
            } else if (id === 'bst') {
                const cur = DrillScene.mechState.currentNode;
                pressKey(op.value < cur.val ? 'ArrowLeft' : 'ArrowRight');
            } else if (id === 'heap') {
                pressKey(op.type === 'admit' ? 'ArrowUp' : (op.type === 'bubble' ? ' ' : 'ArrowDown'));
            } else if (id === 'graph') {
                const choices = mech.GRAPH.adj[DrillScene.mechState.current];
                pressKey(String(choices.indexOf(op.expected) + 1));
            } else if (id === 'finale') {
                const map = { 'hash-table': '1', bst: '2', heap: '3', graph: '4' };
                pressKey(map[op.expected]);
            }
        }
        assert(DrillScene.completed, `Drill must complete for ${id}`);

        // Enter Challenge
        pressKey('Enter');
        completeTransition();
        assertEq(SceneManager.currentSceneId, 'challenge');
        stepFrames(6, 0.05);

        if (id === 'queue') {
            ChallengeScene.mechState.cutter = { x: 320, speed: 90 };
            stepFrames(3, 0.05);
            canvasWrap.savePng('v4_challenge_queue_cutter.png');
        }
        if (id === 'heap') {
            ChallengeScene.mechState.heap = [3, 6, 8, 1];
            pressKey(' ');
            stepFrames(2, 0.05);
            canvasWrap.savePng('v4_challenge_heap_swap.png');
        }
        if (id === 'graph') {
            pressKey('1');
            stepFrames(2, 0.05);
            canvasWrap.savePng('v4_challenge_graph_blocked.png');
        }
        if (['stack', 'array', 'linked-list', 'midpoint', 'hash-table', 'bst', 'heap', 'graph', 'finale'].includes(id)) {
            canvasWrap.savePng(`v3_challenge_${id}.png`);
        }

        // Complete Challenge threshold cleanly
        ChallengeScene.score = ChallengeScene.scoreThreshold + 40;
        ChallengeScene.timeLeft = 0.01;
        stepFrames(2, 0.05);
        assert(ChallengeScene.gameOver && ChallengeScene.passed, `Challenge must pass for ${id}`);

        // Enter Boss Quiz
        pressKey('Enter');
        completeTransition();
        assertEq(SceneManager.currentSceneId, 'boss-quiz');
        stepFrames(40, 0.05);
        if (BossQuizScene.phase === 'intro' && BossQuizScene.bossDialog && !BossQuizScene.bossDialog.done) pressKey('Enter');
        if (BossQuizScene.phase === 'intro') pressKey('Enter');
        stepFrames(6, 0.05);
        if (id === 'finale') canvasWrap.savePng('v2_boss_finale_null.png');

        let guard = 0;
        while (BossQuizScene.phase === 'question' && guard < 15) {
            const q = BossQuizScene.questions[BossQuizScene.currentQuestion];
            pressKey(String(q.correct + 1));
            stepFrames(12, 0.05);
            pressKey('Enter');
            guard++;
        }
        assertEq(BossQuizScene.phase, 'victory', `Boss defeated for ${id}`);

        // Victory -> Hub
        pressKey('Enter');
        completeTransition();
        assertEq(SceneManager.currentSceneId, 'victory');
        stepFrames(18, 0.05);
        if (id === 'finale') canvasWrap.savePng('v2_victory_finale.png');
        stepFrames(10, 0.05);
        pressKey('Enter');
        completeTransition();
        assertEq(SceneManager.currentSceneId, 'hub');
        if (HubScene.showDialog && !HubScene.pixelDialog.done) pressKey('Enter');
        if (HubScene.showDialog) pressKey('Enter');
    }

    assertEq(GameState.hubRestored, 100, 'All 10 stages cleared -> 100% restored');
    canvasWrap.savePng('v2_07_hub_100pct.png');

    // Open Codex with all 10 tabs unlocked
    pressKey('c');
    completeTransition();
    assertEq(SceneManager.currentSceneId, 'codex');
    stepFrames(4, 0.05);
    canvasWrap.savePng('v2_08_codex_3d.png');
});

print(`\n=== INTEGRATION TEST SUMMARY: ${passed} passed, ${failed} failed ===`);
if (failed > 0) throw new Error(`${failed} integration test(s) failed`);
