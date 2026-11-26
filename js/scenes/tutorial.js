// ============================================================
// scenes/tutorial.js — Clean MVC Host for Widescreen 3-Column CS Academy
// Delegates chapter visuals, inputs, actions, and math polymorphically
// via TutorialLabRegistry (Strategy Pattern) and SceneBase (Template/Command).
// ============================================================

const TutorialScene = {
    time: 0,
    page: 0,
    totalPages: TutorialLessons.PAGES.length,
    PAGES: TutorialLessons.PAGES,
    st: null,
    slideOffset: 0,
    showTopicsMenu: false,
    typewriter: null,
    stars: [],
    particles: [],

    enter() {
        SceneBase.initStage(this, 64);
        this.page = 0;
        this.slideOffset = 0;
        this.showTopicsMenu = false;
        this.st = TutorialLessons.createInitialState();
        TutorialLessons.resetBst(this.st);
        this.st.hashLastCalc = DSAlgorithms.hashAsciiMod(this.st.hashKeys[0], 5);
        this._loadPage(0, 0);
    },

    _loadPage(idx, dir = 1) {
        this.page = Utils.clamp(idx, 0, this.totalPages - 1);
        this.slideOffset = dir * 110;
        const p = this.PAGES[this.page];
        this.st.inputFocused = false;
        this.st.inputText = '';
        this.st.inputNotice = '';
        const sub = TutorialLessons.getSubPage(p.id, this.st.subPage[p.id] || 0);
        this.typewriter = Utils.createTypewriter(sub.body, 1);
        this.typewriter.skip();
        if (p.id === 'big-o') {
            this.st.raceProgress = { o1: 0, olog: 0, on: 0, on2: 0, running: true, nSize: this.st.raceProgress.nSize };
        }
        if (p.id === 'hash' && !this.st.hashLastCalc) {
            this.st.hashLastCalc = DSAlgorithms.hashAsciiMod(this.st.hashKeys[this.st.hashIdx % this.st.hashKeys.length], 5);
        }
    },

    _fxApi() {
        return {
            spawnParticles: (x, y, count, color) => Utils.spawnParticles(this.particles, x, y, count, color)
        };
    },

    update(dt) {
        SceneBase.updateStage(this, dt);
        this.slideOffset = Utils.lerp(this.slideOffset, 0, Math.min(1, dt * 12));
        if (this.typewriter) this.typewriter.update(dt);

        const st = this.st;
        const page = this.PAGES[this.page];
        const pageId = page.id;
        const lab = TutorialLabRegistry.get(pageId);

        this._updateAnimations(dt, st, pageId);

        // Auto-Demo Stepper delegated to current Lab Strategy
        if (st.autoPlay && !this.showTopicsMenu && !st.inputFocused) {
            st.autoStepAccum += dt;
            if (st.autoStepAccum >= 1.4 && lab && lab.autoStep) {
                st.autoStepAccum = 0;
                lab.autoStep(st, this._fxApi());
            }
        }

        if (st.inputFocused && page.inputConfig && this._handleTypedInput(page)) return;

        if (InputManager.isClickInRect(804, 8, 140, 24) || InputManager.isClickInRect(330, 480, 158, 30) || InputManager.isJustPressed('c')) {
            this.showTopicsMenu = !this.showTopicsMenu;
            AudioManager.playSelect();
            return;
        }

        if (this.showTopicsMenu) {
            this._handleSyllabusModalInput();
            return;
        }

        if (this._handleLeftWingInput(pageId)) return;
        if (page.inputConfig && this._handleInputBarClicks(page)) return;

        // Polymorphic Strategy control dispatch + optional extra quiz input
        if (lab) {
            const controls = lab.controls ? lab.controls(st) : [];
            if (SceneBase.dispatchControls(controls, (id) => lab.execute(st, id, this._fxApi()))) return;
            if (lab.handleExtraInput && lab.handleExtraInput(st, this._fxApi())) return;
        }

        this._handleBottomNavInput(pageId, st);
    },

    _updateAnimations(dt, st, pageId) {
        st.missionPulse = (st.missionPulse + dt * 0.55) % 1;
        if (st.memCacheRunning) {
            st.memPacketProg = Math.min(1, st.memPacketProg + dt * 2.1);
            if (st.memPacketProg >= 1) {
                st.memPacketProg = 0;
                const maxSteps = st.memCacheMode === 'array' ? 1 : 4;
                if (st.memCacheStep < maxSteps) {
                    st.memCacheStep++;
                    st.memCacheCycles += st.memCacheMode === 'array' ? 1 : 100;
                    AudioManager.playSelect();
                } else st.memCacheRunning = false;
            }
        }
        if (st.dynResizeAnim > 0) st.dynResizeAnim = Math.max(0, st.dynResizeAnim - dt * 1.15);
        if (st.dynShiftAnim > 0) st.dynShiftAnim = Math.max(0, st.dynShiftAnim - dt * 1.4);
        if (st.stackAnim < 1) st.stackAnim = Math.min(1, st.stackAnim + dt * 2.4);
        if (st.ringPacketAnim < 1) st.ringPacketAnim = Math.min(1, st.ringPacketAnim + dt * 2.6);
        if (st.revFlipAnim < 1) st.revFlipAnim = Math.min(1, st.revFlipAnim + dt * 2.5);
        if (st.hashBeamAnim < 1) st.hashBeamAnim = Math.min(1, st.hashBeamAnim + dt * 2.4);
        if (st.bstPacketAnim < 1) st.bstPacketAnim = Math.min(1, st.bstPacketAnim + dt * 2.6);
        if (st.travOrbAnim < 1) st.travOrbAnim = Math.min(1, st.travOrbAnim + dt * 2.2);
        if (st.heapSwapAnim > 0) st.heapSwapAnim = Math.max(0, st.heapSwapAnim - dt * 1.5);
        if (st.graphBacktrackFlash > 0) st.graphBacktrackFlash = Math.max(0, st.graphBacktrackFlash - dt * 1.4);
        if (st.sandboxAnim < 1) st.sandboxAnim = Math.min(1, st.sandboxAnim + dt * 2.4);

        if (pageId === 'big-o' && st.raceProgress.running) {
            const n = st.raceProgress.nSize;
            st.raceProgress.o1 = Math.min(1, st.raceProgress.o1 + dt * 3.0);
            st.raceProgress.olog = Math.min(1, st.raceProgress.olog + dt * 1.15);
            st.raceProgress.on = Math.min(1, st.raceProgress.on + dt * (n === 16 ? 0.55 : (n === 64 ? 0.24 : 0.035)));
            st.raceProgress.on2 = Math.min(1, st.raceProgress.on2 + dt * (n === 16 ? 0.16 : (n === 64 ? 0.035 : 0.004)));
        }
    },

    _handleSyllabusModalInput() {
        for (let i = 0; i < this.totalPages; i++) {
            const bx = 50 + (i % 4) * 218, by = 104 + Math.floor(i / 4) * 72;
            if (InputManager.isClickInRect(bx, by, 206, 58)) {
                this.showTopicsMenu = false;
                this._loadPage(i, i >= this.page ? 1 : -1);
                AudioManager.playConfirm();
                return;
            }
        }
        if (InputManager.isJustPressed('Escape') || InputManager.mouseJustClicked) {
            this.showTopicsMenu = false;
            AudioManager.playBack();
        }
    },

    _handleBottomNavInput(pageId, st) {
        if (InputManager.isClickInRect(496, 480, 164, 30) || InputManager.isJustPressed('p')) {
            st.autoPlay = !st.autoPlay; st.autoStepAccum = 0; AudioManager.playSelect(); return;
        }
        if (InputManager.isClickInRect(16, 480, 146, 30) || InputManager.isJustPressed('Escape')) {
            GameState.tutorialCompleted = true; GameState.save(); AudioManager.playConfirm(); SceneManager.switchTo('hub'); return;
        }
        if (InputManager.isClickInRect(170, 480, 152, 30) || InputManager.isAnyJustPressed(['Backspace', 'PageUp'])) {
            if (this.page > 0) { this._loadPage(this.page - 1, -1); AudioManager.playSelect(); }
            return;
        }
        const consumesRight = ['array', 'queue', 'list', 'bst'].includes(pageId);
        if (InputManager.isClickInRect(668, 480, 276, 30) ||
            InputManager.isAnyJustPressed(['Enter', 'PageDown']) ||
            (!consumesRight && InputManager.isJustPressed('ArrowRight'))) {
            if (this.page < this.totalPages - 1) { this._loadPage(this.page + 1, 1); AudioManager.playSelect(); }
            else { GameState.tutorialCompleted = true; GameState.save(); AudioManager.playLevelUp(); SceneManager.switchTo('hub'); }
        }
    },

    _submitCustomFromBar(page) {
        const val = this.st.inputText || page.inputConfig.placeholder;
        if (TutorialLessons.submitCustomInput(this.st, page.id, val)) {
            Utils.spawnParticles(this.particles, 480, 220, 12, '#38e58d');
            AudioManager.playConfirm();
            this.st.inputText = '';
            return true;
        }
        return false;
    },

    _handleTypedInput(page) {
        const st = this.st, cfg = page.inputConfig;
        for (const ch of InputManager.typedChars) {
            if (ch === 'Backspace') st.inputText = st.inputText.slice(0, -1);
            else if ((cfg.numeric ? /^[0-9]$/ : /^[a-zA-Z0-9#]$/).test(ch) && st.inputText.length < cfg.maxLen) {
                st.inputText += ch.toUpperCase();
            }
        }
        if (InputManager.isJustPressed('Enter') || InputManager.isClickInRect(444, 372, 60, 26)) {
            this._submitCustomFromBar(page); st.inputFocused = false; return true;
        }
        if (InputManager.isJustPressed('Escape')) { st.inputFocused = false; AudioManager.playBack(); return true; }
        if (InputManager.mouseJustClicked && !InputManager.isClickInRect(298, 372, 206, 26)) st.inputFocused = false;
        return true;
    },

    _handleInputBarClicks(page) {
        const st = this.st, cfg = page.inputConfig;
        if (InputManager.isClickInRect(298, 372, 142, 26) || InputManager.isJustPressed('i')) {
            st.inputFocused = true; AudioManager.playSelect(); return true;
        }
        if (InputManager.isClickInRect(444, 372, 60, 26)) { this._submitCustomFromBar(page); return true; }
        for (let i = 0; i < cfg.presets.length; i++) {
            if (InputManager.isClickInRect(510 + i * 52, 372, 48, 26)) {
                if (TutorialLessons.submitCustomInput(st, page.id, cfg.presets[i])) {
                    Utils.spawnParticles(this.particles, 480, 220, 10, '#22f3d2'); AudioManager.playPush();
                }
                return true;
            }
        }
        return false;
    },

    _getLeftSubTabRect(i) { return { x: 104 + i * 42, y: 70, w: 38, h: 20 }; },
    _getLeftExampleRect(i) { return { x: 24 + i * 84, y: 236, w: 80, h: 20 }; },
    _getLeftMiniQuizRect(i) { return { x: 32, y: 348 + i * 23, w: 234, h: 20 }; },

    _handleLeftWingInput(pageId) {
        const st = this.st, count = TutorialLessons.getSubPageCount(pageId);
        for (let i = 0; i < count; i++) {
            const r = this._getLeftSubTabRect(i);
            if (InputManager.isClickInRect(r.x, r.y, r.w, r.h)) { st.subPage[pageId] = i; AudioManager.playSelect(); return true; }
        }
        if (InputManager.isClickInRect(24, 446, 120, 22) || InputManager.isJustPressed('q')) {
            TutorialLessons.prevSubPage(st, pageId) ? AudioManager.playSelect() : AudioManager.playWrong(); return true;
        }
        if (InputManager.isClickInRect(154, 446, 120, 22) || InputManager.isJustPressed('e')) {
            if (TutorialLessons.nextSubPage(st, pageId)) AudioManager.playSelect();
            else if (this.page < this.totalPages - 1) { this._loadPage(this.page + 1, 1); AudioManager.playConfirm(); }
            return true;
        }
        for (let i = 0; i < 3; i++) {
            const r = this._getLeftExampleRect(i);
            if (InputManager.isClickInRect(r.x, r.y, r.w, r.h)) { TutorialLessons.applyExample(st, pageId, i); AudioManager.playSelect(); return true; }
        }
        if (InputManager.isJustPressed('Tab')) {
            TutorialLessons.applyExample(st, pageId, ((st.exampleIdx[pageId] || 0) + 1) % 3); AudioManager.playSelect(); return true;
        }
        for (let i = 0; i < 3; i++) {
            const r = this._getLeftMiniQuizRect(i);
            if (InputManager.isClickInRect(r.x, r.y, r.w, r.h) || InputManager.isJustPressed(String(7 + i))) {
                const res = TutorialLessons.answerMiniQuiz(st, pageId, i);
                if (res && res.correct) { Utils.spawnParticles(this.particles, 148, r.y + 10, 14, '#38e58d'); AudioManager.playLevelUp(); }
                else AudioManager.playWrong();
                return true;
            }
        }
        return false;
    },

    render(ctx, width, height) {
        SceneBase.renderBackdrop(this, ctx, width, height, 'academy', 1);

        const p = this.PAGES[this.page];
        const track = TutorialLessons.TRACKS[p.track];
        const st = this.st;
        const lab = TutorialLabRegistry.get(p.id);

        // Top Header + 14-Segment Progress Bar
        const trackW = Utils.drawBadge(ctx, 16, 8, track.name, track.color, 0.18);
        const chW = Utils.drawBadge(ctx, 22 + trackW, 8, `CH ${this.page + 1}/14`, '#ffb703', 0.18);
        const solvedMini = Object.values(st.miniQuiz).filter(x => x && x.solved).length;
        const xpW = Utils.drawBadge(ctx, 28 + trackW + chW, 8, `XP:${st.xp} • QUIZ:${solvedMini}`, '#38e58d', 0.16);
        Utils.drawBadge(ctx, 34 + trackW + chW + xpW, 8, p.complexity.time, '#38bdf8', 0.14);
        Utils.drawButton(ctx, 804, 8, 140, 24, 'SYLLABUS (14) [C]', { color: '#e879f9', hovered: InputManager.isHoverInRect(804, 8, 140, 24), fontSize: 8 });
        Utils.drawText(ctx, p.title, 16, 33, { size: 13.5, color: '#ffffff', font: 'display', shadow: true, maxWidth: 680 });
        Utils.drawText(ctx, `BEST: ${p.complexity.bestFor}`, 944, 36, { size: 9, color: track.color, align: 'right', shadow: false, font: 'mono' });

        for (let i = 0; i < this.totalPages; i++) {
            const tr = TutorialLessons.TRACKS[this.PAGES[i].track];
            ctx.fillStyle = i === this.page ? '#ffb703' : (i < this.page ? tr.color : '#1e2b4d');
            ctx.fillRect(16 + i * 66.5, 55, 61, i === this.page ? 5 : 3);
        }

        // Slide-Animated 3-Column Widescreen Stage (y:64..474)
        ctx.save();
        ctx.beginPath();
        ctx.rect(12, 60, 936, 418);
        ctx.clip();
        ctx.translate(this.slideOffset, 0);
        this._renderLeftWing(ctx, p, track);
        this._renderCenterStage(ctx, p, track, lab);
        this._renderRightCalcWing(ctx, p, track, lab);
        ctx.restore();

        // Bottom Controls via SceneBase Command Spec
        SceneBase.renderControls(ctx, [
            { id: 'esc', x: 16, y: 480, w: 146, h: 30, label: '[ESC] EXIT TO HUB', color: '#94a3b8', fontSize: 8.5 },
            { id: 'prev', x: 170, y: 480, w: 152, h: 30, label: '< PREV CH [PGUP]', color: this.page > 0 ? '#38bdf8' : '#334155', disabled: this.page === 0, fontSize: 8.5 },
            { id: 'syl', x: 330, y: 480, w: 158, h: 30, label: 'SYLLABUS (14) [C]', color: '#e879f9', fontSize: 8.5 },
            { id: 'auto', x: 496, y: 480, w: 164, h: 30, label: `AUTO DEMO: ${st.autoPlay ? 'ON' : 'OFF'} [P]`, color: st.autoPlay ? '#38e58d' : '#ffb703', active: st.autoPlay, fontSize: 8.5 },
            { id: 'next', x: 668, y: 480, w: 276, h: 30, label: this.page < this.totalPages - 1 ? 'NEXT CHAPTER [ENT] >>' : 'START FLOOR 1 >>', color: this.page < this.totalPages - 1 ? '#22f3d2' : '#38e58d', fontSize: 9.5 }
        ]);

        Utils.drawParticles(ctx, this.particles);
        if (this.showTopicsMenu) this._renderTopicsOverlay(ctx, width, height);
    },

    _renderLeftWing(ctx, p, track) {
        const st = this.st, L = { x: 16, y: 64, w: 266, h: 410 };
        Utils.drawPanel(ctx, L.x, L.y, L.w, L.h, { fillColor: 'rgba(10, 16, 38, 0.92)', borderColor: track.color, radius: 10 });

        const count = TutorialLessons.getSubPageCount(p.id), curSub = st.subPage[p.id] || 0, sub = TutorialLessons.getSubPage(p.id, curSub);
        Utils.drawText(ctx, `LESSON ${curSub + 1}/${count}`, L.x + 10, L.y + 10, { size: 8.5, color: '#ffb703', font: 'display', shadow: false });
        for (let i = 0; i < count; i++) {
            const tr = this._getLeftSubTabRect(i);
            Utils.drawButton(ctx, tr.x, tr.y, tr.w, tr.h, `${i + 1}`, { color: i === curSub ? '#ffb703' : track.color, active: i === curSub, hovered: InputManager.isHoverInRect(tr.x, tr.y, tr.w, tr.h), fontSize: 8 });
        }

        Utils.drawText(ctx, sub.heading, L.x + 10, 95, { size: 8, color: track.color, font: 'display', shadow: false, maxWidth: 246 });
        Utils.drawWrappedText(ctx, sub.body, L.x + 10, 110, 246, 12.2, { size: 7.7, color: '#eef4ff', shadow: false });
        Utils.drawPanel(ctx, L.x + 8, 176, L.w - 16, 44, { fillColor: 'rgba(34, 243, 210, 0.08)', borderColor: '#22f3d2', borderWidth: 1, glow: false, radius: 6 });
        Utils.drawWrappedText(ctx, `KEY: ${sub.insight}`, L.x + 14, 180, 236, 11.5, { size: 7.1, color: '#22f3d2', shadow: false });

        const curEx = st.exampleIdx[p.id] || 0;
        Utils.drawText(ctx, 'WORKED EXAMPLES [TAB]:', L.x + 10, 224, { size: 7, color: '#94a3b8', font: 'mono', shadow: false });
        for (let i = 0; i < p.examples.length; i++) {
            const er = this._getLeftExampleRect(i);
            Utils.drawButton(ctx, er.x, er.y, er.w, er.h, p.examples[i].label, { color: curEx === i ? '#ffb703' : '#38bdf8', active: curEx === i, hovered: InputManager.isHoverInRect(er.x, er.y, er.w, er.h), fontSize: 7.2 });
        }
        Utils.drawWrappedText(ctx, p.examples[curEx].desc, L.x + 10, 260, 246, 11.5, { size: 7.1, color: '#cbd5e1', shadow: false });

        const mq = p.miniQuiz, mqState = st.miniQuiz[p.id], solved = mqState && mqState.solved;
        Utils.drawPanel(ctx, L.x + 8, 288, L.w - 16, 154, { fillColor: solved ? 'rgba(16, 56, 44, 0.55)' : 'rgba(18, 26, 56, 0.85)', borderColor: solved ? '#38e58d' : '#ffb703', borderWidth: 1.4, glow: false, radius: 8 });
        Utils.drawText(ctx, solved ? 'SOLVED! (+50 XP EARNED)' : 'BRAIN CHECK (+50 XP) [7-9]:', L.x + 16, 294, { size: 7.8, color: solved ? '#38e58d' : '#ffb703', font: 'display', shadow: false });
        Utils.drawWrappedText(ctx, mq.q, L.x + 16, 309, 234, 11.5, { size: 7.2, color: '#ffffff', shadow: false });

        for (let i = 0; i < mq.options.length; i++) {
            const r = this._getLeftMiniQuizRect(i), sel = mqState && mqState.selected === i;
            Utils.drawButton(ctx, r.x, r.y, r.w, r.h, `${['[7]', '[8]', '[9]'][i]} ${mq.options[i]}`, {
                color: sel && i === mq.correct ? '#38e58d' : (sel && i !== mq.correct ? '#ff4d6d' : '#38bdf8'),
                active: sel && i === mq.correct, hovered: InputManager.isHoverInRect(r.x, r.y, r.w, r.h), fontSize: 7.3
            });
        }
        if (mqState && mqState.selected >= 0) {
            Utils.drawWrappedText(ctx, mqState.correct ? mq.explain : 'Try again — calculate step by step!', L.x + 16, 417, 234, 10.5, { size: 6.9, color: mqState.correct ? '#38e58d' : '#ff4d6d', shadow: false });
        }

        Utils.drawButton(ctx, 24, 446, 120, 22, '< PREV STEP [Q]', { color: curSub > 0 ? '#38bdf8' : '#334155', hovered: curSub > 0 && InputManager.isHoverInRect(24, 446, 120, 22), fontSize: 7.3 });
        Utils.drawButton(ctx, 154, 446, 120, 22, 'NEXT STEP [E] >', { color: '#22f3d2', hovered: InputManager.isHoverInRect(154, 446, 120, 22), fontSize: 7.3 });
    },

    _renderCenterStage(ctx, p, track, lab) {
        const st = this.st, C = { x: 290, y: 64, w: 382, h: 410 }, cx = C.x + C.w / 2;
        Utils.drawPanel(ctx, C.x, C.y, C.w, C.h, { fillColor: 'rgba(8, 13, 30, 0.94)', borderColor: track.color, radius: 10 });
        Utils.drawText(ctx, p.subtitle, cx, C.y + 8, { size: 8.5, color: track.color, align: 'center', shadow: false, maxWidth: 364 });

        if (lab && lab.renderCenter) {
            lab.renderCenter(ctx, { C, cx, y0: C.y + 24, time: this.time, st, status: (msg) => this._drawCenterStatus(ctx, msg) });
        }

        if (p.inputConfig) {
            const cfg = p.inputConfig, focused = st.inputFocused, boxVal = st.inputText || (focused ? '' : cfg.placeholder);
            const cursor = focused && Math.sin(this.time * 7) > 0 ? '_' : '';
            Utils.drawPanel(ctx, 298, 372, 142, 26, { fillColor: focused ? 'rgba(34, 243, 210, 0.16)' : 'rgba(15, 23, 46, 0.92)', borderColor: focused ? '#ffb703' : '#38bdf8', radius: 6, glow: focused });
            Utils.drawText(ctx, `${cfg.label} ${boxVal}${cursor}`, 305, 379, { size: 8, color: st.inputText || focused ? '#ffffff' : '#94a3b8', shadow: false, font: 'mono', maxWidth: 130 });
            Utils.drawButton(ctx, 444, 372, 60, 26, 'APPLY', { color: '#38e58d', hovered: InputManager.isHoverInRect(444, 372, 60, 26), fontSize: 8 });
            cfg.presets.forEach((lbl, i) => Utils.drawButton(ctx, 510 + i * 52, 372, 48, 26, lbl, { color: '#ffb703', hovered: InputManager.isHoverInRect(510 + i * 52, 372, 48, 26), fontSize: 8 }));
        } else {
            Utils.drawPanel(ctx, 298, 372, 366, 26, { fillColor: 'rgba(15, 23, 46, 0.85)', borderColor: '#334d86', borderWidth: 1, glow: false, radius: 6 });
            Utils.drawText(ctx, 'TIP: Toggle [EX1/EX2/EX3] on Left & watch Calculations on Right!', cx, 379, { size: 7.5, color: '#94a3b8', align: 'center', shadow: false });
        }

        if (lab && lab.controls) SceneBase.renderControls(ctx, lab.controls(st), 8);
    },

    _drawCenterStatus(ctx, msg) {
        Utils.drawPanel(ctx, 298, 336, 366, 30, { fillColor: 'rgba(13, 21, 50, 0.94)', borderColor: '#334d86', borderWidth: 1, glow: false, radius: 6 });
        Utils.drawWrappedText(ctx, msg || '', 306, 340, 350, 11.5, { size: 7.1, color: '#eef4ff', shadow: false });
    },

    _renderRightCalcWing(ctx, p, track, lab) {
        const R = { x: 680, y: 64, w: 264, h: 410 };
        Utils.drawPanel(ctx, R.x, R.y, R.w, R.h, { fillColor: 'rgba(10, 16, 38, 0.92)', borderColor: '#ffb703', radius: 10 });
        Utils.drawText(ctx, 'ALGORITHM CALCULATIONS', R.x + 12, R.y + 10, { size: 9, color: '#ffb703', font: 'display', shadow: false });

        const info = lab && lab.calcReport ? lab.calcReport(this.st, { page: this.page }) : { formulaTitle: '', formula: '', lines: [], metricLabel: '', barVal: 0, barText: '', takeaway: '' };
        Utils.drawPanel(ctx, R.x + 10, R.y + 30, R.w - 20, 52, { fillColor: 'rgba(255, 183, 3, 0.10)', borderColor: '#ffb703', borderWidth: 1.2, glow: false, radius: 7 });
        Utils.drawText(ctx, info.formulaTitle, R.x + 18, R.y + 37, { size: 7.5, color: '#ffb703', font: 'mono', shadow: false });
        Utils.drawWrappedText(ctx, info.formula, R.x + 18, R.y + 51, R.w - 36, 12.5, { size: 8, color: '#ffffff', font: 'mono', shadow: false });

        Utils.drawPanel(ctx, R.x + 10, R.y + 88, R.w - 20, 198, { fillColor: 'rgba(6, 11, 26, 0.92)', borderColor: track.color, borderWidth: 1.2, glow: false, radius: 7 });
        Utils.drawText(ctx, 'LIVE STEP-BY-STEP MATH:', R.x + 18, R.y + 96, { size: 7.5, color: track.color, font: 'display', shadow: false });
        for (let i = 0; i < info.lines.length && i < 10; i++) {
            const item = info.lines[i], txt = typeof item === 'string' ? item : item.txt;
            Utils.drawText(ctx, txt, R.x + 18, R.y + 115 + i * 16.5, { size: 7.5, color: (item && item.c) || '#e2e8f0', font: 'mono', shadow: false, maxWidth: R.w - 36 });
        }

        Utils.drawPanel(ctx, R.x + 10, R.y + 292, R.w - 20, 108, { fillColor: 'rgba(15, 23, 46, 0.9)', borderColor: '#38bdf8', borderWidth: 1.2, glow: false, radius: 7 });
        Utils.drawText(ctx, 'COMPLEXITY & BENCHMARK:', R.x + 18, R.y + 300, { size: 7.5, color: '#38bdf8', font: 'display', shadow: false });
        Utils.drawText(ctx, info.metricLabel, R.x + 18, R.y + 317, { size: 8, color: '#38e58d', font: 'mono', shadow: false, maxWidth: R.w - 36 });
        Utils.drawBar(ctx, R.x + 18, R.y + 336, R.w - 36, 18, info.barVal, 100, { fillColor: info.barColor || '#38e58d', borderColor: track.color, dynamicColor: false, showText: true, label: info.barText });
        Utils.drawWrappedText(ctx, info.takeaway, R.x + 18, R.y + 362, R.w - 36, 12.5, { size: 7.5, color: '#cbd5e1', shadow: false });
    },

    _renderTopicsOverlay(ctx, width, height) {
        ctx.fillStyle = 'rgba(4, 7, 18, 0.92)';
        ctx.fillRect(0, 0, width, height);
        Utils.drawText(ctx, '14-CHAPTER CS ACADEMY CURRICULUM', width / 2, 24, { size: 17, color: '#22f3d2', align: 'center', font: 'display' });
        Utils.drawText(ctx, 'TRACK A: Hardware & Complexity  •  TRACK B: Linear & Recursion  •  TRACK C: Hash, Trees, Graphs', width / 2, 58, { size: 9.5, color: '#cbd5e1', align: 'center', shadow: false });

        for (let i = 0; i < this.totalPages; i++) {
            const p = this.PAGES[i], tr = TutorialLessons.TRACKS[p.track];
            const bx = 50 + (i % 4) * 218, by = 104 + Math.floor(i / 4) * 72;
            const cur = i === this.page, solved = this.st.miniQuiz[p.id] && this.st.miniQuiz[p.id].solved;
            Utils.drawPanel(ctx, bx, by, 206, 58, { fillColor: cur ? 'rgba(255,183,3,0.18)' : 'rgba(15,23,46,0.94)', borderColor: solved ? '#38e58d' : (cur ? '#ffb703' : tr.color), radius: 8 });
            Utils.drawText(ctx, `${i + 1}. ${p.tag} ${solved ? '[OK]' : ''}`, bx + 10, by + 10, { size: 8.5, color: solved ? '#38e58d' : (cur ? '#ffb703' : tr.color), font: 'display' });
            Utils.drawWrappedText(ctx, p.title.replace(/^\d+\.\s*/, ''), bx + 10, by + 29, 188, 12, { size: 7.5, color: '#eef4ff', shadow: false });
        }
        Utils.drawText(ctx, 'Click any chapter card or press [ESC] to close', width / 2, 422, { size: 10, color: '#ffb703', align: 'center' });
    },

    exit() { }
};
