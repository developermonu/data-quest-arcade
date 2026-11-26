// ============================================================
// scenes/boss-quiz.js — Boss Quiz (MCQ Battle) Scene
// Fighting-game-style MCQ battle with escalating difficulty
// ============================================================

const BossQuizScene = {
    time: 0,
    cabinetId: null,
    cabinet: null,
    questions: [],
    currentQuestion: 0,
    playerHP: 100,
    bossHP: 100,
    playerMaxHits: 4,
    bossHitsNeeded: 5,
    playerHitsRemaining: 4,
    bossHitsRemaining: 5,
    bossBonus: 0,
    stars: [],
    particles: [],
    phase: 'intro', // 'intro', 'question', 'result', 'victory', 'defeat'
    selectedOption: 0,
    answered: false,
    answerResult: null,
    resultTimer: 0,
    playerShake: 0,
    bossShake: 0,
    bossDialog: null,
    explanationText: '',

    enter(data) {
        this.time = 0;
        this.cabinetId = data.cabinetId;
        this.cabinet = ContentBank.getCabinet(this.cabinetId);
        this.stars = Utils.generateStars(35, 960, 540);
        this.particles = [];

        const diff = GameState.getDifficultySettings();
        this.bossHitsNeeded = diff.bossHitsNeeded;
        this.playerMaxHits = diff.playerHitsAllowed;
        this.bossHitsRemaining = this.bossHitsNeeded;
        this.playerHitsRemaining = this.playerMaxHits;
        this.bossHP = 100;
        this.playerHP = 100;
        this.bossBonus = 0;

        // Draw enough questions so either boss reaches 0 or player reaches 0!
        const drawCount = this.bossHitsNeeded + this.playerMaxHits;
        this.questions = ContentBank.getBossQuestions(this.cabinetId, drawCount);
        this.currentQuestion = 0;
        this.phase = 'intro';
        this.selectedOption = 0;
        this.answered = false;
        this.answerResult = null;
        this.resultTimer = 0;
        this.playerShake = 0;
        this.bossShake = 0;
        this.explanationText = '';

        this.bossDialog = Utils.createTypewriter(
            `I am ${this.cabinet.bossName}! Think you mastered ${this.cabinet.name}? Refute my claims to land a hit — or take damage!`,
            22
        );

        AudioManager.stopMusic();
        AudioManager.playBossAppear();
    },

    // State Pattern dispatch table mapping BossQuiz phases cleanly.
    _PHASE_HANDLERS: {
        intro: {
            update(scene, dt) {
                if (scene.bossDialog) scene.bossDialog.update(dt);
                if (InputManager.isAnyJustPressed(['Enter', ' ']) || InputManager.mouseJustClicked) {
                    if (scene.bossDialog && !scene.bossDialog.done) {
                        scene.bossDialog.skip();
                    } else {
                        scene.phase = 'question';
                        scene.questionLockTimer = 0.25;
                        AudioManager.playMusic('battle');
                    }
                }
            },
            render(scene, ctx, w, h) { scene._renderIntro(ctx, w, h); }
        },
        question: {
            update(scene, dt) {
                if (scene.questionLockTimer > 0) scene.questionLockTimer = Math.max(0, scene.questionLockTimer - dt);
                scene._updateQuestion();
            },
            render(scene, ctx, w, h) { scene._renderQuestion(ctx, w, h); }
        },
        result: {
            update(scene, dt) { scene._updateResult(dt); },
            render(scene, ctx, w, h) { scene._renderResult(ctx, w, h); }
        },
        victory: {
            update(scene) {
                if (InputManager.isAnyJustPressed(['Enter', ' ']) || InputManager.mouseJustClicked) {
                    GameState.bossBonus = scene.bossBonus;
                    const totalRun = GameState.challengeScore + scene.bossBonus;
                    GameState.clearCabinet(scene.cabinetId, totalRun);
                    SceneManager.switchTo('victory', {
                        cabinetId: scene.cabinetId,
                        challengeScore: GameState.challengeScore,
                        bossBonus: scene.bossBonus,
                        totalScore: totalRun
                    });
                }
            },
            render(scene, ctx, w, h) { scene._renderVictory(ctx, w, h); }
        },
        defeat: {
            update(scene) {
                if (InputManager.isAnyJustPressed(['Enter', ' ']) || InputManager.mouseJustClicked) {
                    // Retry Boss Quiz only (per PRD)
                    scene.enter({ cabinetId: scene.cabinetId });
                }
            },
            render(scene, ctx, w, h) { scene._renderDefeat(ctx, w, h); }
        }
    },

    update(dt) {
        SceneBase.updateStage(this, dt);

        if (this.playerShake > 0) this.playerShake = Math.max(0, this.playerShake - dt * 4);
        if (this.bossShake > 0) this.bossShake = Math.max(0, this.bossShake - dt * 4);

        const stateHandler = this._PHASE_HANDLERS[this.phase];
        if (stateHandler && stateHandler.update) {
            stateHandler.update(this, dt);
        }
    },

    _updateQuestion() {
        if (this.answered || this.questionLockTimer > 0) return;
        const q = this.questions[this.currentQuestion];
        if (!q) {
            this.phase = this.bossHitsRemaining <= 0 ? 'victory' : 'defeat';
            return;
        }

        if (InputManager.isAnyJustPressed(['ArrowUp', 'w'])) {
            this.selectedOption = (this.selectedOption - 1 + q.options.length) % q.options.length;
            AudioManager.playSelect();
        }
        if (InputManager.isAnyJustPressed(['ArrowDown', 's'])) {
            this.selectedOption = (this.selectedOption + 1) % q.options.length;
            AudioManager.playSelect();
        }

        // Direct number key selection 1-4
        for (let k = 0; k < q.options.length; k++) {
            if (InputManager.isJustPressed(String(k + 1))) {
                this.selectedOption = k;
                this._submitAnswer();
                return;
            }
        }

        for (let i = 0; i < q.options.length; i++) {
            const optY = 302 + i * 48;
            if (InputManager.isClickInRect(60, optY, 840, 42)) {
                this.selectedOption = i;
                this._submitAnswer();
                return;
            }
        }

        if (InputManager.isAnyJustPressed(['Enter', ' '])) {
            this._submitAnswer();
        }
    },

    _submitAnswer() {
        const q = this.questions[this.currentQuestion];
        this.answered = true;
        this.resultTimer = 0;

        const correct = this.selectedOption === q.correct;
        this.answerResult = correct;
        this.explanationText = q.explanation;

        if (correct) {
            this.bossHitsRemaining = Math.max(0, this.bossHitsRemaining - 1);
            this.bossHP = (this.bossHitsRemaining / this.bossHitsNeeded) * 100;
            this.bossShake = 1;
            this.bossBonus += 50;
            AudioManager.playHit();
            Utils.flashScreen('green');

            for (let i = 0; i < 16; i++) {
                this.particles.push(Utils.createParticle(790, 145, {
                    color: Utils.randomChoice(['#ffcc00', '#ff4444', '#fff']),
                    size: Utils.randomInt(3, 6),
                    vx: (Math.random() - 0.5) * 8,
                    vy: (Math.random() - 0.5) * 8
                }));
            }
        } else {
            this.playerHitsRemaining = Math.max(0, this.playerHitsRemaining - 1);
            this.playerHP = (this.playerHitsRemaining / this.playerMaxHits) * 100;
            this.playerShake = 1;
            AudioManager.playPlayerHit();
            Utils.flashScreen('red');
            if (GameState.screenShake) Utils.shakeScreen();

            GameState.trackWrongAnswer(q.id, this.cabinetId, q.concept);
        }

        this.phase = 'result';
    },

    _updateResult(dt) {
        this.resultTimer += dt;

        if (this.resultTimer > 0.45 && (InputManager.isAnyJustPressed(['Enter', ' ']) || InputManager.mouseJustClicked)) {
            if (this.bossHitsRemaining <= 0) {
                this.phase = 'victory';
                AudioManager.stopMusic();
                AudioManager.playVictory();
                return;
            }
            if (this.playerHitsRemaining <= 0) {
                this.phase = 'defeat';
                AudioManager.stopMusic();
                AudioManager.playGameOver();
                return;
            }

            this.currentQuestion++;
            if (this.currentQuestion >= this.questions.length) {
                this.phase = this.bossHitsRemaining <= 0 ? 'victory' : 'defeat';
                AudioManager.stopMusic();
                if (this.phase === 'victory') AudioManager.playVictory();
                else AudioManager.playGameOver();
                return;
            }

            this.phase = 'question';
            this.answered = false;
            this.answerResult = null;
            this.selectedOption = 0;
            this.explanationText = '';
        }
    },

    render(ctx, w, h) {
        Gfx3D.drawHorizonStage(ctx, w, h, this.time * 0.55, this.cabinet.isFinale ? 'finale' : 'boss');
        Utils.drawStars(ctx, this.stars, this.time);

        // Top HUD
        Utils.drawPanel(ctx, 0, 0, w, 70, {
            fillColor: 'rgba(9, 15, 34, 0.94)',
            borderColor: '#ff4d6d',
            radius: 0
        });

        Utils.drawText(ctx, 'STAGE 4/4 • BOSS FIGHT', w / 2, 8, {
            size: 11, color: '#ff4d6d', align: 'center', font: 'display'
        });

        Utils.drawText(ctx, `${GameState.playerName} (${this.playerHitsRemaining}/${this.playerMaxHits} HP)`, 16, 12, {
            size: 10, color: GameState.playerColor, font: 'display'
        });
        Utils.drawBar(ctx, 16, 36, 220, 18, this.playerHP, 100, { fillColor: '#38e58d', borderColor: '#334155' });

        Utils.drawText(ctx, `${this.cabinet.bossName.toUpperCase()} (${this.bossHitsRemaining}/${this.bossHitsNeeded})`, w - 16, 12, {
            size: 10, color: '#ff4d6d', align: 'right', font: 'display'
        });
        Utils.drawBar(ctx, w - 236, 36, 220, 18, this.bossHP, 100, { fillColor: '#ff4d6d', borderColor: '#334155', dynamicColor: false });

        const q = this.questions[this.currentQuestion];
        if (q) {
            Utils.drawText(ctx, `ROUND ${this.currentQuestion + 1} • [${q.concept.toUpperCase()}] • ${q.difficulty.toUpperCase()}`, w / 2, 38, {
                size: 8.5, color: '#ffb703', align: 'center', font: 'mono'
            });
        }

        this._renderSprites(ctx, w);

        const stateHandler = this._PHASE_HANDLERS[this.phase];
        if (stateHandler && stateHandler.render) {
            stateHandler.render(this, ctx, w, h);
        }

        Utils.drawParticles(ctx, this.particles);
    },

    _renderSprites(ctx, w) {
        const playerX = 95 + (this.playerShake > 0 ? (Math.random() - 0.5) * 12 : 0);
        const playerBob = Math.sin(this.time * 2.5) * 3;
        Gfx3D.drawMesh(ctx, 'octahedron', playerX + 34, 130 + playerBob, 1.35, {
            x: this.time * 0.4, y: this.time * 0.9, z: 0
        }, { color: GameState.playerColor, alpha: 0.35, fov: 170, viewDist: 4.8 });
        Utils.drawSprite(ctx, Renderer.sprites.player, playerX, 95 + playerBob, 4.5, GameState.playerColor);

        const bossSprite = Renderer.sprites[this.cabinet.bossSprite] || Renderer.sprites.boss_stack;
        const bossX = w - 185 + (this.bossShake > 0 ? (Math.random() - 0.5) * 12 : 0);
        const bossBob = Math.sin(this.time * 3 + 1) * 4;
        const spinBoost = this.bossHP <= 50 ? 2.0 : 1.0;

        Gfx3D.drawMesh(ctx, 'pyramid', bossX + 36, 126 + bossBob, 1.5, {
            x: this.time * 0.6 * spinBoost, y: -this.time * 1.1 * spinBoost, z: this.time * 0.3
        }, { color: '#ff4d6d', wireColor: '#e879f9', alpha: 0.42, fov: 170, viewDist: 4.8 });

        ctx.save();
        ctx.shadowColor = '#e879f9';
        ctx.shadowBlur = 18 + Math.sin(this.time * 3) * 8;
        Utils.drawSprite(ctx, bossSprite, bossX, 88 + bossBob, 4.5);
        ctx.restore();
    },

    _renderIntro(ctx, w, h) {
        Utils.drawPanel(ctx, 50, h - 165, w - 100, 125, {
            fillColor: 'rgba(11, 18, 40, 0.95)',
            borderColor: '#ff4d6d',
            radius: 12
        });
        Utils.drawText(ctx, this.cabinet.bossName.toUpperCase(), 70, h - 150, {
            size: 12, color: '#ff4d6d', font: 'display'
        });
        if (this.bossDialog) {
            Utils.drawWrappedText(ctx, this.bossDialog.displayText, 70, h - 124, w - 160, 20, {
                size: 11, color: '#eef4ff', shadow: false
            });
        }
        if (this.bossDialog && this.bossDialog.done && Math.sin(this.time * 4) > 0) {
            Utils.drawText(ctx, '▶ ENTER / CLICK TO FIGHT!', w - 70, h - 62, {
                size: 10, color: '#ffb703', align: 'right', font: 'display'
            });
        }
    },

    _renderQuestion(ctx, w, h) {
        const q = this.questions[this.currentQuestion];
        if (!q) return;

        Utils.drawPanel(ctx, 40, 212, w - 80, 74, {
            fillColor: 'rgba(54, 14, 34, 0.92)',
            borderColor: '#ff4d6d',
            radius: 12
        });
        Utils.drawText(ctx, q.bossClaimPrefix, 58, 222, { size: 9, color: '#fda4af', shadow: false });
        Utils.drawWrappedText(ctx, q.prompt, 58, 242, w - 120, 18, { size: 11, color: '#eef4ff' });

        for (let i = 0; i < q.options.length; i++) {
            const optY = 302 + i * 48;
            const isSelected = i === this.selectedOption;
            const isHovered = InputManager.isHoverInRect(60, optY, w - 120, 42);

            Utils.drawPanel(ctx, 60, optY, w - 120, 42, {
                fillColor: (isSelected || isHovered) ? 'rgba(34, 243, 210, 0.16)' : 'rgba(13, 20, 42, 0.9)',
                borderColor: (isSelected || isHovered) ? '#22f3d2' : '#334155',
                borderWidth: (isSelected || isHovered) ? 2 : 1.2,
                radius: 10
            });

            Utils.drawText(ctx, `[${i + 1}]`, 76, optY + 13, {
                size: 10, color: (isSelected || isHovered) ? '#ffb703' : '#64748b', shadow: false, font: 'mono'
            });
            Utils.drawWrappedText(ctx, q.options[i], 116, optY + 7, w - 200, 15, {
                size: 9.5, color: (isSelected || isHovered) ? '#ffffff' : '#cbd5e1', shadow: false
            });
        }

        Utils.drawText(ctx, '↑↓ / [1-4] / CLICK TO REFUTE CLAIM   •   [P] PAUSE', w / 2, h - 18, {
            size: 9, color: '#94a3b8', align: 'center', shadow: false
        });
    },

    _renderResult(ctx, w, h) {
        const q = this.questions[this.currentQuestion];
        if (!q) return;

        Utils.drawPanel(ctx, 40, 200, w - 80, 62, {
            fillColor: 'rgba(54, 14, 34, 0.88)',
            borderColor: '#ff4d6d',
            radius: 10
        });
        Utils.drawWrappedText(ctx, q.prompt, 58, 218, w - 120, 18, { size: 10, color: '#ffd6e0', shadow: false });

        for (let i = 0; i < q.options.length; i++) {
            const optY = 272 + i * 38;
            const isCorrect = i === q.correct;
            const isSelected = i === this.selectedOption;

            let borderColor = '#334155';
            let fillColor = 'rgba(13, 20, 42, 0.8)';
            let textColor = '#94a3b8';
            if (isCorrect) {
                borderColor = '#38e58d';
                fillColor = 'rgba(16, 58, 42, 0.92)';
                textColor = '#38e58d';
            } else if (isSelected && !this.answerResult) {
                borderColor = '#ff4d6d';
                fillColor = 'rgba(68, 16, 30, 0.92)';
                textColor = '#fda4af';
            }

            Utils.drawPanel(ctx, 60, optY, w - 120, 33, { fillColor, borderColor, borderWidth: (isCorrect || isSelected) ? 2 : 1, radius: 8 });
            Utils.drawText(ctx, `${i + 1}. ${q.options[i]}`, 75, optY + 10, {
                size: 9, color: textColor, maxWidth: w - 185, shadow: false
            });
            if (isCorrect) Utils.drawText(ctx, '✓', w - 85, optY + 9, { size: 12, color: '#38e58d' });
            else if (isSelected && !this.answerResult) Utils.drawText(ctx, '✗', w - 85, optY + 9, { size: 12, color: '#ff4d6d' });
        }

        Utils.drawPanel(ctx, 40, h - 108, w - 80, 88, {
            fillColor: 'rgba(9, 15, 34, 0.96)',
            borderColor: '#ffb703',
            radius: 12
        });
        Utils.drawText(ctx, this.answerResult ? '✓ REFUTED! (+50 PTS)' : '✗ BOSS HIT YOU!', 58, h - 98, {
            size: 10.5, color: this.answerResult ? '#38e58d' : '#ff4d6d', font: 'display'
        });
        Utils.drawWrappedText(ctx, this.explanationText, 58, h - 76, w - 125, 16, {
            size: 9.5, color: '#eef4ff', shadow: false
        });
        if (this.resultTimer > 0.45 && Math.sin(this.time * 4) > 0) {
            Utils.drawText(ctx, '▶ ENTER / CLICK', w - 58, h - 98, {
                size: 9, color: '#ffb703', align: 'right', font: 'display'
            });
        }
    },

    _renderVictory(ctx, w, h) {
        ctx.fillStyle = 'rgba(4, 7, 18, 0.65)';
        ctx.fillRect(0, 0, w, h);

        if (this.particles.length < 40) {
            this.particles.push(Utils.createParticle(w - 140, 140, {
                color: Utils.randomChoice(['#e879f9', '#ffb703', '#22f3d2', '#38e58d']),
                size: Utils.randomInt(4, 8),
                life: 1.4
            }));
        }

        Utils.drawPanel(ctx, w / 2 - 250, h / 2 - 80, 500, 170, {
            fillColor: 'rgba(11, 18, 40, 0.97)',
            borderColor: '#38e58d',
            radius: 14
        });
        Utils.drawText(ctx, `${this.cabinet.bossName.toUpperCase()} DEFEATED!`, w / 2, h / 2 - 55, {
            size: 15, color: '#38e58d', align: 'center', font: 'display'
        });
        Utils.drawText(ctx, `${this.cabinet.name} cabinet cleared! Boss Bonus: +${this.bossBonus}`, w / 2, h / 2 - 15, {
            size: 10, color: '#ffb703', align: 'center'
        });
        if (Math.sin(this.time * 4) > 0) {
            Utils.drawText(ctx, 'PRESS ENTER / CLICK TO CONTINUE ▶', w / 2, h / 2 + 40, {
                size: 11, color: '#22f3d2', align: 'center', font: 'display'
            });
        }
    },

    _renderDefeat(ctx, w, h) {
        ctx.fillStyle = 'rgba(4, 7, 18, 0.72)';
        ctx.fillRect(0, 0, w, h);
        Renderer.drawGlitch(ctx, w, h, 0.25);

        Utils.drawPanel(ctx, w / 2 - 260, h / 2 - 85, 520, 180, {
            fillColor: 'rgba(11, 18, 40, 0.97)',
            borderColor: '#ff4d6d',
            radius: 14
        });
        Utils.drawText(ctx, `DEFEATED BY ${this.cabinet.bossName.toUpperCase()}`, w / 2, h / 2 - 55, {
            size: 14, color: '#ff4d6d', align: 'center', font: 'display'
        });
        Utils.drawText(ctx, 'Review the boss explanations and strike back!', w / 2, h / 2 - 12, {
            size: 10, color: '#eef4ff', align: 'center', shadow: false
        });
        if (Math.sin(this.time * 4) > 0) {
            Utils.drawText(ctx, 'PRESS ENTER / CLICK TO REMATCH BOSS ▶', w / 2, h / 2 + 40, {
                size: 11, color: '#ffb703', align: 'center', font: 'display'
            });
        }
    },

    exit() {
        AudioManager.stopMusic();
    }
};
