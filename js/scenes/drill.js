// ============================================================
// scenes/drill.js — Drill (Guided Practice) Scene
// Uses StructureMechanics — supports 2-5 adaptive arcade buttons
// ============================================================

const DrillScene = {
    time: 0,
    cabinetId: null,
    cabinet: null,
    mechanic: null,
    mechState: null,
    opIndex: 0,
    correctCount: 0,
    requiredReps: 4,
    feedback: null,
    feedbackTimer: 0,
    showInstructions: true,
    instructionTimer: 0,
    stars: [],
    particles: [],
    completed: false,

    enter(data) {
        this.time = 0;
        this.cabinetId = data.cabinetId;
        this.cabinet = ContentBank.getCabinet(this.cabinetId);
        this.mechanic = StructureMechanics.get(this.cabinet.mechanic);
        this.mechState = this.mechanic ? this.mechanic.drillInit(this.cabinet) : { structure: [] };
        this.opIndex = 0;
        this.correctCount = 0;
        this.feedback = null;
        this.feedbackTimer = 0;
        this.showInstructions = true;
        this.instructionTimer = 0;
        this.completed = false;
        this.stars = Utils.generateStars(30, 960, 540);
        this.particles = [];

        const diff = GameState.getDifficultySettings();
        this.requiredReps = Math.min(this.cabinet.drill.operations.length, diff.drillReps);
    },

    _getButtonRects(buttons) {
        const areaX = 515;
        const areaW = 405;
        const count = buttons.length;
        if (count <= 2) {
            const bw = Math.floor((areaW - (count - 1) * 14) / Math.max(1, count));
            return buttons.map((_, i) => ({
                x: areaX + i * (bw + 14),
                y: 398,
                w: bw,
                h: 46
            }));
        }
        // 2-row grid for 3-5 buttons
        const cols = Math.ceil(count / 2);
        const bw = Math.floor((areaW - (cols - 1) * 10) / cols);
        return buttons.map((_, i) => {
            const row = Math.floor(i / cols);
            const col = i % cols;
            return {
                x: areaX + col * (bw + 10),
                y: 382 + row * 39,
                w: bw,
                h: 34
            };
        });
    },

    update(dt) {
        this.time += dt;
        this.instructionTimer += dt;
        Utils.updateParticles(this.particles, dt);

        if (this.feedback) {
            this.feedbackTimer += dt;
            if (this.feedbackTimer > 2.2) {
                this.feedback = null;
                this.feedbackTimer = 0;
            }
        }

        if (this.showInstructions) {
            if (this.instructionTimer > 0.25 && (InputManager.isAnyJustPressed(['Enter', ' ']) || InputManager.mouseJustClicked)) {
                this.showInstructions = false;
                AudioManager.playSelect();
            }
            return;
        }

        if (this.completed) {
            if (InputManager.isAnyJustPressed(['Enter', ' ']) || InputManager.mouseJustClicked) {
                AudioManager.playConfirm();
                SceneManager.switchTo('challenge', { cabinetId: this.cabinetId });
            }
            return;
        }

        if (!this.mechanic) return;

        const ops = this.cabinet.drill.operations;
        const currentOp = ops[this.opIndex % ops.length];
        const buttons = this.mechanic.drillButtons(this.mechState, currentOp);
        const rects = this._getButtonRects(buttons);

        // Allow mechanic-specific direct canvas interaction (e.g., clicking a bucket/node)
        if (this.mechanic.drillUpdate) {
            this.mechanic.drillUpdate(this.mechState, dt, currentOp);
        }

        for (let i = 0; i < buttons.length; i++) {
            const btn = buttons[i];
            const r = rects[i];

            const triggered =
                InputManager.isJustPressed(btn.key) ||
                (btn.altKey && InputManager.isJustPressed(btn.altKey)) ||
                InputManager.isClickInRect(r.x, r.y, r.w, r.h);

            if (triggered) {
                const res = this.mechanic.drillAction(this.mechState, btn.id, currentOp);
                if (res && res.handled) {
                    if (res.message) {
                        this.feedback = { correct: res.correct, message: res.message };
                        this.feedbackTimer = 0;
                    }

                    if (res.advance) {
                        this.correctCount++;
                        this.opIndex++;
                        Utils.flashScreen('green');
                        if (res.particlePos) {
                            for (let p = 0; p < 8; p++) {
                                this.particles.push(Utils.createParticle(res.particlePos.x, res.particlePos.y, {
                                    color: res.particlePos.color
                                }));
                            }
                        }
                        if (this.correctCount >= this.requiredReps) {
                            this.completed = true;
                            AudioManager.playLevelUp();
                        }
                    } else if (res.correct) {
                        // Support backwards-compat: `correct: true` without `advance === false` advances!
                        if (res.advance !== false) {
                            this.correctCount++;
                            this.opIndex++;
                            Utils.flashScreen('green');
                            if (res.particlePos) {
                                for (let p = 0; p < 8; p++) {
                                    this.particles.push(Utils.createParticle(res.particlePos.x, res.particlePos.y, {
                                        color: res.particlePos.color
                                    }));
                                }
                            }
                            if (this.correctCount >= this.requiredReps) {
                                this.completed = true;
                                AudioManager.playLevelUp();
                            }
                        }
                    } else {
                        Utils.flashScreen('red');
                        if (GameState.screenShake) Utils.shakeScreen();
                    }
                }
                break;
            }
        }
    },

    render(ctx, w, h) {
        Gfx3D.drawHorizonStage(ctx, w, h, this.time * 0.3, 'academy');
        Utils.drawStars(ctx, this.stars, this.time);

        // Header
        Utils.drawPanel(ctx, 0, 0, w, 50, {
            fillColor: 'rgba(9, 15, 34, 0.94)',
            borderColor: this.cabinet.color,
            radius: 0
        });

        Utils.drawText(ctx, `STAGE 2/4 • DRILL: ${this.cabinet.name.toUpperCase()}`, 20, 14, {
            size: 13, color: this.cabinet.color, font: 'display'
        });

        Utils.drawText(ctx, `${this.correctCount}/${this.requiredReps} COMPLETE`, w - 235, 16, {
            size: 9.5, color: '#ffb703', align: 'right', font: 'mono'
        });
        Utils.drawBar(ctx, w - 220, 15, 200, 18, this.correctCount, this.requiredReps, {
            fillColor: '#38e58d',
            borderColor: '#22f3d2',
            dynamicColor: false
        });

        if (this.showInstructions) {
            Utils.drawPanel(ctx, w / 2 - 295, h / 2 - 125, 590, 250, {
                fillColor: 'rgba(11, 18, 40, 0.96)',
                borderColor: '#ffb703',
                radius: 14
            });
            Gfx3D.drawMesh(ctx, 'cube', w / 2 - 235, h / 2 - 75, 0.75, { x: this.time * 0.6, y: this.time * 0.9, z: 0 }, { color: this.cabinet.color, alpha: 0.65, fov: 140, viewDist: 4.5 });
            Utils.drawText(ctx, 'GUIDED PRACTICE DRILL', w / 2, h / 2 - 96, {
                size: 15, color: '#ffb703', align: 'center', font: 'display'
            });
            const lines = this.cabinet.drill.instructions.split('\n');
            lines.forEach((line, i) => {
                Utils.drawText(ctx, line, w / 2, h / 2 - 46 + i * 24, {
                    size: 10, color: '#eef4ff', align: 'center', shadow: false
                });
            });
            Utils.drawText(ctx, 'Cannot fail! Instant 3D feedback builds muscle memory.', w / 2, h / 2 + 48, {
                size: 9, color: '#94a3b8', align: 'center', shadow: false
            });
            if (Math.sin(this.time * 4) > 0) {
                Utils.drawText(ctx, 'PRESS ENTER OR CLICK TO BEGIN ▶', w / 2, h / 2 + 86, {
                    size: 11, color: '#22f3d2', align: 'center', font: 'display'
                });
            }
            return;
        }

        const vizRect = { x: 40, y: 64, w: w - 80, h: 302 };
        Utils.drawPanel(ctx, vizRect.x, vizRect.y, vizRect.w, vizRect.h, {
            fillColor: 'rgba(11, 18, 40, 0.88)',
            borderColor: '#334155',
            radius: 12
        });

        const ops = this.cabinet.drill.operations;
        const currentOp = ops[this.opIndex % ops.length];

        if (this.mechanic) {
            this.mechanic.drillRender(ctx, this.mechState, vizRect, this.cabinet, this.time, currentOp);
        }

        if (!this.completed) {
            Utils.drawPanel(ctx, 40, 382, 460, 74, {
                fillColor: 'rgba(11, 18, 40, 0.94)',
                borderColor: this.cabinet.color,
                radius: 10
            });
            Utils.drawText(ctx, 'NEXT OPERATION:', 56, 391, { size: 8.5, color: '#ffb703', shadow: false, font: 'mono' });
            Utils.drawWrappedText(ctx, `▶ ${currentOp.prompt}`, 56, 410, 430, 17, {
                size: 10, color: '#eef4ff', shadow: false
            });

            if (this.mechanic) {
                const buttons = this.mechanic.drillButtons(this.mechState, currentOp);
                const rects = this._getButtonRects(buttons);
                for (let i = 0; i < buttons.length; i++) {
                    const btn = buttons[i];
                    const r = rects[i];
                    Utils.drawButton(ctx, r.x, r.y, r.w, r.h, btn.label, {
                        shortcut: btn.shortcut,
                        color: btn.color,
                        hovered: InputManager.isHoverInRect(r.x, r.y, r.w, r.h),
                        fontSize: buttons.length > 2 ? 9 : 10
                    });
                }
            }
        }

        if (this.feedback) {
            const fbColor = this.feedback.correct ? '#38e58d' : '#ff4d6d';
            Utils.drawPanel(ctx, 40, 468, w - 80, 42, {
                fillColor: this.feedback.correct ? 'rgba(16, 56, 44, 0.92)' : 'rgba(64, 16, 30, 0.92)',
                borderColor: fbColor,
                radius: 10
            });
            Utils.drawText(ctx, `${this.feedback.correct ? '✓' : '✗'} ${this.feedback.message}`, 56, 482, {
                size: 10, color: fbColor, shadow: false, maxWidth: w - 120
            });
        } else {
            Utils.drawText(ctx, 'CANNOT FAIL — USE KEYBOARD OR CLICK BUTTONS   •   [P] PAUSE', w / 2, 495, {
                size: 9, color: '#64748b', align: 'center', shadow: false
            });
        }

        if (this.completed) {
            ctx.fillStyle = 'rgba(4, 7, 18, 0.72)';
            ctx.fillRect(0, 0, w, h);
            Utils.drawPanel(ctx, w / 2 - 230, h / 2 - 80, 460, 160, {
                fillColor: 'rgba(11, 18, 40, 0.97)',
                borderColor: '#38e58d',
                radius: 14
            });
            Utils.drawText(ctx, 'DRILL COMPLETE!', w / 2, h / 2 - 52, {
                size: 16, color: '#38e58d', align: 'center', font: 'display'
            });
            Utils.drawText(ctx, `You mastered ${this.cabinet.name} fundamentals!`, w / 2, h / 2 - 14, {
                size: 10, color: '#eef4ff', align: 'center', shadow: false
            });
            if (Math.sin(this.time * 4) > 0) {
                Utils.drawText(ctx, 'PRESS ENTER / CLICK FOR TIMED CHALLENGE ▶', w / 2, h / 2 + 34, {
                    size: 10, color: '#ffb703', align: 'center', font: 'display'
                });
            }
        }

        Utils.drawParticles(ctx, this.particles);
    },

    exit() {}
};
