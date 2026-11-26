// ============================================================
// scenes/codex.js — Concept Card Codex & Weak Topics Tracker
// 2x5 Grid Tabs across all 8 Structures + Midpoint + System Core
// ============================================================

const CodexScene = {
    time: 0,
    stars: [],
    selectedIndex: 0,
    cabinetIds: [],

    enter() {
        SceneBase.initStage(this, 35);
        this.cabinetIds = ContentBank.getCabinetOrder();
        this.selectedIndex = 0;
        GameState.load();
    },

    _getTabRect(i) {
        const cols = 5;
        const row = Math.floor(i / cols);
        const col = i % cols;
        return {
            x: 40 + col * 178,
            y: 62 + row * 36,
            w: 168,
            h: 30
        };
    },

    update(dt) {
        SceneBase.updateStage(this, dt);

        if (InputManager.isAnyJustPressed(['ArrowLeft', 'a'])) {
            this.selectedIndex = (this.selectedIndex - 1 + this.cabinetIds.length) % this.cabinetIds.length;
            AudioManager.playSelect();
        }
        if (InputManager.isAnyJustPressed(['ArrowRight', 'd'])) {
            this.selectedIndex = (this.selectedIndex + 1) % this.cabinetIds.length;
            AudioManager.playSelect();
        }
        if (InputManager.isAnyJustPressed(['ArrowUp', 'w']) && this.selectedIndex >= 5) {
            this.selectedIndex -= 5;
            AudioManager.playSelect();
        }
        if (InputManager.isAnyJustPressed(['ArrowDown', 's']) && this.selectedIndex + 5 < this.cabinetIds.length) {
            this.selectedIndex += 5;
            AudioManager.playSelect();
        }

        for (let i = 0; i < this.cabinetIds.length; i++) {
            const r = this._getTabRect(i);
            if (InputManager.isClickInRect(r.x, r.y, r.w, r.h)) {
                this.selectedIndex = i;
                AudioManager.playSelect();
            }
        }

        if (InputManager.isClickInRect(760, 488, 160, 34) || InputManager.isJustPressed('Escape')) {
            AudioManager.playBack();
            SceneManager.switchTo('hub');
        }
    },

    render(ctx, w, h) {
        SceneBase.renderBackdrop(this, ctx, w, h, 'academy', 0.25);

        Utils.drawText(ctx, '[*] CONCEPT CARD CODEX & STUDY LOG', w / 2, 20, {
            size: 16, color: '#22f3d2', align: 'center', font: 'display'
        });

        for (let i = 0; i < this.cabinetIds.length; i++) {
            const cab = ContentBank.getCabinet(this.cabinetIds[i]);
            const unlocked = GameState.isCabinetUnlocked(cab.id);
            const r = this._getTabRect(i);
            Utils.drawButton(ctx, r.x, r.y, r.w, r.h, unlocked ? cab.name.toUpperCase() : 'LOCKED', {
                color: cab.color,
                active: i === this.selectedIndex,
                hovered: InputManager.isHoverInRect(r.x, r.y, r.w, r.h),
                disabled: !unlocked,
                fontSize: 9
            });
        }

        const cab = ContentBank.getCabinet(this.cabinetIds[this.selectedIndex]);
        const cleared = GameState.cabinetsCleared.includes(cab.id);
        const unlocked = GameState.isCabinetUnlocked(cab.id);

        Utils.drawPanel(ctx, 40, 142, 560, 330, {
            fillColor: 'rgba(11, 18, 40, 0.92)',
            borderColor: unlocked ? cab.color : '#334155',
            radius: 12
        });

        if (unlocked) {
            Utils.drawText(ctx, `${cab.name.toUpperCase()} — ${cleared ? '✓ MASTERED' : 'IN PROGRESS'}`, 60, 158, {
                size: 13, color: cab.color, font: 'display'
            });
            Renderer.drawConceptCardFields(ctx, cab.conceptCard, {
                x: 60, y: 194, valueX: 180, maxW: 400, lineH: 16, minRowH: 24, gap: 10,
                labels: { example: 'REAL WORLD', comparedTo: 'COMPARED TO', useCase: 'USE CASES' }
            });
        } else {
            Utils.drawText(ctx, '[LOCKED] Clear earlier cabinets in the Hub to unlock.', 320, 300, {
                size: 10, color: '#94a3b8', align: 'center', shadow: false
            });
        }

        Utils.drawPanel(ctx, 620, 142, 300, 330, {
            fillColor: 'rgba(11, 18, 40, 0.92)',
            borderColor: '#ffb703',
            radius: 12
        });
        Utils.drawText(ctx, '[!] WEAK TOPICS LOG', 770, 158, {
            size: 11, color: '#ffb703', align: 'center', font: 'display'
        });

        const weak = GameState.getWeakTopics();
        if (weak.length === 0) {
            Utils.drawWrappedText(ctx, 'No missed boss topics logged yet! Missed questions resurface automatically in future Boss Fights.', 640, 198, 260, 18, {
                size: 9, color: '#94a3b8', shadow: false
            });
        } else {
            for (let i = 0; i < Math.min(8, weak.length); i++) {
                const item = weak[i];
                const wy = 198 + i * 31;
                Utils.drawText(ctx, `${item.cabinetId.toUpperCase()} • ${item.concept}`, 640, wy, {
                    size: 9, color: '#ff4d6d', shadow: false
                });
                Utils.drawText(ctx, `${item.count}x`, 900, wy, {
                    size: 9, color: '#ffb703', align: 'right', shadow: false, font: 'mono'
                });
            }
        }

        Utils.drawButton(ctx, 760, 488, 160, 34, 'BACK [ESC]', {
            color: '#ffb703',
            hovered: InputManager.isHoverInRect(760, 488, 160, 34),
            fontSize: 10
        });
    },

    exit() {}
};
