// ============================================================
// js/tutorial-labs.js — Strategy + Registry Pattern for Interactive Labs
// Each of the 14 Academy chapters registers one cohesive Strategy module:
//   { controls, execute, applyExample, submitInput, autoStep, calcReport, renderCenter }
// Eliminates all multi-file 14-branch switch statements (Open/Closed Principle).
// ============================================================

const TutorialLabRegistry = {
    _labs: {},

    register(id, strategy) {
        this._labs[id] = strategy;
    },

    get(id) {
        return this._labs[id] || null;
    },

    ids() {
        return Object.keys(this._labs);
    }
};

// Shared Lab Helpers (reusing DSAlgorithms where applicable)
const _LabHelpers = {
    stepRecursion(st) {
        st.recStep = (st.recStep + 1) % 7;
        const isPow = st.stackVariant === 'pow23';
        const states = isPow ? [
            { frames: [{ fn: 'main()', arg: 'pow(2,3)', status: 'CALLING', ret: null }], note: 'Step 0/6: main() calls pow(2, 3) to compute 2^3.' },
            { frames: [{ fn: 'main()', arg: 'wait', status: 'PAUSED', ret: null }, { fn: 'pow(2,3)', arg: '2 * pow(2,2)', status: 'ACTIVE', ret: null }], note: 'Step 1/6: Pushed pow(2,3), waiting for pow(2,2)!' },
            { frames: [{ fn: 'main()', arg: 'wait', status: 'PAUSED', ret: null }, { fn: 'pow(2,3)', arg: 'wait', status: 'PAUSED', ret: null }, { fn: 'pow(2,2)', arg: '2 * pow(2,1)', status: 'ACTIVE', ret: null }], note: 'Step 2/6: Pushed pow(2,2), waiting for pow(2,1)!' },
            { frames: [{ fn: 'main()', arg: 'wait', status: 'PAUSED', ret: null }, { fn: 'pow(2,3)', arg: 'wait', status: 'PAUSED', ret: null }, { fn: 'pow(2,2)', arg: 'wait', status: 'PAUSED', ret: null }, { fn: 'pow(2,0)', arg: 'BASE e=0!', status: 'RETURN 1', ret: 1 }], note: 'Step 3/6: BASE CASE e=0 hits! Returns 1!' },
            { frames: [{ fn: 'main()', arg: 'wait', status: 'PAUSED', ret: null }, { fn: 'pow(2,3)', arg: 'wait', status: 'PAUSED', ret: null }, { fn: 'pow(2,2)', arg: '2 * 2 = 4', status: 'RETURN 4', ret: 4 }], note: 'Step 4/6: Unwinding LIFO -> pow(2,2) computes 4!' },
            { frames: [{ fn: 'main()', arg: 'wait', status: 'PAUSED', ret: null }, { fn: 'pow(2,3)', arg: '2 * 4 = 8', status: 'RETURN 8', ret: 8 }], note: 'Step 5/6: Unwinding LIFO -> pow(2,3) computes 2*4 = 8!' },
            { frames: [{ fn: 'main()', arg: 'ans = 8', status: 'DONE!', ret: 8 }], note: 'Step 6/6: main() receives 2^3 = 8! Peak stack depth = O(e).' }
        ] : [
            { frames: [{ fn: 'main()', arg: 'n=3', status: 'CALLING...', ret: null }], note: 'Step 0/6: main() prepares to call fact(3). Press [SPACE] STEP!' },
            { frames: [{ fn: 'main()', arg: 'wait fact(3)', status: 'PAUSED', ret: null }, { fn: 'fact(3)', arg: '3 * fact(2)', status: 'ACTIVE', ret: null }], note: 'Step 1/6: Pushed fact(3). Pauses to call fact(2)!' },
            { frames: [{ fn: 'main()', arg: 'wait', status: 'PAUSED', ret: null }, { fn: 'fact(3)', arg: 'wait fact(2)', status: 'PAUSED', ret: null }, { fn: 'fact(2)', arg: '2 * fact(1)', status: 'ACTIVE', ret: null }], note: 'Step 2/6: Pushed fact(2). Pauses to call fact(1)!' },
            { frames: [{ fn: 'main()', arg: 'wait', status: 'PAUSED', ret: null }, { fn: 'fact(3)', arg: 'wait', status: 'PAUSED', ret: null }, { fn: 'fact(2)', arg: 'wait fact(1)', status: 'PAUSED', ret: null }, { fn: 'fact(1)', arg: 'BASE CASE!', status: 'RETURN 1', ret: 1 }], note: 'Step 3/6: BASE CASE HIT! fact(1) stops recursing and pops returning 1!' },
            { frames: [{ fn: 'main()', arg: 'wait', status: 'PAUSED', ret: null }, { fn: 'fact(3)', arg: 'wait', status: 'PAUSED', ret: null }, { fn: 'fact(2)', arg: '2 * 1 = 2', status: 'RETURN 2', ret: 2 }], note: 'Step 4/6: Unwinding LIFO! fact(2) computes 2*1, returns 2!' },
            { frames: [{ fn: 'main()', arg: 'wait', status: 'PAUSED', ret: null }, { fn: 'fact(3)', arg: '3 * 2 = 6', status: 'RETURN 6', ret: 6 }], note: 'Step 5/6: Unwinding LIFO! fact(3) computes 3*2, pops returning 6!' },
            { frames: [{ fn: 'main()', arg: 'ans = 6', status: 'DONE!', ret: 6 }], note: 'Step 6/6: main() receives final result = 6! Peak stack depth = O(n)!' }
        ];
        const s = states[st.recStep];
        st.recFrames = s.frames;
        st.stackNote = s.note;
        st.stackAnim = 0;
    },

    resetSearch(st, target = 44) {
        st.searchTarget = target;
        st.binLow = 0; st.binHigh = 15; st.binMid = 7;
        st.binSteps = 0; st.binFound = false; st.binDone = false;
        st.binHistory = [];
        st.linIdx = 0; st.linSteps = 0; st.linFound = false; st.linDone = false;
    },

    hashAndStoreKey(st, key) {
        const info = DSAlgorithms.hashAsciiMod(key, 5);
        st.hashLastCalc = info;
        st.hashBeamAnim = 0;
        const bucket = info.bucket;
        if (st.hashMode === 'chaining') {
            const col = st.hashBuckets[bucket].length > 0;
            if (col) st.hashCollisions++;
            st.hashBuckets[bucket].push(info.key);
            st.hashProbePath = [bucket];
            const total = st.hashBuckets.reduce((a, b) => a + b.length, 0);
            const alpha = (total / 5).toFixed(2);
            st.hashNote = col
                ? `COLLISION on [${bucket}]! Chained "${info.key}". alpha=${alpha} ${total >= 4 ? '(REHASH SOON!)' : ''}`
                : `O(1) hashed "${info.key}" (${info.sum}%5) -> bucket [${bucket}]! alpha=${alpha}`;
        } else {
            const probe = DSAlgorithms.linearProbe(st.hashProbeSlots, bucket);
            if (!probe.full) {
                if (probe.steps > 0) st.hashCollisions++;
                st.hashProbeSlots[probe.slot] = info.key;
                st.hashProbePath = probe.path;
                st.hashNote = probe.steps > 0
                    ? `Collision at [${bucket}]! Probed [${probe.path.join('->')}], placed "${info.key}" at [${probe.slot}]!`
                    : `O(1) clean slot! "${info.key}" placed directly in [${probe.slot}]!`;
            } else {
                st.hashNote = 'TABLE FULL (alpha = 1.0)! Press [R] RESET to expand & rehash!';
            }
        }
    },

    resetBst(st) {
        const n50 = { val: 50, left: null, right: null };
        n50.left = { val: 25, left: null, right: null };
        n50.right = { val: 75, left: null, right: null };
        st.bstRoot = n50;
        st.bstActive = n50;
        st.bstQueue = [35, 60, 15, 85];
        st.bstFalling = st.bstQueue.shift();
        st.bstChecks = 0;
        st.bstPacketAnim = 0;
        st.bstNote = `Compare $${st.bstFalling} vs Root $${st.bstActive.val}: press [<-] (<) or [->] (>), or [T] Skew Trap!`;
    },

    setTraversalOrder(st, mode) {
        st.travOrder = mode;
        const bstSeq = {
            inorder: [25, 35, 50, 60, 75],
            preorder: [50, 25, 35, 75, 60],
            postorder: [35, 25, 60, 75, 50],
            bfs: [50, 25, 75, 35, 60]
        };
        st.travSeq = bstSeq[mode] || bstSeq.inorder;
        st.travLabels = st.travTreeType === 'expr'
            ? { 50: '*', 25: '+', 75: '2', 35: '3', 60: '5' }
            : { 50: '50', 25: '25', 75: '75', 35: '35', 60: '60' };
        st.travStepIdx = -1;
        st.travVisited = [];
        st.travOrbFrom = 50;
        st.travOrbTo = 50;
        st.travOrbAnim = 1;
    }
};

// ============================================================
// 1. MISSION
// ============================================================
TutorialLabRegistry.register('mission', {
    controls: () => [{ id: 'pulse', x: 320, y: 408, w: 322, h: 32, label: 'FIRE CYBER PACKET TRACE [SPACE]', color: '#22f3d2', keys: [' '] }],
    execute(st, id, fx) {
        if (id === 'pulse') {
            st.missionPulse = 0;
            fx.spawnParticles(480, 200, 12, '#22f3d2');
            AudioManager.playConfirm();
        }
    },
    calcReport(st, ctxInfo) {
        return {
            formulaTitle: 'RESTORATION SCORE FORMULA:',
            formula: 'Score = (Drill + Game*Combo + Quiz) * Diff',
            lines: [
                { txt: 'Stage 1: Briefing     -> Big-O Rules', c: '#22f3d2' },
                { txt: 'Stage 2: Safe Drill   -> 4 guided ops', c: '#38e58d' },
                { txt: 'Stage 3: 3D Game      -> Combo up to 4x', c: '#ffb703' },
                { txt: 'Stage 4: Boss Debate  -> 5 Concept MCQs', c: '#e879f9' },
                '',
                { txt: `Academy Progress: CH ${ctxInfo.page + 1} / 14`, c: '#ffffff' },
                { txt: `Earned XP: ${st.xp} XP`, c: '#38e58d' },
                { txt: 'Goal: 10 Cabinets -> 100% Restored!', c: '#ffb703' }
            ],
            metricLabel: 'Track Coverage: Hardware -> Graphs',
            barVal: Math.round(((ctxInfo.page + 1) / 14) * 100), barColor: '#22f3d2',
            barText: `CH ${ctxInfo.page + 1}/14`,
            takeaway: 'Learn every calculation deeply first, then ace every Boss Debate!'
        };
    },
    renderCenter(ctx, { y0, time, st, status }) {
        const steps = [
            { x: 312, y: y0 + 24, name: '1. BRIEFING', sub: 'Theory & Math', c: '#22f3d2' },
            { x: 500, y: y0 + 24, name: '2. SAFE DRILL', sub: 'Guided Ops', c: '#38e58d' },
            { x: 500, y: y0 + 136, name: '3. 3D GAME', sub: 'Timed App', c: '#ffb703' },
            { x: 312, y: y0 + 136, name: '4. BOSS QUIZ', sub: 'Deep Debate', c: '#ff4dd2' }
        ];
        Gfx3D.drawSignalBeam(ctx, 462, y0 + 54, 500, y0 + 54, time, '#22f3d2', 2.4);
        Gfx3D.drawSignalBeam(ctx, 575, y0 + 84, 575, y0 + 136, time, '#38e58d', 2.4);
        Gfx3D.drawSignalBeam(ctx, 500, y0 + 166, 462, y0 + 166, time, '#ffb703', 2.4);
        Gfx3D.drawSignalBeam(ctx, 387, y0 + 136, 387, y0 + 84, time, '#ff4dd2', 2.4);
        for (let i = 0; i < 4; i++) {
            Gfx3D.drawBox3D(ctx, steps[i].x, steps[i].y, 150, 58, 8, {
                color: steps[i].c, label: steps[i].name, sublabel: steps[i].sub,
                highlighted: Math.floor(st.missionPulse * 4) === i
            });
        }
        const seg = Math.floor(st.missionPulse * 4) % 4;
        const nxt = (seg + 1) % 4;
        Gfx3D.drawAnimatedPacket(ctx, steps[seg].x + 75, steps[seg].y + 29, steps[nxt].x + 75, steps[nxt].y + 29, (st.missionPulse * 4) % 1, '#ffb703', 'XP', 18);
        status('Press [SPACE] to trace a live Restoration Packet through all 4 stages!');
    }
});

// ============================================================
// 2. RAM & L1 CACHE LINES
// ============================================================
TutorialLabRegistry.register('memory', {
    controls(st) {
        const isArr = st.memCacheMode === 'array';
        return [
            { id: 'mode', x: 298, y: 408, w: 178, h: 32, label: `MODE: ${isArr ? 'ARRAY' : 'NODES'} [M]`, color: '#38bdf8', keys: ['m'] },
            { id: 'fetch', x: 484, y: 408, w: 180, h: 32, label: 'RUN CPU FETCH [SPC]', color: '#38e58d', keys: [' '] }
        ];
    },
    execute(st, id) {
        if (id === 'mode') st.memCacheMode = st.memCacheMode === 'array' ? 'linked' : 'array';
        st.memCacheStep = 0; st.memCacheCycles = 0; st.memCacheRunning = true; st.memPacketProg = 0;
        AudioManager.playConfirm();
    },
    autoStep(st) { this.execute(st, 'fetch'); },
    applyExample(st, exIdx) {
        st.memCacheMode = exIdx === 2 ? 'linked' : 'array';
        st.memElemSize = exIdx === 1 ? 16 : 4;
        st.memCacheStep = 0; st.memCacheCycles = 0; st.memPacketProg = 0; st.memCacheRunning = true;
    },
    calcReport(st) {
        const isArr = st.memCacheMode === 'array';
        const stride = st.memElemSize || 4;
        const perLine = Math.floor(64 / stride);
        return {
            formulaTitle: 'ADDRESS & CACHE LINE MATH:',
            formula: 'addr(i) = Base + i * Size | Line = 64B',
            lines: isArr ? [
                { txt: `Element Size = ${stride} Bytes`, c: '#22f3d2' },
                { txt: `64B Cache Line / ${stride}B = ${perLine} elems/hit`, c: '#38e58d' },
                { txt: `[0] @ 0x100  (Fetch triggers Line!)`, c: '#ffffff' },
                { txt: `[1] @ 0x${(0x100 + stride).toString(16).toUpperCase()}  -> L1 HIT! (~0ns)`, c: '#38e58d' },
                { txt: `[2] @ 0x${(0x100 + stride * 2).toString(16).toUpperCase()}  -> L1 HIT! (~0ns)`, c: '#38e58d' },
                { txt: `[3] @ 0x${(0x100 + stride * 3).toString(16).toUpperCase()}  -> L1 HIT! (~0ns)`, c: '#38e58d' },
                { txt: 'Total Latency: 1 cycle (~1 ns)', c: '#ffb703' }
            ] : [
                { txt: 'Scattered Heap Addresses:', c: '#e879f9' },
                { txt: 'Node 1 @ 0x2A  -> RAM MISS #1 (100ns)', c: '#ff4d6d' },
                { txt: 'Node 2 @ 0x8F  -> RAM MISS #2 (100ns)', c: '#ff4d6d' },
                { txt: 'Node 3 @ 0x41  -> RAM MISS #3 (100ns)', c: '#ff4d6d' },
                { txt: 'Node 4 @ 0xC2  -> RAM MISS #4 (100ns)', c: '#ff4d6d' },
                { txt: 'Total = 4 * 100 = 400 ns stall!', c: '#ffb703' },
                { txt: 'Penalty: 400x slower than Array!', c: '#ff4d6d' }
            ],
            metricLabel: isArr ? 'Cache Efficiency: 100% (1 burst)' : 'Cache Miss Penalty: 400x SLOWER',
            barVal: isArr ? 100 : 12, barColor: isArr ? '#38e58d' : '#ff4d6d',
            barText: `${st.memCacheCycles} cycles`,
            takeaway: 'Contiguous memory unlocks CPU hardware prefetcher for massive speed!'
        };
    },
    renderCenter(ctx, { cx, y0, time, st, status }) {
        const isArr = st.memCacheMode === 'array';
        Gfx3D.drawBox3D(ctx, cx - 72, y0 + 8, 144, 48, 8, {
            color: '#22f3d2', label: 'CPU L1 CACHE', sublabel: `${st.memCacheCycles} cycles`, highlighted: st.memCacheRunning
        });
        if (isArr) {
            const stride = st.memElemSize || 4;
            const vals = ['ANA', 'BEN', 'ZOE', 'KAI'];
            if (st.memCacheStep >= 1) Gfx3D.drawGlowRing(ctx, cx, y0 + 150, 44, '#38e58d', time, '1 x 64B LINE HIT!');
            if (st.memCacheRunning) Gfx3D.drawAnimatedPacket(ctx, cx, y0 + 56, cx, y0 + 120, st.memPacketProg, '#38e58d', 'BURST', 12);
            for (let i = 0; i < 4; i++) {
                const hit = st.memCacheStep >= 1;
                Gfx3D.drawBox3D(ctx, 308 + i * 88, y0 + 118, 84, 56, 7, {
                    color: hit ? '#38e58d' : '#38bdf8', label: vals[i], sublabel: '0x' + (0x100 + i * stride).toString(16).toUpperCase(), highlighted: hit
                });
            }
            status(`Spatial Locality: 1 L1 burst loaded all ${4 * stride}B neighbors (~1ns)!`);
        } else {
            const nodes = [
                { x: 306, y: y0 + 96, v: 'ANA', a: '0x2A' }, { x: 398, y: y0 + 168, v: 'BEN', a: '0x8F' },
                { x: 490, y: y0 + 96, v: 'ZOE', a: '0x41' }, { x: 582, y: y0 + 168, v: 'KAI', a: '0xC2' }
            ];
            for (let i = 0; i < 3; i++) Gfx3D.drawSignalBeam(ctx, nodes[i].x + 38, nodes[i].y + 22, nodes[i + 1].x + 38, nodes[i + 1].y + 22, time, '#e879f9', 2);
            for (let i = 0; i < nodes.length; i++) {
                Gfx3D.drawBox3D(ctx, nodes[i].x, nodes[i].y, 76, 44, 7, { color: st.memCacheStep > i ? '#ff4d6d' : '#a855f7', label: nodes[i].v, sublabel: `@${nodes[i].a}`, highlighted: st.memCacheStep > i });
            }
            if (st.memCacheRunning && st.memCacheStep < nodes.length) {
                const tgt = nodes[st.memCacheStep];
                Gfx3D.drawAnimatedPacket(ctx, cx, y0 + 56, tgt.x + 38, tgt.y + 22, st.memPacketProg, '#ff4d6d', 'MISS', 18);
            }
            status('4 Cache Misses! Random pointers force slow RAM round-trips (~400ns)!');
        }
    }
});

// ============================================================
// 3. LINEAR SCAN vs BINARY SEARCH
// ============================================================
TutorialLabRegistry.register('search', {
    controls: () => [
        { id: 'step', x: 298, y: 408, w: 236, h: 32, label: 'COMPARE STEP [SPACE]', color: '#38e58d', keys: [' '] },
        { id: 'reset', x: 542, y: 408, w: 122, h: 32, label: 'RESET [R]', color: '#38bdf8', keys: ['r'] }
    ],
    execute(st, id) {
        if (id === 'step') {
            if (!st.binDone) {
                const res = DSAlgorithms.binarySearchStep(st.searchArr, st.searchTarget, st.binLow, st.binHigh);
                if (res.mid >= 0) {
                    st.binSteps++;
                    st.binMid = res.mid; st.binLow = res.low; st.binHigh = res.high;
                    st.binFound = res.found; st.binDone = res.done;
                    st.binHistory.push({ step: st.binSteps, low: st.binLow, high: st.binHigh, mid: res.mid, val: res.val, cmp: res.cmp, action: res.action });
                } else {
                    st.binDone = true;
                }
            }
            if (!st.linDone && !st.linFound) {
                if (st.linIdx < st.searchArr.length) {
                    st.linSteps++;
                    if (st.searchArr[st.linIdx] === st.searchTarget) { st.linFound = true; st.linDone = true; }
                    else { st.linIdx++; if (st.linIdx >= st.searchArr.length) st.linDone = true; }
                } else st.linDone = true;
            }
            AudioManager.playSelect();
        } else {
            _LabHelpers.resetSearch(st, st.searchTarget);
            AudioManager.playBack();
        }
    },
    autoStep(st) { this.execute(st, st.binDone && st.linDone ? 'reset' : 'step'); },
    applyExample(st, exIdx) { _LabHelpers.resetSearch(st, [44, 70, 42][exIdx] || 44); },
    submitInput(st, val) {
        const num = parseInt(val, 10);
        if (isNaN(num)) return false;
        _LabHelpers.resetSearch(st, Utils.clamp(num, 0, 99));
        return true;
    },
    calcReport(st) {
        const hLines = st.binHistory.slice(-4).map(h => ({
            txt: `#${h.step}: m=${h.mid}(${h.val}${h.cmp}${st.searchTarget})->${h.action}`,
            c: h.action === 'FOUND!' ? '#38e58d' : '#e2e8f0'
        }));
        while (hLines.length < 4) hLines.push({ txt: '(press [SPACE] to log step)', c: '#475569' });
        const ratio = st.binSteps > 0 ? (st.linSteps / st.binSteps).toFixed(1) : '1.0';
        return {
            formulaTitle: 'MIDPOINT HALVING FORMULA:',
            formula: 'mid = floor((low + high) / 2)',
            lines: [
                { txt: `Bounds: low=${st.binLow}, high=${st.binHigh}`, c: '#22f3d2' },
                { txt: 'Max worst-case = log2(16) = 4 steps', c: '#ffb703' },
                ...hLines,
                { txt: 'At N=1,000,000: Binary = 20 ops', c: '#38e58d' },
                { txt: 'vs Linear Scan = 1,000,000 ops!', c: '#ff4d6d' }
            ],
            metricLabel: `Speedup here: ${st.linSteps} vs ${st.binSteps} (${ratio}x)`,
            barVal: Math.min(100, st.binSteps * 25), barColor: '#38e58d',
            barText: `Bin:${st.binSteps} | Lin:${st.linSteps}`,
            takeaway: 'Every comparison cuts remaining records in half: N -> N/2 -> N/4!'
        };
    },
    renderCenter(ctx, { y0, st, status }) {
        Utils.drawText(ctx, `BINARY SEARCH (#${st.searchTarget}) • ${st.binSteps} op(s) ${st.binFound ? 'FOUND!' : (st.binDone ? 'NOT IN ARRAY' : '')}`, 304, y0 + 4, { size: 8.5, color: '#38e58d', font: 'display', shadow: false });
        for (let i = 0; i < 16; i++) {
            const bx = 304 + (i % 8) * 44, by = y0 + 24 + Math.floor(i / 8) * 38;
            const inR = i >= st.binLow && i <= st.binHigh;
            const isMid = !st.binDone && st.binSteps > 0 && i === st.binMid;
            const isFnd = st.binFound && st.searchArr[i] === st.searchTarget;
            ctx.fillStyle = isFnd ? '#38e58d' : (isMid ? '#ffb703' : (inR ? '#192a56' : '#0b1020'));
            ctx.fillRect(bx, by, 40, 30);
            ctx.strokeStyle = isFnd ? '#ffffff' : (inR ? '#22f3d2' : '#1e293b');
            ctx.strokeRect(bx, by, 40, 30);
            Utils.drawText(ctx, String(st.searchArr[i]), bx + 20, by + 8, { size: 8.5, color: isFnd || isMid ? '#070b1a' : (inR ? '#ffffff' : '#475569'), align: 'center', shadow: false, font: 'mono' });
        }
        Utils.drawText(ctx, `LINEAR SCAN (#${st.searchTarget}) • ${st.linSteps} op(s) ${st.linFound ? 'FOUND!' : ''}`, 304, y0 + 112, { size: 8.5, color: '#ffb703', font: 'display', shadow: false });
        for (let i = 0; i < 16; i++) {
            const bx = 304 + (i % 8) * 44, by = y0 + 132 + Math.floor(i / 8) * 32;
            const past = i < st.linIdx, cur = i === st.linIdx && !st.linDone, fnd = st.linFound && st.searchArr[i] === st.searchTarget;
            ctx.fillStyle = fnd ? '#38e58d' : (cur ? '#ffb703' : (past ? '#3f1d2b' : '#131d3d'));
            ctx.fillRect(bx, by, 40, 26);
            ctx.strokeStyle = fnd ? '#ffffff' : '#ffb703';
            ctx.strokeRect(bx, by, 40, 26);
            Utils.drawText(ctx, String(st.searchArr[i]), bx + 20, by + 6, { size: 8.5, color: fnd || cur ? '#070b1a' : '#eef4ff', align: 'center', shadow: false, font: 'mono' });
        }
        status('Type ANY number 0-99 below & click APPLY, then race [SPACE]!');
    }
});

// ============================================================
// 4. BIG-O SCALING
// ============================================================
TutorialLabRegistry.register('big-o', {
    controls(st) {
        const n = st.raceProgress.nSize;
        const nxt = n === 16 ? 64 : (n === 64 ? 1024 : 16);
        return [
            { id: 'race', x: 298, y: 408, w: 178, h: 32, label: 'RESTART RACE [SPC]', color: '#38e58d', keys: [' '] },
            { id: 'scale', x: 484, y: 408, w: 180, h: 32, label: `SCALE N->${nxt} [N]`, color: '#38bdf8', keys: ['n'] }
        ];
    },
    execute(st, id) {
        const sizes = [16, 64, 1024];
        const nextSize = id === 'scale' ? sizes[(sizes.indexOf(st.raceProgress.nSize) + 1) % sizes.length] : st.raceProgress.nSize;
        st.raceProgress = { o1: 0, olog: 0, on: 0, on2: 0, running: true, nSize: nextSize };
        id === 'scale' ? AudioManager.playSelect() : AudioManager.playConfirm();
    },
    applyExample(st, exIdx) {
        st.raceProgress = { o1: 0, olog: 0, on: 0, on2: 0, running: true, nSize: [16, 64, 1024][exIdx] || 64 };
    },
    calcReport(st) {
        const n = st.raceProgress.nSize, lgn = Math.round(Math.log2(n)), nlgn = n * lgn, n2 = n * n;
        return {
            formulaTitle: 'OPERATION COUNT @ CPU 10^8 ops/s:',
            formula: 'Time(ms) = (Operations / 10^8) * 1000',
            lines: [
                { txt: `Input N = ${n.toLocaleString()} items:`, c: '#ffb703' },
                { txt: 'O(1)      = 1 op       (~0.01 us)', c: '#38e58d' },
                { txt: `O(log n)  = ${lgn} ops     (~0.06 us)`, c: '#22f3d2' },
                { txt: `O(n)      = ${n} ops    (${(n * 0.01).toFixed(2)} us)`, c: '#38bdf8' },
                { txt: `O(n logn) = ${nlgn.toLocaleString()} ops (${(nlgn * 0.01).toFixed(1)} us)`, c: '#e879f9' },
                { txt: `O(n^2)    = ${n2.toLocaleString()} ops`, c: '#ff4d6d' },
                { txt: 'If N=10^6 -> O(n^2) = 10^12 ops', c: '#ff4d6d' },
                { txt: '          = 16.6 MINUTES FREEZE!', c: '#ffb703' }
            ],
            metricLabel: `Quadratic / Binary ratio: ${Math.round(n2 / lgn).toLocaleString()}x`,
            barVal: Math.min(100, Math.round(st.raceProgress.olog * 100)), barColor: '#22f3d2',
            barText: `O(n^2) = ${n2.toLocaleString()} ops`,
            takeaway: 'Escaping O(n^2) to O(n log n) or O(n) is the #1 scaling superpower!'
        };
    },
    renderCenter(ctx, { cx, y0, st, status }) {
        const n = st.raceProgress.nSize;
        Utils.drawText(ctx, `LIVE LATENCY RACE AT N = ${n.toLocaleString()} ITEMS`, cx, y0 + 6, { size: 10, color: '#ffb703', align: 'center', font: 'display' });
        const racers = [
            { name: 'O(1)', ops: '1 op', val: st.raceProgress.o1, c: '#38e58d' },
            { name: 'O(log n)', ops: `${Math.round(Math.log2(n))} ops`, val: st.raceProgress.olog, c: '#22f3d2' },
            { name: 'O(n)', ops: `${n} ops`, val: st.raceProgress.on, c: '#38bdf8' },
            { name: 'O(n^2)', ops: `${(n * n).toLocaleString()} ops`, val: st.raceProgress.on2, c: '#ff4d6d' }
        ];
        racers.forEach((r, i) => {
            const ry = y0 + 36 + i * 48;
            Utils.drawText(ctx, r.name, 302, ry + 5, { size: 9, color: r.c, font: 'display', shadow: false });
            Utils.drawBar(ctx, 376, ry, 284, 24, r.val * 100, 100, { fillColor: r.c, borderColor: r.c, dynamicColor: false, showText: true, label: `${Math.round(r.val * 100)}% (${r.ops})` });
        });
        status(n === 1024 ? 'ALERT: O(n^2) > 1,000,000 ops freezes servers!' : 'Toggle Scale [N] to watch O(log n) vs O(n^2) diverge!');
    }
});

// ============================================================
// 5. DYNAMIC ARRAYS
// ============================================================
TutorialLabRegistry.register('array', {
    controls: () => [
        { id: 'left', x: 298, y: 404, w: 86, h: 28, label: 'PTR <-', color: '#38bdf8', keys: ['ArrowLeft'] },
        { id: 'right', x: 390, y: 404, w: 86, h: 28, label: 'PTR ->', color: '#38bdf8', keys: ['ArrowRight'] },
        { id: 'insert', x: 482, y: 404, w: 182, h: 28, label: 'SHIFT INSERT [SPC]', color: '#ffb703', keys: [' '] },
        { id: 'append', x: 298, y: 438, w: 178, h: 28, label: 'APPEND CAP*2 [A]', color: '#38e58d', keys: ['a'] },
        { id: 'del', x: 482, y: 438, w: 92, h: 28, label: 'DEL [D]', color: '#ff4d6d', keys: ['d'] },
        { id: 'reset', x: 580, y: 438, w: 84, h: 28, label: 'RST [R]', color: '#94a3b8', keys: ['r'] }
    ],
    submitInput(st, val) {
        const tag = String(val || '').trim().toUpperCase().slice(0, 4);
        if (!tag) return false;
        if (st.dynArr.length >= st.dynCap && st.dynCap < 8) {
            st.dynCap *= 2; st.dynResizeAnim = 1; st.dynTotalWrites += st.dynArr.length;
        }
        if (st.dynArr.length < 8) {
            const shifts = Math.max(0, st.dynArr.length - st.dynCursor);
            st.dynArr.splice(st.dynCursor, 0, tag);
            st.dynShiftAnim = 1; st.dynLastShifts = shifts;
            st.dynTotalWrites += shifts + 1; st.dynTotalOps++;
            st.dynNote = `Inserted "${tag}" at [${st.dynCursor}]: shifted ${shifts} element(s)!`;
            return true;
        }
        return false;
    },
    execute(st, id) {
        if (id === 'left' || id === 'right') {
            st.dynCursor = id === 'left' ? Math.max(0, st.dynCursor - 1) : Math.min(st.dynCap - 1, st.dynCursor + 1);
            st.dynNote = `O(1) read arr[${st.dynCursor}] = "${st.dynArr[st.dynCursor] || 'FREE'}"`;
            AudioManager.playSelect();
        } else if (id === 'insert') {
            this.submitInput(st, 'VIP');
            AudioManager.playPush();
        } else if (id === 'append') {
            const tag = `#${st.dynArr.length + 1}`;
            if (st.dynArr.length >= st.dynCap) {
                const copied = st.dynArr.length;
                st.dynCap = Math.min(8, st.dynCap * 2);
                st.dynArr.push(tag);
                st.dynResizeAnim = 1; st.dynTotalWrites += copied + 1; st.dynTotalOps++;
                st.dynNote = `OVERFLOW! Copied ${copied} items -> Cap=${st.dynCap}!`;
                AudioManager.playLevelUp();
            } else if (st.dynArr.length < 8) {
                st.dynArr.push(tag); st.dynTotalWrites++; st.dynTotalOps++; st.dynLastShifts = 0;
                st.dynNote = `Amortized O(1) append "${tag}" at [${st.dynArr.length - 1}]!`;
                AudioManager.playPush();
            }
        } else if (id === 'del' && st.dynArr.length > 0 && st.dynCursor < st.dynArr.length) {
            const shifts = Math.max(0, st.dynArr.length - 1 - st.dynCursor);
            const rem = st.dynArr.splice(st.dynCursor, 1)[0];
            st.dynLastShifts = shifts; st.dynTotalWrites += shifts; st.dynTotalOps++;
            st.dynNote = `Deleted "${rem}", shifted ${shifts} elements left (O(n))!`;
            AudioManager.playPop();
        } else if (id === 'reset') {
            this.applyExample(st, st.exampleIdx.array || 0);
            AudioManager.playBack();
        }
    },
    applyExample(st, exIdx) {
        const configs = [
            { arr: ['ANA', 'BEN', 'ZOE', 'KAI'], cap: 4, cur: 1, w: 4, n: 'EX1: 4/4 full array! Append [A] triggers Cap*=2 doubling.' },
            { arr: ['99', '85', '72'], cap: 4, cur: 1, w: 3, n: 'EX2: Scores [99,85,72]. Try [SPACE] Shift-Insert at [1]!' },
            { arr: ['A'], cap: 2, cur: 0, w: 1, n: 'EX3: Watch amortized writes stay <=2.0 as you [A] Append!' }
        ];
        const c = configs[exIdx] || configs[0];
        st.dynArr = [...c.arr]; st.dynCap = c.cap; st.dynCursor = c.cur;
        st.dynTotalWrites = c.w; st.dynTotalOps = c.w; st.dynNote = c.n;
        st.dynResizeAnim = 0; st.dynShiftAnim = 0;
    },
    calcReport(st) {
        const avg = (st.dynTotalWrites / Math.max(1, st.dynTotalOps)).toFixed(2);
        return {
            formulaTitle: 'SHIFT & AMORTIZED COST MATH:',
            formula: 'Shifts = size - idx | Avg = Writes / Ops',
            lines: [
                { txt: `Index Read arr[${st.dynCursor}]: 1 op -> O(1)`, c: '#38e58d' },
                { txt: `Last Shift Count: ${st.dynLastShifts} item(s)`, c: '#ffb703' },
                { txt: `Capacity: ${st.dynCap} slots (${st.dynArr.length} used)`, c: '#22f3d2' },
                { txt: `Total Writes Paid: ${st.dynTotalWrites}`, c: '#38bdf8' },
                { txt: `Total Operations:  ${st.dynTotalOps}`, c: '#38bdf8' },
                { txt: `Amortized Avg = ${st.dynTotalWrites}/${st.dynTotalOps} = ${avg}/op`, c: '#38e58d' },
                { txt: 'Proof (N=8): 1+2+1+4+... = 12/8 = 1.5!', c: '#cbd5e1' }
            ],
            metricLabel: `Load: ${st.dynArr.length}/${st.dynCap} slots | Avg=${avg}`,
            barVal: Math.round((st.dynArr.length / st.dynCap) * 100), barColor: '#ffb703',
            barText: `AVG ${avg} writes/op`,
            takeaway: 'Doubling capacity (cap*=2) keeps append O(1) amortized!'
        };
    },
    renderCenter(ctx, { cx, y0, time, st, status }) {
        const slots = Math.min(8, st.dynCap), cellW = slots <= 4 ? 80 : 41, gap = slots <= 4 ? 8 : 4;
        const sx = cx - (slots * (cellW + gap) - gap) / 2;
        Utils.drawText(ctx, `SIZE ${st.dynArr.length} / CAPACITY ${st.dynCap}`, cx, y0 + 8, { size: 10, color: st.dynResizeAnim > 0 ? '#38e58d' : '#ffb703', align: 'center', font: 'display' });
        for (let i = 0; i < slots; i++) {
            const bx = sx + i * (cellW + gap), val = st.dynArr[i] || '', cur = i === st.dynCursor;
            Gfx3D.drawBox3D(ctx, bx, y0 + 82, cellW, 64, 6, { color: cur ? '#ffb703' : (val ? '#38bdf8' : '#1e293b'), label: val || '-', sublabel: `[${i}]`, highlighted: cur || (st.dynResizeAnim > 0 && val) });
            if (st.dynShiftAnim > 0 && i > st.dynCursor && val) Gfx3D.drawSwapArc(ctx, bx - cellW * 0.35, y0 + 58, bx + cellW * 0.35, y0 + 58, 1, '#ff4d6d', -16);
        }
        if (st.dynResizeAnim > 0) Gfx3D.drawGlowRing(ctx, cx, y0 + 114, 56, '#38e58d', time, 'CAP *= 2 ALLOCATED!');
        status(st.dynNote);
    }
});

// ============================================================
// 6. STACK & RECURSION CALL STACK
// ============================================================
TutorialLabRegistry.register('stack', {
    controls(st) {
        const isRec = st.stackMode === 'recursion';
        const btns = [{ id: 'mode', x: 298, y: 406, w: 176, h: 30, label: `${isRec ? 'RECURSION' : 'BROWSER'} [M]`, color: '#e879f9', keys: ['m'] }];
        if (isRec) btns.push({ id: 'step', x: 482, y: 406, w: 182, h: 30, label: 'STEP FRAME [SPC]', color: '#38e58d', keys: [' '] });
        else btns.push(
            { id: 'push', x: 482, y: 406, w: 88, h: 30, label: 'PUSH [UP]', color: '#38e58d', keys: ['ArrowUp'] },
            { id: 'pop', x: 576, y: 406, w: 88, h: 30, label: 'POP [DN]', color: '#ffb703', keys: ['ArrowDown'] }
        );
        return btns;
    },
    submitInput(st, val) {
        const clean = String(val || '').trim().toUpperCase().slice(0, 5);
        if (!clean) return false;
        st.stackMode = 'browser';
        if (st.stackItems.length >= 4) st.stackItems.shift();
        st.stackItems.push(clean);
        st.stackAnim = 0; st.stackNote = `Custom PUSH("${clean}") onto Stack TOP!`;
        return true;
    },
    execute(st, id) {
        if (id === 'mode') {
            st.stackMode = st.stackMode === 'recursion' ? 'browser' : 'recursion';
            st.stackNote = st.stackMode === 'recursion' ? 'Recursion Mode: STEP [SPC] call stack!' : 'Browser Stack: [UP] Push / [DN] Pop!';
            AudioManager.playSelect();
        } else if (id === 'step') { _LabHelpers.stepRecursion(st); AudioManager.playPush(); }
        else if (id === 'push') {
            const pages = ['CART', 'PAY', 'VID', 'NEWS'];
            if (st.stackItems.length < 4) { st.stackItems.push(pages[st.stackItems.length % pages.length]); st.stackAnim = 0; st.stackNote = `PUSH("${st.stackItems[st.stackItems.length - 1]}") TOP=${st.stackItems.length}`; AudioManager.playPush(); }
        } else if (id === 'pop' && st.stackItems.length > 1) {
            const p = st.stackItems.pop(); st.stackAnim = 0; st.stackNote = `POP("${p}") LIFO!`; AudioManager.playPop();
        }
    },
    autoStep(st) { if (st.stackMode === 'recursion') this.execute(st, 'step'); },
    applyExample(st, exIdx) {
        if (exIdx <= 1) { st.stackMode = 'recursion'; st.stackVariant = exIdx === 1 ? 'pow23' : 'fact3'; st.recStep = 6; _LabHelpers.stepRecursion(st); }
        else { st.stackMode = 'browser'; st.stackItems = ['HOME', 'DOCS', 'VID']; st.stackNote = 'EX3: Browser URL Stack! Push any page or [DN] Back LIFO.'; }
    },
    calcReport(st) {
        const isRec = st.stackMode === 'recursion';
        const depth = isRec ? st.recFrames.length : st.stackItems.length;
        const bytes = depth * 64;
        return {
            formulaTitle: isRec ? 'RECURRENCE EQUATION:' : 'STACK POINTER MATH:',
            formula: isRec ? 'f(n) = n * f(n-1), base f(1) = 1' : 'Push: sp++ | Pop: sp-- | Top=s[sp]',
            lines: isRec ? [
                { txt: `Call Depth: ${depth} frame(s)`, c: '#38e58d' },
                { txt: `Stack RAM (~64B/frame) = ${bytes} Bytes`, c: '#22f3d2' },
                { txt: 'Trace fact(3):', c: '#ffb703' },
                { txt: '  Push fact(3) -> waits fact(2)', c: st.recStep >= 1 ? '#38bdf8' : '#475569' },
                { txt: '  Push fact(2) -> waits fact(1)', c: st.recStep >= 2 ? '#38bdf8' : '#475569' },
                { txt: '  Base fact(1) -> RETURNS 1!', c: st.recStep === 3 ? '#ffb703' : '#475569' },
                { txt: '  Unwind: 2 * 1 = 2 -> returns 2', c: st.recStep >= 4 ? '#38e58d' : '#475569' },
                { txt: '  Unwind: 3 * 2 = 6 -> DONE!', c: st.recStep >= 5 ? '#38e58d' : '#475569' }
            ] : [
                { txt: `Stack Depth = ${depth} / 4`, c: '#38e58d' },
                { txt: `TOP Index sp = ${depth - 1}`, c: '#ffb703' },
                { txt: `TOP Value = "${st.stackItems[depth - 1]}"`, c: '#22f3d2' },
                { txt: 'Push Cost = O(1) (no shifts!)', c: '#38e58d' },
                { txt: 'Pop Cost  = O(1) (decrement sp)', c: '#38e58d' },
                { txt: `Stack Bytes = ${bytes}B`, c: '#cbd5e1' }
            ],
            metricLabel: `Peak Stack Space: O(depth=${depth})`,
            barVal: Math.min(100, depth * 25), barColor: '#38e58d',
            barText: `DEPTH ${depth}/4 (${bytes}B)`,
            takeaway: 'Every recursive call uses hidden Stack memory proportional to depth!'
        };
    },
    renderCenter(ctx, { y0, st, status }) {
        if (st.stackMode === 'recursion') {
            Utils.drawPanel(ctx, 298, y0 + 10, 174, 186, { borderColor: '#22f3d2', radius: 8, glow: false });
            const isPow = st.stackVariant === 'pow23';
            Utils.drawText(ctx, isPow ? 'def pow(b, e):' : 'def fact(n):', 306, y0 + 22, { size: 8.5, color: '#22f3d2', font: 'mono', shadow: false });
            Utils.drawText(ctx, isPow ? ' if e==0: ret 1' : ' if n<=1: ret 1', 306, y0 + 48, { size: 8, color: st.recStep === 3 ? '#ffb703' : '#cbd5e1', font: 'mono', shadow: false });
            Utils.drawText(ctx, isPow ? ' ret b*pow(b,e-1)' : ' ret n*fact(n-1)', 306, y0 + 72, { size: 8, color: st.recStep < 3 ? '#38e58d' : '#cbd5e1', font: 'mono', shadow: false });
            Utils.drawWrappedText(ctx, `STEP ${st.recStep}/6`, 306, y0 + 112, 158, 14, { size: 8.5, color: '#ffb703', shadow: false });
            Utils.drawWrappedText(ctx, st.stackNote, 306, y0 + 134, 158, 13, { size: 7.5, color: '#eef4ff', shadow: false });
            Utils.drawPanel(ctx, 480, y0 + 10, 184, 186, { borderColor: '#38e58d', radius: 8 });
            st.recFrames.forEach((f, i) => {
                const top = i === st.recFrames.length - 1;
                Gfx3D.drawBox3D(ctx, 490, y0 + 150 - i * 40, 162, 32, 5, { color: f.ret !== null ? '#ffb703' : (top ? '#38e58d' : '#38bdf8'), label: f.fn, sublabel: f.status, highlighted: top });
            });
        } else {
            Utils.drawPanel(ctx, 356, y0 + 10, 250, 198, { borderColor: '#38e58d', radius: 10 });
            st.stackItems.forEach((item, i) => {
                const top = i === st.stackItems.length - 1;
                Gfx3D.drawBox3D(ctx, 386, y0 + 162 - i * 42, 190, 33, 6, { color: top ? '#ffb703' : '#38e58d', label: item, sublabel: top ? 'TOP' : `[${i}]`, highlighted: top });
            });
        }
        status(st.stackNote);
    }
});

// ============================================================
// 7. CIRCULAR RING QUEUE
// ============================================================
TutorialLabRegistry.register('queue', {
    controls: () => [
        { id: 'enq', x: 298, y: 408, w: 152, h: 32, label: 'ENQUEUE [RT]', color: '#38e58d', keys: ['ArrowRight'] },
        { id: 'deq', x: 456, y: 408, w: 136, h: 32, label: 'DEQUEUE [LT]', color: '#ffb703', keys: ['ArrowLeft'] },
        { id: 'reset', x: 598, y: 408, w: 66, h: 32, label: 'RST', color: '#94a3b8', keys: ['r'] }
    ],
    submitInput(st, val) {
        if (st.ringCount >= st.ringCap) { st.ringNote = 'RING FULL (6/6)! Serve [LT] first to free HEAD slot.'; return false; }
        const up = String(val || '').trim().toUpperCase();
        const label = up.startsWith('#') ? up.slice(0, 5) : '#' + up.slice(0, 4);
        const oldTail = st.ringTail;
        st.ringSlots[oldTail] = label;
        st.ringTail = DSAlgorithms.ringNext(oldTail, st.ringCap);
        st.ringCount++; st.ringPacketFrom = oldTail; st.ringPacketTo = st.ringTail; st.ringPacketAnim = 0;
        st.ringLastOp = `ENQ ${label}: (${oldTail}+1)%6=${st.ringTail}`;
        st.ringNote = `Enqueued "${label}" at [${oldTail}] -> TAIL=(${oldTail}+1)%6=${st.ringTail}!`;
        return true;
    },
    execute(st, id) {
        if (id === 'enq') {
            if (st.ringCount < st.ringCap) { this.submitInput(st, `#${st.ringNextOrder++}`); AudioManager.playPush(); }
            else { st.ringNote = 'RING FULL (6/6)! Serve FRONT [LT] first!'; AudioManager.playWrong(); }
        } else if (id === 'deq') {
            if (st.ringCount > 0) {
                const served = st.ringSlots[st.ringHead];
                st.ringSlots[st.ringHead] = null;
                const oldH = st.ringHead;
                st.ringHead = DSAlgorithms.ringNext(oldH, st.ringCap);
                st.ringCount--; st.ringPacketFrom = oldH; st.ringPacketTo = st.ringHead; st.ringPacketAnim = 0;
                st.ringLastOp = `DEQ ${served}: (${oldH}+1)%6=${st.ringHead}`;
                st.ringNote = `DEQUEUE ${served} from HEAD ${oldH} -> HEAD=(${oldH}+1)%6=${st.ringHead}!`;
                AudioManager.playPop();
            } else { st.ringNote = 'QUEUE EMPTY! Press [RT] Enqueue!'; AudioManager.playWrong(); }
        } else { this.applyExample(st, st.exampleIdx.queue || 0); AudioManager.playBack(); }
    },
    autoStep(st) { this.execute(st, st.ringCount < 5 ? 'enq' : 'deq'); },
    applyExample(st, exIdx) {
        const cfgs = [
            { s: ['#101', '#102', '#103', null, null, null], h: 0, t: 3, c: 3, n: 'EX1 Coffee Orders: HEAD=0, TAIL=3. Ready to wrap!' },
            { s: ['#109', null, null, null, '#107', '#108'], h: 4, t: 1, c: 3, n: 'EX2 Wrapped Buffer! HEAD=4 wrapped past 5 -> TAIL=1 in O(1)!' },
            { s: ['#501', '#502', '#503', '#504', '#505', null], h: 0, t: 5, c: 5, n: 'EX3 Almost Full (5/6): One [RT] Enqueue wraps TAIL to 0!' }
        ];
        const cfg = cfgs[exIdx] || cfgs[0];
        st.ringSlots = [...cfg.s]; st.ringHead = cfg.h; st.ringTail = cfg.t; st.ringCount = cfg.c;
        st.ringNote = cfg.n; st.ringLastOp = `Loaded EX${exIdx + 1}`;
    },
    calcReport(st) {
        const nextT = DSAlgorithms.ringNext(st.ringTail, 6), nextH = DSAlgorithms.ringNext(st.ringHead, 6);
        return {
            formulaTitle: 'CIRCULAR RING MODULO FORMULAS:',
            formula: 'next=(idx+1)%6 | free=CAP-count',
            lines: [
                { txt: 'Capacity N = 6 slots', c: '#22f3d2' },
                { txt: `Current HEAD = ${st.ringHead}`, c: '#ffb703' },
                { txt: `Current TAIL = ${st.ringTail}`, c: '#38e58d' },
                { txt: `Next Enq = (${st.ringTail} + 1) % 6 = ${nextT}`, c: '#38e58d' },
                { txt: `Next Deq = (${st.ringHead} + 1) % 6 = ${nextH}`, c: '#ffb703' },
                { txt: `Count = ${st.ringCount} / 6 (Free: ${6 - st.ringCount})`, c: '#38bdf8' },
                { txt: 'Shifts avoided: 0 moves (O(1)!)', c: '#e879f9' },
                { txt: `Last Op: ${st.ringLastOp}`, c: '#cbd5e1' }
            ],
            metricLabel: `Buffer Occupancy: ${st.ringCount}/6 slots`,
            barVal: Math.round((st.ringCount / 6) * 100), barColor: '#38bdf8',
            barText: `${st.ringCount}/6 USED`,
            takeaway: 'Modulo wrap reuses freed slots forever without moving any data!'
        };
    },
    renderCenter(ctx, { cx, y0, time, st, status }) {
        const rcx = cx, rcy = y0 + 106, rad = 76;
        Gfx3D.drawGlowRing(ctx, rcx, rcy, rad, '#38bdf8', time);
        const slotPos = [];
        for (let i = 0; i < 6; i++) {
            const ang = -Math.PI / 2 + (i * Math.PI * 2) / 6;
            slotPos.push({ x: rcx + Math.cos(ang) * rad, y: rcy + Math.sin(ang) * rad });
        }
        if (st.ringPacketAnim < 1 && st.ringPacketFrom !== null && st.ringPacketTo !== null) {
            const a = slotPos[st.ringPacketFrom], b = slotPos[st.ringPacketTo];
            Gfx3D.drawAnimatedPacket(ctx, a.x, a.y, b.x, b.y, st.ringPacketAnim, '#ffb703', 'PTR', 14);
        }
        for (let i = 0; i < 6; i++) {
            const ang = -Math.PI / 2 + (i * Math.PI * 2) / 6, sp = slotPos[i], val = st.ringSlots[i];
            const isH = i === st.ringHead, isT = i === st.ringTail;
            const tag = isH && isT ? 'H/T' : (isH ? 'HEAD' : (isT ? 'TAIL' : `[${i}]`));
            Gfx3D.drawSphere3D(ctx, sp.x, sp.y, 18, val ? (isH ? '#ffb703' : '#38bdf8') : '#1e293b', val || String(i), { active: isH || isT });
            Utils.drawText(ctx, tag, rcx + Math.cos(ang) * (rad + 30), rcy + Math.sin(ang) * (rad + 26), { size: 7.5, color: isH ? '#ffb703' : (isT ? '#38e58d' : '#94a3b8'), align: 'center', baseline: 'middle', font: 'mono' });
        }
        status(st.ringNote);
    }
});

// ============================================================
// 8. LINKED LISTS & 3-PTR REVERSAL
// ============================================================
TutorialLabRegistry.register('list', {
    controls(st) {
        const isRev = st.listMode === 'reverse';
        const btns = [{ id: 'mode', x: 298, y: 406, w: 162, h: 30, label: `${isRev ? 'REVERSE' : 'SPLICE'} [M]`, color: '#e879f9', keys: ['m'] }];
        if (isRev) btns.push({ id: 'step', x: 468, y: 406, w: 196, h: 30, label: 'STEP 3-PTRS [SPC]', color: '#22f3d2', keys: [' '] });
        else btns.push(
            { id: 'left', x: 468, y: 406, w: 58, h: 30, label: '<-', color: '#38bdf8', keys: ['ArrowLeft'] },
            { id: 'right', x: 530, y: 406, w: 58, h: 30, label: '->', color: '#38bdf8', keys: ['ArrowRight'] },
            { id: 'splice', x: 592, y: 406, w: 72, h: 30, label: 'SPL [SPC]', color: '#38e58d', keys: [' '] }
        );
        return btns;
    },
    submitInput(st, val) {
        const up = String(val || '').trim().toUpperCase().slice(0, 5);
        if (!up || st.playlistNodes.length >= 5) return false;
        st.listMode = 'splice';
        const addr = '0x' + ((up.charCodeAt(0) * 7 + st.playlistNodes.length * 19) % 240 + 16).toString(16).toUpperCase();
        st.playlistNodes.splice(st.listPtr + 1, 0, { name: up, addr });
        st.listNote = `O(1) Spliced "${up}" (@${addr}) after PTR[${st.listPtr}]!`;
        return true;
    },
    execute(st, id) {
        if (id === 'mode') { st.listMode = st.listMode === 'reverse' ? 'splice' : 'reverse'; AudioManager.playSelect(); }
        else if (id === 'step') {
            if (st.revDone) { this.applyExample(st, 0); }
            else {
                const curr = st.revCurr, nxt = st.revLinks[curr];
                st.revLinks[curr] = st.revPrev; st.revPrev = curr; st.revCurr = nxt; st.revFlipAnim = 0; st.revStepCount++;
                if (st.revCurr === -1) { st.revNext = -1; st.revDone = true; st.listNote = 'REVERSED IN 4 O(n) STEPS, O(1) SPACE! New HEAD is ["D"]!'; }
                else { st.revNext = st.revLinks[st.revCurr]; st.listNote = `Flipped ${st.revNodes[curr]}.next -> ${st.revLinks[curr] === -1 ? 'NULL' : st.revNodes[st.revLinks[curr]]}! PREV=${st.revNodes[st.revPrev]}, CURR=${st.revNodes[st.revCurr]}.`; }
            }
            AudioManager.playPush();
        } else if (id === 'left') { st.listPtr = Math.max(0, st.listPtr - 1); AudioManager.playSelect(); }
        else if (id === 'right') { st.listPtr = Math.min(st.playlistNodes.length - 1, st.listPtr + 1); AudioManager.playSelect(); }
        else if (id === 'splice') { this.submitInput(st, 'SOLO'); AudioManager.playConfirm(); }
    },
    autoStep(st) { if (st.listMode === 'reverse') this.execute(st, 'step'); },
    applyExample(st, exIdx) {
        if (exIdx === 1) {
            st.listMode = 'splice'; st.listPtr = 1;
            st.playlistNodes = [{ name: 'INTRO', addr: '0x2A' }, { name: 'BEAT', addr: '0x9F' }, { name: 'HOOK', addr: '0x41' }];
            st.listNote = 'EX2: Splice mode! Move PTR or type song name + [SPACE].';
        } else if (exIdx === 2) {
            st.listMode = 'reverse'; st.revNodes = ['A', 'B', 'C', 'D']; st.revLinks = [-1, 0, 3, -1];
            st.revPrev = 1; st.revCurr = 2; st.revNext = 3; st.revDone = false; st.revStepCount = 2;
            st.listNote = 'EX3: Mid-reversal! B<-A already flipped; CURR=C next flips to B!';
        } else {
            st.listMode = 'reverse'; st.revNodes = ['A', 'B', 'C', 'D']; st.revLinks = [1, 2, 3, -1];
            st.revPrev = -1; st.revCurr = 0; st.revNext = 1; st.revDone = false; st.revStepCount = 0;
            st.listNote = 'EX1: Fresh chain A->B->C->D. Press [SPACE] to step reversal!';
        }
    },
    calcReport(st) {
        const isRev = st.listMode === 'reverse', nCount = isRev ? 4 : st.playlistNodes.length;
        return {
            formulaTitle: isRev ? '3-POINTER REWIRE INVARIANT:' : 'O(1) SPLICE MEMORY TRACE:',
            formula: isRev ? 'nxt=c.next; c.next=p; p=c; c=nxt' : 'new.next=p.next; p.next=new',
            lines: isRev ? [
                { txt: `Step Count = ${st.revStepCount} / 4`, c: '#22f3d2' },
                { txt: `PREV = ${st.revPrev === -1 ? 'NULL' : st.revNodes[st.revPrev]}`, c: '#22f3d2' },
                { txt: `CURR = ${st.revCurr === -1 ? 'NULL' : st.revNodes[st.revCurr]}`, c: '#ffb703' },
                { txt: `NEXT = ${st.revNext === -1 ? 'NULL' : st.revNodes[st.revNext]}`, c: '#e879f9' },
                { txt: 'Extra RAM = 3 pointers = O(1)!', c: '#38e58d' },
                { txt: `Node RAM (${nCount}x12B) = ${nCount * 12}B`, c: '#38bdf8' },
                { txt: `vs Int Array (${nCount}x4B) = ${nCount * 4}B`, c: '#cbd5e1' }
            ] : [
                { txt: `Nodes in Chain = ${nCount}`, c: '#22f3d2' },
                { txt: `PTR @ [${st.listPtr}] (${st.playlistNodes[st.listPtr].name})`, c: '#ffb703' },
                { txt: 'Shifts on Splice = 0!', c: '#38e58d' },
                { txt: 'Writes: only 2 pointer edits', c: '#38e58d' },
                { txt: 'Node Overhead = 8B ptr / 4B val', c: '#ff4d6d' },
                { txt: `Total RAM = ${nCount * 12}B vs Array ${nCount * 4}B`, c: '#cbd5e1' }
            ],
            metricLabel: 'Pointer Ops vs Array Shifts',
            barVal: isRev ? Math.min(100, st.revStepCount * 25) : Math.min(100, nCount * 20), barColor: '#22f3d2',
            barText: isRev ? `STEP ${st.revStepCount}/4` : `${nCount} NODES`,
            takeaway: 'O(1) splice/reversal needs zero copying, at the cost of +1 ptr per node!'
        };
    },
    renderCenter(ctx, { y0, time, st, status }) {
        if (st.listMode === 'reverse') {
            for (let i = 0; i < st.revNodes.length; i++) {
                const nx = 304 + i * 90, ny = y0 + 96;
                const c = i === st.revCurr ? '#ffb703' : (i === st.revPrev ? '#22f3d2' : (i === st.revNext ? '#e879f9' : '#38bdf8'));
                Gfx3D.drawBox3D(ctx, nx, ny, 70, 48, 6, { color: c, label: st.revNodes[i], sublabel: `i:${i}`, highlighted: i === st.revCurr });
                if (i === st.revPrev) Utils.drawText(ctx, 'PREV', nx + 35, ny - 15, { size: 7.5, color: '#22f3d2', align: 'center', font: 'display' });
                if (i === st.revCurr) Utils.drawText(ctx, 'CURR', nx + 35, ny + 56, { size: 7.5, color: '#ffb703', align: 'center', font: 'display' });
                if (i === st.revNext) Utils.drawText(ctx, 'NEXT', nx + 35, ny - 15, { size: 7.5, color: '#e879f9', align: 'center', font: 'display' });
                const tgt = st.revLinks[i];
                if (tgt === -1) Utils.drawText(ctx, '->NULL', nx, ny + 55, { size: 7, color: '#ff4d6d', font: 'mono' });
                else if (tgt > i) Renderer.drawArrow(ctx, nx + 72, ny + 24, 304 + tgt * 90 - 4, ny + 24, '#38e58d');
                else Gfx3D.drawSwapArc(ctx, nx, ny + 18, 304 + tgt * 90 + 70, ny + 18, st.revFlipAnim, '#22f3d2', -24);
            }
        } else {
            const count = st.playlistNodes.length, sp = Math.min(82, Math.floor(330 / count));
            for (let i = 0; i < count; i++) {
                const n = st.playlistNodes[i], nx = 304 + i * sp, ny = y0 + (i % 2 === 0 ? 52 : 124);
                Gfx3D.drawBox3D(ctx, nx, ny, 68, 44, 6, { color: i === st.listPtr ? '#ffb703' : '#22f3d2', label: n.name, sublabel: `@${n.addr}`, highlighted: i === st.listPtr });
                if (i < count - 1) Gfx3D.drawSignalBeam(ctx, nx + 68, ny + 22, nx + sp, y0 + ((i + 1) % 2 === 0 ? 52 : 124) + 22, time, '#38e58d', 2);
            }
        }
        status(st.listNote);
    }
});

// ============================================================
// 9. HASH TABLES
// ============================================================
TutorialLabRegistry.register('hash', {
    controls(st) {
        const mLbl = st.hashMode === 'chaining' ? 'CHAIN' : 'PROBE';
        return [
            { id: 'mode', x: 298, y: 408, w: 112, h: 32, label: `${mLbl} [M]`, color: '#e879f9', keys: ['m'] },
            { id: 'hash', x: 416, y: 408, w: 170, h: 32, label: 'HASH KEY [SPC]', color: '#fb923c', keys: [' '] },
            { id: 'reset', x: 592, y: 408, w: 72, h: 32, label: 'RST [R]', color: '#38bdf8', keys: ['r'] }
        ];
    },
    submitInput(st, val) {
        const key = String(val || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5) || 'ZED';
        _LabHelpers.hashAndStoreKey(st, key);
        return true;
    },
    execute(st, id) {
        if (id === 'mode') {
            st.hashMode = st.hashMode === 'chaining' ? 'probing' : 'chaining';
            st.hashNote = st.hashMode === 'chaining' ? 'CHAINING Mode: collisions build bucket lists!' : 'LINEAR PROBING: probes (h + step) % 5!';
            AudioManager.playSelect();
        } else if (id === 'hash') {
            _LabHelpers.hashAndStoreKey(st, st.hashKeys[st.hashIdx % st.hashKeys.length]);
            st.hashIdx++;
            AudioManager.playPush();
        } else { this.applyExample(st, st.exampleIdx.hash || 0); AudioManager.playBack(); }
    },
    autoStep(st) {
        const total = st.hashMode === 'chaining' ? st.hashBuckets.reduce((a, b) => a + b.length, 0) : st.hashProbeSlots.filter(Boolean).length;
        this.execute(st, total >= 5 ? 'reset' : 'hash');
    },
    applyExample(st, exIdx) {
        st.hashBuckets = [[], [], [], [], []]; st.hashProbeSlots = [null, null, null, null, null];
        st.hashProbePath = []; st.hashIdx = 0; st.hashCollisions = 0;
        const sets = [
            { k: ['AMY', 'BOB', 'CAT', 'DAN', 'MAX'], n: 'EX1 Names loaded! Press [SPACE] to hash AMY -> MAX.' },
            { k: ['ACE', 'BAD', 'DAD', 'EAT', 'FAB'], n: 'EX2 Collision Stress! Notice probing clusters vs chains.' },
            { k: ['API', 'CDN', 'DB', 'WWW', 'RPC'], n: 'EX3 DNS Cache Routes loaded! Hash keys or type your own word!' }
        ];
        const s = sets[exIdx] || sets[0];
        st.hashKeys = s.k; st.hashNote = s.n;
        st.hashLastCalc = DSAlgorithms.hashAsciiMod(st.hashKeys[0], 5);
    },
    calcReport(st) {
        const c = st.hashLastCalc || DSAlgorithms.hashAsciiMod(st.hashKeys[st.hashIdx % st.hashKeys.length], 5);
        const total = st.hashMode === 'chaining' ? st.hashBuckets.reduce((a, b) => a + b.length, 0) : st.hashProbeSlots.filter(x => x !== null).length;
        const alpha = (total / 5).toFixed(2);
        return {
            formulaTitle: 'ASCII MODULO HASH EQUATION:',
            formula: 'bucket = (sum charCodeAt(i)) % 5',
            lines: [
                { txt: `Key: "${c.key}"`, c: '#ffb703' },
                ...c.letters.slice(0, 4).map(l => ({ txt: `  '${l.ch}' -> ASCII ${l.code}`, c: '#22f3d2' })),
                { txt: `Sum = ${c.letters.map(l => l.code).join('+')} = ${c.sum}`, c: '#38bdf8' },
                { txt: `Bucket = ${c.sum} % 5 = [${c.bucket}]`, c: '#38e58d' },
                { txt: `Load alpha = ${total}/5 = ${alpha}`, c: Number(alpha) >= 0.75 ? '#ff4d6d' : '#ffb703' },
                { txt: `Collisions so far: ${st.hashCollisions}`, c: '#e879f9' }
            ],
            metricLabel: Number(alpha) >= 0.75 ? 'ALERT: REHASH (cap *= 2) DUE!' : `Load Factor alpha = ${alpha}`,
            barVal: Math.round((total / 5) * 100), barColor: Number(alpha) >= 0.75 ? '#ff4d6d' : '#38e58d',
            barText: `LOAD alpha=${alpha}`,
            takeaway: 'Keep load factor alpha < 0.75 so lookups stay O(1) instead of O(n)!'
        };
    },
    renderCenter(ctx, { y0, st, status }) {
        const calc = st.hashLastCalc || DSAlgorithms.hashAsciiMod(st.hashKeys[st.hashIdx % st.hashKeys.length], 5);
        Gfx3D.drawBox3D(ctx, 302, y0 + 72, 92, 68, 7, { color: '#ffb703', label: calc.key, sublabel: `${calc.sum}%5=[${calc.bucket}]`, highlighted: true });
        if (st.hashBeamAnim < 1) Gfx3D.drawAnimatedPacket(ctx, 396, y0 + 106, 428, y0 + 28 + calc.bucket * 42, st.hashBeamAnim, '#ffb703', calc.key, 16);
        for (let b = 0; b < 5; b++) {
            const by = y0 + 10 + b * 42, probed = st.hashProbePath.includes(b);
            const txt = st.hashMode === 'chaining' ? (st.hashBuckets[b].join(' -> ') || '(empty)') : (st.hashProbeSlots[b] || '(empty)');
            Utils.drawPanel(ctx, 428, by, 234, 34, { fillColor: probed ? 'rgba(255,183,3,0.18)' : 'rgba(15,23,46,0.9)', borderColor: probed ? '#ffb703' : '#fb923c', radius: 6, glow: probed });
            Utils.drawText(ctx, `[${b}] ${txt}`, 438, by + 10, { size: 8.5, color: txt === '(empty)' ? '#64748b' : '#ffffff', shadow: false, font: 'mono', maxWidth: 214 });
        }
        status(st.hashNote);
    }
});

// ============================================================
// 10. BST & SKEW TRAP
// ============================================================
TutorialLabRegistry.register('bst', {
    controls(st) {
        const isSkew = st.bstMode === 'skew';
        const btns = [{ id: 'skew', x: 298, y: 408, w: 132, h: 32, label: `${isSkew ? 'NORMAL' : 'SKEW'} [T]`, color: '#ff4d6d', keys: ['t', 'm'] }];
        if (!isSkew) btns.push(
            { id: 'left', x: 436, y: 408, w: 110, h: 32, label: 'LEFT (<)', color: '#38bdf8', keys: ['ArrowLeft'] },
            { id: 'right', x: 552, y: 408, w: 112, h: 32, label: 'RIGHT (>)', color: '#ffb703', keys: ['ArrowRight'] }
        );
        return btns;
    },
    submitInput(st, val) {
        const num = parseInt(val, 10);
        if (isNaN(num)) return false;
        st.bstMode = 'insert'; st.bstFalling = Utils.clamp(num, 1, 99);
        st.bstActive = st.bstRoot; st.bstChecks = 0;
        st.bstNote = `Custom $${st.bstFalling} ready at Root $${st.bstRoot.val}! Steer [<-] (<) or [->] (>).`;
        return true;
    },
    execute(st, id, fx) {
        if (id === 'skew') { st.bstMode = st.bstMode === 'insert' ? 'skew' : 'insert'; AudioManager.playSelect(); return; }
        if (!st.bstActive) return;
        const isLeft = id === 'left', rightDir = st.bstFalling < st.bstActive.val;
        if (isLeft !== rightDir) {
            st.bstNote = `$${st.bstFalling} ${rightDir ? '<' : '>'} $${st.bstActive.val} -> press ${rightDir ? 'LEFT [<-]' : 'RIGHT [->]'}`;
            AudioManager.playWrong(); return;
        }
        st.bstChecks++;
        const key = isLeft ? 'left' : 'right';
        if (st.bstActive[key]) {
            st.bstActive = st.bstActive[key];
            st.bstNote = `Stepped ${isLeft ? 'LEFT' : 'RIGHT'}! Now compare $${st.bstFalling} vs $${st.bstActive.val}.`;
            AudioManager.playSelect();
        } else {
            st.bstActive[key] = { val: st.bstFalling, left: null, right: null };
            const placed = st.bstFalling;
            fx.spawnParticles(505, 210, 12, '#38e58d');
            AudioManager.playConfirm();
            if (st.bstQueue.length > 0) {
                st.bstFalling = st.bstQueue.shift(); st.bstActive = st.bstRoot;
                st.bstNote = `Placed $${placed} in ${st.bstChecks} checks! Next: $${st.bstFalling}.`;
            } else { _LabHelpers.resetBst(st); st.bstNote = 'All balanced! Try [T] Skew Trap!'; }
        }
    },
    applyExample(st, exIdx) {
        if (exIdx === 0) { st.bstMode = 'insert'; _LabHelpers.resetBst(st); }
        else if (exIdx === 1) {
            st.bstMode = 'insert';
            const n50 = { val: 50, left: { val: 25, left: { val: 15, left: null, right: null }, right: { val: 35, left: null, right: null } }, right: { val: 75, left: { val: 60, left: null, right: null }, right: { val: 85, left: null, right: null } } };
            st.bstRoot = n50; st.bstActive = n50; st.bstQueue = [42, 70]; st.bstFalling = 42;
            st.bstChecks = 0; st.bstNote = 'EX2: 7-node Balanced Tree! Place $42 using only 3 comparisons.';
        } else { st.bstMode = 'skew'; st.bstNote = 'EX3: SKEW TRAP! Sorted input [10,20,30,40] makes O(n) straight line!'; }
    },
    calcReport(st) {
        const h = st.bstMode === 'skew' ? 4 : DSAlgorithms.bstHeight(st.bstRoot);
        return {
            formulaTitle: 'TREE HEIGHT vs LINEAR COST:',
            formula: 'Balanced h ~ ceil(log2(N+1)) | Skew h=N',
            lines: st.bstMode === 'skew' ? [
                { txt: 'Sorted Insert: [10, 20, 30, 40]', c: '#ff4d6d' },
                { txt: '10 -> right -> 20', c: '#ff4d6d' },
                { txt: '20 -> right -> 30', c: '#ff4d6d' },
                { txt: '30 -> right -> 40', c: '#ff4d6d' },
                { txt: 'Balanced h for 4 nodes = 2', c: '#38e58d' },
                { txt: 'Skewed Height NOW = 4 (O(n)!)', c: '#ff4d6d' },
                { txt: 'Fix: AVL Left-Rotate subtrees!', c: '#ffb703' }
            ] : [
                { txt: `Placing Value: $${st.bstFalling}`, c: '#ffb703' },
                { txt: `At Node: $${st.bstActive ? st.bstActive.val : '-'}`, c: '#22f3d2' },
                { txt: `Rule: $${st.bstFalling} ${st.bstActive && st.bstFalling < st.bstActive.val ? '<' : '>'} $${st.bstActive ? st.bstActive.val : '-'}`, c: '#38e58d' },
                { txt: `Checks Taken: ${st.bstChecks}`, c: '#38bdf8' },
                { txt: `Tree Height h = ${h}`, c: '#2dd4bf' },
                { txt: `Worst-Case Search = O(h=${h})`, c: '#e879f9' }
            ],
            metricLabel: `Height h = ${h} (${st.bstMode === 'skew' ? 'UNBALANCED!' : 'BALANCED'})`,
            barVal: Math.min(100, h * 25), barColor: st.bstMode === 'skew' ? '#ff4d6d' : '#2dd4bf',
            barText: `HEIGHT = ${h}`,
            takeaway: 'BST keeps dynamic data searchable in O(log n) — as long as it stays balanced!'
        };
    },
    renderCenter(ctx, { y0, time, st, status }) {
        if (st.bstMode === 'skew') {
            [10, 20, 30, 40].forEach((v, i) => {
                const nx = 345 + i * 74, ny = y0 + 24 + i * 44;
                if (i < 3) Gfx3D.drawSignalBeam(ctx, nx, ny, nx + 74, ny + 44, time, '#ff4d6d', 2.4);
                Gfx3D.drawSphere3D(ctx, nx, ny, 16, '#ff4d6d', `$${v}`, { active: i === 3 });
            });
        } else {
            Gfx3D.drawBox3D(ctx, 300, y0 + 10, 68, 42, 6, { color: '#ffb703', label: `$${st.bstFalling}`, sublabel: 'NEW', highlighted: true });
            const drawN = (n, x, y, dx) => {
                if (!n) return;
                if (n.left) { Renderer.drawEdge(ctx, x, y, x - dx, y + 58, '#38bdf8'); drawN(n.left, x - dx, y + 58, dx * 0.52); }
                if (n.right) { Renderer.drawEdge(ctx, x, y, x + dx, y + 58, '#ffb703'); drawN(n.right, x + dx, y + 58, dx * 0.52); }
                const act = st.bstActive && st.bstActive.val === n.val;
                Gfx3D.drawSphere3D(ctx, x, y, 16, act ? '#ffb703' : '#2dd4bf', `$${n.val}`, { active: act });
            };
            drawN(st.bstRoot, 512, y0 + 34, 82);
        }
        status(st.bstNote);
    }
});

// ============================================================
// 11. TREE TRAVERSAL CINEMA
// ============================================================
TutorialLabRegistry.register('traversal', {
    controls: (st) => [
        { id: 'in', x: 298, y: 404, w: 86, h: 28, label: '[1] IN', color: st.travOrder === 'inorder' ? '#ffb703' : '#38bdf8', keys: ['1'] },
        { id: 'pre', x: 390, y: 404, w: 86, h: 28, label: '[2] PRE', color: st.travOrder === 'preorder' ? '#ffb703' : '#38bdf8', keys: ['2'] },
        { id: 'post', x: 482, y: 404, w: 88, h: 28, label: '[3] POST', color: st.travOrder === 'postorder' ? '#ffb703' : '#38bdf8', keys: ['3'] },
        { id: 'bfs', x: 576, y: 404, w: 88, h: 28, label: '[4] BFS', color: st.travOrder === 'bfs' ? '#ffb703' : '#38bdf8', keys: ['4'] },
        { id: 'step', x: 298, y: 438, w: 366, h: 28, label: 'STEP SCANNER ORB [SPACE]', color: '#38e58d', keys: [' '] }
    ],
    execute(st, id) {
        const ordMap = { in: 'inorder', pre: 'preorder', post: 'postorder', bfs: 'bfs' };
        if (ordMap[id]) { _LabHelpers.setTraversalOrder(st, ordMap[id]); AudioManager.playSelect(); }
        else if (id === 'step') {
            if (st.travStepIdx >= st.travSeq.length - 1) _LabHelpers.setTraversalOrder(st, st.travOrder);
            else {
                const prev = st.travStepIdx >= 0 ? st.travSeq[st.travStepIdx] : 50;
                st.travStepIdx++;
                const nextVal = st.travSeq[st.travStepIdx];
                st.travVisited.push(nextVal); st.travOrbFrom = prev; st.travOrbTo = nextVal; st.travOrbAnim = 0;
            }
            AudioManager.playConfirm();
        }
    },
    autoStep(st) { this.execute(st, 'step'); },
    applyExample(st, exIdx) {
        st.travTreeType = exIdx === 1 ? 'expr' : 'bst';
        _LabHelpers.setTraversalOrder(st, exIdx === 1 ? 'postorder' : (exIdx === 2 ? 'bfs' : 'inorder'));
    },
    calcReport(st) {
        const rules = { inorder: 'Visit Left -> [NODE] -> Right', preorder: 'Visit [NODE] -> Left -> Right', postorder: 'Visit Left -> Right -> [NODE]', bfs: 'Queue Level 0 -> Level 1 -> Level 2' };
        const lbls = st.travLabels || { 50: '50', 25: '25', 75: '75', 35: '35', 60: '60' };
        return {
            formulaTitle: 'RECURSIVE / QUEUE VISIT RULE:',
            formula: rules[st.travOrder],
            lines: [
                { txt: `Mode: ${st.travOrder.toUpperCase()}`, c: '#ffb703' },
                { txt: `Tree: ${st.travTreeType === 'expr' ? 'Math (* + 2 3 5)' : 'Numeric BST (5 nodes)'}`, c: '#22f3d2' },
                { txt: `Step: ${Math.max(0, st.travStepIdx + 1)} / 5`, c: '#38bdf8' },
                { txt: `Visited: [${st.travVisited.map(i => lbls[i] || i).join(' ') || '-'}]`, c: '#38e58d' },
                { txt: `Target:  [${st.travSeq.map(i => lbls[i] || i).join(' ')}]`, c: '#cbd5e1' },
                { txt: st.travTreeType === 'expr' ? 'RPN: (3 + 5) * 2 = 16!' : 'InOrder = Sorted Ascending!', c: '#e879f9' }
            ],
            metricLabel: `Progress: ${Math.max(0, st.travStepIdx + 1)}/5 nodes`,
            barVal: Math.round((Math.max(0, st.travStepIdx + 1) / 5) * 100), barColor: '#38e58d',
            barText: `${Math.max(0, st.travStepIdx + 1)}/5 VISITED`,
            takeaway: 'InOrder sorts, PreOrder clones, PostOrder frees/evaluates, BFS finds shortest depth!'
        };
    },
    renderCenter(ctx, { cx, y0, st, status }) {
        const coords = { 50: { x: cx, y: y0 + 28 }, 25: { x: cx - 88, y: y0 + 86 }, 75: { x: cx + 88, y: y0 + 86 }, 35: { x: cx - 42, y: y0 + 146 }, 60: { x: cx + 42, y: y0 + 146 } };
        for (const [u, v] of [[50, 25], [50, 75], [25, 35], [75, 60]]) Renderer.drawEdge(ctx, coords[u].x, coords[u].y, coords[v].x, coords[v].y, '#334d86');
        const lbls = st.travLabels || { 50: '50', 25: '25', 75: '75', 35: '35', 60: '60' };
        for (const [valStr, pt] of Object.entries(coords)) {
            const v = Number(valStr), vis = st.travVisited.includes(v), cur = st.travStepIdx >= 0 && st.travSeq[st.travStepIdx] === v;
            Gfx3D.drawSphere3D(ctx, pt.x, pt.y, 17, cur ? '#ffb703' : (vis ? '#38e58d' : '#2dd4bf'), lbls[v] || valStr, { active: cur });
        }
        if (st.travStepIdx >= 0) {
            const pA = coords[st.travOrbFrom] || coords[50], pB = coords[st.travOrbTo] || coords[50];
            Gfx3D.drawAnimatedPacket(ctx, pA.x, pA.y, pB.x, pB.y, st.travOrbAnim, '#ffb703', 'SCAN', 16);
        }
        status(`OUTPUT: [ ${st.travVisited.map(id => lbls[id] || String(id)).join(' -> ') || 'Press [SPACE] STEP'} ]`);
    }
});

// ============================================================
// 12. MIN-HEAP
// ============================================================
TutorialLabRegistry.register('heap', {
    controls: () => [
        { id: 'admit', x: 298, y: 408, w: 118, h: 32, label: 'ADMIT [UP]', color: '#38e58d', keys: ['ArrowUp'] },
        { id: 'bubble', x: 422, y: 408, w: 132, h: 32, label: 'BUBBLE [SPC]', color: '#e879f9', keys: [' '] },
        { id: 'treat', x: 560, y: 408, w: 104, h: 32, label: 'TREAT [DN]', color: '#ffb703', keys: ['ArrowDown'] }
    ],
    submitInput(st, val) {
        const p = parseInt(val, 10);
        if (isNaN(p) || st.heapArr.length >= 7) return false;
        const clamped = Utils.clamp(p, 1, 99);
        st.heapArr.push(clamped);
        st.heapFocusIdx = st.heapArr.length - 1;
        const pIdx = DSAlgorithms.heapParent(st.heapFocusIdx);
        st.heapNote = `Admitted P${clamped} at [${st.heapFocusIdx}] (parent=[${pIdx}]=P${st.heapArr[pIdx]}). Press [SPACE] Bubble!`;
        return true;
    },
    execute(st, id) {
        if (id === 'admit' && st.heapIncoming.length > 0) {
            this.submitInput(st, String(st.heapIncoming.shift()));
            AudioManager.playPush();
        } else if (id === 'bubble') {
            const swap = DSAlgorithms.heapBubbleStep(st.heapArr);
            if (swap) {
                st.heapSwapFrom = swap.from; st.heapSwapTo = swap.to; st.heapSwapAnim = 1;
                st.heapSwapsTotal++; st.heapFocusIdx = swap.to;
                st.heapNote = `SWAPPED [${swap.from}] <-> parent [${swap.to}]! P${swap.promoted} bubbled up!`;
                AudioManager.playConfirm();
            } else {
                st.heapNote = 'MIN-HEAP VALID! Smallest priority sits at [0] Root!';
                AudioManager.playSelect();
            }
        } else if (id === 'treat' && st.heapArr.length > 1) {
            const root = st.heapArr[0];
            st.heapArr[0] = st.heapArr.pop();
            const swaps = DSAlgorithms.heapSinkDown(st.heapArr);
            if (swaps.length > 0) {
                const last = swaps[swaps.length - 1];
                st.heapSwapFrom = last.from; st.heapSwapTo = last.to; st.heapSwapAnim = 1;
                st.heapSwapsTotal += swaps.length;
            }
            st.heapFocusIdx = 0;
            st.heapNote = `Treated P${root}! Last leaf sank down to valid root P${st.heapArr[0]}!`;
            AudioManager.playPop();
        }
    },
    autoStep(st) { this.execute(st, st.heapIncoming.length > 0 ? 'admit' : 'bubble'); },
    applyExample(st, exIdx) {
        const cfgs = [
            { a: [3, 6, 8], inc: [1, 4], n: 'EX1 ER Triage: [UP] Admit P1 -> [SPACE] Bubble Up!' },
            { a: [2, 5, 4, 9], inc: [1, 3], n: 'EX2 Job Queue: Real-time P1 ready to overtake P5 & P2!' },
            { a: [1, 3, 4, 6, 9, 8, 5], inc: [2], n: 'EX3 Full 7-Node Heap: Press [DN] Treat P1 Root to see Sink-Down!' }
        ];
        const c = cfgs[exIdx] || cfgs[0];
        st.heapArr = [...c.a]; st.heapIncoming = [...c.inc]; st.heapSwapsTotal = 0; st.heapNote = c.n;
        st.heapSwapFrom = -1; st.heapSwapTo = -1; st.heapSwapAnim = 0;
    },
    calcReport(st) {
        const idx = Utils.clamp(st.heapFocusIdx, 0, Math.max(0, st.heapArr.length - 1));
        const par = idx > 0 ? DSAlgorithms.heapParent(idx) : -1;
        const l = DSAlgorithms.heapLeft(idx), r = DSAlgorithms.heapRight(idx);
        return {
            formulaTitle: 'FLAT ARRAY TREE MAPPING MATH:',
            formula: 'parent=(i-1)/2 | L=2i+1 | R=2i+2',
            lines: [
                { txt: `Heap Size N = ${st.heapArr.length}`, c: '#22f3d2' },
                { txt: `Root Min heap[0] = P${st.heapArr[0]}`, c: '#ffb703' },
                { txt: `Focus Node i=${idx} (Val=P${st.heapArr[idx]})`, c: '#f472b6' },
                { txt: `Parent floor((${idx}-1)/2)=${par >= 0 ? `[${par}]=P${st.heapArr[par]}` : 'ROOT'}`, c: '#38e58d' },
                { txt: `Left 2(${idx})+1=[${l}] ${l < st.heapArr.length ? 'P' + st.heapArr[l] : 'null'}`, c: '#38bdf8' },
                { txt: `Right 2(${idx})+2=[${r}] ${r < st.heapArr.length ? 'P' + st.heapArr[r] : 'null'}`, c: '#38bdf8' },
                { txt: `Swaps performed: ${st.heapSwapsTotal} (max log2 N)`, c: '#e879f9' }
            ],
            metricLabel: `Max Swaps = floor(log2(${st.heapArr.length})) = ${Math.floor(Math.log2(Math.max(1, st.heapArr.length)))}`,
            barVal: Math.min(100, st.heapArr.length * 14), barColor: '#f472b6',
            barText: `SIZE ${st.heapArr.length}/7`,
            takeaway: 'Zero node pointers needed! Priority Queues run cleanly inside a compact array.'
        };
    },
    renderCenter(ctx, { cx, y0, st, status }) {
        const pos = [];
        for (let i = 0; i < 7; i++) pos.push(DSAlgorithms.heapNodePosition(i, cx, y0 + 22, 80, 54));
        for (let i = 0; i < st.heapArr.length && i < 7; i++) {
            const l = DSAlgorithms.heapLeft(i), r = DSAlgorithms.heapRight(i);
            if (l < st.heapArr.length && l < 7) Renderer.drawEdge(ctx, pos[i].x, pos[i].y, pos[l].x, pos[l].y, '#f472b6');
            if (r < st.heapArr.length && r < 7) Renderer.drawEdge(ctx, pos[i].x, pos[i].y, pos[r].x, pos[r].y, '#f472b6');
        }
        if (st.heapSwapAnim > 0 && pos[st.heapSwapFrom] && pos[st.heapSwapTo]) {
            const a = pos[st.heapSwapFrom], b = pos[st.heapSwapTo];
            Gfx3D.drawSwapArc(ctx, a.x, a.y, b.x, b.y, 1, '#38e58d', -26);
            Gfx3D.drawSwapArc(ctx, b.x, b.y, a.x, a.y, 1, '#ffb703', 26, true);
        }
        for (let i = 0; i < st.heapArr.length && i < 7; i++) {
            const bad = i > 0 && st.heapArr[i] < st.heapArr[DSAlgorithms.heapParent(i)];
            Gfx3D.drawSphere3D(ctx, pos[i].x, pos[i].y, 15, bad ? '#ff4d6d' : (i === 0 ? '#ffb703' : '#f472b6'), `P${st.heapArr[i]}`, { active: bad || i === 0 });
        }
        for (let i = 0; i < Math.min(7, st.heapArr.length); i++) {
            const sw = i === st.heapSwapFrom || i === st.heapSwapTo;
            Gfx3D.drawBox3D(ctx, 304 + i * 51, y0 + 170, 46, 40, 5, { color: i === 0 ? '#ffb703' : (sw && st.heapSwapAnim > 0 ? '#38e58d' : '#f472b6'), label: `P${st.heapArr[i]}`, sublabel: `[${i}]`, highlighted: i === 0 });
        }
        status(st.heapNote);
    }
});

// ============================================================
// 13. GRAPHS (BFS vs DFS + BLOCKED EDGE)
// ============================================================
TutorialLabRegistry.register('graph', {
    controls: (st) => [
        { id: 'mode', x: 298, y: 408, w: 120, h: 32, label: `ALGO:${st.graphMode} [M]`, color: '#e879f9', keys: ['m'] },
        { id: 'step', x: 424, y: 408, w: 134, h: 32, label: 'STEP [SPACE]', color: '#22f3d2', keys: [' '] },
        { id: 'block', x: 564, y: 408, w: 100, h: 32, label: st.graphBlocked ? 'UNBLK [B]' : 'BLOCK [B]', color: '#ff4d6d', keys: ['b'] }
    ],
    execute(st, id) {
        if (id === 'mode') {
            st.graphMode = st.graphMode === 'BFS' ? 'DFS' : 'BFS';
            st.graphStepIdx = 0; st.graphVisited = ['A']; st.graphFrontier = ['A']; st.graphActive = 'A'; st.graphBacktrackFlash = 0;
            st.graphNote = st.graphMode === 'BFS' ? 'BFS Queue Sonar active!' : 'DFS Stack Depth & Backtrack active!';
            AudioManager.playSelect();
        } else if (id === 'block') {
            st.graphBlocked = !st.graphBlocked;
            st.graphStepIdx = 0; st.graphVisited = ['A']; st.graphFrontier = ['A']; st.graphActive = 'A';
            st.graphNote = st.graphBlocked ? 'Edge B-E BLOCKED! Algorithms must detour B->D->F!' : 'Edge B-E OPEN again!';
            AudioManager.playSelect();
        } else {
            if (st.graphMode === 'BFS') {
                const waves = st.graphBlocked ? [
                    { v: ['A'], f: ['A'], a: 'A', n: 'BFS Wave 0 (Blocked B-E!): Queue=[A].' },
                    { v: ['A', 'B', 'C'], f: ['B', 'C'], a: 'B', n: 'BFS Wave 1: Visits [B] and [C] equally via Queue.' },
                    { v: ['A', 'B', 'C', 'D'], f: ['D'], a: 'D', n: 'BFS Wave 2: Direct edge B->E is BLOCKED! Explores [D] detour!' },
                    { v: ['A', 'B', 'C', 'D', 'F'], f: ['F'], a: 'F', n: 'BFS DETOUR SUCCESS! Reached Goal [F] via A->B->D->F (3 hops)!' }
                ] : [
                    { v: ['A'], f: ['A'], a: 'A', n: 'BFS Wave 0: Start Queue=[A] (0 hops).' },
                    { v: ['A', 'B', 'C'], f: ['B', 'C'], a: 'B', n: 'BFS Wave 1: Visit BOTH 1-hop neighbors [B] & [C] equally via Queue!' },
                    { v: ['A', 'B', 'C', 'D', 'E'], f: ['D', 'E'], a: 'E', n: 'BFS Wave 2: Expand 2-hop ring [D, E]! Dead-end [C] ends.' },
                    { v: ['A', 'B', 'C', 'D', 'E', 'F'], f: ['F'], a: 'F', n: 'BFS FOUND GOAL [F] AT WAVE 3! Fewest hops guaranteed!' }
                ];
                st.graphStepIdx = (st.graphStepIdx + 1) % waves.length;
                const w = waves[st.graphStepIdx];
                st.graphVisited = w.v; st.graphFrontier = w.f; st.graphActive = w.a; st.graphBacktrackFlash = 0; st.graphNote = w.n;
            } else {
                const trace = [
                    { v: ['A'], f: ['A'], a: 'A', b: 0, n: 'DFS (Stack): Starts at [A], pushes [B, C], picks [C] first!' },
                    { v: ['A', 'C'], f: ['A', 'C'], a: 'C', b: 0, n: 'DFS dives into [C]... DEAD END! No outgoing edges!' },
                    { v: ['A', 'C'], f: ['A'], a: 'A', b: 1, n: 'BACKTRACK! Pop [C] off Stack back to [A], then pick [B]!' },
                    st.graphBlocked
                        ? { v: ['A', 'C', 'B', 'D'], f: ['A', 'B', 'D'], a: 'D', b: 0, n: 'DFS sees B->E blocked, dives down detour branch B -> D...' }
                        : { v: ['A', 'C', 'B', 'E'], f: ['A', 'B', 'E'], a: 'E', b: 0, n: 'DFS plunges deep down branch A -> B -> E toward Goal...' },
                    { v: st.graphBlocked ? ['A', 'C', 'B', 'D', 'F'] : ['A', 'C', 'B', 'E', 'F'], f: ['A', 'B', st.graphBlocked ? 'D' : 'E', 'F'], a: 'F', b: 0, n: 'DFS Reached [F]! Lower stack memory on deep paths, may hit dead-ends.' }
                ];
                st.graphStepIdx = (st.graphStepIdx + 1) % trace.length;
                const d = trace[st.graphStepIdx];
                st.graphVisited = d.v; st.graphFrontier = d.f; st.graphActive = d.a; st.graphBacktrackFlash = d.b; st.graphNote = d.n;
            }
            AudioManager.playConfirm();
        }
    },
    autoStep(st) { this.execute(st, 'step'); },
    applyExample(st, exIdx) {
        st.graphBlocked = exIdx === 1; st.graphMode = exIdx === 2 ? 'BFS' : (exIdx === 0 ? 'BFS' : 'DFS');
        st.graphStepIdx = 0; st.graphVisited = ['A']; st.graphFrontier = ['A']; st.graphActive = 'A'; st.graphBacktrackFlash = 0;
        st.graphNote = st.graphBlocked ? 'EX2: Edge B-E BLOCKED! Must detour around blocked link!' : `EX${exIdx + 1}: Ready in ${st.graphMode} mode. Press [SPACE] STEP!`;
    },
    calcReport(st) {
        return {
            formulaTitle: 'GRAPH TRAVERSAL COST:',
            formula: 'Time = O(|V| + |E|)  (6 Vertices, 6 Edges)',
            lines: [
                { txt: `Algorithm: ${st.graphMode} (${st.graphMode === 'BFS' ? 'Queue' : 'Stack'})`, c: '#ffb703' },
                { txt: `Active Vertex: [${st.graphActive}]`, c: '#38e58d' },
                { txt: `Edge B-E: ${st.graphBlocked ? 'BLOCKED (Detour!)' : 'OPEN'}`, c: st.graphBlocked ? '#ff4d6d' : '#22f3d2' },
                { txt: `${st.graphMode === 'BFS' ? 'Queue' : 'Stack'}: [${st.graphFrontier.join(', ')}]`, c: '#38bdf8' },
                { txt: `Visited Set (${st.graphVisited.length}/6):`, c: '#e879f9' },
                { txt: `  { ${st.graphVisited.join(', ')} }`, c: '#eef4ff' },
                { txt: 'Ops = |V|+|E| = 6+6 = 12 max', c: '#cbd5e1' }
            ],
            metricLabel: `Explored ${st.graphVisited.length}/6 vertices`,
            barVal: Math.round((st.graphVisited.length / 6) * 100), barColor: st.graphMode === 'BFS' ? '#22f3d2' : '#e879f9',
            barText: `${st.graphVisited.length}/6 VISITED`,
            takeaway: 'BFS finds shortest hops via Queue; DFS saves space and backtracks dead ends!'
        };
    },
    renderCenter(ctx, { y0, time, st, status }) {
        const gp = { A: { x: 325, y: y0 + 110 }, B: { x: 428, y: y0 + 54 }, C: { x: 428, y: y0 + 172 }, D: { x: 534, y: y0 + 44 }, E: { x: 534, y: y0 + 132 }, F: { x: 634, y: y0 + 110 } };
        for (const [u, v] of [['A', 'B'], ['A', 'C'], ['B', 'D'], ['E', 'F'], ['D', 'F']]) Renderer.drawEdge(ctx, gp[u].x, gp[u].y, gp[v].x, gp[v].y, '#a855f7');
        if (st.graphBlocked) {
            Renderer.drawEdge(ctx, gp.B.x, gp.B.y, gp.E.x, gp.E.y, '#ff4d6d');
            Utils.drawText(ctx, 'X BLOCKED', (gp.B.x + gp.E.x) / 2, (gp.B.y + gp.E.y) / 2 - 8, { size: 7.5, color: '#ff4d6d', align: 'center', font: 'display' });
        } else Renderer.drawEdge(ctx, gp.B.x, gp.B.y, gp.E.x, gp.E.y, '#a855f7');
        if (st.graphMode === 'BFS' && st.graphStepIdx > 0) Gfx3D.drawGlowRing(ctx, gp.A.x, gp.A.y, st.graphStepIdx * 72, '#22f3d2', time);
        if (st.graphBacktrackFlash > 0) Gfx3D.drawSwapArc(ctx, gp.C.x, gp.C.y, gp.A.x, gp.A.y, 1, '#ff4d6d', 24, true);
        for (const [id, pt] of Object.entries(gp)) {
            const vis = st.graphVisited.includes(id), act = id === st.graphActive;
            const col = act ? '#ffb703' : (id === 'C' && vis && st.graphMode === 'DFS' ? '#ff4d6d' : (vis ? '#38e58d' : '#a855f7'));
            Gfx3D.drawSphere3D(ctx, pt.x, pt.y, 16, col, id === 'F' ? 'F*' : (id === 'C' ? 'C(X)' : id), { active: act });
        }
        status(st.graphNote);
    }
});

// ============================================================
// 14. MASTERY CHECK & LIVE 3D SANDBOX
// ============================================================
TutorialLabRegistry.register('mastery', {
    controls: () => [
        { id: 'nextq', x: 298, y: 408, w: 158, h: 32, label: 'NEXT PUZZLE [SPC]', color: '#22f3d2', keys: [' '] },
        { id: 'push', x: 464, y: 408, w: 96, h: 32, label: 'PUSH [UP]', color: '#38e58d', keys: ['ArrowUp'] },
        { id: 'pop', x: 566, y: 408, w: 98, h: 32, label: 'POP [DN]', color: '#ffb703', keys: ['ArrowDown'] }
    ],
    submitInput(st, val) {
        const up = String(val || '').trim().toUpperCase().slice(0, 4);
        if (!up || st.sandboxStack.length >= 4) return false;
        st.sandboxStack.push(up); st.sandboxAnim = 0;
        st.sandboxFeedback = `Pushed custom 3D crate [${up}] onto Stack!`;
        return true;
    },
    handleExtraInput(st, fx) {
        const q = TutorialLessons.QUIZ_QUESTIONS[st.quizIdx];
        for (let i = 0; i < 3; i++) {
            const oy = 148 + i * 28;
            if (InputManager.isJustPressed(String(i + 1)) || InputManager.isClickInRect(302, oy, 358, 24)) {
                st.quizSelected = i;
                if (i === q.correct) {
                    if (!st.quizAnsweredMap[st.quizIdx]) { st.quizAnsweredMap[st.quizIdx] = true; st.quizScore++; st.xp += 100; }
                    st.sandboxFeedback = q.explain;
                    fx.spawnParticles(480, oy + 12, 14, '#38e58d');
                    AudioManager.playLevelUp();
                } else {
                    st.sandboxFeedback = 'Not quite! Check how the memory structure behaves and try another!';
                    AudioManager.playWrong();
                }
                return true;
            }
        }
        return false;
    },
    execute(st, id) {
        if (id === 'nextq') { st.quizIdx = (st.quizIdx + 1) % TutorialLessons.QUIZ_QUESTIONS.length; st.quizSelected = -1; AudioManager.playSelect(); }
        else if (id === 'push' && st.sandboxStack.length < 4) {
            const v = String((st.sandboxStack.length + 1) * 15);
            st.sandboxStack.push(v); st.sandboxAnim = 0; st.sandboxFeedback = `Pushed 3D crate [${v}] onto live Stack!`; AudioManager.playPush();
        } else if (id === 'pop' && st.sandboxStack.length > 0) {
            const p = st.sandboxStack.pop(); st.sandboxAnim = 0; st.sandboxFeedback = `Popped crate [${p}] LIFO! Click START FLOOR 1 >> when ready!`; AudioManager.playPop();
        }
    },
    applyExample(st, exIdx) {
        if (exIdx === 0) { st.quizIdx = 0; st.quizSelected = -1; }
        else if (exIdx === 1) { st.sandboxStack = ['15', '30', '45']; st.sandboxFeedback = 'EX2: Practice [UP] Push & [DN] Pop 3D crates!'; }
        else { st.quizIdx = 4; st.quizSelected = -1; }
    },
    calcReport(st) {
        const solvedMini = Object.values(st.miniQuiz).filter(x => x && x.solved).length;
        return {
            formulaTitle: 'READINESS TELEMETRY:',
            formula: 'Academy XP + 5 Quizzes + 3D Warmup',
            lines: [
                { txt: `Mastery Quiz: ${st.quizScore} / 5 solved`, c: '#38e58d' },
                { txt: `Brain Checks: ${solvedMini} solved`, c: '#ffb703' },
                { txt: `Total XP:     ${st.xp} XP`, c: '#22f3d2' },
                { txt: `3D Stack Size: ${st.sandboxStack.length} crates`, c: '#38bdf8' },
                { txt: 'Quick Cheat-Sheet:', c: '#e879f9' },
                { txt: '  Index/Loop -> Array O(1)', c: '#eef4ff' },
                { txt: '  Lookup     -> Hash O(1)', c: '#eef4ff' },
                { txt: '  Range/Sort -> BST O(log n)', c: '#eef4ff' },
                { txt: '  Priority   -> Heap O(log n)', c: '#eef4ff' }
            ],
            metricLabel: `Puzzles Solved: ${st.quizScore}/5`,
            barVal: Math.round((st.quizScore / 5) * 100), barColor: '#38e58d',
            barText: `${st.quizScore}/5 PASSED`,
            takeaway: 'You have mastered the fundamentals — launch START FLOOR 1 >> to play!'
        };
    },
    renderCenter(ctx, { y0, st, status }) {
        const q = TutorialLessons.QUIZ_QUESTIONS[st.quizIdx];
        Utils.drawWrappedText(ctx, q.prompt, 302, y0 + 4, 358, 14, { size: 8.5, color: '#ffffff', shadow: false });
        for (let i = 0; i < 3; i++) {
            const oy = 148 + i * 28, sel = st.quizSelected === i, right = sel && i === q.correct, wrong = sel && i !== q.correct;
            Utils.drawButton(ctx, 302, oy, 358, 24, q.options[i], { color: right ? '#38e58d' : (wrong ? '#ff4d6d' : '#38bdf8'), active: right, hovered: InputManager.isHoverInRect(302, oy, 358, 24), fontSize: 8 });
        }
        Utils.drawText(ctx, '3D SANDBOX STACK (Type & Push Above!):', 302, 242, { size: 7.5, color: '#ffb703', font: 'mono', shadow: false });
        st.sandboxStack.forEach((v, i) => {
            const top = i === st.sandboxStack.length - 1;
            Gfx3D.drawBox3D(ctx, 304 + i * 88, 266, 80, 50, 6, { color: top ? '#ffb703' : '#22f3d2', label: v, sublabel: top ? 'TOP' : `[${i}]`, highlighted: top });
        });
        status(st.sandboxFeedback);
    }
});
