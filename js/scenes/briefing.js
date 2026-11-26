// ============================================================
// scenes/briefing.js — Briefing (Learn) Scene
// Uses StructureMechanics — zero cabinet-specific code
// ============================================================

const BriefingScene = {
    time: 0,
    cabinetId: null,
    cabinet: null,
    mechanic: null,
    mechState: null,
    scriptIndex: 0,
    typewriter: null,
    stars: [],
    particles: [],

    enter(data) {
        SceneBase.initStage(this, 40);
        this.cabinetId = data.cabinetId;
        this.cabinet = ContentBank.getCabinet(this.cabinetId);
        this.mechanic = StructureMechanics.get(this.cabinet.mechanic);
        this.mechState = this.mechanic ? this.mechanic.briefingInit(this.cabinet) : {};
        this.scriptIndex = 0;

        this._loadCurrentLine();
        AudioManager.stopMusic();
    },

    _loadCurrentLine() {
        const script = this.cabinet.briefing.script;
        if (this.scriptIndex < script.length) {
            this.typewriter = Utils.createTypewriter(script[this.scriptIndex].text, 20);
        }
    },

    update(dt) {
        this.time += dt;
        if (this.typewriter) this.typewriter.update(dt);
        Utils.updateParticles(this.particles, dt);

        if (this.mechanic) {
            this.mechanic.briefingUpdate(this.mechState, this.scriptIndex, dt, this.particles);
        }

        // Previous line
        if (InputManager.isClickInRect(710, 492, 95, 26) || InputManager.isJustPressed('Backspace') || InputManager.isJustPressed('ArrowLeft')) {
            if (this.scriptIndex > 0) {
                this.scriptIndex--;
                this._loadCurrentLine();
                AudioManager.playSelect();
            }
            return;
        }

        // Skip to drill
        if (InputManager.isClickInRect(815, 492, 115, 26) || InputManager.isJustPressed('Escape')) {
            AudioManager.playConfirm();
            SceneManager.switchTo('drill', { cabinetId: this.cabinetId });
            return;
        }

        // Next line / finish
        if (InputManager.isAnyJustPressed(['Enter', ' ', 'ArrowRight']) || InputManager.mouseJustClicked) {
            if (this.typewriter && !this.typewriter.done) {
                this.typewriter.skip();
                AudioManager.playSelect();
            } else {
                this.scriptIndex++;
                if (this.scriptIndex >= this.cabinet.briefing.script.length) {
                    AudioManager.playConfirm();
                    SceneManager.switchTo('drill', { cabinetId: this.cabinetId });
                } else {
                    this._loadCurrentLine();
                    AudioManager.playSelect();
                }
            }
        }
    },

    render(ctx, w, h) {
        SceneBase.renderBackdrop(this, ctx, w, h, 'academy', 0.35);

        // Header bar
        Utils.drawPanel(ctx, 0, 0, w, 54, {
            fillColor: 'rgba(9, 15, 34, 0.94)',
            borderColor: this.cabinet.color,
            radius: 0
        });

        Utils.drawText(ctx, `STAGE 1/4 • BRIEFING: ${this.cabinet.briefing.title}`, 20, 10, {
            size: 13, color: this.cabinet.color, font: 'display'
        });
        Utils.drawText(ctx, this.cabinet.briefing.subtitle, 20, 32, {
            size: 9.5, color: '#ffb703', shadow: false
        });

        // Progress dots
        const script = this.cabinet.briefing.script;
        const dotStartX = w - 25 - script.length * 16;
        for (let i = 0; i < script.length; i++) {
            ctx.fillStyle = i <= this.scriptIndex ? this.cabinet.color : '#334155';
            ctx.beginPath();
            ctx.arc(dotStartX + i * 16, 27, i === this.scriptIndex ? 5 : 4, 0, Math.PI * 2);
            ctx.fill();
        }

        // Left: Concept Card
        Utils.drawPanel(ctx, 30, 72, 445, 305, {
            fillColor: 'rgba(11, 18, 40, 0.9)',
            borderColor: '#ffb703',
            radius: 12
        });
        Utils.drawText(ctx, '[*] CONCEPT CARD', 48, 86, { size: 11, color: '#ffb703', font: 'display' });

        Renderer.drawConceptCardFields(ctx, this.cabinet.conceptCard, {
            x: 48, y: 116, valueX: 145, maxW: 315, lineH: 16, minRowH: 22, gap: 8
        });

        // Right: Live 3D Visualization
        const animRect = { x: 495, y: 72, w: 435, h: 305 };
        Utils.drawPanel(ctx, animRect.x, animRect.y, animRect.w, animRect.h, {
            fillColor: 'rgba(11, 18, 40, 0.9)',
            borderColor: this.cabinet.color,
            radius: 12
        });
        if (this.mechanic) {
            this.mechanic.briefingRender(ctx, this.mechState, animRect, this.cabinet, this.time);
        }

        Utils.drawParticles(ctx, this.particles);

        // Bottom: PIXEL Dialog
        const dialogY = h - 146;
        Utils.drawPanel(ctx, 30, dialogY, w - 60, 96, {
            fillColor: 'rgba(9, 15, 34, 0.95)',
            borderColor: '#22f3d2',
            radius: 12
        });

        Utils.drawSprite(ctx, Renderer.sprites.pixel, 45, dialogY + 14, 3.5);
        if (this.scriptIndex < script.length) {
            Utils.drawText(ctx, script[this.scriptIndex].speaker, 114, dialogY + 12, {
                size: 10, color: '#ffb703', font: 'display'
            });
        }
        if (this.typewriter) {
            Utils.drawWrappedText(ctx, this.typewriter.displayText, 114, dialogY + 34, w - 180, 18, {
                size: 10, color: '#eef4ff', shadow: false
            });
        }

        if (this.typewriter && this.typewriter.done && Math.sin(this.time * 4) > 0) {
            const isLast = this.scriptIndex >= script.length - 1;
            Utils.drawText(ctx, isLast ? '▶ START DRILL' : '▶ NEXT', w - 48, dialogY + 72, {
                size: 9, color: '#ffb703', align: 'right', font: 'display'
            });
        }

        // Bottom controls bar
        Utils.drawText(ctx, 'ENTER / CLICK: NEXT   •   [P] PAUSE', 225, 500, {
            size: 9, color: '#94a3b8', shadow: false
        });
        Utils.drawButton(ctx, 710, 492, 95, 28, '◀ PREV', {
            color: '#38bdf8',
            disabled: this.scriptIndex === 0,
            hovered: InputManager.isHoverInRect(710, 492, 95, 28),
            fontSize: 9
        });
        Utils.drawButton(ctx, 815, 492, 115, 28, 'SKIP [ESC]', {
            color: '#ffb703',
            hovered: InputManager.isHoverInRect(815, 492, 115, 28),
            fontSize: 9
        });
    },

    exit() { }
};
