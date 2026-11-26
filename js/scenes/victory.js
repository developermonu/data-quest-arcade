// ============================================================
// scenes/victory.js — Cabinet & Finale Victory Screen
// ============================================================

const VictoryScene = {
    time: 0,
    cabinetId: null,
    cabinet: null,
    challengeScore: 0,
    bossBonus: 0,
    totalScore: 0,
    stars: [],
    particles: [],
    scoreAdded: false,

    enter(data) {
        SceneBase.initStage(this, 60);
        this.cabinetId = data.cabinetId;
        this.cabinet = ContentBank.getCabinet(this.cabinetId);
        this.challengeScore = data.challengeScore !== undefined ? data.challengeScore : GameState.challengeScore;
        this.bossBonus = data.bossBonus !== undefined ? data.bossBonus : GameState.bossBonus;
        this.totalScore = data.totalScore !== undefined ? data.totalScore : (this.challengeScore + this.bossBonus);
        this.scoreAdded = false;

        AudioManager.stopMusic();
        AudioManager.playVictory();
    },

    update(dt) {
        SceneBase.updateStage(this, dt);

        if (this.time < 3.5) {
            for (let i = 0; i < 2; i++) {
                this.particles.push(Utils.createParticle(
                    Utils.randomInt(100, 860),
                    Utils.randomInt(70, 400),
                    {
                        color: Utils.randomChoice(['#33ff33', '#ffcc00', '#44aaff', '#ff44ff', '#00ffcc']),
                        size: Utils.randomInt(3, 7),
                        vy: -Math.random() * 2.5 - 1,
                        vx: (Math.random() - 0.5) * 4,
                        life: 1.8,
                        decay: 0.012,
                        gravity: 0.04
                    }
                ));
            }
        }

        if (!this.scoreAdded && this.time > 0.2) {
            GameState.addLeaderboardEntry(GameState.playerName, this.totalScore);
            this.scoreAdded = true;
        }

        if (this.time > 1.0 && (InputManager.isAnyJustPressed(['Enter', ' ']) || InputManager.mouseJustClicked)) {
            AudioManager.playMusic('hub');
            SceneManager.switchTo('hub');
        }
    },

    render(ctx, w, h) {
        SceneBase.renderBackdrop(this, ctx, w, h, 'victory', 0.45);
        Utils.drawParticles(ctx, this.particles);

        // Orbiting 3D Victory Trophy Polyhedra
        Gfx3D.drawMesh(ctx, 'octahedron', 105, 250 + Math.sin(this.time * 2) * 10, 1.35, {
            x: this.time * 0.6, y: this.time * 1.1, z: 0
        }, { color: '#ffb703', alpha: 0.65, fov: 200, viewDist: 5 });
        Gfx3D.drawMesh(ctx, 'octahedron', w - 105, 250 + Math.cos(this.time * 2) * 10, 1.35, {
            x: -this.time * 0.5, y: -this.time * 1.1, z: 0
        }, { color: '#38e58d', alpha: 0.65, fov: 200, viewDist: 5 });

        const isFinale = !!this.cabinet.isFinale;
        Utils.drawPanel(ctx, w / 2 - 300, 44, 600, 412, {
            fillColor: 'rgba(11, 18, 40, 0.94)',
            borderColor: isFinale ? '#ffb703' : this.cabinet.color,
            radius: 14
        });

        Utils.drawText(ctx, isFinale ? '★ BYTE & BOLT RESTORED! ★' : '★ CABINET CLEARED ★', w / 2, 68, {
            size: 18, color: '#ffb703', align: 'center', font: 'display'
        });

        Utils.drawText(ctx, `${this.cabinet.name.toUpperCase()} — DEFEATED ${this.cabinet.bossName.toUpperCase()}`, w / 2, 102, {
            size: 11, color: this.cabinet.color, align: 'center', font: 'display'
        });

        const rows = [
            ['Challenge Score:', `${this.challengeScore}`],
            ['Boss Quiz Bonus:', `+${this.bossBonus}`],
            ['Difficulty Mode:', GameState.getDifficultySettings().label],
        ];
        let sy = 144;
        for (const [label, value] of rows) {
            Utils.drawText(ctx, label, w / 2 - 200, sy, { size: 10, color: '#cbd5e1', shadow: false });
            Utils.drawText(ctx, value, w / 2 + 200, sy, { size: 10, color: '#ffb703', align: 'right', font: 'mono' });
            sy += 26;
        }

        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(w / 2 - 200, sy + 2);
        ctx.lineTo(w / 2 + 200, sy + 2);
        ctx.stroke();

        Utils.drawText(ctx, 'RUN TOTAL:', w / 2 - 200, sy + 14, { size: 12, color: '#eef4ff', font: 'display' });
        Utils.drawText(ctx, `${this.totalScore}`, w / 2 + 200, sy + 14, { size: 14, color: '#38e58d', align: 'right', font: 'display' });

        sy += 52;
        Utils.drawText(ctx, isFinale ? '[*] YOU DEFEATED NULL & UNLOCKED THE EXIT!' : '[*] CONCEPT MASTERED:', w / 2, sy, {
            size: 10, color: '#ffb703', align: 'center', font: 'display'
        });
        Utils.drawWrappedText(ctx, this.cabinet.conceptCard.definition, w / 2 - 240, sy + 22, 480, 16, {
            size: 9.5, color: '#eef4ff', shadow: false
        });

        const cleared = GameState.cabinetsCleared.length;
        const total = ContentBank.getCabinetOrder().length;
        Utils.drawText(ctx, `Floor 1 Wing Progress: ${cleared}/${total} stages cleared (${GameState.hubRestored}%)`, w / 2, sy + 76, {
            size: 9, color: '#94a3b8', align: 'center', shadow: false
        });
        Utils.drawBar(ctx, w / 2 - 140, sy + 96, 280, 16, cleared, total, {
            fillColor: '#38e58d', borderColor: '#22f3d2', dynamicColor: false
        });

        if (this.time > 1.0 && Math.sin(this.time * 4) > 0) {
            Utils.drawText(ctx, 'PRESS ENTER / CLICK TO RETURN TO ARCADE ▶', w / 2, h - 38, {
                size: 11, color: '#22f3d2', align: 'center', font: 'display'
            });
        }
    },

    exit() {}
};
