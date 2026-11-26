// ============================================================
// mechanics-advanced.js — Interactive Real-World 3D Mechanics (Cabinets 6-10)
// Hash Table (User Cache), BST (Price Finder), Heap (ER Triage),
// Graph (City Metro), Finale (Cloud Systems Architect)
// ============================================================

// ============================================================
// 6. HASH TABLE — USERNAME DATABASE & COAT-CHECK LOCKERS
// ============================================================
StructureMechanics.register('hash-lockers', {
    _hash(key) {
        return DSAlgorithms.hashAsciiMod(key, 5);
    },

    briefingInit() {
        return { buckets: [[], [], [], [], []], currentKey: null, currentHash: -1, sum: 0, collision: false, lastStep: -1 };
    },

    briefingUpdate(state, scriptIndex) {
        if (state.lastStep === scriptIndex) return;
        state.lastStep = scriptIndex;
        state.collision = false;
        if (scriptIndex <= 1) {
            state.buckets = [[], [], [], [], []];
            state.currentKey = null;
            state.currentHash = -1;
        } else if (scriptIndex === 2) {
            const h = this._hash('B');
            state.buckets = [[], ['B'], [], [], []];
            state.currentKey = 'B';
            state.sum = h.sum;
            state.currentHash = h.bucket;
            AudioManager.playPush();
        } else if (scriptIndex === 3) {
            const h = this._hash('G');
            state.buckets = [[], ['B', 'G'], [], [], []];
            state.currentKey = 'G';
            state.sum = h.sum;
            state.currentHash = h.bucket;
            state.collision = true;
            AudioManager.playConfirm();
        } else if (scriptIndex >= 4) {
            state.buckets = [['A'], ['B', 'G'], ['C'], [], []];
            state.currentKey = 'A';
            state.sum = 65;
            state.currentHash = 0;
        }
    },

    briefingRender(ctx, state, rect, cabinet) {
        const cx = rect.x + rect.w / 2;
        Utils.drawText(ctx, 'USER CACHE HASH TABLE (ASCII sum % 5)', cx, rect.y + 14, {
            size: 10, color: cabinet.color, align: 'center', font: 'display'
        });

        if (state.currentKey) {
            Utils.drawPanel(ctx, rect.x + 18, rect.y + 54, 134, 58, { borderColor: '#ffb703', radius: 10 });
            Utils.drawText(ctx, `KEY "${state.currentKey}"`, rect.x + 85, rect.y + 66, { size: 9.5, color: '#eef4ff', align: 'center', font: 'display' });
            Utils.drawText(ctx, `${state.sum} % 5 = ${state.currentHash}`, rect.x + 85, rect.y + 88, { size: 8.5, color: '#ffb703', align: 'center', font: 'mono' });
            Renderer.drawArrow(ctx, rect.x + 154, rect.y + 82, rect.x + 195, rect.y + 58 + state.currentHash * 42, '#ffb703');
        }

        for (let b = 0; b < 5; b++) {
            const by = rect.y + 44 + b * 44;
            const hi = state.currentHash === b;
            Utils.drawPanel(ctx, rect.x + 198, by, 210, 36, {
                fillColor: hi ? 'rgba(255, 183, 3, 0.16)' : 'rgba(13, 20, 42, 0.9)',
                borderColor: state.collision && hi ? '#e879f9' : (hi ? '#ffb703' : cabinet.color),
                radius: 8
            });
            const chain = state.buckets[b].length ? state.buckets[b].join(' -> ') : '(empty)';
            Utils.drawText(ctx, `[${b}]  ${chain}`, rect.x + 210, by + 11, {
                size: 9, color: state.buckets[b].length ? '#eef4ff' : '#64748b', shadow: false, font: 'mono'
            });
        }

        if (state.collision) {
            Utils.drawText(ctx, 'COLLISION AT [1]! Separate Chaining appends "G"!', cx, rect.y + rect.h - 28, {
                size: 9, color: '#e879f9', align: 'center'
            });
        }
    },

    drillInit() {
        return { buckets: [[], [], [], [], []], selectedBucket: 0 };
    },

    drillButtons() {
        return [
            { id: 'up', label: 'LOCKER UP', shortcut: '[UP]', key: 'ArrowUp', altKey: 'w', color: '#38bdf8' },
            { id: 'down', label: 'LOCKER DN', shortcut: '[DN]', key: 'ArrowDown', altKey: 's', color: '#38bdf8' },
            { id: 'store', label: 'HASH STORE', shortcut: '[SPC]', key: ' ', color: '#ffb703' }
        ];
    },

    drillUpdate(state) {
        for (let b = 0; b < 5; b++) {
            const by = 112 + b * 46;
            if (InputManager.isClickInRect(340, by, 490, 38)) {
                state.selectedBucket = b;
                AudioManager.playSelect();
            }
        }
    },

    drillAction(state, actionId, op) {
        if (actionId === 'up') {
            state.selectedBucket = (state.selectedBucket + 4) % 5;
            AudioManager.playSelect();
            return { handled: true, correct: true, advance: false };
        }
        if (actionId === 'down') {
            state.selectedBucket = (state.selectedBucket + 1) % 5;
            AudioManager.playSelect();
            return { handled: true, correct: true, advance: false };
        }
        if (actionId === 'store') {
            const { bucket } = this._hash(op.value);
            if (state.selectedBucket === bucket) {
                const hadCollision = state.buckets[bucket].length > 0;
                state.buckets[bucket].push(op.value);
                AudioManager.playPush();
                return {
                    handled: true, correct: true, advance: true,
                    message: hadCollision
                        ? `COLLISION handled! "${op.value}" chained in Locker [${bucket}]: ${state.buckets[bucket].join(' -> ')}`
                        : `STORED "${op.value}" directly in Locker [${bucket}] in O(1)!`,
                    particlePos: { x: 520, y: 130 + bucket * 46, color: hadCollision ? '#e879f9' : '#38e58d' }
                };
            }
            AudioManager.playWrong();
            const { sum } = this._hash(op.value);
            return {
                handled: true, correct: false, advance: false,
                message: `Wrong locker! "${op.value}" (${sum}) % 5 = ${bucket}, not ${state.selectedBucket}.`
            };
        }
        return { handled: false };
    },

    drillRender(ctx, state, rect, cabinet, time, op) {
        Utils.drawText(ctx, 'COAT-CHECK / DATABASE LOCKERS (Click locker or [UP]/[DN] + [SPACE])', rect.x + rect.w / 2, rect.y + 10, {
            size: 11, color: cabinet.color, align: 'center', font: 'display'
        });

        if (op) {
            const { sum, bucket } = this._hash(op.value);
            Utils.drawPanel(ctx, 70, 145, 225, 136, { borderColor: '#ffb703', radius: 10 });
            Utils.drawText(ctx, `KEY: "${op.value}"`, 182, 165, { size: 12, color: '#eef4ff', align: 'center', font: 'display' });
            Utils.drawText(ctx, `ASCII = ${sum}`, 182, 198, { size: 10, color: '#22f3d2', align: 'center', font: 'mono' });
            Utils.drawText(ctx, `${sum} % 5 = ${bucket}`, 182, 230, { size: 12, color: '#ffb703', align: 'center', font: 'mono' });
        }

        for (let b = 0; b < 5; b++) {
            const by = 112 + b * 46;
            const sel = state.selectedBucket === b;
            Utils.drawPanel(ctx, 340, by, 490, 38, {
                fillColor: sel ? 'rgba(255, 183, 3, 0.18)' : 'rgba(13, 20, 42, 0.9)',
                borderColor: sel ? '#ffb703' : cabinet.color,
                borderWidth: sel ? 2.5 : 1.5,
                radius: 8
            });
            const chain = state.buckets[b].length ? state.buckets[b].map(v => `[${v}]`).join(' -> ') : '(empty)';
            Utils.drawText(ctx, `LOCKER [${b}]:  ${chain}`, 360, by + 12, {
                size: 10, color: state.buckets[b].length ? '#eef4ff' : '#64748b', shadow: false, font: 'mono'
            });
            if (sel) Utils.drawText(ctx, '< TARGET', 815, by + 12, { size: 9, color: '#ffb703', align: 'right', font: 'mono' });
        }
    },

    challengeInit(cabinet, diff) {
        const handles = ['AMY', 'BOB', 'CAT', 'DAN', 'EVE', 'FOX', 'JOE', 'MAX', 'RAY', 'ZED'];
        return {
            buckets: [['AMY'], [], ['BOB'], [], []],
            selectedBucket: 0,
            currentKey: 'CAT',
            opMode: 'store', // 'store' | 'lookup'
            taskTimer: 9.0 / diff.speedMultiplier,
            maxTimer: 9.0 / diff.speedMultiplier,
            keys: handles,
            beamAnim: 1,
            beamFromBucket: 0,
            beamKey: ''
        };
    },

    challengeButtons() {
        return [
            { id: 'up', label: 'LOCKER UP', shortcut: '[UP]', key: 'ArrowUp', altKey: 'w', color: '#38bdf8' },
            { id: 'down', label: 'LOCKER DN', shortcut: '[DN]', key: 'ArrowDown', altKey: 's', color: '#38bdf8' },
            { id: 'store', label: 'STORE / FIND', shortcut: '[SPC]', key: ' ', color: '#ffb703' }
        ];
    },

    challengeUpdate(state, dt, level, api) {
        if (state.beamAnim < 1) state.beamAnim = Math.min(1, state.beamAnim + dt * 3.0);
        for (let b = 0; b < 5; b++) {
            const by = 180 + b * 48;
            if (InputManager.isClickInRect(250, by, 420, 40)) {
                state.selectedBucket = b;
                AudioManager.playSelect();
            }
        }
        for (let n = 0; n < 5; n++) {
            if (InputManager.isJustPressed(String(n))) {
                state.selectedBucket = n;
                AudioManager.playSelect();
            }
        }

        state.taskTimer -= dt * (1 + (level - 1) * 0.14);
        if (state.taskTimer <= 0) {
            api.loseLife(`Missed ${state.opMode.toUpperCase()} "@${state.currentKey}"!`);
            this._nextHashTask(state);
        }
    },

    _nextHashTask(state) {
        const stored = state.buckets.flat();
        if (stored.length >= 2 && Math.random() < 0.42) {
            state.opMode = 'lookup';
            state.currentKey = Utils.randomChoice(stored);
        } else {
            state.opMode = 'store';
            state.currentKey = Utils.randomChoice(state.keys);
        }
        state.taskTimer = state.maxTimer;
    },

    challengeAction(state, actionId, api) {
        if (actionId === 'up') {
            state.selectedBucket = (state.selectedBucket + 4) % 5;
            AudioManager.playSelect();
            return;
        }
        if (actionId === 'down') {
            state.selectedBucket = (state.selectedBucket + 1) % 5;
            AudioManager.playSelect();
            return;
        }
        if (actionId === 'store') {
            const { sum, bucket } = this._hash(state.currentKey);
            if (state.selectedBucket === bucket) {
                const chain = state.buckets[bucket];
                state.beamAnim = 0;
                state.beamFromBucket = bucket;
                state.beamKey = '@' + state.currentKey;
                if (state.opMode === 'lookup') {
                    const pos = Math.max(1, chain.indexOf(state.currentKey) + 1);
                    api.addScore(25, `FOUND "@${state.currentKey}" in locker [${bucket}] (chain step ${pos})!`);
                    api.spawnParticles(450, 195 + bucket * 48, '#22f3d2');
                    AudioManager.playCorrect();
                } else {
                    const collision = chain.length > 0;
                    if (chain.length >= 3) chain.shift();
                    if (!chain.includes(state.currentKey)) chain.push(state.currentKey);
                    api.addScore(collision ? 25 : 20, collision ? `CHAINED "@${state.currentKey}" at [${bucket}]!` : `CACHED "@${state.currentKey}" at [${bucket}]!`);
                    api.spawnParticles(450, 195 + bucket * 48, collision ? '#e879f9' : '#38e58d');
                    AudioManager.playPush();
                }
                this._nextHashTask(state);
            } else {
                api.loseLife(`Wrong locker! ${sum} % 5 = ${bucket}!`);
                AudioManager.playWrong();
            }
        }
    },

    challengeRender(ctx, state, rect, cabinet) {
        const { sum } = this._hash(state.currentKey);
        const isLookup = state.opMode === 'lookup';
        Utils.drawPanel(ctx, 40, 68, 630, 46, { borderColor: isLookup ? '#22f3d2' : '#ffb703', radius: 10 });
        Utils.drawText(ctx, `${isLookup ? 'LOOKUP' : 'CACHE'} "@${state.currentKey}" (SUM=${sum} -> ${sum} % 5)  [Click/0-4 + SPACE]`, 355, 83, {
            size: 10, color: isLookup ? '#22f3d2' : '#ffb703', align: 'center', font: 'display'
        });

        Utils.drawBar(ctx, 180, 146, 360, 10, state.taskTimer, state.maxTimer, { fillColor: isLookup ? '#22f3d2' : '#fb923c' });

        // User Profile Card
        Utils.drawPanel(ctx, 48, 220, 174, 126, { borderColor: isLookup ? '#22f3d2' : '#ffb703', radius: 12 });
        Utils.drawText(ctx, isLookup ? 'SEARCH HANDLE' : 'STORE HANDLE', 135, 234, { size: 9, color: isLookup ? '#22f3d2' : '#ffb703', align: 'center', font: 'mono' });
        Utils.drawText(ctx, `@${state.currentKey}`, 135, 266, { size: 19, color: '#eef4ff', align: 'center', font: 'display' });
        const formula = state.currentKey.split('').map(c => c.charCodeAt(0)).join('+');
        Utils.drawText(ctx, formula, 135, 304, { size: 8, color: '#94a3b8', align: 'center', shadow: false, font: 'mono' });
        Utils.drawText(ctx, `Sum ${sum} % 5 = ?`, 135, 322, { size: 9.5, color: '#22f3d2', align: 'center', shadow: false, font: 'mono' });

        if (state.beamAnim < 1) {
            Gfx3D.drawAnimatedPacket(ctx, 222, 282, 265, 200 + state.beamFromBucket * 48, state.beamAnim, isLookup ? '#22f3d2' : '#ffb703', state.beamKey, 20);
        }

        for (let b = 0; b < 5; b++) {
            const by = 180 + b * 48;
            const sel = state.selectedBucket === b;
            Utils.drawPanel(ctx, 250, by, 420, 40, {
                fillColor: sel ? 'rgba(255, 183, 3, 0.18)' : 'rgba(13, 20, 42, 0.9)',
                borderColor: sel ? '#ffb703' : cabinet.color,
                borderWidth: sel ? 2.5 : 1.5,
                radius: 9
            });
            const chain = state.buckets[b].length ? state.buckets[b].map(k => `@${k}`).join(' -> ') : '(empty)';
            Utils.drawText(ctx, `[${b}] ${chain}`, 268, by + 13, {
                size: 9.5, color: state.buckets[b].length ? '#eef4ff' : '#64748b', shadow: false, font: 'mono'
            });
            if (sel) Utils.drawText(ctx, '<', 654, by + 13, { size: 11, color: '#ffb703', align: 'right', font: 'mono' });
        }
    },

    challengeRenderLive(ctx, state, panel, cabinet) {
        Utils.drawText(ctx, 'HASH BUCKETS', panel.x + panel.w / 2, panel.y + 10, { size: 10, color: cabinet.color, align: 'center', font: 'display' });
        const total = state.buckets.reduce((s, b) => s + b.length, 0);
        const alpha = (total / 5).toFixed(2);
        Utils.drawText(ctx, `Load alpha=${alpha} (${total}/5)`, panel.x + panel.w / 2, panel.y + 28, {
            size: 8.5, color: Number(alpha) >= 0.8 ? '#ff4d6d' : '#22f3d2', align: 'center', shadow: false, font: 'mono'
        });
        for (let b = 0; b < 5; b++) {
            const y = panel.y + 58 + b * 54;
            Utils.drawPanel(ctx, panel.x + 14, y, panel.w - 28, 42, {
                borderColor: state.buckets[b].length > 1 ? '#e879f9' : cabinet.color,
                radius: 8
            });
            Utils.drawText(ctx, `[${b}] (${state.buckets[b].length})`, panel.x + 24, y + 7, { size: 8, color: '#ffb703', shadow: false, font: 'mono' });
            Utils.drawText(ctx, state.buckets[b].join('->') || '-', panel.x + 24, y + 23, { size: 8.5, color: '#eef4ff', shadow: false, font: 'mono' });
        }
    }
});

// ============================================================
// 7. BST — E-COMMERCE PRICE & AUTOCOMPLETE SORTER
// ============================================================
StructureMechanics.register('bst-sorting-hat', {
    _makeNode(val, x = 0, y = 0) {
        return { val, left: null, right: null, x, y };
    },

    _inOrder(node, out = []) {
        return DSAlgorithms.bstInOrder(node, out);
    },

    _renderTree(ctx, node, x, y, dx, dy, activeNode, color, prefix = '') {
        if (!node) return;
        if (node.left) {
            Renderer.drawEdge(ctx, x, y, x - dx, y + dy, '#38bdf8');
            this._renderTree(ctx, node.left, x - dx, y + dy, Math.max(28, dx * 0.52), dy, activeNode, color, prefix);
        }
        if (node.right) {
            Renderer.drawEdge(ctx, x, y, x + dx, y + dy, '#ffb703');
            this._renderTree(ctx, node.right, x + dx, y + dy, Math.max(28, dx * 0.52), dy, activeNode, color, prefix);
        }
        const isActive = activeNode && activeNode.val === node.val;
        Gfx3D.drawSphere3D(ctx, x, y, 19, isActive ? '#ffb703' : color, `${prefix}${node.val}`, { active: isActive });
    },

    briefingInit() {
        const root = this._makeNode(50);
        root.left = this._makeNode(25);
        root.right = this._makeNode(75);
        return { root, active: null, placed: false, lastStep: -1 };
    },

    briefingUpdate(state, scriptIndex) {
        if (state.lastStep === scriptIndex) return;
        state.lastStep = scriptIndex;
        state.active = null;
        if (scriptIndex <= 1) {
            state.root = this._makeNode(50);
            state.root.left = this._makeNode(25);
            state.root.right = this._makeNode(75);
        } else if (scriptIndex === 2) {
            state.active = state.root;
            AudioManager.playSelect();
        } else if (scriptIndex === 3) {
            state.active = state.root.left;
            state.root.left.right = this._makeNode(35);
            AudioManager.playPush();
        } else if (scriptIndex >= 4) {
            state.active = null;
        }
    },

    briefingRender(ctx, state, rect, cabinet) {
        const cx = rect.x + rect.w / 2;
        Utils.drawText(ctx, 'E-COMMERCE PRICE BST (LEFT < NODE < RIGHT)', cx, rect.y + 14, {
            size: 10.5, color: cabinet.color, align: 'center', font: 'display'
        });
        this._renderTree(ctx, state.root, cx, rect.y + 72, 95, 72, state.active, cabinet.color, '$');
        const sorted = this._inOrder(state.root).map(v => `$${v}`).join(' < ');
        Utils.drawText(ctx, `In-Order Sorted Prices: ${sorted}`, cx, rect.y + rect.h - 30, {
            size: 9, color: '#ffb703', align: 'center', shadow: false, font: 'mono'
        });
    },

    drillInit() {
        const root = this._makeNode(50);
        root.left = this._makeNode(25);
        root.right = this._makeNode(75);
        return { root, currentNode: root, steps: 0 };
    },

    drillButtons() {
        return [
            { id: 'left', label: 'GO LEFT (<)', shortcut: '[<-]', key: 'ArrowLeft', altKey: 'a', color: '#38bdf8' },
            { id: 'right', label: 'GO RIGHT (>)', shortcut: '[->]', key: 'ArrowRight', altKey: 'd', color: '#ffb703' }
        ];
    },

    drillAction(state, actionId, op) {
        const cur = state.currentNode || state.root;
        const val = op.value;
        const goLeft = val < cur.val;

        if ((actionId === 'left' && !goLeft) || (actionId === 'right' && goLeft)) {
            AudioManager.playWrong();
            return {
                handled: true, correct: false, advance: false,
                message: goLeft ? `${val} < ${cur.val}, so it MUST go LEFT!` : `${val} > ${cur.val}, so it MUST go RIGHT!`
            };
        }

        state.steps++;
        const childKey = goLeft ? 'left' : 'right';
        if (cur[childKey] === null) {
            cur[childKey] = this._makeNode(val);
            const used = state.steps;
            state.currentNode = state.root;
            state.steps = 0;
            AudioManager.playPush();
            return {
                handled: true, correct: true, advance: true,
                message: `Placed ${val} as ${childKey.toUpperCase()} child of ${cur.val} in just ${used} check(s)!`,
                particlePos: { x: 480, y: 220, color: '#38e58d' }
            };
        }

        state.currentNode = cur[childKey];
        AudioManager.playSelect();
        return {
            handled: true, correct: true, advance: false,
            message: `${val} ${goLeft ? '<' : '>'} ${cur.val} -> moved to node ${state.currentNode.val}. Choose next!`
        };
    },

    drillRender(ctx, state, rect, cabinet, time, op) {
        const cx = rect.x + rect.w / 2;
        Utils.drawText(ctx, `PRICE FILTER TREE   |   PLACING VALUE: ${op ? op.value : ''}`, cx, rect.y + 12, {
            size: 12, color: '#ffb703', align: 'center', font: 'display'
        });
        Utils.drawText(ctx, `Compare ${op ? op.value : ''} vs active node ${state.currentNode.val} (< goes Left, > goes Right)`, cx, rect.y + 34, {
            size: 9, color: '#22f3d2', align: 'center', shadow: false
        });
        this._renderTree(ctx, state.root, cx, rect.y + 84, 150, 74, state.currentNode, cabinet.color);
    },

    _treeHeight(node) {
        return DSAlgorithms.bstHeight(node);
    },

    challengeInit(cabinet, diff) {
        const state = {
            root: this._makeNode(50),
            currentNode: null,
            fallingVal: 35,
            opMode: 'place', // 'place' | 'find'
            pool: [15, 25, 35, 40, 60, 75, 85, 10, 45, 65, 90],
            nodeCount: 3,
            comparisons: 0,
            taskTimer: 8.5 / diff.speedMultiplier,
            maxTimer: 8.5 / diff.speedMultiplier,
            orbAnim: 1,
            orbTag: ''
        };
        state.root.left = this._makeNode(25);
        state.root.right = this._makeNode(75);
        state.currentNode = state.root;
        return state;
    },

    _spawnNextVal(state) {
        if (state.nodeCount >= 8) {
            state.root = this._makeNode(50);
            state.root.left = this._makeNode(25);
            state.root.right = this._makeNode(75);
            state.nodeCount = 3;
        }
        const existing = this._inOrder(state.root);
        if (state.nodeCount >= 5 && Math.random() < 0.38) {
            const searchable = existing.filter(v => v !== 50);
            state.opMode = 'find';
            state.fallingVal = Utils.randomChoice(searchable.length ? searchable : [25, 75]);
        } else {
            state.opMode = 'place';
            const candidates = state.pool.filter(v => !existing.includes(v));
            state.fallingVal = Utils.randomChoice(candidates.length ? candidates : [12, 33, 62, 88]);
        }
        state.currentNode = state.root;
        state.comparisons = 0;
        state.taskTimer = state.maxTimer;
    },

    challengeButtons() {
        return [
            { id: 'left', label: 'LEFT (<)', shortcut: '[<-]', key: 'ArrowLeft', altKey: 'a', color: '#38bdf8' },
            { id: 'right', label: 'RIGHT (>)', shortcut: '[->]', key: 'ArrowRight', altKey: 'd', color: '#ffb703' }
        ];
    },

    challengeUpdate(state, dt, level, api) {
        if (state.orbAnim < 1) state.orbAnim = Math.min(1, state.orbAnim + dt * 3.0);
        // Click left or right half of BST canvas to branch!
        if (InputManager.isClickInRect(60, 150, 290, 260)) {
            this.challengeAction(state, 'left', api);
            return;
        }
        if (InputManager.isClickInRect(360, 150, 290, 260)) {
            this.challengeAction(state, 'right', api);
            return;
        }
        state.taskTimer -= dt * (1 + (level - 1) * 0.14);
        if (state.taskTimer <= 0) {
            api.loseLife(`Decision timed out on $${state.fallingVal}!`);
            this._spawnNextVal(state);
        }
    },

    challengeAction(state, actionId, api) {
        const cur = state.currentNode || state.root;
        const val = state.fallingVal;
        const shouldLeft = val < cur.val;

        if ((actionId === 'left' && !shouldLeft) || (actionId === 'right' && shouldLeft)) {
            api.loseLife(`Wrong branch! $${val} ${shouldLeft ? '<' : '>'} $${cur.val}!`);
            AudioManager.playWrong();
            return;
        }

        state.comparisons++;
        state.orbAnim = 0;
        state.orbTag = `$${val}`;
        const dir = shouldLeft ? 'left' : 'right';
        if (state.opMode === 'find' && cur[dir] && cur[dir].val === val) {
            api.addScore(30, `FOUND $${val} in ${state.comparisons} checks (vs O(n) scan)!`);
            api.spawnParticles(360, 260, '#22f3d2');
            AudioManager.playCorrect();
            this._spawnNextVal(state);
            return;
        }
        if (cur[dir] === null) {
            cur[dir] = this._makeNode(val);
            state.nodeCount++;
            api.addScore(25, `SORTED $${val} in ${state.comparisons} checks!`);
            api.spawnParticles(360, 260, '#38e58d');
            AudioManager.playPush();
            this._spawnNextVal(state);
        } else {
            state.currentNode = cur[dir];
            api.addScore(5, `Halved range -> $${state.currentNode.val}`);
            AudioManager.playSelect();
        }
    },

    challengeRender(ctx, state, rect, cabinet) {
        const isFind = state.opMode === 'find';
        Utils.drawPanel(ctx, 40, 68, 630, 46, { borderColor: isFind ? '#22f3d2' : '#ffb703', radius: 10 });
        Utils.drawText(ctx, `${isFind ? 'FIND TARGET' : 'PRICE INSERT'}: $${state.fallingVal}  (Compare vs $${state.currentNode.val})`, 355, 83, {
            size: 11, color: isFind ? '#22f3d2' : '#ffb703', align: 'center', font: 'display'
        });
        Utils.drawBar(ctx, 180, 128, 360, 10, state.taskTimer, state.maxTimer, { fillColor: isFind ? '#22f3d2' : '#2dd4bf' });
        this._renderTree(ctx, state.root, 355, 180, 145, 76, state.currentNode, cabinet.color, '$');
        if (state.orbAnim < 1) {
            Gfx3D.drawAnimatedPacket(ctx, 355, 144, 355, 180, state.orbAnim, isFind ? '#22f3d2' : '#ffb703', state.orbTag, 14);
        }
        Utils.drawText(ctx, `< LESS THAN $${state.currentNode.val}`, 155, 392, { size: 9, color: '#38bdf8', align: 'center', shadow: false, font: 'mono' });
        Utils.drawText(ctx, `GREATER THAN $${state.currentNode.val} >`, 555, 392, { size: 9, color: '#ffb703', align: 'center', shadow: false, font: 'mono' });
    },

    challengeRenderLive(ctx, state, panel, cabinet) {
        Utils.drawText(ctx, 'IN-ORDER PRICES', panel.x + panel.w / 2, panel.y + 10, { size: 9.5, color: cabinet.color, align: 'center', font: 'display' });
        const sorted = this._inOrder(state.root);
        const h = this._treeHeight(state.root);
        Utils.drawText(ctx, `Height:${h} | Chk:${state.comparisons}/${sorted.length}`, panel.x + panel.w / 2, panel.y + 28, { size: 8, color: '#22f3d2', align: 'center', shadow: false, font: 'mono' });
        for (let i = 0; i < sorted.length; i++) {
            const y = panel.y + 52 + i * 32;
            Utils.drawPanel(ctx, panel.x + 30, y, panel.w - 60, 26, { borderColor: cabinet.color, radius: 7 });
            Utils.drawText(ctx, `$${sorted[i]}`, panel.x + panel.w / 2, y + 6, { size: 9.5, color: '#eef4ff', align: 'center', shadow: false, font: 'mono' });
        }
    }
});

// ============================================================
// 8. HEAP / PRIORITY QUEUE — HOSPITAL ER TRIAGE
// ============================================================
StructureMechanics.register('heap-triage', {
    _urgencyTag(p) {
        if (p <= 2) return `P${p}:CRIT`;
        if (p <= 5) return `P${p}:URG`;
        return `P${p}:MILD`;
    },

    _renderHeap(ctx, heap, cx, topY, dx, dy, violationIdx, color) {
        for (let i = 0; i < heap.length; i++) {
            const pos = this._nodePos(i, cx, topY, dx, dy);
            const left = 2 * i + 1;
            const right = 2 * i + 2;
            if (left < heap.length) {
                const lp = this._nodePos(left, cx, topY, dx, dy);
                Renderer.drawEdge(ctx, pos.x, pos.y, lp.x, lp.y, '#f472b6');
            }
            if (right < heap.length) {
                const rp = this._nodePos(right, cx, topY, dx, dy);
                Renderer.drawEdge(ctx, pos.x, pos.y, rp.x, rp.y, '#f472b6');
            }
        }
        for (let i = 0; i < heap.length; i++) {
            const pos = this._nodePos(i, cx, topY, dx, dy);
            const isBad = i === violationIdx;
            const isRoot = i === 0;
            Gfx3D.drawSphere3D(
                ctx, pos.x, pos.y, 20,
                isBad ? '#ff4d6d' : (isRoot ? '#ffb703' : color),
                `P${heap[i]}`,
                { active: isBad || isRoot }
            );
        }
    },

    _nodePos(i, cx, topY, dx, dy) {
        return DSAlgorithms.heapNodePosition(i, cx, topY, dx, dy);
    },

    _findViolation(heap) {
        return DSAlgorithms.heapFindViolation(heap);
    },

    _sinkDown(heap) {
        DSAlgorithms.heapSinkDown(heap);
    },

    briefingInit() {
        return { heap: [2, 5, 7], violation: -1, lastStep: -1 };
    },

    briefingUpdate(state, scriptIndex) {
        if (state.lastStep === scriptIndex) return;
        state.lastStep = scriptIndex;
        state.violation = -1;
        if (scriptIndex <= 1) {
            state.heap = [2, 5, 7];
        } else if (scriptIndex === 2) {
            state.heap = [2, 5, 7, 1];
            state.violation = 3;
            AudioManager.playPush();
        } else if (scriptIndex === 3) {
            state.heap = [1, 2, 7, 5];
            AudioManager.playCorrect();
        } else if (scriptIndex >= 4) {
            state.heap = [2, 5, 7];
            AudioManager.playPop();
        }
    },

    briefingRender(ctx, state, rect, cabinet) {
        const cx = rect.x + rect.w / 2;
        Utils.drawText(ctx, 'ER HOSPITAL TRIAGE MIN-HEAP (P1 = CRITICAL)', cx, rect.y + 14, {
            size: 10, color: cabinet.color, align: 'center', font: 'display'
        });
        this._renderHeap(ctx, state.heap, cx, rect.y + 66, 95, 74, state.violation, cabinet.color);
        Utils.drawText(ctx, `Heap Array: [${state.heap.map(v => 'P' + v).join(', ')}]`, cx, rect.y + rect.h - 28, {
            size: 9, color: '#ffb703', align: 'center', shadow: false, font: 'mono'
        });
    },

    drillInit() {
        return { heap: [3, 6, 8] };
    },

    drillButtons() {
        return [
            { id: 'admit', label: 'ADMIT LEAF', shortcut: '[UP]', key: 'ArrowUp', altKey: 'w', color: '#38e58d' },
            { id: 'bubble', label: 'BUBBLE UP', shortcut: '[SPC]', key: ' ', color: '#e879f9' },
            { id: 'treat', label: 'TREAT ROOT', shortcut: '[DN]', key: 'ArrowDown', altKey: 's', color: '#ffb703' }
        ];
    },

    drillAction(state, actionId, op) {
        const vIdx = this._findViolation(state.heap);
        if (actionId === 'admit' && op.type === 'admit') {
            state.heap.push(op.priority);
            AudioManager.playPush();
            return {
                handled: true, correct: true, advance: true,
                message: `Admitted ${this._urgencyTag(op.priority)} at bottom-left leaf!`,
                particlePos: { x: 480, y: 260, color: '#38e58d' }
            };
        }
        if (actionId === 'bubble' && op.type === 'bubble') {
            if (vIdx > 0) {
                const p = Math.floor((vIdx - 1) / 2);
                [state.heap[vIdx], state.heap[p]] = [state.heap[p], state.heap[vIdx]];
                AudioManager.playCorrect();
                return {
                    handled: true, correct: true, advance: true,
                    message: `Bubbled P${state.heap[p]} up past P${state.heap[vIdx]}! O(log n) Heapify-Up.`,
                    particlePos: { x: 480, y: 180, color: '#e879f9' }
                };
            }
        }
        if (actionId === 'treat' && op.type === 'treat') {
            if (vIdx > 0) {
                AudioManager.playWrong();
                return { handled: true, correct: false, advance: false, message: 'Fix the red heap violation first with BUBBLE UP [SPACE]!' };
            }
            const top = state.heap[0];
            const last = state.heap.pop();
            if (state.heap.length > 0) {
                state.heap[0] = last;
                this._sinkDown(state.heap);
            }
            AudioManager.playPop();
            return {
                handled: true, correct: true, advance: true,
                message: `Treated MOST URGENT ROOT P${top}! Last leaf moved to root & sank down in O(log n).`,
                particlePos: { x: 480, y: 120, color: '#ffb703' }
            };
        }
        AudioManager.playWrong();
        return { handled: true, correct: false, advance: false, message: `Prompt says: ${op.prompt}` };
    },

    drillRender(ctx, state, rect, cabinet) {
        const cx = rect.x + rect.w / 2;
        const vIdx = this._findViolation(state.heap);
        Utils.drawText(ctx, 'AMBULANCE TRIAGE MIN-HEAP (Smallest P = Highest Priority)', cx, rect.y + 12, {
            size: 11, color: cabinet.color, align: 'center', font: 'display'
        });
        this._renderHeap(ctx, state.heap, cx, rect.y + 72, 130, 78, vIdx, cabinet.color);
    },

    challengeInit(cabinet, diff) {
        return {
            heap: [3, 6, 8],
            incoming: [2, 5, 1, 7],
            spawnTimer: 1.5,
            spawnRate: 4.0 / diff.speedMultiplier,
            swapFrom: -1,
            swapTo: -1,
            swapAnim: 0
        };
    },

    challengeButtons() {
        return [
            { id: 'admit', label: 'ADMIT', shortcut: '[UP]', key: 'ArrowUp', altKey: 'w', color: '#38e58d' },
            { id: 'bubble', label: 'BUBBLE UP', shortcut: '[SPC]', key: ' ', color: '#e879f9' },
            { id: 'treat', label: 'TREAT MIN', shortcut: '[DN]', key: 'ArrowDown', altKey: 's', color: '#ffb703' }
        ];
    },

    challengeUpdate(state, dt, level, api) {
        if (state.swapAnim > 0) state.swapAnim = Math.max(0, state.swapAnim - dt * 1.4);
        if (InputManager.isClickInRect(40, 382, 630, 48)) {
            this.challengeAction(state, 'admit', api);
            return;
        }
        state.spawnTimer += dt;
        const interval = Math.max(2.0, state.spawnRate - (level - 1) * 0.25);
        if (state.spawnTimer >= interval) {
            state.spawnTimer = 0;
            if (state.incoming.length >= 4) {
                api.loseLife('ER Waiting Bay overflowed! Admit patients faster!');
            } else {
                state.incoming.push(Utils.randomInt(1, 9));
            }
        }
    },

    challengeAction(state, actionId, api) {
        const vIdx = this._findViolation(state.heap);
        if (actionId === 'admit') {
            if (state.incoming.length === 0) { api.feedback(false, 'No patients in waiting bay!'); return; }
            if (state.heap.length >= 7) {
                api.loseLife('Triage Heap full (7/7)! Treat root patient [DN] first!');
                AudioManager.playWrong();
                return;
            }
            const p = state.incoming.shift();
            state.heap.push(p);
            api.addScore(15, `Admitted ${this._urgencyTag(p)} at idx [${state.heap.length - 1}]!`);
            api.spawnParticles(360, 280, '#38e58d');
            AudioManager.playPush();
            return;
        }
        if (actionId === 'bubble') {
            if (vIdx > 0) {
                const parent = Math.floor((vIdx - 1) / 2);
                state.swapFrom = vIdx;
                state.swapTo = parent;
                state.swapAnim = 1;
                [state.heap[vIdx], state.heap[parent]] = [state.heap[parent], state.heap[vIdx]];
                api.addScore(20, `Swapped [${vIdx}] <-> parent [${parent}]: P${state.heap[parent]} UP!`);
                api.spawnParticles(360, 200, '#e879f9');
                AudioManager.playCorrect();
            } else {
                api.feedback(false, 'Heap property already valid!');
            }
            return;
        }
        if (actionId === 'treat') {
            if (state.heap.length === 0) { api.loseLife('HEAP UNDERFLOW! No patients left!'); AudioManager.playWrong(); return; }
            if (vIdx > 0) {
                api.loseLife('HEAP VIOLATION! Bubble critical child UP [SPACE] before treating!');
                AudioManager.playWrong();
                return;
            }
            const top = state.heap[0];
            const last = state.heap.pop();
            if (state.heap.length > 0) {
                state.heap[0] = last;
                this._sinkDown(state.heap);
            }
            api.addScore(25, `TREATED TOP ${this._urgencyTag(top)}!`);
            api.spawnParticles(360, 175, '#ffb703');
            AudioManager.playPop();
        }
    },

    challengeRender(ctx, state, rect, cabinet) {
        const vIdx = this._findViolation(state.heap);
        Utils.drawPanel(ctx, 40, 68, 630, 44, {
            borderColor: vIdx > 0 ? '#ff4d6d' : cabinet.color,
            radius: 10
        });
        const banner = vIdx > 0
            ? `[!] VIOLATION AT [${vIdx}]! PRESS [SPACE] BUBBLE SWAP WITH PARENT [${Math.floor((vIdx - 1) / 2)}]!`
            : (state.heap.length >= 6 ? 'ER FULL! PRESS [DN] TREAT CRITICAL PATIENT AT ROOT!' : 'ADMIT [UP]/CLICK BAY, BUBBLE [SPACE], TREAT ROOT [DN]!');
        Utils.drawText(ctx, banner, 355, 83, {
            size: 10, color: vIdx > 0 ? '#ff4d6d' : '#ffb703', align: 'center', font: 'display'
        });

        this._renderHeap(ctx, state.heap, 355, 195, 145, 76, vIdx, cabinet.color);
        if (state.swapAnim > 0 && state.swapFrom >= 0 && state.swapTo >= 0 && state.swapFrom < state.heap.length) {
            const pA = this._nodePos(state.swapFrom, 355, 195, 145, 76);
            const pB = this._nodePos(state.swapTo, 355, 195, 145, 76);
            Gfx3D.drawSwapArc(ctx, pA.x, pA.y, pB.x, pB.y, 1, '#38e58d', -32);
            Gfx3D.drawSwapArc(ctx, pB.x, pB.y, pA.x, pA.y, 1, '#ffb703', 32, true);
        }

        Utils.drawPanel(ctx, 40, 382, 630, 48, { borderColor: '#38bdf8', radius: 10 });
        Utils.drawText(ctx, `AMBULANCE BAY (${state.incoming.length}/4):`, 56, 398, { size: 8.5, color: '#38bdf8', shadow: false, font: 'mono' });
        for (let i = 0; i < state.incoming.length; i++) {
            Gfx3D.drawBox3D(ctx, 238 + i * 94, 388, 76, 34, 6, {
                color: state.incoming[i] <= 2 ? '#ff4d6d' : '#ffb703',
                label: this._urgencyTag(state.incoming[i])
            });
        }
    },

    challengeRenderLive(ctx, state, panel, cabinet) {
        Utils.drawText(ctx, 'ER HEAP ARRAY', panel.x + panel.w / 2, panel.y + 10, { size: 10, color: cabinet.color, align: 'center', font: 'display' });
        Utils.drawText(ctx, `p=(i-1)/2 | L=2i+1,R=2i+2`, panel.x + panel.w / 2, panel.y + 28, {
            size: 7.5, color: '#22f3d2', align: 'center', shadow: false, font: 'mono'
        });
        for (let i = 0; i < state.heap.length; i++) {
            const y = panel.y + 52 + i * 42;
            const sw = state.swapAnim > 0 && (i === state.swapFrom || i === state.swapTo);
            Utils.drawPanel(ctx, panel.x + 20, y, panel.w - 40, 32, { borderColor: sw ? '#38e58d' : (i === 0 ? '#ffb703' : cabinet.color), radius: 7 });
            Utils.drawText(ctx, `[${i}] -> ${this._urgencyTag(state.heap[i])}`, panel.x + panel.w / 2, y + 9, {
                size: 9, color: '#eef4ff', align: 'center', shadow: false, font: 'mono'
            });
        }
    }
});

// ============================================================
// 9. GRAPH — CYBER-CITY METRO & DRONE DELIVERY ROUTER
// ============================================================
StructureMechanics.register('graph-delivery', {
    GRAPH: {
        nodes: {
            A: { x: 145, y: 265, tag: 'HUB' },
            B: { x: 280, y: 190, tag: 'LAB' },
            C: { x: 280, y: 340, tag: 'MALL' },
            D: { x: 445, y: 190, tag: 'PORT' },
            E: { x: 445, y: 340, tag: 'DOCK' },
            F: { x: 580, y: 265, tag: 'CORE' }
        },
        adj: {
            A: ['B', 'C'],
            B: ['A', 'D'],
            C: ['A', 'E'],
            D: ['B', 'F'],
            E: ['C', 'F'],
            F: ['D', 'E']
        },
        edges: [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'E'], ['D', 'F'], ['E', 'F']]
    },

    _renderMap(ctx, offsetX, offsetY, scale, visited, current, target, frontier, color, blockedEdge = null) {
        const g = this.GRAPH;
        for (const [u, v] of g.edges) {
            const nu = g.nodes[u], nv = g.nodes[v];
            const isBlocked = blockedEdge && ((u === blockedEdge[0] && v === blockedEdge[1]) || (v === blockedEdge[0] && u === blockedEdge[1]));
            const x1 = offsetX + nu.x * scale, y1 = offsetY + nu.y * scale;
            const x2 = offsetX + nv.x * scale, y2 = offsetY + nv.y * scale;
            if (isBlocked) {
                ctx.save();
                ctx.strokeStyle = '#ff4d6d';
                ctx.lineWidth = 2.5;
                ctx.setLineDash([5, 5]);
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();
                ctx.restore();
                Utils.drawText(ctx, 'X BLOCKED', (x1 + x2) / 2, (y1 + y2) / 2 - 12, { size: 7.5, color: '#ff4d6d', align: 'center', font: 'mono' });
            } else {
                const lit = visited.includes(u) && visited.includes(v);
                Renderer.drawEdge(ctx, x1, y1, x2, y2, lit ? '#38e58d' : '#475569');
            }
        }
        for (const [id, n] of Object.entries(g.nodes)) {
            const nx = offsetX + n.x * scale;
            const ny = offsetY + n.y * scale;
            const isCur = id === current;
            const isTarget = id === target;
            const isVis = visited.includes(id);
            const inFront = frontier && frontier.includes(id);
            const c = isCur ? '#ffb703' : (isTarget ? '#ff4d6d' : (inFront ? '#22f3d2' : (isVis ? '#38e58d' : color)));
            Gfx3D.drawSphere3D(ctx, nx, ny, 21 * scale, c, id, { active: isCur || isTarget });
            if (scale >= 0.85) {
                Utils.drawText(ctx, n.tag, nx, ny + 26 * scale, { size: 7.5, color: '#94a3b8', align: 'center', shadow: false, font: 'mono' });
            }
        }
    },

    briefingInit() {
        return { mode: 'BFS', visited: ['A'], frontier: ['B', 'C'], current: 'A', lastStep: -1 };
    },

    briefingUpdate(state, scriptIndex) {
        if (state.lastStep === scriptIndex) return;
        state.lastStep = scriptIndex;
        if (scriptIndex <= 1) {
            state.mode = 'BFS'; state.visited = ['A']; state.frontier = ['B', 'C']; state.current = 'A';
        } else if (scriptIndex === 2) {
            state.mode = 'BFS'; state.visited = ['A', 'B', 'C']; state.frontier = ['D', 'E']; state.current = 'B';
            AudioManager.playSelect();
        } else if (scriptIndex === 3) {
            state.mode = 'DFS'; state.visited = ['A', 'B', 'D', 'F']; state.frontier = ['C']; state.current = 'F';
            AudioManager.playPush();
        } else if (scriptIndex >= 4) {
            state.mode = 'BFS'; state.visited = ['A', 'B', 'C', 'D', 'E', 'F']; state.frontier = []; state.current = 'F';
        }
    },

    briefingRender(ctx, state, rect, cabinet) {
        const cx = rect.x + rect.w / 2;
        Utils.drawText(ctx, `METRO CITY GRAPH (${state.mode} — O(V + E))`, cx, rect.y + 14, {
            size: 10.5, color: cabinet.color, align: 'center', font: 'display'
        });
        this._renderMap(ctx, rect.x - 45, rect.y - 68, 0.72, state.visited, state.current, 'F', state.frontier, cabinet.color);
        Utils.drawText(ctx, `${state.mode === 'BFS' ? 'Queue' : 'Stack'}: [${state.frontier.join(', ')}]   Visited: ${state.visited.join(' -> ')}`, cx, rect.y + rect.h - 28, {
            size: 8.5, color: '#ffb703', align: 'center', shadow: false, font: 'mono'
        });
    },

    drillInit() {
        return { mode: 'BFS', visited: ['A'], frontier: ['B', 'C'], current: 'A' };
    },

    drillButtons(state) {
        const choices = this.GRAPH.adj[state.current] || [];
        return choices.map((n, i) => ({
            id: n,
            label: `GO ${n}:${this.GRAPH.nodes[n].tag}`,
            shortcut: `[${i + 1}]`,
            key: String(i + 1),
            color: '#22f3d2'
        }));
    },

    drillAction(state, actionId, op) {
        if (actionId === op.expected) {
            if (!state.visited.includes(actionId)) state.visited.push(actionId);
            state.current = actionId;
            state.frontier = this.GRAPH.adj[actionId].filter(n => !state.visited.includes(n));
            AudioManager.playPush();
            return {
                handled: true, correct: true, advance: true,
                message: `Traversed edge to ${actionId}:${this.GRAPH.nodes[actionId].tag}! (${op.note})`,
                particlePos: { x: 480, y: 200, color: '#38e58d' }
            };
        }
        AudioManager.playWrong();
        return { handled: true, correct: false, advance: false, message: `Prompt asks to visit "${op.expected}" (${op.note})!` };
    },

    drillRender(ctx, state, rect, cabinet, time, op) {
        const cx = rect.x + rect.w / 2;
        Utils.drawText(ctx, `CYBER-CITY ROUTING (${op ? op.mode : 'BFS'})   AT: ${state.current}:${this.GRAPH.nodes[state.current].tag}`, cx, rect.y + 12, {
            size: 11, color: cabinet.color, align: 'center', font: 'display'
        });
        this._renderMap(ctx, rect.x + 70, rect.y - 45, 0.9, state.visited, state.current, 'F', state.frontier, cabinet.color);
    },

    _validNeighbors(state, nodeId) {
        const adj = this.GRAPH.adj[nodeId] || [];
        const b = state.blockedEdge;
        if (!b) return adj;
        return adj.filter(n => !((nodeId === b[0] && n === b[1]) || (nodeId === b[1] && n === b[0])));
    },

    challengeInit() {
        return {
            mode: 'BFS',
            visited: ['A'],
            frontier: ['B', 'C'],
            current: 'A',
            fromNode: 'A',
            target: 'F',
            hops: 0,
            blockedEdge: ['B', 'D'],
            travelAnim: 1
        };
    },

    challengeButtons(state) {
        const neighbors = this._validNeighbors(state, state.current);
        return neighbors.map((n, i) => ({
            id: n,
            label: `${n}:${this.GRAPH.nodes[n].tag}`,
            shortcut: `[${i + 1}]`,
            key: String(i + 1),
            color: state.visited.includes(n) ? '#64748b' : '#22f3d2'
        }));
    },

    challengeUpdate(state, dt, level, api) {
        if (state.travelAnim < 1) state.travelAnim = Math.min(1, state.travelAnim + dt * 3.0);
        const valid = this._validNeighbors(state, state.current);
        for (const [id, n] of Object.entries(this.GRAPH.nodes)) {
            if (InputManager.isClickInRect(n.x - 24, n.y - 24, 48, 48)) {
                if (valid.includes(id)) {
                    this.challengeAction(state, id, api);
                } else if ((this.GRAPH.adj[state.current] || []).includes(id)) {
                    api.feedback(false, `Road ${state.current}-${id} BLOCKED! Find another route!`);
                    AudioManager.playWrong();
                }
            }
        }
    },

    challengeAction(state, nodeId, api) {
        const valid = this._validNeighbors(state, state.current);
        if (!valid.includes(nodeId)) return;
        state.fromNode = state.current;
        state.current = nodeId;
        state.travelAnim = 0;
        state.hops++;
        const fresh = !state.visited.includes(nodeId);
        if (fresh) state.visited.push(nodeId);

        if (nodeId === state.target) {
            api.addScore(45, `DELIVERED TO ${state.target}:${this.GRAPH.nodes[state.target].tag} (${state.hops} hops)!`);
            api.spawnParticles(580, 265, '#ffb703');
            AudioManager.playVictory();
            state.mode = state.mode === 'BFS' ? 'DFS' : 'BFS';
            state.current = state.target === 'F' ? 'F' : 'A';
            state.fromNode = state.current;
            state.target = state.current === 'F' ? 'A' : 'F';
            state.blockedEdge = state.current === 'A' ? ['B', 'D'] : ['C', 'E'];
            state.visited = [state.current];
            state.frontier = this._validNeighbors(state, state.current);
            state.hops = 0;
        } else {
            state.frontier = this._validNeighbors(state, nodeId).filter(x => !state.visited.includes(x));
            api.addScore(fresh ? 15 : 5, `Drove ${state.fromNode}->${nodeId}:${this.GRAPH.nodes[nodeId].tag}`);
            api.spawnParticles(this.GRAPH.nodes[nodeId].x, this.GRAPH.nodes[nodeId].y, '#38e58d');
            AudioManager.playPush();
        }
    },

    challengeRender(ctx, state, rect, cabinet, time) {
        Utils.drawPanel(ctx, 40, 68, 630, 44, { borderColor: cabinet.color, radius: 10 });
        Utils.drawText(ctx, `DRONE ROUTE (${state.mode}): ${state.current}:${this.GRAPH.nodes[state.current].tag} -> ${state.target}:${this.GRAPH.nodes[state.target].tag} (Avoid X!)`, 355, 83, {
            size: 9.5, color: '#ffb703', align: 'center', font: 'display'
        });
        this._renderMap(ctx, 0, 0, 1.0, state.visited, state.current, state.target, state.frontier, cabinet.color, state.blockedEdge);
        if (state.travelAnim < 1 && state.fromNode && state.current) {
            const p1 = this.GRAPH.nodes[state.fromNode], p2 = this.GRAPH.nodes[state.current];
            Gfx3D.drawAnimatedPacket(ctx, p1.x, p1.y, p2.x, p2.y, state.travelAnim, '#ffb703', 'BOT', 18);
        }
        const curPt = this.GRAPH.nodes[state.current];
        if (curPt) Gfx3D.drawGlowRing(ctx, curPt.x, curPt.y, 26, '#ffb703', time || 0);
    },

    challengeRenderLive(ctx, state, panel, cabinet) {
        Utils.drawText(ctx, `ADJACENCY (${state.mode})`, panel.x + panel.w / 2, panel.y + 10, { size: 9.5, color: cabinet.color, align: 'center', font: 'display' });
        Utils.drawText(ctx, `Route: ${state.visited.join('->')}`, panel.x + panel.w / 2, panel.y + 28, {
            size: 8, color: '#38e58d', align: 'center', shadow: false, maxWidth: panel.w - 20, font: 'mono'
        });
        let y = panel.y + 54;
        for (const [k, list] of Object.entries(this.GRAPH.adj)) {
            Utils.drawPanel(ctx, panel.x + 16, y, panel.w - 32, 34, {
                borderColor: k === state.current ? '#ffb703' : '#334155',
                radius: 8
            });
            Utils.drawText(ctx, `${k} (${this.GRAPH.nodes[k].tag}) -> [${list.join(',')}]`, panel.x + 26, y + 10, {
                size: 8.5, color: k === state.current ? '#ffb703' : '#eef4ff', shadow: false, font: 'mono'
            });
            y += 42;
        }
    }
});

// ============================================================
// 10. SYSTEM CORE FINALE: NULL — ARCHITECT LIVE CLOUD APPS
// ============================================================
// ============================================================
// 10. FINALE — SYSTEM CORE ARCHITECTURE (Created via MechanicFactory)
// ============================================================
StructureMechanics.register('finale-core', MechanicFactory.createClassifierMechanic({
    bossSprite: 'boss_null',
    accentColor: '#ff4d6d',
    particleColor: '#38e58d',
    briefingTitle: 'SYSTEM CORE — REAL CLOUD ARCHITECTURE',
    briefingCols: 4,
    briefingCards: ['STACK', 'QUEUE', 'ARRAY', 'LIST', 'HASH', 'BST', 'HEAP', 'GRAPH']
        .map(t => ({ t, c: '#22f3d2' })),
    drillHeading: 'SYSTEM ARCHITECT DRILL',
    drillButtons: [
        { id: 'hash-table', label: 'HASH TABLE', shortcut: '[1]', key: '1', color: '#fb923c' },
        { id: 'bst', label: 'BST', shortcut: '[2]', key: '2', color: '#2dd4bf' },
        { id: 'heap', label: 'HEAP / PQ', shortcut: '[3]', key: '3', color: '#f472b6' },
        { id: 'graph', label: 'GRAPH', shortcut: '[4]', key: '4', color: '#a855f7' }
    ],
    wrongDrillPrefix: 'Not quite!',
    showDrillMatched: false,
    prompts: [
        { answer: 'hash', app: 'DISCORD', text: 'DISCORD @HANDLE CACHE: Instant O(1) lookup by username!', tag: 'HASH' },
        { answer: 'bst', app: 'AMAZON', text: 'AMAZON PRICE FILTER: Sorted prices + range $20..$80 in O(log n)!', tag: 'BST' },
        { answer: 'heap', app: 'UBER ER', text: 'URGENT DISPATCH: Always pick highest-priority alert P1 next!', tag: 'HEAP' },
        { answer: 'graph', app: 'MAPS', text: 'GOOGLE MAPS ROUTE: Shortest path across connected intersections!', tag: 'GRAPH' },
        { answer: 'hash', app: 'SHIELD', text: 'DDOS DEDUP: Check in O(1) if IP packet was already seen!', tag: 'HASH' },
        { answer: 'heap', app: 'CLOUD', text: 'DIJKSTRA KERNEL: Always pop min-distance node in O(log V)!', tag: 'HEAP' },
        { answer: 'bst', app: 'SEARCH', text: 'AUTOCOMPLETE INDEX: Query sorted dictionary prefixes!', tag: 'BST' },
        { answer: 'graph', app: 'NPM', text: 'BUILD SYSTEM: Detect circular package dependency cycles!', tag: 'GRAPH' }
    ],
    baseTimer: 7.0,
    timeoutMessage: 'NULL crashed a production server!',
    challengeHeading: (state) => `CLOUD SUBSYSTEM: ${state.current.app} — CLICK A 3D ENGINE OR PRESS [1-4]!`,
    beamDirection: 'inward',
    pointsPerHit: 30,
    bays: [
        { id: 'hash', title: '[1] HASH CACHE', desc: 'O(1) key->val', buttonLabel: 'HASH TABLE', c: '#fb923c' },
        { id: 'bst', title: '[2] SORTED BST', desc: 'O(log n) range', buttonLabel: 'BST', c: '#2dd4bf' },
        { id: 'heap', title: '[3] PRIORITY HEAP', desc: 'O(1) peek urgent', buttonLabel: 'HEAP / PQ', c: '#f472b6' },
        { id: 'graph', title: '[4] GRAPH MESH', desc: 'O(V+E) paths', buttonLabel: 'GRAPH', c: '#a855f7' }
    ],
    liveStyle: 'power'
}));
