// ============================================================
// mechanics.js — Interactive Real-World 3D Mechanics (Cabinets 1-4 + Midpoint)
// Stack (Undo/Browser), Queue (Cafe/Airport), Array (Seats/RAM),
// Linked List (Spotify Playlist), Midpoint (4-Bay Live Router)
// ============================================================

// Central mechanic registry (`StructureMechanics`) is provided by js/core/mechanic-factory.js.

// ============================================================
// 1. STACK — REAL-WORLD CTRL+Z UNDO & BROWSER BACK CONVEYOR
// ============================================================
StructureMechanics.register('stack-conveyor', {
    briefingInit() {
        return { items: [], timer: 0, lastStep: -1 };
    },

    briefingUpdate(state, scriptIndex, dt, particles) {
        if (state.lastStep !== scriptIndex) {
            state.lastStep = scriptIndex;
            state.timer = 0;
            if (scriptIndex <= 1) state.items = [];
        }
        state.timer += dt;

        if (scriptIndex === 2 && state.timer > 0.4 && state.items.length < 2) {
            const val = state.items.length === 0 ? 'TYPE' : 'BOLD';
            state.items.push({ value: val, yOffset: -55 });
            state.timer = 0;
            AudioManager.playPush();
        } else if (scriptIndex === 3 && state.items.length > 1 && state.timer > 0.7) {
            state.items.pop();
            state.timer = 0;
            AudioManager.playPop();
            for (let i = 0; i < 8; i++) {
                particles.push(Utils.createParticle(710, 220, { color: '#ffb703', size: 4 }));
            }
        } else if (scriptIndex >= 4 && state.items.length === 0) {
            state.items.push({ value: 'HOME', yOffset: -30 }, { value: 'SHOP', yOffset: -45 });
        }

        for (const item of state.items) {
            item.yOffset = Utils.lerp(item.yOffset || 0, 0, dt * 7);
        }
    },

    briefingRender(ctx, state, rect, cabinet, time) {
        const cx = rect.x + rect.w / 2;
        const bottomY = rect.y + rect.h - 34;

        Utils.drawText(ctx, 'STACK: CTRL+Z UNDO & BROWSER HISTORY (LIFO)', cx, rect.y + 14, {
            size: 10.5, color: cabinet.color, align: 'center', font: 'display'
        });

        ctx.fillStyle = '#334155';
        ctx.fillRect(cx - 85, bottomY, 170, 6);
        Utils.drawText(ctx, 'STACK BASE (SEALED)', cx, bottomY + 10, {
            size: 8, color: '#94a3b8', align: 'center', shadow: false, font: 'mono'
        });

        for (let i = 0; i < state.items.length; i++) {
            const item = state.items[i];
            const crateY = bottomY - (i + 1) * 44 + (item.yOffset || 0);
            const isTop = i === state.items.length - 1;
            Gfx3D.drawBox3D(ctx, cx - 44, crateY, 88, 36, 9, {
                color: isTop ? '#ffb703' : cabinet.color,
                label: String(item.value),
                highlighted: isTop
            });

            if (isTop) {
                const pulse = Math.sin(time * 5) * 3;
                Utils.drawText(ctx, '<- TOP (UNDO)', cx + 58 + pulse, crateY + 12, {
                    size: 9, color: '#ffb703', font: 'mono'
                });
            }
        }

        if (state.items.length === 0) {
            Utils.drawText(ctx, '(no edits pushed yet)', cx, bottomY - 30, {
                size: 10, color: '#64748b', align: 'center', shadow: false
            });
        }

        Utils.drawText(ctx, '[UP] PUSH: O(1)', rect.x + 22, rect.y + 52, { size: 9, color: '#38e58d', shadow: false, font: 'mono' });
        Utils.drawText(ctx, '[DN] POP: O(1)', rect.x + rect.w - 22, rect.y + 52, { size: 9, color: '#ff4d6d', align: 'right', shadow: false, font: 'mono' });
    },

    drillInit() {
        return { structure: [] };
    },

    drillButtons() {
        return [
            { id: 'push', label: 'PUSH', shortcut: '[UP]', key: 'ArrowUp', altKey: 'w', color: '#38e58d' },
            { id: 'pop', label: 'POP', shortcut: '[DN]', key: 'ArrowDown', altKey: 's', color: '#ffb703' }
        ];
    },

    drillAction(state, actionId, op) {
        if (actionId === 'push') {
            if (op.type === 'push') {
                state.structure.push(op.value);
                AudioManager.playPush();
                return {
                    handled: true, correct: true, advance: true,
                    message: `PUSH "${op.value}" onto TOP (just like adding a Ctrl+Z edit in O(1))!`,
                    particlePos: { x: 480, y: 240, color: '#38e58d' }
                };
            }
            AudioManager.playWrong();
            return { handled: true, correct: false, advance: false, message: 'Prompt asks to POP [DN]! Always remove from TOP right now.' };
        }

        if (actionId === 'pop') {
            if (state.structure.length === 0) {
                AudioManager.playWrong();
                return { handled: true, correct: false, advance: false, message: 'Stack Underflow! Cannot POP an empty stack — check isEmpty() first!' };
            }
            if (op.type === 'pop') {
                const popped = state.structure.pop();
                if (popped === op.expected) {
                    AudioManager.playPop();
                    return {
                        handled: true, correct: true, advance: true,
                        message: `POPPED "${popped}" from TOP! LIFO = Last In, First Out (O(1)).`,
                        particlePos: { x: 480, y: 180, color: '#ffb703' }
                    };
                }
                state.structure.push(popped);
                AudioManager.playWrong();
                return { handled: true, correct: false, advance: false, message: `Expected "${op.expected}" but got "${popped}".` };
            }
            AudioManager.playWrong();
            return { handled: true, correct: false, advance: false, message: `Prompt asks to PUSH "${op.value}" [UP] onto TOP.` };
        }
        return { handled: false };
    },

    drillRender(ctx, state, rect, cabinet, time) {
        const cx = rect.x + rect.w / 2;
        const baseY = rect.y + rect.h - 24;

        Utils.drawText(ctx, `THE EDIT / CALL STACK   (Depth: ${state.structure.length})`, cx, rect.y + 8, {
            size: 12, color: cabinet.color, align: 'center', font: 'display'
        });
        ctx.fillStyle = '#334155';
        ctx.fillRect(cx - 80, baseY, 160, 6);
        Utils.drawText(ctx, 'BOTTOM (OLDEST)', cx, baseY + 10, { size: 8, color: '#94a3b8', align: 'center', shadow: false, font: 'mono' });

        for (let i = 0; i < state.structure.length; i++) {
            const crateY = baseY - (i + 1) * 42;
            const isTop = i === state.structure.length - 1;
            const bob = isTop ? Math.sin(time * 4) * 2 : 0;
            Gfx3D.drawBox3D(ctx, cx - 42, crateY + bob, 84, 34, 8, {
                color: isTop ? '#ffb703' : cabinet.color,
                label: state.structure[i],
                highlighted: isTop
            });
            if (isTop) {
                Utils.drawText(ctx, '<- TOP (NEWEST)', cx + 56, crateY + bob + 12, { size: 9.5, color: '#ffb703', font: 'mono' });
            }
        }
        if (state.structure.length === 0) {
            Utils.drawText(ctx, '(empty stack — ready to PUSH)', cx, baseY - 35, { size: 10, color: '#64748b', align: 'center', shadow: false });
        }
    },

    challengeInit(cabinet, diff) {
        const realEdits = ['TYPE', 'BOLD', 'CROP', 'ZOOM', 'DRAW', 'SAVE'];
        const state = {
            stack: [],
            maxCapacity: 6,
            items: [],
            spawnTimer: 0.4,
            baseSpawnRate: 2.3 / diff.speedMultiplier,
            baseSpeed: 84 * diff.speedMultiplier,
            shipOrder: null,
            shipCooldown: 1.4,
            pool: realEdits,
            pushAnim: 1,
            pushTag: ''
        };
        state.items.push({ value: Utils.randomChoice(realEdits), x: 630, speed: state.baseSpeed });
        return state;
    },

    challengeButtons() {
        return [
            { id: 'push', label: 'PUSH EDIT', shortcut: '[UP]', key: 'ArrowUp', altKey: 'w', color: '#38e58d' },
            { id: 'pop', label: 'CTRL+Z POP', shortcut: '[DN]', key: 'ArrowDown', altKey: 's', color: '#ffb703' }
        ];
    },

    challengeUpdate(state, dt, level, api) {
        if (state.pushAnim < 1) state.pushAnim = Math.min(1, state.pushAnim + dt * 3.0);

        // Allow clicking a crate inside Push Zone directly!
        for (const item of state.items) {
            if (item.x >= 145 && item.x <= 385 && InputManager.isClickInRect(item.x - 24, 285, 56, 52)) {
                this.challengeAction(state, 'push', api);
                return;
            }
        }

        state.spawnTimer += dt;
        const interval = Math.max(1.1, state.baseSpawnRate - (level - 1) * 0.22);
        if (state.spawnTimer >= interval && state.items.length < 5) {
            const used = state.items.map(i => i.value);
            const candidates = state.pool.filter(v => !used.includes(v));
            const value = Utils.randomChoice(candidates.length ? candidates : state.pool);
            state.items.push({ value, x: 675, speed: state.baseSpeed + (level - 1) * 14 });
            state.spawnTimer = 0;
        }
        for (let i = state.items.length - 1; i >= 0; i--) {
            state.items[i].x -= state.items[i].speed * dt;
            if (state.items[i].x < 40) {
                state.items.splice(i, 1);
                if (state.stack.length < state.maxCapacity) api.loseLife('Missed edit off conveyor belt!');
            }
        }
        if (!state.shipOrder && state.stack.length >= 2) {
            state.shipCooldown -= dt;
            if (state.shipCooldown <= 0) {
                const idx = state.stack.length >= 2 && Math.random() < 0.45 ? state.stack.length - 2 : state.stack.length - 1;
                state.shipOrder = state.stack[idx];
                state.shipCooldown = 2.0;
            }
        }
        if (state.shipOrder && !state.stack.includes(state.shipOrder)) state.shipOrder = null;
    },

    challengeAction(state, actionId, api) {
        if (actionId === 'push') {
            if (state.stack.length >= state.maxCapacity) {
                api.loseLife('STACK OVERFLOW! Undo history full (6/6) — POP first!');
                AudioManager.playWrong();
                return;
            }
            const inZone = state.items.filter(item => item.x >= 145 && item.x <= 385);
            if (inZone.length > 0) {
                const target = inZone.reduce((a, b) => Math.abs(a.x - 260) < Math.abs(b.x - 260) ? a : b);
                state.items.splice(state.items.indexOf(target), 1);
                state.stack.push(target.value);
                state.pushAnim = 0;
                state.pushTag = target.value;
                api.addScore(15, `PUSHED "${target.value}" onto O(1) TOP!`);
                api.spawnParticles(260, 290, '#38e58d');
                AudioManager.playPush();
            } else {
                api.feedback(false, 'Wait for an action crate inside PUSH ZONE!');
                AudioManager.playWrong();
            }
            return;
        }
        if (actionId === 'pop') {
            if (state.stack.length === 0) {
                api.loseLife('STACK UNDERFLOW! Nothing left to Undo!');
                AudioManager.playWrong();
                return;
            }
            const popped = state.stack.pop();
            if (state.shipOrder && popped === state.shipOrder) {
                state.shipOrder = null;
                state.shipCooldown = 1.6;
                api.addScore(30, `CTRL+Z UNDONE "${popped}"!`);
                api.spawnParticles(820, 200, '#ffb703');
            } else {
                api.addScore(state.shipOrder ? 8 : 12, `Popped "${popped}"`);
                api.spawnParticles(820, 200, '#22f3d2');
            }
            AudioManager.playPop();
        }
    },

    challengeRender(ctx, state, rect, cabinet, time) {
        const beltY = 335;
        Utils.drawPanel(ctx, 40, 68, 630, 46, {
            fillColor: 'rgba(11, 18, 40, 0.9)',
            borderColor: state.shipOrder ? '#ffb703' : '#38e58d',
            radius: 10
        });

        if (state.stack.length >= state.maxCapacity) {
            Utils.drawText(ctx, '[!] STACK FULL (6/6)! PRESS [DN] CTRL+Z TO UNDO TOP!', 355, 83, { size: 10.5, color: '#ff4d6d', align: 'center', font: 'display' });
        } else if (state.shipOrder) {
            const isTop = state.stack[state.stack.length - 1] === state.shipOrder;
            const depth = state.stack.length - 1 - state.stack.indexOf(state.shipOrder);
            Utils.drawText(ctx, isTop ? `UNDO ORDER: POP "${state.shipOrder}" (ON TOP!)` : `UNWIND ${depth} ABOVE "${state.shipOrder}" THEN POP IT [DN]!`, 355, 83, { size: 10, color: '#ffb703', align: 'center', font: 'display' });
        } else {
            Utils.drawText(ctx, 'PUSH EDITOR ACTIONS: CLICK CRATE OR [UP] IN PUSH ZONE!', 355, 83, { size: 10, color: '#38e58d', align: 'center' });
        }

        if (state.pushAnim < 1) {
            Gfx3D.drawAnimatedPacket(ctx, 265, beltY - 35, 690, 190, state.pushAnim, '#38e58d', state.pushTag, 38);
        }

        Renderer.drawConveyor(ctx, 20, beltY, 680, time);
        ctx.save();
        ctx.fillStyle = 'rgba(56, 229, 141, 0.14)';
        ctx.fillRect(160, beltY - 68, 210, 68);
        ctx.strokeStyle = '#38e58d';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(160, beltY - 68, 210, 68);
        ctx.restore();
        Utils.drawText(ctx, 'PUSH ZONE [UP]', 265, beltY - 86, { size: 9.5, color: '#38e58d', align: 'center', font: 'mono' });

        for (const item of state.items) {
            const inZone = item.x >= 145 && item.x <= 385;
            Gfx3D.drawBox3D(ctx, item.x - 24, beltY - 40, 48, 36, 7, {
                color: inZone ? '#38e58d' : '#ffb703',
                label: item.value,
                highlighted: inZone
            });
        }
    },

    challengeRenderLive(ctx, state, panel, cabinet) {
        Utils.drawText(ctx, 'UNDO CALL STACK', panel.x + panel.w / 2, panel.y + 10, { size: 10, color: cabinet.color, align: 'center', font: 'display' });
        Utils.drawText(ctx, `Depth: ${state.stack.length}/${state.maxCapacity}`, panel.x + panel.w / 2, panel.y + 28, {
            size: 9, color: state.stack.length >= state.maxCapacity ? '#ff4d6d' : '#94a3b8', align: 'center', shadow: false, font: 'mono'
        });
        const baseY = panel.y + panel.h - 22;
        ctx.fillStyle = '#334155';
        ctx.fillRect(panel.x + 35, baseY, panel.w - 70, 5);

        for (let i = 0; i < state.stack.length; i++) {
            const y = baseY - (i + 1) * 38;
            const isTarget = state.shipOrder === state.stack[i];
            Gfx3D.drawBox3D(ctx, panel.x + 56, y, 108, 28, 6, {
                color: isTarget ? '#ffb703' : cabinet.color,
                label: state.stack[i],
                highlighted: isTarget
            });
            if (i === state.stack.length - 1) {
                Utils.drawText(ctx, 'TOP->', panel.x + 50, y + 10, { size: 7.5, color: '#ffb703', align: 'right', font: 'mono' });
            }
        }
    }
});

// ============================================================
// 2. QUEUE — COFFEE ORDERS & AIRPORT BOARDING LINE (FIFO)
// ============================================================
StructureMechanics.register('queue-airport', {
    briefingInit() {
        return { items: [], timer: 0, lastStep: -1 };
    },

    briefingUpdate(state, scriptIndex, dt, particles) {
        if (state.lastStep !== scriptIndex) {
            state.lastStep = scriptIndex;
            state.timer = 0;
            if (scriptIndex <= 1) state.items = [];
        }
        state.timer += dt;

        if (scriptIndex === 2 && state.timer > 0.45 && state.items.length < 3) {
            const tags = ['PAX1', 'VIP2', 'CREW'];
            state.items.push({ value: tags[state.items.length], xOffset: 80 });
            state.timer = 0;
            AudioManager.playPush();
        } else if (scriptIndex === 3 && state.items.length > 1 && state.timer > 0.7) {
            state.items.shift();
            state.timer = 0;
            AudioManager.playPop();
            for (let i = 0; i < 8; i++) particles.push(Utils.createParticle(560, 220, { color: '#38bdf8', size: 4 }));
        } else if (scriptIndex >= 4 && state.items.length === 0) {
            state.items.push({ value: 'ORD1', xOffset: 0 }, { value: 'ORD2', xOffset: 0 });
        }
        for (const item of state.items) item.xOffset = Utils.lerp(item.xOffset || 0, 0, dt * 7);
    },

    briefingRender(ctx, state, rect, cabinet) {
        const cx = rect.x + rect.w / 2;
        const cy = rect.y + rect.h / 2;
        Utils.drawText(ctx, 'QUEUE: AIRPORT CHECK-IN & COFFEE LINE (FIFO)', cx, rect.y + 14, { size: 10.5, color: cabinet.color, align: 'center', font: 'display' });
        Utils.drawPanel(ctx, rect.x + 36, cy - 42, rect.w - 72, 84, { fillColor: 'rgba(15,24,48,0.85)', borderColor: '#38bdf8', radius: 10 });

        const startX = rect.x + 56;
        for (let i = 0; i < state.items.length; i++) {
            const ix = startX + i * 114 + (state.items[i].xOffset || 0);
            Gfx3D.drawBox3D(ctx, ix, cy - 22, 86, 42, 8, {
                color: i === 0 ? '#ffb703' : cabinet.color,
                label: state.items[i].value,
                highlighted: i === 0
            });
            if (i === 0) Utils.drawText(ctx, 'FRONT (SERVE)', ix + 43, cy + 30, { size: 8, color: '#ffb703', align: 'center', font: 'mono' });
            if (i === state.items.length - 1) Utils.drawText(ctx, 'BACK (JOIN)', ix + 43, cy - 38, { size: 8, color: '#38e58d', align: 'center', font: 'mono' });
        }
        if (state.items.length === 0) Utils.drawText(ctx, '(empty fair line)', cx, cy - 6, { size: 10, color: '#64748b', align: 'center', shadow: false });
        Utils.drawText(ctx, '<- DEQUEUE FRONT (FIFO)', rect.x + 25, rect.y + rect.h - 32, { size: 8.5, color: '#ff4d6d', shadow: false, font: 'mono' });
        Utils.drawText(ctx, 'ENQUEUE BACK ->', rect.x + rect.w - 25, rect.y + rect.h - 32, { size: 8.5, color: '#38e58d', align: 'right', shadow: false, font: 'mono' });
    },

    drillInit() {
        return { structure: [] };
    },

    drillButtons() {
        return [
            { id: 'dequeue', label: 'SERVE FRONT', shortcut: '[<-]', key: 'ArrowLeft', altKey: 'a', color: '#ffb703' },
            { id: 'enqueue', label: 'JOIN BACK', shortcut: '[->]', key: 'ArrowRight', altKey: 'd', color: '#38bdf8' }
        ];
    },

    drillAction(state, actionId, op) {
        if (actionId === 'enqueue') {
            if (op.type === 'enqueue') {
                state.structure.push(op.value);
                AudioManager.playPush();
                return {
                    handled: true, correct: true, advance: true,
                    message: `ENQUEUED "${op.value}" at BACK of line! First-in stays fair in O(1).`,
                    particlePos: { x: 560, y: 220, color: '#38bdf8' }
                };
            }
            AudioManager.playWrong();
            return { handled: true, correct: false, advance: false, message: 'Prompt asks to DEQUEUE [<-] from FRONT first!' };
        }
        if (actionId === 'dequeue') {
            if (state.structure.length === 0) {
                AudioManager.playWrong();
                return { handled: true, correct: false, advance: false, message: 'Queue Underflow! Line is empty.' };
            }
            if (op.type === 'dequeue') {
                const dequeued = state.structure.shift();
                if (dequeued === op.expected) {
                    AudioManager.playPop();
                    return {
                        handled: true, correct: true, advance: true,
                        message: `DEQUEUED "${dequeued}" from FRONT! FIFO = First In, First Out.`,
                        particlePos: { x: 360, y: 220, color: '#ffb703' }
                    };
                }
                state.structure.unshift(dequeued);
                AudioManager.playWrong();
                return { handled: true, correct: false, advance: false, message: `Expected "${op.expected}" but got "${dequeued}".` };
            }
            AudioManager.playWrong();
            return { handled: true, correct: false, advance: false, message: `Prompt says to ENQUEUE "${op.value}" [->] at BACK.` };
        }
        return { handled: false };
    },

    drillRender(ctx, state, rect, cabinet, time) {
        const cx = rect.x + rect.w / 2;
        const cy = rect.y + rect.h / 2;
        Utils.drawText(ctx, `CUSTOMER / PRINTER QUEUE   (Waiting: ${state.structure.length})`, cx, rect.y + 8, { size: 12, color: cabinet.color, align: 'center', font: 'display' });
        Utils.drawPanel(ctx, cx - 260, cy - 42, 520, 88, { fillColor: 'rgba(13,20,42,0.85)', borderColor: '#38bdf8', radius: 10 });

        const startX = cx - Math.max(1, state.structure.length) * 48;
        for (let i = 0; i < state.structure.length; i++) {
            const ix = startX + i * 96;
            const bob = i === 0 ? Math.sin(time * 4) * 2 : 0;
            Gfx3D.drawBox3D(ctx, ix, cy - 20 + bob, 72, 40, 8, {
                color: i === 0 ? '#ffb703' : cabinet.color,
                label: state.structure[i],
                highlighted: i === 0
            });
            if (i === 0) Utils.drawText(ctx, 'FRONT', ix + 36, cy - 38, { size: 8.5, color: '#ffb703', align: 'center', font: 'mono' });
            if (i === state.structure.length - 1) Utils.drawText(ctx, 'BACK', ix + 36, cy + 32, { size: 8.5, color: '#38e58d', align: 'center', font: 'mono' });
        }
        if (state.structure.length === 0) Utils.drawText(ctx, '(empty line — ENQUEUE at back)', cx, cy - 5, { size: 10, color: '#64748b', align: 'center', shadow: false });
    },

    challengeInit(cabinet, diff) {
        const realOrders = ['VIP1', 'PAX2', 'BREW', 'G-07', 'F104', 'DOCS'];
        const state = {
            queue: [],
            maxCapacity: 6,
            headIdx: 0,
            tailIdx: 0,
            arrivals: [],
            spawnTimer: 0.4,
            baseSpawnRate: 2.3 / diff.speedMultiplier,
            baseSpeed: 76 * diff.speedMultiplier,
            gateReady: false,
            gateTimer: 1.0,
            cutter: null,       // Rogue line-jumper bot trying to cut FIFO front!
            cutterCooldown: 5.5,
            beamAnim: 0,
            pool: realOrders
        };
        state.arrivals.push({ value: Utils.randomChoice(realOrders), x: 635, speed: state.baseSpeed });
        return state;
    },

    challengeButtons() {
        return [
            { id: 'dequeue', label: 'BOARD FRONT', shortcut: '[<-]', key: 'ArrowLeft', altKey: 'a', color: '#ffb703' },
            { id: 'enqueue', label: 'JOIN BACK', shortcut: '[->]', key: 'ArrowRight', altKey: 'd', color: '#38bdf8' },
            { id: 'block', label: 'BLOCK CUTTER', shortcut: '[SPC]', key: ' ', color: '#ff4d6d' }
        ];
    },

    challengeUpdate(state, dt, level, api) {
        if (state.beamAnim > 0) state.beamAnim = Math.max(0, state.beamAnim - dt * 2.5);

        if (state.cutter) {
            state.cutter.x -= state.cutter.speed * dt;
            if (InputManager.isClickInRect(state.cutter.x - 26, 200, 60, 56)) {
                this.challengeAction(state, 'block', api);
                return;
            }
            if (state.cutter.x < 110) {
                state.cutter = null;
                api.loseLife('CUTTER BOT jumped to FIFO front! Enforce [SPC] BLOCK!');
            }
        } else {
            state.cutterCooldown -= dt;
            if (state.cutterCooldown <= 0) {
                state.cutter = { x: 645, speed: state.baseSpeed * 1.15 };
                state.cutterCooldown = Math.max(4.5, 8.0 - level * 0.5);
            }
        }

        for (const p of state.arrivals) {
            if (p.x >= 145 && p.x <= 400 && InputManager.isClickInRect(p.x - 24, 285, 56, 50)) {
                this.challengeAction(state, 'enqueue', api);
                return;
            }
        }

        state.spawnTimer += dt;
        const interval = Math.max(1.1, state.baseSpawnRate - (level - 1) * 0.2);
        if (state.spawnTimer >= interval && state.arrivals.length < 5) {
            state.arrivals.push({ value: Utils.randomChoice(state.pool), x: 675, speed: state.baseSpeed + (level - 1) * 12 });
            state.spawnTimer = 0;
        }
        for (let i = state.arrivals.length - 1; i >= 0; i--) {
            state.arrivals[i].x -= state.arrivals[i].speed * dt;
            if (state.arrivals[i].x < 40) {
                state.arrivals.splice(i, 1);
                api.loseLife('Passenger missed check-in counter!');
            }
        }
        if (state.queue.length > 0 && !state.gateReady) {
            state.gateTimer -= dt;
            if (state.gateTimer <= 0) state.gateReady = true;
        }
    },

    challengeAction(state, actionId, api) {
        if (actionId === 'block') {
            if (state.cutter) {
                const cx = state.cutter.x;
                state.cutter = null;
                state.beamAnim = 1;
                api.addScore(30, 'ZAPPED LINE-JUMPER! FIFO Fairness Protected!');
                api.spawnParticles(cx, 224, '#ff4d6d');
                AudioManager.playCorrect();
            } else {
                api.feedback(false, 'No Cutter Bot sneaking right now!');
            }
            return;
        }
        if (actionId === 'enqueue') {
            if (state.queue.length >= state.maxCapacity) {
                api.loseLife('QUEUE OVERFLOW! Line full (6/6) — Board FRONT first!');
                AudioManager.playWrong();
                return;
            }
            const inZone = state.arrivals.filter(p => p.x >= 145 && p.x <= 400);
            if (inZone.length > 0) {
                const target = inZone.reduce((a, b) => a.x < b.x ? a : b);
                state.arrivals.splice(state.arrivals.indexOf(target), 1);
                state.queue.push(target.value);
                state.tailIdx = (state.tailIdx + 1) % 6;
                api.addScore(15, `ENQUEUED "${target.value}" at BACK (T=${state.tailIdx})!`);
                api.spawnParticles(260, 290, '#38bdf8');
                AudioManager.playPush();
            } else {
                api.feedback(false, 'Wait for arrival inside CHECK-IN ZONE!');
                AudioManager.playWrong();
            }
            return;
        }
        if (actionId === 'dequeue') {
            if (state.queue.length === 0) {
                api.loseLife('QUEUE UNDERFLOW! Line is empty!');
                AudioManager.playWrong();
                return;
            }
            const served = state.queue.shift();
            state.headIdx = (state.headIdx + 1) % 6;
            const bonus = state.gateReady ? 25 : 15;
            state.gateReady = false;
            state.gateTimer = 1.2;
            api.addScore(bonus, `SERVED FRONT "${served}" -> HEAD=(H+1)%6=${state.headIdx}!`);
            api.spawnParticles(820, 180, '#ffb703');
            AudioManager.playPop();
        }
    },

    challengeRender(ctx, state, rect, cabinet, time) {
        const laneY = 330;
        Utils.drawPanel(ctx, 40, 68, 630, 46, {
            fillColor: 'rgba(11, 18, 40, 0.9)',
            borderColor: state.cutter ? '#ff4d6d' : (state.queue.length >= state.maxCapacity ? '#ff4d6d' : '#38bdf8'),
            radius: 10
        });
        if (state.cutter) {
            Utils.drawText(ctx, '[!] LINE-JUMPER DETECTED ON EXPRESS RAIL! PRESS [SPC] BLOCK CUTTER!', 355, 83, { size: 10, color: '#ff4d6d', align: 'center', font: 'display' });
        } else if (state.queue.length >= state.maxCapacity) {
            Utils.drawText(ctx, '[!] LINE FULL (6/6)! PRESS [<-] BOARD FRONT IMMEDIATELY!', 355, 83, { size: 10.5, color: '#ff4d6d', align: 'center', font: 'display' });
        } else if (state.gateReady && state.queue.length > 0) {
            Utils.drawText(ctx, `GATE CALLING FRONT "${state.queue[0]}" [<-] FOR FIFO BONUS!`, 355, 83, { size: 10, color: '#ffb703', align: 'center', font: 'display' });
        } else {
            Utils.drawText(ctx, 'CLICK OR [->] ENQUEUE ARRIVALS, [<-] SERVE FRONT, [SPC] STOP CUTTERS!', 355, 83, { size: 9.5, color: '#38bdf8', align: 'center' });
        }

        // Express Rogue Lane for Cutter Bot above main queue
        if (state.cutter) {
            Gfx3D.drawSignalBeam(ctx, 110, 224, state.cutter.x, 224, time, '#ff4d6d', 2.5);
            Gfx3D.drawBox3D(ctx, state.cutter.x - 24, 200, 48, 38, 7, {
                color: '#ff4d6d', label: 'CUT!', sublabel: '[SPC]', highlighted: true
            });
        }

        Renderer.drawConveyor(ctx, 20, laneY, 680, time);
        ctx.save();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
        ctx.fillRect(160, laneY - 68, 230, 68);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(160, laneY - 68, 230, 68);
        ctx.restore();
        Utils.drawText(ctx, 'CHECK-IN ZONE [->]', 275, laneY - 86, { size: 9.5, color: '#38bdf8', align: 'center', font: 'mono' });

        for (const p of state.arrivals) {
            const inZone = p.x >= 145 && p.x <= 400;
            Gfx3D.drawBox3D(ctx, p.x - 24, laneY - 40, 48, 36, 7, {
                color: inZone ? '#38bdf8' : '#ffb703',
                label: p.value,
                highlighted: inZone
            });
        }
    },

    challengeRenderLive(ctx, state, panel, cabinet) {
        Utils.drawText(ctx, 'RING BUFFER QUEUE', panel.x + panel.w / 2, panel.y + 10, { size: 9.5, color: cabinet.color, align: 'center', font: 'display' });
        Utils.drawText(ctx, `H=${state.headIdx} T=${state.tailIdx} (%6) [${state.queue.length}/6]`, panel.x + panel.w / 2, panel.y + 28, {
            size: 8.5, color: state.queue.length >= state.maxCapacity ? '#ff4d6d' : '#22f3d2', align: 'center', shadow: false, font: 'mono'
        });
        for (let i = 0; i < state.queue.length; i++) {
            const y = panel.y + 52 + i * 40;
            Gfx3D.drawBox3D(ctx, panel.x + 56, y, 108, 28, 6, {
                color: i === 0 ? '#ffb703' : cabinet.color,
                label: state.queue[i],
                highlighted: i === 0
            });
            if (i === 0) Utils.drawText(ctx, 'HEAD', panel.x + 50, y + 10, { size: 7.5, color: '#ffb703', align: 'right', font: 'mono' });
            if (i === state.queue.length - 1) Utils.drawText(ctx, 'TAIL', panel.x + 170, y + 10, { size: 7.5, color: '#38e58d', align: 'left', font: 'mono' });
        }
    }
});

// ============================================================
// 3. ARRAY — STADIUM SEATS & CONTIGUOUS MEMORY SHIFTING
// ============================================================
StructureMechanics.register('array-slots', {
    briefingInit() {
        return { slots: ['ANA', 'BEN', 'ZOE', null, null], highlight: -1, oobFlash: false, lastStep: -1 };
    },

    briefingUpdate(state, scriptIndex) {
        if (state.lastStep === scriptIndex) return;
        state.lastStep = scriptIndex;
        state.oobFlash = false;
        state.highlight = -1;
        if (scriptIndex <= 1) {
            state.slots = ['ANA', 'BEN', 'ZOE', null, null];
        } else if (scriptIndex === 2) {
            state.slots = ['ANA', 'BEN', 'ZOE', null, null];
            state.highlight = 2;
            AudioManager.playConfirm();
        } else if (scriptIndex === 3) {
            state.slots = ['ANA', 'VIP', 'BEN', 'ZOE', null];
            state.highlight = 1;
            AudioManager.playPush();
        } else if (scriptIndex === 4) {
            state.oobFlash = true;
            AudioManager.playWrong();
        }
    },

    briefingRender(ctx, state, rect, cabinet) {
        const cx = rect.x + rect.w / 2;
        Utils.drawText(ctx, 'STADIUM SEATS ARRAY (Fixed Size = 5)', cx, rect.y + 14, {
            size: 11, color: cabinet.color, align: 'center', font: 'display'
        });

        const startX = rect.x + 34;
        for (let i = 0; i < 5; i++) {
            const sx = startX + i * 74;
            const hi = state.highlight === i;
            Gfx3D.drawBox3D(ctx, sx, rect.y + 100, 62, 62, 9, {
                color: hi ? '#ffb703' : cabinet.color,
                label: state.slots[i] || '-',
                sublabel: `[${i}]`,
                highlighted: hi
            });
            Utils.drawText(ctx, `0x${100 + i * 4}`, sx + 31, rect.y + 180, {
                size: 8, color: '#94a3b8', align: 'center', shadow: false, font: 'mono'
            });
        }

        if (state.highlight === 2) {
            Utils.drawText(ctx, 'O(1) RANDOM ACCESS -> seat[2] = "ZOE" in 1 math jump!', cx, rect.y + 58, {
                size: 9.5, color: '#38e58d', align: 'center'
            });
        } else if (state.highlight === 1) {
            Utils.drawText(ctx, 'INSERT "VIP" AT [1]: BEN & ZOE SHIFTED RIGHT -> O(n)!', cx, rect.y + 58, {
                size: 9.5, color: '#ffb703', align: 'center'
            });
        } else if (state.oobFlash) {
            Utils.drawText(ctx, '[!] seat[5] -> INDEX OUT OF BOUNDS! Valid: 0..4', cx, rect.y + 58, {
                size: 9.5, color: '#ff4d6d', align: 'center'
            });
        }
    },

    drillInit() {
        return { slots: ['A', 'B', 'C', null, null, null], cursor: 0, lastCost: 'Click any 3D slot to jump O(1)!' };
    },

    drillButtons() {
        return [
            { id: 'left', label: '< IDX', shortcut: '[<-]', key: 'ArrowLeft', altKey: 'a', color: '#38bdf8' },
            { id: 'right', label: 'IDX >', shortcut: '[->]', key: 'ArrowRight', altKey: 'd', color: '#38bdf8' },
            { id: 'insert', label: 'INSERT', shortcut: '[UP]', key: 'ArrowUp', altKey: 'w', color: '#38e58d' },
            { id: 'delete', label: 'DELETE', shortcut: '[DN]', key: 'ArrowDown', altKey: 's', color: '#ff4d6d' },
            { id: 'read', label: 'READ', shortcut: '[SPC]', key: ' ', color: '#ffb703' }
        ];
    },

    drillUpdate(state) {
        for (let i = 0; i < 6; i++) {
            const sx = 128 + i * 116;
            if (InputManager.isClickInRect(sx, 145, 96, 82)) {
                state.cursor = i;
                state.lastCost = `Jumped straight to 0x${100 + i * 4} (idx ${i}) in O(1)!`;
                AudioManager.playSelect();
            }
        }
    },

    drillAction(state, actionId, op) {
        if (actionId === 'left') {
            state.cursor = Math.max(0, state.cursor - 1);
            state.lastCost = `O(1) Address: 0x100 + ${state.cursor}*4 = 0x${100 + state.cursor * 4}`;
            AudioManager.playSelect();
            return { handled: true, correct: true, advance: false };
        }
        if (actionId === 'right') {
            state.cursor = Math.min(5, state.cursor + 1);
            state.lastCost = `O(1) Address: 0x100 + ${state.cursor}*4 = 0x${100 + state.cursor * 4}`;
            AudioManager.playSelect();
            return { handled: true, correct: true, advance: false };
        }
        if (actionId === 'read') {
            if (op.type === 'read') {
                if (state.cursor === op.index) {
                    state.lastCost = `COST: 1 RAM JUMP (O(1)) -> "${state.slots[op.index]}"`;
                    AudioManager.playCorrect();
                    return {
                        handled: true, correct: true, advance: true,
                        message: `READ seat[${op.index}] = "${state.slots[op.index]}" in O(1)! Formula: base + index*4.`,
                        particlePos: { x: 185 + op.index * 116, y: 180, color: '#ffb703' }
                    };
                }
                AudioManager.playWrong();
                return { handled: true, correct: false, advance: false, message: `Jump to index [${op.index}] first (currently [${state.cursor}]).` };
            }
        }
        if (actionId === 'insert') {
            if (op.type === 'insert') {
                if (state.cursor !== op.index) {
                    AudioManager.playWrong();
                    return { handled: true, correct: false, advance: false, message: `Move cursor to index [${op.index}] to insert "${op.value}"!` };
                }
                if (state.slots[5] !== null) {
                    AudioManager.playWrong();
                    return { handled: true, correct: false, advance: false, message: 'Array is full! Cannot shift without losing tail element.' };
                }
                let shifts = 0;
                for (let j = 5; j > op.index; j--) {
                    if (state.slots[j - 1] !== null) shifts++;
                    state.slots[j] = state.slots[j - 1];
                }
                state.slots[op.index] = op.value;
                state.lastCost = `COST: ${shifts} ELEMENT SHIFTS (O(n))!`;
                AudioManager.playPush();
                return {
                    handled: true, correct: true, advance: true,
                    message: `INSERTED "${op.value}" at [${op.index}]! Shifted ${shifts} element(s) right in O(n).`,
                    particlePos: { x: 185 + op.index * 116, y: 180, color: '#38e58d' }
                };
            }
        }
        if (actionId === 'delete') {
            if (op.type === 'delete') {
                if (state.cursor !== op.index) {
                    AudioManager.playWrong();
                    return { handled: true, correct: false, advance: false, message: `Move cursor to index [${op.index}] to delete!` };
                }
                const removed = state.slots[op.index];
                let shifts = 0;
                for (let j = op.index; j < 5; j++) {
                    if (state.slots[j + 1] !== null) shifts++;
                    state.slots[j] = state.slots[j + 1];
                }
                state.slots[5] = null;
                state.lastCost = `COST: ${shifts} LEFT SHIFTS (O(n))!`;
                AudioManager.playPop();
                return {
                    handled: true, correct: true, advance: true,
                    message: `DELETED "${removed}" at [${op.index}]! Closed gap with ${shifts} shift(s).`,
                    particlePos: { x: 185 + op.index * 116, y: 180, color: '#ff4d6d' }
                };
            }
        }
        AudioManager.playWrong();
        return { handled: true, correct: false, advance: false, message: `Follow prompt! Move with [<-]/[->] and use ${op.type.toUpperCase()}.` };
    },

    drillRender(ctx, state, rect, cabinet) {
        const cx = rect.x + rect.w / 2;
        Utils.drawText(ctx, 'STADIUM SEATS / CONTIGUOUS RAM (Indices 0 .. 5)', cx, rect.y + 12, {
            size: 12, color: cabinet.color, align: 'center', font: 'display'
        });
        Utils.drawText(ctx, state.lastCost || 'Click a 3D slot directly to jump in O(1)!', cx, rect.y + 36, {
            size: 9.5, color: '#22f3d2', align: 'center', shadow: false, font: 'mono'
        });

        for (let i = 0; i < 6; i++) {
            const sx = 128 + i * 116;
            const selected = i === state.cursor;
            Gfx3D.drawBox3D(ctx, sx, 145, 96, 78, 10, {
                color: selected ? '#ffb703' : cabinet.color,
                label: state.slots[i] || 'NULL',
                sublabel: `[${i}]`,
                highlighted: selected
            });
            Utils.drawText(ctx, `0x${100 + i * 4}`, sx + 48, 242, { size: 8.5, color: '#94a3b8', align: 'center', shadow: false, font: 'mono' });
            if (selected) Utils.drawText(ctx, '^ CURSOR', sx + 48, 266, { size: 9, color: '#ffb703', align: 'center', font: 'mono' });
        }
    },

    challengeInit(cabinet, diff) {
        const state = {
            slots: ['ANA', 'BEN', 'ZOE', null, null, null],
            cursor: 0,
            task: null,
            lastCost: 'O(1) formula: 0x100 + idx*4',
            taskTimer: 8.5 / diff.speedMultiplier,
            pool: ['VIP', 'MAX', 'EVA', 'KAI', 'SOL', 'LEO', 'MIA'],
            shiftAnim: 0,
            shiftFromIdx: 0,
            shiftDir: 1
        };
        this._nextTask(state);
        return state;
    },

    _nextTask(state) {
        const filled = state.slots.map((v, i) => v !== null ? i : -1).filter(i => i >= 0);
        const canInsert = filled.length < 6;
        const canDelete = filled.length > 2;
        const roll = Math.random();
        if (roll < 0.36 && filled.length > 0) {
            const idx = Utils.randomChoice(filled);
            state.task = { type: 'read', index: idx, label: `CHECK SEAT[${idx}] in O(1) — Jump & press [SPACE] READ!` };
        } else if (roll < 0.72 && canInsert) {
            const maxIdx = Math.min(5, filled.length);
            const idx = Utils.randomInt(0, maxIdx);
            const val = Utils.randomChoice(state.pool);
            state.task = { type: 'insert', index: idx, value: val, label: `SHIFT & SEAT "${val}" at index [${idx}] [UP]!` };
        } else if (canDelete) {
            const idx = Utils.randomChoice(filled);
            state.task = { type: 'delete', index: idx, label: `REMOVE "${state.slots[idx]}" from seat [${idx}] [DN] & shift!` };
        } else {
            const idx = Utils.randomChoice(filled);
            state.task = { type: 'read', index: idx, label: `CHECK SEAT[${idx}] in O(1) — Jump & press [SPACE] READ!` };
        }
        state.taskTimer = 9.0;
    },

    challengeButtons() {
        return [
            { id: 'left', label: '< SEAT', shortcut: '[<-]', key: 'ArrowLeft', altKey: 'a', color: '#38bdf8' },
            { id: 'right', label: 'SEAT >', shortcut: '[->]', key: 'ArrowRight', altKey: 'd', color: '#38bdf8' },
            { id: 'insert', label: 'INSERT', shortcut: '[UP]', key: 'ArrowUp', altKey: 'w', color: '#38e58d' },
            { id: 'delete', label: 'DELETE', shortcut: '[DN]', key: 'ArrowDown', altKey: 's', color: '#ff4d6d' },
            { id: 'read', label: 'READ', shortcut: '[SPC]', key: ' ', color: '#ffb703' }
        ];
    },

    challengeUpdate(state, dt, level, api) {
        if (state.shiftAnim > 0) state.shiftAnim = Math.max(0, state.shiftAnim - dt * 1.4);
        for (let i = 0; i < 6; i++) {
            const sx = 46 + i * 106;
            if (InputManager.isClickInRect(sx, 215, 88, 76)) {
                state.cursor = i;
                state.lastCost = `Jump cost: O(1) -> 0x${100 + i * 4}`;
                AudioManager.playSelect();
            }
        }
        state.taskTimer -= dt * (1 + (level - 1) * 0.15);
        if (state.taskTimer <= 0) {
            api.loseLife('Booking timed out! Index or shift faster!');
            this._nextTask(state);
        }
    },

    challengeAction(state, actionId, api) {
        if (actionId === 'left') {
            if (state.cursor === 0) {
                api.loseLife('INDEX OUT OF BOUNDS (-1)! Valid indices: 0..5.');
                AudioManager.playWrong();
                return;
            }
            state.cursor--;
            state.lastCost = `Jump cost: O(1) -> 0x${100 + state.cursor * 4}`;
            AudioManager.playSelect();
            return;
        }
        if (actionId === 'right') {
            if (state.cursor === 5) {
                api.loseLife('INDEX OUT OF BOUNDS (6)! Valid indices: 0..5.');
                AudioManager.playWrong();
                return;
            }
            state.cursor++;
            state.lastCost = `Jump cost: O(1) -> 0x${100 + state.cursor * 4}`;
            AudioManager.playSelect();
            return;
        }

        const t = state.task;
        if (actionId === 'read') {
            if (t.type === 'read' && state.cursor === t.index) {
                state.lastCost = 'LAST OP: O(1) RANDOM READ (1 jump)';
                api.addScore(20, `O(1) READ [${t.index}]="${state.slots[t.index]}"!`);
                api.spawnParticles(98 + t.index * 106, 250, '#ffb703');
                AudioManager.playCorrect();
                this._nextTask(state);
            } else {
                api.feedback(false, t.type === 'read' ? `Target is seat [${t.index}], not [${state.cursor}]!` : 'Prompt wants ' + t.type.toUpperCase());
                AudioManager.playWrong();
            }
            return;
        }
        if (actionId === 'insert') {
            if (t.type === 'insert' && state.cursor === t.index) {
                let shifts = 0;
                for (let j = 5; j > t.index; j--) {
                    if (state.slots[j - 1] !== null) shifts++;
                    state.slots[j] = state.slots[j - 1];
                }
                state.slots[t.index] = t.value;
                state.shiftAnim = shifts > 0 ? 1 : 0;
                state.shiftFromIdx = t.index;
                state.shiftDir = 1;
                state.lastCost = `LAST OP: O(n) INSERT (${shifts} shifted)`;
                api.addScore(25, `SEATED "${t.value}" (${shifts} shifts)!`);
                api.spawnParticles(98 + t.index * 106, 250, '#38e58d');
                AudioManager.playPush();
                this._nextTask(state);
            } else {
                api.feedback(false, t.type === 'insert' ? `Move cursor to [${t.index}] first!` : 'Prompt wants ' + t.type.toUpperCase());
                AudioManager.playWrong();
            }
            return;
        }
        if (actionId === 'delete') {
            if (t.type === 'delete' && state.cursor === t.index) {
                let shifts = 0;
                for (let j = t.index; j < 5; j++) {
                    if (state.slots[j + 1] !== null) shifts++;
                    state.slots[j] = state.slots[j + 1];
                }
                state.slots[5] = null;
                state.shiftAnim = shifts > 0 ? 1 : 0;
                state.shiftFromIdx = t.index;
                state.shiftDir = -1;
                state.lastCost = `LAST OP: O(n) DELETE (${shifts} shifted)`;
                api.addScore(25, `FREED [${t.index}] (${shifts} shifted)!`);
                api.spawnParticles(98 + t.index * 106, 250, '#ff4d6d');
                AudioManager.playPop();
                this._nextTask(state);
            } else {
                api.feedback(false, t.type === 'delete' ? `Move cursor to [${t.index}] first!` : 'Prompt wants ' + t.type.toUpperCase());
                AudioManager.playWrong();
            }
        }
    },

    challengeRender(ctx, state, rect, cabinet) {
        Utils.drawPanel(ctx, 40, 68, 630, 46, {
            fillColor: 'rgba(11, 18, 40, 0.92)',
            borderColor: '#ffb703',
            radius: 10
        });
        Utils.drawText(ctx, state.task ? state.task.label : '', 355, 83, {
            size: 10, color: '#ffb703', align: 'center', font: 'display'
        });

        Utils.drawBar(ctx, 180, 174, 360, 10, state.taskTimer, 9.0, { fillColor: '#22f3d2' });

        for (let i = 0; i < 6; i++) {
            const sx = 46 + i * 106;
            const selected = i === state.cursor;
            const target = state.task && state.task.index === i;
            Gfx3D.drawBox3D(ctx, sx, 215, 88, 76, 9, {
                color: selected ? '#ffb703' : (target ? '#22f3d2' : cabinet.color),
                label: state.slots[i] || '-',
                sublabel: `[${i}]`,
                highlighted: selected
            });
            if (state.shiftAnim > 0 && i >= state.shiftFromIdx && i < 5) {
                const startX = state.shiftDir > 0 ? sx + 44 : sx + 150;
                const endX = state.shiftDir > 0 ? sx + 150 : sx + 44;
                Gfx3D.drawSwapArc(ctx, startX, 200, endX, 200, 1, '#ff4d6d', -22);
            }
            if (selected) Utils.drawText(ctx, '^ PTR', sx + 44, 310, { size: 9.5, color: '#ffb703', align: 'center', font: 'mono' });
        }
    },

    challengeRenderLive(ctx, state, panel, cabinet) {
        Utils.drawText(ctx, 'RAM MEMORY MAP', panel.x + panel.w / 2, panel.y + 10, { size: 10, color: cabinet.color, align: 'center', font: 'display' });
        Utils.drawText(ctx, state.lastCost || '0x100 + idx*4', panel.x + panel.w / 2, panel.y + 28, { size: 8, color: '#22f3d2', align: 'center', shadow: false, font: 'mono', maxWidth: panel.w - 16 });
        for (let i = 0; i < 6; i++) {
            const y = panel.y + 52 + i * 48;
            Utils.drawPanel(ctx, panel.x + 16, y, panel.w - 32, 38, {
                fillColor: state.cursor === i ? 'rgba(255, 183, 3, 0.16)' : 'rgba(13, 20, 42, 0.85)',
                borderColor: state.cursor === i ? '#ffb703' : '#334155',
                radius: 8
            });
            Utils.drawText(ctx, `0x${100 + i * 4} [${i}]`, panel.x + 26, y + 12, { size: 8.5, color: '#22f3d2', shadow: false, font: 'mono' });
            Utils.drawText(ctx, state.slots[i] || 'NULL', panel.x + panel.w - 26, y + 12, {
                size: 9.5, color: state.slots[i] ? '#eef4ff' : '#475569', align: 'right', shadow: false, font: 'display'
            });
        }
    }
});

// ============================================================
// 4. LINKED LIST — SPOTIFY PLAYLIST POINTERS (SCATTERED RAM)
// ============================================================
StructureMechanics.register('linked-list-train', {
    ADDRS: ['0x2A', '0x9F', '0x41', '0xD8', '0x6E', '0xB3'],

    briefingInit() {
        return { nodes: ['INTRO', 'BEAT', 'HOOK'], ptr: 0, highlightInsert: false, lastStep: -1 };
    },

    briefingUpdate(state, scriptIndex) {
        if (state.lastStep === scriptIndex) return;
        state.lastStep = scriptIndex;
        state.highlightInsert = false;
        if (scriptIndex <= 1) {
            state.nodes = ['INTRO', 'BEAT', 'HOOK'];
            state.ptr = 0;
        } else if (scriptIndex === 2) {
            state.nodes = ['INTRO', 'SOLO', 'BEAT', 'HOOK'];
            state.ptr = 1;
            state.highlightInsert = true;
            AudioManager.playPush();
        } else if (scriptIndex === 3) {
            state.ptr = 3;
            AudioManager.playSelect();
        } else if (scriptIndex >= 4) {
            state.nodes = ['INTRO', 'SOLO', 'HOOK'];
            state.ptr = 1;
            AudioManager.playPop();
        }
    },

    briefingRender(ctx, state, rect, cabinet) {
        const cx = rect.x + rect.w / 2;
        Utils.drawText(ctx, 'SPOTIFY PLAYLIST LINKED LIST (Nodes + .next)', cx, rect.y + 14, {
            size: 10, color: cabinet.color, align: 'center', font: 'display'
        });

        const yOffsets = [0, -28, 22, -16];
        const startX = rect.x + 24;
        for (let i = 0; i < state.nodes.length; i++) {
            const nx = startX + i * 98;
            const ny = rect.y + 126 + yOffsets[i % yOffsets.length];
            const hi = i === state.ptr;
            Gfx3D.drawBox3D(ctx, nx, ny, 76, 46, 8, {
                color: hi ? '#ffb703' : cabinet.color,
                label: state.nodes[i],
                sublabel: `@${this.ADDRS[i % this.ADDRS.length]}`,
                highlighted: hi
            });
            if (i === 0) Utils.drawText(ctx, 'HEAD', nx + 38, ny - 16, { size: 8, color: '#ffb703', align: 'center', font: 'mono' });

            if (i < state.nodes.length - 1) {
                const nextX = startX + (i + 1) * 98;
                const nextY = rect.y + 126 + yOffsets[(i + 1) % yOffsets.length];
                Renderer.drawArrow(ctx, nx + 82, ny + 23, nextX - 4, nextY + 23, '#22f3d2');
            } else {
                Utils.drawText(ctx, '-> NULL', nx + 82, ny + 16, { size: 8, color: '#ff4d6d', font: 'mono' });
            }
        }

        const msg = state.highlightInsert
            ? 'PLAY NEXT O(1): newNode.next = cur.next; cur.next = newNode!'
            : (state.ptr === 3 ? 'O(n) HOPPING: Must follow arrows HEAD -> ... -> HOOK!' : 'Nodes sit at scattered RAM addresses!');
        Utils.drawText(ctx, msg, cx, rect.y + rect.h - 32, { size: 9, color: '#ffb703', align: 'center', shadow: false });
    },

    drillInit() {
        return { nodes: ['A', 'B', 'C'], ptr: 0 };
    },

    drillButtons() {
        return [
            { id: 'prev', label: 'PTR <', shortcut: '[<-]', key: 'ArrowLeft', altKey: 'a', color: '#38bdf8' },
            { id: 'next', label: 'PTR >', shortcut: '[->]', key: 'ArrowRight', altKey: 'd', color: '#38bdf8' },
            { id: 'prepend', label: 'PREPEND', shortcut: '[UP]', key: 'ArrowUp', altKey: 'w', color: '#38e58d' },
            { id: 'splice', label: 'SPLICE', shortcut: '[SPC]', key: ' ', color: '#ffb703' },
            { id: 'unlink', label: 'UNLINK', shortcut: '[DN]', key: 'ArrowDown', altKey: 's', color: '#ff4d6d' }
        ];
    },

    drillUpdate(state) {
        const spacing = Math.min(130, Math.floor(770 / Math.max(1, state.nodes.length)));
        const startX = 76;
        for (let i = 0; i < state.nodes.length; i++) {
            if (InputManager.isClickInRect(startX + i * spacing, 180, 88, 56)) {
                state.ptr = i;
                AudioManager.playSelect();
            }
        }
    },

    drillAction(state, actionId, op) {
        if (actionId === 'prev') {
            state.ptr = Math.max(0, state.ptr - 1);
            AudioManager.playSelect();
            return { handled: true, correct: true, advance: false };
        }
        if (actionId === 'next') {
            state.ptr = Math.min(state.nodes.length - 1, state.ptr + 1);
            AudioManager.playSelect();
            return { handled: true, correct: true, advance: false };
        }
        if (actionId === 'prepend' && op.type === 'prepend') {
            state.nodes.unshift(op.value);
            state.ptr = 0;
            AudioManager.playPush();
            return {
                handled: true, correct: true, advance: true,
                message: `PREPENDED "${op.value}" at HEAD in O(1)! newNode.next = oldHead.`,
                particlePos: { x: 140, y: 200, color: '#38e58d' }
            };
        }
        if (actionId === 'splice' && op.type === 'splice') {
            if (state.nodes[state.ptr] !== op.after) {
                AudioManager.playWrong();
                return { handled: true, correct: false, advance: false, message: `Move PTR to node "${op.after}" first [->]!` };
            }
            state.nodes.splice(state.ptr + 1, 0, op.value);
            AudioManager.playPush();
            return {
                handled: true, correct: true, advance: true,
                message: `SPLICED "${op.value}" after "${op.after}" in O(1)! Rewired arrows cleanly.`,
                particlePos: { x: 340, y: 200, color: '#ffb703' }
            };
        }
        if (actionId === 'unlink' && op.type === 'unlink') {
            if (state.nodes[state.ptr] !== op.target) {
                AudioManager.playWrong();
                return { handled: true, correct: false, advance: false, message: `Move PTR to node "${op.target}" to unlink it!` };
            }
            const removed = state.nodes.splice(state.ptr, 1)[0];
            state.ptr = Math.min(state.ptr, state.nodes.length - 1);
            AudioManager.playPop();
            return {
                handled: true, correct: true, advance: true,
                message: `UNLINKED "${removed}"! Rewired prev.next = target.next with zero shifting!`,
                particlePos: { x: 340, y: 200, color: '#ff4d6d' }
            };
        }
        AudioManager.playWrong();
        return { handled: true, correct: false, advance: false, message: `Follow prompt: click node or use [<-]/[->], then ${op.type.toUpperCase()}.` };
    },

    drillRender(ctx, state, rect, cabinet) {
        const cx = rect.x + rect.w / 2;
        Utils.drawText(ctx, `LINKED CHAIN (Click any 3D node to hop PTR  •  Nodes: ${state.nodes.length})`, cx, rect.y + 14, {
            size: 11.5, color: cabinet.color, align: 'center', font: 'display'
        });

        const spacing = Math.min(130, Math.floor((rect.w - 110) / Math.max(1, state.nodes.length)));
        const startX = rect.x + 36;
        for (let i = 0; i < state.nodes.length; i++) {
            const nx = startX + i * spacing;
            const ny = 180;
            const isPtr = i === state.ptr;
            Gfx3D.drawBox3D(ctx, nx, ny, 86, 52, 9, {
                color: isPtr ? '#ffb703' : cabinet.color,
                label: state.nodes[i],
                sublabel: `@${this.ADDRS[i % this.ADDRS.length]}`,
                highlighted: isPtr
            });
            if (i === 0) Utils.drawText(ctx, 'HEAD', nx + 43, ny - 18, { size: 9, color: '#38e58d', align: 'center', font: 'mono' });
            if (isPtr) Utils.drawText(ctx, '^ PTR', nx + 43, ny + 68, { size: 9, color: '#ffb703', align: 'center', font: 'mono' });

            if (i < state.nodes.length - 1) {
                Renderer.drawArrow(ctx, nx + 92, ny + 26, nx + spacing - 4, ny + 26, '#22f3d2');
            } else {
                Utils.drawText(ctx, '-> NULL', nx + 96, ny + 18, { size: 9, color: '#ff4d6d', font: 'mono' });
            }
        }
    },

    challengeInit(cabinet, diff) {
        const state = {
            nodes: ['INTRO', 'BEAT', 'HOOK'],
            ptr: 0,
            hopFrom: 0,
            hopAnim: 1,
            task: null,
            taskTimer: 9.0 / diff.speedMultiplier,
            pool: ['DROP', 'BASS', 'JAZZ', 'ECHO', 'SOLO', 'WAVE']
        };
        this._nextTask(state);
        return state;
    },

    _nextTask(state) {
        const canAdd = state.nodes.length < 6;
        const canUnlink = state.nodes.length > 2;
        const r = Math.random();
        if (r < 0.34 && canAdd) {
            const val = Utils.randomChoice(state.pool.filter(v => !state.nodes.includes(v))) || 'RIFF';
            state.task = { type: 'prepend', value: val, label: `QUEUE NEXT: PREPEND "${val}" AS HEAD [UP]!` };
        } else if (r < 0.7 && canAdd) {
            const after = Utils.randomChoice(state.nodes);
            const val = Utils.randomChoice(state.pool.filter(v => !state.nodes.includes(v))) || 'MIX';
            state.task = { type: 'splice', after, value: val, label: `PLAY NEXT: SPLICE "${val}" AFTER "${after}" (PTR + [SPACE])!` };
        } else if (canUnlink) {
            const target = state.nodes[Utils.randomInt(0, state.nodes.length - 1)];
            state.task = { type: 'unlink', target, label: `SKIP TRACK: UNLINK "${target}" (Click/PTR + [DN] UNLINK)!` };
        } else {
            const val = Utils.randomChoice(state.pool);
            state.task = { type: 'prepend', value: val, label: `QUEUE NEXT: PREPEND "${val}" AS HEAD [UP]!` };
        }
        state.taskTimer = 9.5;
    },

    challengeButtons() {
        return [
            { id: 'prev', label: '< PTR', shortcut: '[<-]', key: 'ArrowLeft', altKey: 'a', color: '#38bdf8' },
            { id: 'next', label: 'PTR >', shortcut: '[->]', key: 'ArrowRight', altKey: 'd', color: '#38bdf8' },
            { id: 'prepend', label: 'PREPEND', shortcut: '[UP]', key: 'ArrowUp', altKey: 'w', color: '#38e58d' },
            { id: 'splice', label: 'SPLICE', shortcut: '[SPC]', key: ' ', color: '#ffb703' },
            { id: 'unlink', label: 'UNLINK', shortcut: '[DN]', key: 'ArrowDown', altKey: 's', color: '#ff4d6d' }
        ];
    },

    challengeUpdate(state, dt, level, api) {
        if (state.hopAnim < 1) state.hopAnim = Math.min(1, state.hopAnim + dt * 3.0);
        const spacing = Math.min(104, Math.floor(580 / Math.max(1, state.nodes.length)));
        for (let i = 0; i < state.nodes.length; i++) {
            if (InputManager.isClickInRect(42 + i * spacing, 236, 74, 50)) {
                state.ptr = i;
                AudioManager.playSelect();
            }
        }
        state.taskTimer -= dt * (1 + (level - 1) * 0.14);
        if (state.taskTimer <= 0) {
            api.loseLife('Playlist stalled! Missed track splice!');
            this._nextTask(state);
        }
    },

    challengeAction(state, actionId, api) {
        if (actionId === 'prev') {
            if (state.ptr === 0) { api.feedback(false, 'Already at HEAD!'); return; }
            state.hopFrom = state.ptr;
            state.ptr--;
            state.hopAnim = 0;
            AudioManager.playSelect();
            return;
        }
        if (actionId === 'next') {
            if (state.ptr >= state.nodes.length - 1) {
                api.loseLife('NULLPOINTER DEREFERENCE! Stepped past tail into NULL!');
                AudioManager.playWrong();
                return;
            }
            state.hopFrom = state.ptr;
            state.ptr++;
            state.hopAnim = 0;
            AudioManager.playSelect();
            return;
        }
        const t = state.task;
        if (actionId === 'prepend') {
            if (t.type === 'prepend') {
                state.nodes.unshift(t.value);
                state.ptr = 0;
                api.addScore(25, `PREPENDED "${t.value}" at HEAD!`);
                api.spawnParticles(100, 250, '#38e58d');
                AudioManager.playPush();
                this._nextTask(state);
            } else {
                api.feedback(false, `Current order is ${t.type.toUpperCase()}!`);
                AudioManager.playWrong();
            }
            return;
        }
        if (actionId === 'splice') {
            if (t.type === 'splice' && state.nodes[state.ptr] === t.after) {
                state.nodes.splice(state.ptr + 1, 0, t.value);
                api.addScore(30, `SPLICED "${t.value}" after "${t.after}"!`);
                api.spawnParticles(280, 250, '#ffb703');
                AudioManager.playPush();
                this._nextTask(state);
            } else {
                api.feedback(false, t.type === 'splice' ? `Move PTR to "${t.after}" first!` : `Order wants ${t.type.toUpperCase()}!`);
                AudioManager.playWrong();
            }
            return;
        }
        if (actionId === 'unlink') {
            if (t.type === 'unlink' && state.nodes[state.ptr] === t.target) {
                state.nodes.splice(state.ptr, 1);
                state.ptr = Math.min(state.ptr, state.nodes.length - 1);
                api.addScore(25, `UNLINKED "${t.target}" cleanly!`);
                api.spawnParticles(280, 250, '#ff4d6d');
                AudioManager.playPop();
                this._nextTask(state);
            } else {
                api.feedback(false, t.type === 'unlink' ? `Move PTR to "${t.target}" first!` : `Order wants ${t.type.toUpperCase()}!`);
                AudioManager.playWrong();
            }
        }
    },

    challengeRender(ctx, state, rect, cabinet) {
        Utils.drawPanel(ctx, 40, 68, 630, 46, { fillColor: 'rgba(11, 18, 40, 0.92)', borderColor: '#ffb703', radius: 10 });
        Utils.drawText(ctx, state.task ? state.task.label : '', 355, 83, { size: 9.5, color: '#ffb703', align: 'center', font: 'display' });
        Utils.drawBar(ctx, 180, 174, 360, 10, state.taskTimer, 9.5, { fillColor: '#22f3d2' });

        const spacing = Math.min(104, Math.floor(580 / Math.max(1, state.nodes.length)));
        for (let i = 0; i < state.nodes.length; i++) {
            const nx = 42 + i * spacing;
            const ny = 236;
            const isPtr = i === state.ptr;
            Gfx3D.drawBox3D(ctx, nx, ny, 74, 50, 8, {
                color: isPtr ? '#ffb703' : cabinet.color,
                label: state.nodes[i],
                sublabel: `@${this.ADDRS[i % this.ADDRS.length]}`,
                highlighted: isPtr
            });
            if (i === 0) Utils.drawText(ctx, 'HEAD', nx + 37, ny - 16, { size: 8, color: '#38e58d', align: 'center', font: 'mono' });
            if (isPtr) Utils.drawText(ctx, '^ PTR', nx + 37, ny + 64, { size: 9, color: '#ffb703', align: 'center', font: 'mono' });
            if (i < state.nodes.length - 1) {
                Renderer.drawArrow(ctx, nx + 79, ny + 25, nx + spacing - 4, ny + 25, '#22f3d2');
            } else {
                Utils.drawText(ctx, 'NULL', nx + 82, ny + 18, { size: 8, color: '#ff4d6d', font: 'mono' });
            }
        }
        if (state.hopAnim < 1 && state.hopFrom < state.nodes.length && state.ptr < state.nodes.length) {
            const fx = 42 + state.hopFrom * spacing + 37;
            const tx = 42 + state.ptr * spacing + 37;
            Gfx3D.drawAnimatedPacket(ctx, fx, 261, tx, 261, state.hopAnim, '#ffb703', 'PTR', 24);
        }
    },

    challengeRenderLive(ctx, state, panel, cabinet) {
        Utils.drawText(ctx, 'PLAYLIST CHAIN', panel.x + panel.w / 2, panel.y + 10, { size: 10, color: cabinet.color, align: 'center', font: 'display' });
        Utils.drawText(ctx, `Tracks: ${state.nodes.length}/6`, panel.x + panel.w / 2, panel.y + 28, { size: 9, color: '#94a3b8', align: 'center', shadow: false, font: 'mono' });
        for (let i = 0; i < state.nodes.length; i++) {
            const y = panel.y + 52 + i * 48;
            Gfx3D.drawBox3D(ctx, panel.x + 34, y, panel.w - 68, 30, 5, {
                color: i === state.ptr ? '#ffb703' : cabinet.color,
                label: `${i === 0 ? '*' : ''}${state.nodes[i]}`,
                highlighted: i === state.ptr
            });
            if (i < state.nodes.length - 1) {
                Renderer.drawArrow(ctx, panel.x + panel.w / 2, y + 32, panel.x + panel.w / 2, y + 46, '#22f3d2');
            }
        }
    }
});

// ============================================================
// 5. MIDPOINT CHECKPOINT: CORRUPTED PIXEL — 4 LIVE 3D BAYS
// ============================================================
// 5. MIDPOINT MIX — 4-BAY REAL-WORLD ROUTER (Created via MechanicFactory)
// ============================================================
StructureMechanics.register('midpoint-mix', MechanicFactory.createClassifierMechanic({
    bossSprite: 'boss_pixel_corrupted',
    accentColor: '#e879f9',
    particleColor: '#e879f9',
    briefingTitle: 'CORRUPTED PIXEL — 4 REAL-WORLD SYSTEMS',
    briefingCols: 2,
    briefingCards: [
        { t: 'STACK (LIFO)', d: 'Ctrl+Z Undo / Browser Back', c: '#38e58d' },
        { t: 'QUEUE (FIFO)', d: 'Coffee Orders / Printer Jobs', c: '#38bdf8' },
        { t: 'ARRAY [i]', d: 'Seat Row O(1) Lookup', c: '#ffb703' },
        { t: 'LINKED LIST', d: 'Spotify Play-Next Splice', c: '#22f3d2' }
    ],
    drillHeading: 'CHOOSE THE OPTIMAL STRUCTURE:',
    drillButtons: [
        { id: 'stack', label: 'STACK (UNDO)', shortcut: '[1]', key: '1', color: '#38e58d' },
        { id: 'queue', label: 'QUEUE (LINE)', shortcut: '[2]', key: '2', color: '#38bdf8' },
        { id: 'array', label: 'ARRAY [i]', shortcut: '[3]', key: '3', color: '#ffb703' },
        { id: 'linked-list', label: 'LINKED LIST', shortcut: '[4]', key: '4', color: '#22f3d2' }
    ],
    showDrillMatched: true,
    prompts: [
        { answer: 'stack', text: 'Photoshop Ctrl+Z Undo — reverse most recent stroke!', tag: 'UNDO' },
        { answer: 'queue', text: 'Starbucks drink counter — serve earliest order first!', tag: 'CAFE' },
        { answer: 'array', text: 'Jump straight to 4K Video Frame[42] in O(1)!', tag: 'FRAME[42]' },
        { answer: 'linked-list', text: 'Spotify Play-Next — insert song pointer in O(1)!', tag: 'TRACK->' },
        { answer: 'stack', text: 'Browser Back Button + Nested ((brackets)) validator!', tag: 'BACK()' },
        { answer: 'queue', text: 'Print server jobs + BFS level-order queue!', tag: 'PRINT' },
        { answer: 'array', text: 'Fast contiguous image pixel grid Pixel[x][y]!', tag: 'GRID[x]' },
        { answer: 'linked-list', text: 'Undoable memory blocks with zero array shifting!', tag: 'NODE->' }
    ],
    baseTimer: 6.5,
    timeoutMessage: 'Packet timed out — Corrupted PIXEL scrambled it!',
    challengeHeading: '4-BAY REAL-WORLD ROUTER — CLICK A 3D BAY OR PRESS [1-4]!',
    beamDirection: 'outward',
    pointsPerHit: 25,
    bays: [
        { id: 'stack', title: '[1] UNDO STACK', buttonLabel: 'STACK', c: '#38e58d' },
        { id: 'queue', title: '[2] CAFE QUEUE', buttonLabel: 'QUEUE', c: '#38bdf8' },
        { id: 'array', title: '[3] ARRAY [i]', buttonLabel: 'ARRAY', c: '#ffb703' },
        { id: 'linked-list', title: '[4] SONG LIST', buttonLabel: 'LINKED', c: '#22f3d2' }
    ],
    liveStyle: 'routed'
}));
