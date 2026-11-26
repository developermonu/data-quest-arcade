// ============================================================
// scenes/challenge.js — Arcade Challenge (Timed Gameplay)
// Uses StructureMechanics — supports 2-5 adaptive arcade buttons
// ============================================================

const ChallengeScene = {
    time: 0,
    cabinetId: null,
    cabinet: null,
    mechanic: null,
    mechState: null,
    score: 0,
    lives: 3,
    maxLives: 3,
    timeLeft: 60,
    scoreThreshold: 100,
    gameOver: false,
    passed: false,
    stars: [],
    particles: [],
    feedback: null,
    feedbackTimer: 0,
    comboCount: 0,
    comboTimer: 0,
    difficultyLevel: 1,
    difficultyTimer: 0,

    enter(data) {
        this.time = 0;
        this.cabinetId = data.cabinetId;
        this.cabinet = ContentBank.getCabinet(this.cabinetId);
        this.mechanic = StructureMechanics.get(this.cabinet.mechanic);
        this.stars = Utils.generateStars(25, 960, 540);
        this.particles = [];
        this.gameOver = false;
        this.passed = false;
        this.feedback = null;
        this.feedbackTimer = 0;
        this.comboCount = 0;
        this.comboTimer = 0;
        this.difficultyLevel = 1;
        this.difficultyTimer = 0;

        const diff = GameState.getDifficultySettings();
        this.lives = diff.lives;
        this.maxLives = diff.lives;
        this.score = 0;
        this.timeLeft = Math.round(this.cabinet.challenge.timeLimit * diff.timeMultiplier);
        this.scoreThreshold = Math.round(this.cabinet.challenge.scoreThreshold * diff.scoreThreshold);

        this.mechState = this.mechanic ? this.mechanic.challengeInit(this.cabinet, diff) : {};

        AudioManager.stopMusic();
        AudioManager.playMusic('challenge');
    },

    _api() {
        return {
            addScore: (base, msg) => this._scorePoints(base, msg),
            loseLife: (msg) => this._loseLife(msg),
            feedback: (ok, msg) => this._showFeedback(ok, msg),
            spawnParticles: (x, y, color) => {
                for (let i = 0; i < 6; i++) {
                    this.particles.push(Utils.createParticle(x, y, { color }));
                }
            }
        };
    },

    _getChallengeButtonRects(buttons) {
        const count = buttons.length;
        const startX = 35;
        const totalW = 665;
        const gap = 12;
        const bw = Math.min(180, Math.floor((totalW - (count - 1) * gap) / Math.max(1, count)));
        const usedW = count * bw + (count - 1) * gap;
        const offsetX = startX + Math.floor((totalW - usedW) / 2);
        return buttons.map((_, i) => ({
            x: offsetX + i * (bw + gap),
            y: 456,
            w: bw,
            h: 42
        }));
    },

    update(dt) {
        if (this.gameOver) {
            if (InputManager.isAnyJustPressed(['Enter', ' ']) || InputManager.mouseJustClicked) {
                if (this.passed) {
                    GameState.challengeScore = this.score;
                    GameState.score = this.score;
                    SceneManager.switchTo('boss-quiz', { cabinetId: this.cabinetId });
                } else {
                    this.enter({ cabinetId: this.cabinetId });
                }
            }
            return;
        }

        this.time += dt;
        this.timeLeft -= dt;
        this.difficultyTimer += dt;
        Utils.updateParticles(this.particles, dt);

        if (this.difficultyTimer > 15) {
            this.difficultyLevel++;
            this.difficultyTimer = 0;
        }

        if (this.comboTimer > 0) {
            this.comboTimer -= dt;
            if (this.comboTimer <= 0) this.comboCount = 0;
        }

        if (this.feedback) {
            this.feedbackTimer += dt;
            if (this.feedbackTimer > 1.4) {
                this.feedback = null;
                this.feedbackTimer = 0;
            }
        }

        if (this.timeLeft <= 0) {
            this.timeLeft = 0;
            this._endChallenge();
            return;
        }

        if (this.mechanic) {
            const api = this._api();
            this.mechanic.challengeUpdate(this.mechState, dt, this.difficultyLevel, api);
            if (this.gameOver) return;

            const buttons = this.mechanic.challengeButtons(this.mechState);
            const rects = this._getChallengeButtonRects(buttons);
            for (let i = 0; i < buttons.length; i++) {
                const btn = buttons[i];
                const r = rects[i];
                const triggered =
                    InputManager.isJustPressed(btn.key) ||
                    (btn.altKey && InputManager.isJustPressed(btn.altKey)) ||
                    InputManager.isClickInRect(r.x, r.y, r.w, r.h);
                if (triggered) {
                    this.mechanic.challengeAction(this.mechState, btn.id, api);
                    break;
                }
            }
        }
    },

    _scorePoints(base, message) {
        this.comboCount++;
        this.comboTimer = 2.6;
        const mult = Math.min(4, 1 + Math.floor(this.comboCount / 3));
        const pts = base * mult;
        this.score += pts;
        Utils.flashScreen('green');
        const comboTag = mult > 1 ? ` x${mult}!` : '';
        this._showFeedback(true, `+${pts} ${message}${comboTag}`);
    },

    _loseLife(reason) {
        this.lives--;
        this.comboCount = 0;
        this._showFeedback(false, reason);
        Utils.flashScreen('red');
        if (GameState.screenShake) Utils.shakeScreen();
        if (this.lives <= 0) {
            this.lives = 0;
            this._endChallenge();
        }
    },

    _endChallenge() {
        this.gameOver = true;
        this.passed = this.lives > 0 && this.score >= this.scoreThreshold;
        AudioManager.stopMusic();
        if (this.passed) AudioManager.playVictory();
        else AudioManager.playGameOver();
    },

    _showFeedback(correct, message) {
        this.feedback = { correct, message };
        this.feedbackTimer = 0;
    },

    render(ctx, w, h) {
        Gfx3D.drawHorizonStage(ctx, w, h, this.time * 0.5, this.cabinet.isFinale ? 'finale' : 'challenge');
        Utils.drawStars(ctx, this.stars, this.time);

        this._renderHUD(ctx, w);

        if (this.mechanic) {
            this.mechanic.challengeRender(ctx, this.mechState, { x: 20, y: 62, w: 680, h: 380 }, this.cabinet, this.time);

            const livePanel = { x: 718, y: 68, w: 222, h: 365 };
            Utils.drawPanel(ctx, livePanel.x, livePanel.y, livePanel.w, livePanel.h, {
                fillColor: 'rgba(11, 18, 40, 0.9)',
                borderColor: this.cabinet.color,
                radius: 12
            });
            this.mechanic.challengeRenderLive(ctx, this.mechState, livePanel, this.cabinet);

            const buttons = this.mechanic.challengeButtons(this.mechState);
            const rects = this._getChallengeButtonRects(buttons);
            for (let i = 0; i < buttons.length; i++) {
                const btn = buttons[i];
                const r = rects[i];
                Utils.drawButton(ctx, r.x, r.y, r.w, r.h, btn.label, {
                    shortcut: btn.shortcut,
                    color: btn.color,
                    hovered: InputManager.isHoverInRect(r.x, r.y, r.w, r.h),
                    fontSize: buttons.length >= 4 ? 9 : 11
                });
            }
        }

        Utils.drawParticles(ctx, this.particles);

        if (this.feedback) {
            const alpha = Math.max(0.25, 1 - this.feedbackTimer * 0.55);
            ctx.save();
            ctx.globalAlpha = alpha;
            Utils.drawPanel(ctx, 110, 120, 500, 32, {
                fillColor: this.feedback.correct ? 'rgba(16, 56, 44, 0.94)' : 'rgba(64, 16, 30, 0.94)',
                borderColor: this.feedback.correct ? '#38e58d' : '#ff4d6d',
                radius: 10
            });
            Utils.drawText(ctx, this.feedback.message, 360, 130, {
                size: 10,
                color: this.feedback.correct ? '#38e58d' : '#ff4d6d',
                align: 'center',
                shadow: false,
                maxWidth: 480
            });
            ctx.restore();
        }

        if (this.comboCount >= 3) {
            Utils.drawText(ctx, `${this.comboCount}x COMBO!`, 360, 162, {
                size: 13, color: '#e879f9', align: 'center', shadowColor: '#e879f9', font: 'display'
            });
        }

        Utils.drawText(ctx, '[P] PAUSE   •   [M] MUTE', w - 20, h - 22, {
            size: 9, color: '#64748b', align: 'right', shadow: false, font: 'mono'
        });

        if (this.gameOver) {
            ctx.fillStyle = 'rgba(4, 7, 18, 0.8)';
            ctx.fillRect(0, 0, w, h);
            Utils.drawPanel(ctx, w / 2 - 265, h / 2 - 110, 530, 220, {
                fillColor: 'rgba(11, 18, 40, 0.97)',
                borderColor: this.passed ? '#38e58d' : '#ff4d6d',
                radius: 14
            });

            Utils.drawText(ctx, this.passed ? 'CHALLENGE CLEARED!' : 'CHALLENGE FAILED', w / 2, h / 2 - 80, {
                size: 18, color: this.passed ? '#38e58d' : '#ff4d6d', align: 'center', font: 'display'
            });

            const reason = this.lives <= 0
                ? 'Ran out of lives!'
                : this.passed ? 'Boss Gate unlocked!' : `Need ${this.scoreThreshold} points to unlock the Boss!`;

            Utils.drawText(ctx, reason, w / 2, h / 2 - 40, {
                size: 10, color: '#eef4ff', align: 'center', shadow: false
            });
            Utils.drawText(ctx, `Score: ${this.score} / ${this.scoreThreshold} target   |   Lives: ${this.lives}`, w / 2, h / 2 - 10, {
                size: 11, color: '#ffb703', align: 'center', font: 'mono'
            });

            if (Math.sin(this.time * 4) > 0) {
                Utils.drawText(
                    ctx,
                    this.passed ? 'PRESS ENTER / CLICK FOR BOSS FIGHT ▶' : 'PRESS ENTER / CLICK TO RETRY CHALLENGE',
                    w / 2, h / 2 + 52,
                    { size: 11, color: '#22f3d2', align: 'center', font: 'display' }
                );
            }
        }
    },

    _renderHUD(ctx, w) {
        Utils.drawPanel(ctx, 0, 0, w, 54, {
            fillColor: 'rgba(9, 15, 34, 0.94)',
            borderColor: this.cabinet.color,
            radius: 0
        });

        Renderer.drawLives(ctx, 16, 10, this.lives, this.maxLives);
        Utils.drawText(ctx, `STAGE 3/4 • ${this.cabinet.name.toUpperCase()}   LV ${this.difficultyLevel}`, 16, 32, {
            size: 9, color: '#94a3b8', shadow: false, font: 'mono'
        });

        const timerColor = this.timeLeft <= 10 ? '#ff4d6d' : this.timeLeft <= 20 ? '#ffb703' : '#38e58d';
        Utils.drawText(ctx, Utils.formatTime(this.timeLeft), w / 2, 7, {
            size: 18, color: timerColor, align: 'center', font: 'mono'
        });
        Utils.drawBar(ctx, w / 2 - 115, 32, 230, 14, this.score, this.scoreThreshold, {
            fillColor: this.score >= this.scoreThreshold ? '#38e58d' : '#ffb703',
            borderColor: '#334155',
            showText: true,
            dynamicColor: false,
            label: this.score >= this.scoreThreshold ? `TARGET MET! (${this.score})` : `${this.score}/${this.scoreThreshold}`
        });

        Utils.drawText(ctx, `SCORE: ${this.score}`, w - 18, 16, {
            size: 13, color: '#ffb703', align: 'right', font: 'display'
        });
    },

    exit() {
        AudioManager.stopMusic();
    }
};
