// ============================================================
// scenes/hub.js — 3D Arcade Hub Room (All 8 Structures + Midpoint + Finale)
// ============================================================

const HubScene = {
    time: 0,
    stars: [],
    selectedCabinet: 0,
    cabinetList: [],
    pixelDialog: null,
    showDialog: false,
    particles: [],
    editingName: false,
    showCosmetics: false,
    _lastGreetedCleared: null,

    enter() {
        this.time = 0;
        this.stars = Utils.generateStars(60, 960, 540);
        this.cabinetList = ContentBank.getCabinetOrder();
        this.particles = [];
        this.editingName = false;
        this.showCosmetics = false;

        GameState.load();

        const nextIdx = this.cabinetList.findIndex(
            id => GameState.isCabinetUnlocked(id) && !GameState.cabinetsCleared.includes(id)
        );
        this.selectedCabinet = nextIdx >= 0 ? nextIdx : 0;

        const cleared = GameState.cabinetsCleared.length;
        const total = this.cabinetList.length;
        if (this._lastGreetedCleared === cleared) {
            this.showDialog = false;
            return;
        }
        this._lastGreetedCleared = cleared;

        if (cleared === 0) {
            this.showDialog = true;
            this.pixelDialog = Utils.createTypewriter(
                GameState.tutorialCompleted
                    ? 'Welcome to Floor 1, Rookie! You completed the Academy — select Cabinet 1: STACK and press [ENTER] to launch your first mission!'
                    : 'Welcome to BYTE & BOLT, Rookie! Press [T] anytime for the Visual Tutorial, or start right away with Cabinet 1: STACK!',
                18
            );
        } else if (cleared < total) {
            this.showDialog = true;
            this.pixelDialog = Utils.createTypewriter(
                `Awesome work, ${GameState.playerName}! ${cleared}/${total} stages cleared (${GameState.hubRestored}% restored). The next 3D cabinet just powered on!`,
                18
            );
        } else {
            this.showDialog = true;
            this.pixelDialog = Utils.createTypewriter(
                `LEGENDARY, ${GameState.playerName}! All 8 structures + NULL defeated! BYTE & BOLT is 100% restored — replay any cabinet to beat your best score!`,
                18
            );
        }
    },

    _getCabinetPositions() {
        const cols = 5;
        const startX = 112;
        const spacingX = 162;
        return this.cabinetList.map((_, i) => {
            const row = Math.floor(i / cols);
            const col = i % cols;
            return {
                x: startX + col * spacingX,
                y: row === 0 ? 104 : 230,
                w: 76,
                h: 92
            };
        });
    },

    update(dt) {
        this.time += dt;
        if (this.pixelDialog) this.pixelDialog.update(dt);
        Utils.updateParticles(this.particles, dt);

        if (this.editingName) {
            for (const ch of InputManager.typedChars) {
                if (ch === 'Backspace') {
                    GameState.playerName = GameState.playerName.slice(0, -1);
                } else if (/^[a-zA-Z0-9_-]$/.test(ch) && GameState.playerName.length < 10) {
                    GameState.playerName += ch.toUpperCase();
                }
            }
            if (InputManager.isAnyJustPressed(['Enter', 'Escape'])) {
                if (!GameState.playerName.trim()) GameState.playerName = 'ROOKIE';
                GameState.save();
                this.editingName = false;
                AudioManager.playConfirm();
            }
            return;
        }

        if (this.showCosmetics) {
            const items = GameState.COSMETICS;
            for (let i = 0; i < items.length; i++) {
                const by = 175 + i * 44;
                if (InputManager.isClickInRect(250, by, 460, 36)) {
                    const cos = items[i];
                    if (GameState.unlockedCosmetics.includes(cos.id)) {
                        GameState.playerColor = cos.color;
                        GameState.save();
                        AudioManager.playConfirm();
                    } else {
                        AudioManager.playWrong();
                    }
                }
            }
            if (InputManager.isClickInRect(380, 405, 200, 32) || InputManager.isAnyJustPressed(['Escape', 'Enter'])) {
                this.showCosmetics = false;
                AudioManager.playBack();
            }
            return;
        }

        if (this.showDialog) {
            if (InputManager.isJustPressed('t')) {
                this.showDialog = false;
                SceneManager.switchTo('tutorial');
                return;
            }
            if (InputManager.isAnyJustPressed(['Enter', ' ']) || InputManager.mouseJustClicked) {
                if (this.pixelDialog && !this.pixelDialog.done) {
                    this.pixelDialog.skip();
                } else {
                    this.showDialog = false;
                }
            }
            return;
        }

        const total = this.cabinetList.length;
        if (InputManager.isAnyJustPressed(['ArrowLeft', 'a'])) {
            this.selectedCabinet = Math.max(0, this.selectedCabinet - 1);
            AudioManager.playSelect();
        }
        if (InputManager.isAnyJustPressed(['ArrowRight', 'd'])) {
            this.selectedCabinet = Math.min(total - 1, this.selectedCabinet + 1);
            AudioManager.playSelect();
        }
        if (InputManager.isAnyJustPressed(['ArrowUp', 'w'])) {
            if (this.selectedCabinet >= 5) {
                this.selectedCabinet -= 5;
                AudioManager.playSelect();
            }
        }
        if (InputManager.isAnyJustPressed(['ArrowDown', 's'])) {
            if (this.selectedCabinet + 5 < total) {
                this.selectedCabinet += 5;
                AudioManager.playSelect();
            }
        }

        const layout = this._getCabinetPositions();
        for (let i = 0; i < layout.length; i++) {
            const pos = layout[i];
            if (InputManager.isClickInRect(pos.x, pos.y, 78, 92)) {
                if (this.selectedCabinet === i) {
                    this._enterSelectedCabinet();
                } else {
                    this.selectedCabinet = i;
                    AudioManager.playSelect();
                }
                return;
            }
        }

        if (InputManager.isClickInRect(700, 374, 194, 38) || InputManager.isAnyJustPressed(['Enter', ' '])) {
            this._enterSelectedCabinet();
            return;
        }

        // Bottom Nav Bar Actions
        if (InputManager.isClickInRect(18, 474, 130, 34) || InputManager.isJustPressed('t')) {
            AudioManager.playConfirm();
            SceneManager.switchTo('tutorial');
            return;
        }
        if (InputManager.isClickInRect(156, 474, 128, 34) || InputManager.isAnyJustPressed(['s', 'o'])) {
            AudioManager.playConfirm();
            SceneManager.switchTo('settings');
            return;
        }
        if (InputManager.isClickInRect(292, 474, 125, 34) || InputManager.isJustPressed('l')) {
            AudioManager.playConfirm();
            SceneManager.switchTo('leaderboard');
            return;
        }
        if (InputManager.isClickInRect(425, 474, 125, 34) || InputManager.isJustPressed('c')) {
            AudioManager.playConfirm();
            SceneManager.switchTo('codex');
            return;
        }
        if (InputManager.isClickInRect(558, 474, 132, 34) || InputManager.isJustPressed('v')) {
            AudioManager.playConfirm();
            this.showCosmetics = true;
            return;
        }
        if (InputManager.isClickInRect(698, 474, 132, 34) || InputManager.isJustPressed('n')) {
            AudioManager.playSelect();
            this.editingName = true;
            return;
        }
        if (InputManager.isClickInRect(838, 474, 104, 34)) {
            AudioManager.toggleMute();
            return;
        }
        if (InputManager.isJustPressed('Escape')) {
            SceneManager.switchTo('settings');
        }
    },

    _enterSelectedCabinet() {
        const cabinetId = this.cabinetList[this.selectedCabinet];
        const unlocked = GameState.isCabinetUnlocked(cabinetId);

        if (!unlocked) {
            AudioManager.playWrong();
            this.showDialog = true;
            this.pixelDialog = Utils.createTypewriter(
                'That cabinet is still offline, Rookie! Clear the previous stage first to route power to this machine.',
                20
            );
            return;
        }

        AudioManager.playConfirm();
        GameState.startCabinet(cabinetId);
        SceneManager.switchTo('briefing', { cabinetId });
    },

    render(ctx, w, h) {
        const clearedCount = GameState.cabinetsCleared.length;
        const totalAvail = this.cabinetList.length;

        // 3D Synthwave Arcade Room Backdrop
        Gfx3D.drawHorizonStage(ctx, w, h, this.time * 0.35, clearedCount >= totalAvail ? 'victory' : 'arcade');
        Utils.drawStars(ctx, this.stars, this.time);

        // Top Arcade Glass Header
        Utils.drawPanel(ctx, 0, 0, w, 72, {
            fillColor: 'rgba(9, 15, 34, 0.94)',
            borderColor: clearedCount >= totalAvail ? '#ffb703' : '#22f3d2',
            radius: 0
        });

        Utils.drawSprite(ctx, Renderer.sprites.player, 16, 11, 3.2, GameState.playerColor);
        Utils.drawText(ctx, GameState.playerName, 74, 13, { size: 11.5, color: GameState.playerColor, font: 'display' });
        Utils.drawText(ctx, `DIFF: ${GameState.getDifficultySettings().label}`, 74, 35, { size: 9, color: '#94a3b8', shadow: false, font: 'mono' });

        Utils.drawText(ctx, 'FLOOR 1 • DATA STRUCTURES ARCADE', w / 2, 10, {
            size: 14, color: '#ffb703', align: 'center', font: 'display'
        });

        Utils.drawBar(ctx, w / 2 - 165, 38, 330, 18, GameState.hubRestored, 100, {
            fillColor: '#38e58d',
            borderColor: '#22f3d2',
            showText: true,
            dynamicColor: false,
            label: `ARCADE POWER RESTORED: ${GameState.hubRestored}%`
        });

        Utils.drawText(ctx, `SCORE: ${GameState.totalScore}`, w - 18, 13, { size: 12, color: '#ffb703', align: 'right', font: 'display' });
        Utils.drawText(ctx, `STAGES: ${clearedCount}/${totalAvail}`, w - 18, 36, { size: 9.5, color: '#22f3d2', align: 'right', shadow: false, font: 'mono' });

        // Overhead 3D Arcade Ceiling Light Fixtures + Volumetric Cones
        for (let i = 0; i < 5; i++) {
            const lx = 148 + i * 162;
            const lit = clearedCount >= (i + 1) * 2;
            ctx.save();
            if (lit) {
                ctx.fillStyle = 'rgba(255, 183, 3, 0.08)';
                ctx.beginPath();
                ctx.moveTo(lx - 18, 84);
                ctx.lineTo(lx + 18, 84);
                ctx.lineTo(lx + 54, 340);
                ctx.lineTo(lx - 54, 340);
                ctx.closePath();
                ctx.fill();
            }
            ctx.fillStyle = lit ? '#ffb703' : '#26314d';
            ctx.fillRect(lx - 20, 78, 40, 5);
            ctx.restore();
        }

        // Draw 2x5 Extruded 3D Cabinets
        const layout = this._getCabinetPositions();
        for (let i = 0; i < this.cabinetList.length; i++) {
            const cabId = this.cabinetList[i];
            const cab = ContentBank.getCabinet(cabId);
            const cleared = GameState.cabinetsCleared.includes(cabId);
            const unlocked = GameState.isCabinetUnlocked(cabId);
            const selected = i === this.selectedCabinet;
            const pos = layout[i];
            const hovered = InputManager.isHoverInRect(pos.x, pos.y, 78, 92);

            if ((selected || hovered) && !this.showDialog) {
                const arrowBob = Math.sin(this.time * 5) * 3;
                const ax = pos.x + 34;
                const ay = pos.y - 10 + arrowBob;
                ctx.save();
                ctx.fillStyle = '#ffb703';
                ctx.beginPath();
                ctx.moveTo(ax, ay + 6);
                ctx.lineTo(ax - 7, ay - 4);
                ctx.lineTo(ax + 7, ay - 4);
                ctx.closePath();
                ctx.fill();
                ctx.restore();
            }

            Renderer.drawCabinet(ctx, pos.x, pos.y, 6, {
                cleared,
                locked: !unlocked,
                hovered: (selected || hovered) && !this.showDialog,
                label: `${cab.order}. ${cab.name.toUpperCase()}`,
                color: cab.color,
                isBoss: !!cab.isBossCheckpoint || !!cab.isFinale,
                time: this.time
            });

            if (cleared) {
                const best = GameState.cabinetScores[cabId] || 0;
                Utils.drawText(ctx, `✓ ${best}`, pos.x + 34, pos.y + 106, {
                    size: 7.5, color: '#38e58d', align: 'center', shadow: false, font: 'mono'
                });
            }
        }

        // Selected Cabinet Inspector Card
        if (!this.showDialog) {
            const selId = this.cabinetList[this.selectedCabinet];
            const selCab = ContentBank.getCabinet(selId);
            const unlocked = GameState.isCabinetUnlocked(selId);
            const cleared = GameState.cabinetsCleared.includes(selId);

            Utils.drawPanel(ctx, 36, 354, w - 72, 108, {
                fillColor: 'rgba(11, 18, 40, 0.92)',
                borderColor: unlocked ? selCab.color : '#334155',
                radius: 12
            });

            // Orbiting 3D Holo-Crystal for Selected Machine
            Gfx3D.drawMesh(ctx, unlocked ? 'octahedron' : 'cube', 74, 406, 0.95, {
                x: this.time * 0.6, y: this.time * 1.1, z: 0
            }, { color: unlocked ? selCab.color : '#475569', alpha: unlocked ? 0.78 : 0.35, fov: 140, viewDist: 4.5 });

            Utils.drawText(ctx, `${selCab.order}. ${selCab.name.toUpperCase()}`, 112, 368, {
                size: 14, color: unlocked ? selCab.color : '#64748b', font: 'display'
            });

            if (unlocked) {
                Utils.drawBadge(ctx, 360, 367, `BOSS: ${selCab.bossName.toUpperCase()}`, '#ff4d6d', 0.14);
                Utils.drawWrappedText(ctx, selCab.conceptCard.definition, 112, 396, 565, 17, {
                    size: 9.5, color: '#eef4ff', shadow: false, font: 'ui'
                });
                Utils.drawText(ctx, `Complexity: ${selCab.conceptCard.timeComplexity}`, 112, 436, {
                    size: 8.5, color: '#22f3d2', shadow: false, font: 'mono'
                });

                const playHover = InputManager.isHoverInRect(700, 374, 194, 38);
                Utils.drawButton(ctx, 700, 374, 194, 38, cleared ? 'REPLAY [ENTER]' : 'PLAY STAGE ▶', {
                    color: selCab.color, hovered: playHover, fontSize: 10
                });

                if (cleared) {
                    Utils.drawText(ctx, `✓ CLEARED (BEST: ${GameState.cabinetScores[selId] || 0})`, 797, 424, {
                        size: 8.5, color: '#38e58d', align: 'center', font: 'mono'
                    });
                }
            } else {
                Utils.drawText(ctx, '[LOCKED] Clear the previous cabinet to unlock this machine!', 112, 406, {
                    size: 10, color: '#94a3b8', shadow: false
                });
            }
        }

        // Bottom Navigation Bar
        const navButtons = [
            { x: 18, w: 130, label: 'TUTORIAL', key: '[T]', color: '#22f3d2' },
            { x: 156, w: 128, label: 'SETTINGS', key: '[S]', color: '#38e58d' },
            { x: 292, w: 125, label: 'SCORES', key: '[L]', color: '#ffb703' },
            { x: 425, w: 125, label: 'CODEX', key: '[C]', color: '#38bdf8' },
            { x: 558, w: 132, label: 'SUIT', key: '[V]', color: GameState.playerColor },
            { x: 698, w: 132, label: 'NAME', key: '[N]', color: '#a855f7' },
            { x: 838, w: 104, label: GameState.muted ? 'MUTE' : 'SFX', key: '[M]', color: GameState.muted ? '#ff4d6d' : '#38e58d' }
        ];
        for (const btn of navButtons) {
            Utils.drawButton(ctx, btn.x, 474, btn.w, 34, btn.label, {
                shortcut: btn.key,
                color: btn.color,
                hovered: InputManager.isHoverInRect(btn.x, 474, btn.w, 34),
                fontSize: 9
            });
        }

        Utils.drawText(ctx, 'ARROWS: CHOOSE CABINET   •   ENTER: LAUNCH STAGE   •   [T]: INTERACTIVE TUTORIAL', w / 2, h - 18, {
            size: 8, color: '#64748b', align: 'center', shadow: false
        });

        Utils.drawParticles(ctx, this.particles);

        if (this.showDialog && this.pixelDialog) {
            Utils.drawPanel(ctx, 36, 352, w - 72, 110, {
                fillColor: 'rgba(9, 15, 34, 0.96)', borderColor: '#22f3d2', radius: 12
            });
            Utils.drawSprite(ctx, Renderer.sprites.pixel, 58, 368, 4);
            Utils.drawText(ctx, 'PIXEL • ARCADE KEEPER', 135, 364, { size: 10.5, color: '#ffb703', font: 'display' });
            Utils.drawWrappedText(ctx, this.pixelDialog.displayText, 135, 388, w - 210, 18, { size: 10, color: '#eef4ff', shadow: false });
            if (this.pixelDialog.done && Math.sin(this.time * 5) > 0) {
                Utils.drawText(ctx, '▶ PRESS ENTER / CLICK TO CONTINUE (OR [T] TUTORIAL)', w - 58, 438, {
                    size: 9, color: '#ffb703', align: 'right', font: 'display'
                });
            }
        }

        if (this.editingName) {
            ctx.fillStyle = 'rgba(4, 7, 18, 0.8)';
            ctx.fillRect(0, 0, w, h);
            Utils.drawPanel(ctx, 270, 180, 420, 160, { borderColor: '#38bdf8', radius: 12 });
            Utils.drawText(ctx, 'ENTER ROOKIE CALLSIGN', 480, 200, { size: 13, color: '#ffb703', align: 'center', font: 'display' });
            Utils.drawPanel(ctx, 320, 236, 320, 42, { fillColor: '#0a1126', borderColor: '#22f3d2', radius: 8 });
            const cursor = Math.sin(this.time * 6) > 0 ? '_' : '';
            Utils.drawText(ctx, `${GameState.playerName}${cursor}`, 480, 248, { size: 15, color: '#ffffff', align: 'center', font: 'mono' });
            Utils.drawText(ctx, 'TYPE A-Z/0-9 (MAX 10)  •  ENTER TO SAVE', 480, 300, {
                size: 9, color: '#94a3b8', align: 'center', shadow: false
            });
        }

        if (this.showCosmetics) {
            ctx.fillStyle = 'rgba(4, 7, 18, 0.82)';
            ctx.fillRect(0, 0, w, h);
            Utils.drawPanel(ctx, 220, 115, 520, 340, { borderColor: '#ffb703', radius: 12 });
            Utils.drawText(ctx, 'ROOKIE SUIT COSMETICS', 480, 134, { size: 14, color: '#ffb703', align: 'center', font: 'display' });

            for (let i = 0; i < GameState.COSMETICS.length; i++) {
                const cos = GameState.COSMETICS[i];
                const unlocked = GameState.unlockedCosmetics.includes(cos.id);
                const equipped = GameState.playerColor === cos.color;
                const by = 175 + i * 44;
                const hovered = InputManager.isHoverInRect(250, by, 460, 36);

                Utils.drawPanel(ctx, 250, by, 460, 36, {
                    fillColor: equipped ? 'rgba(56, 229, 141, 0.16)' : 'rgba(13, 20, 42, 0.92)',
                    borderColor: equipped ? '#ffb703' : (hovered && unlocked ? cos.color : '#334155'),
                    radius: 8
                });

                ctx.fillStyle = unlocked ? cos.color : '#334155';
                ctx.fillRect(264, by + 8, 20, 20);

                Utils.drawText(ctx, cos.name, 296, by + 11, { size: 10, color: unlocked ? cos.color : '#64748b', shadow: false });
                Utils.drawText(ctx, unlocked ? (equipped ? 'EQUIPPED' : 'CLICK TO EQUIP') : `[LOCKED] ${cos.unlockHint}`, 695, by + 11, {
                    size: 8.5, color: equipped ? '#ffb703' : '#94a3b8', align: 'right', shadow: false
                });
            }

            Utils.drawButton(ctx, 380, 405, 200, 32, 'CLOSE [ESC]', {
                color: '#ffb703', hovered: InputManager.isHoverInRect(380, 405, 200, 32), fontSize: 10
            });
        }
    },

    exit() { }
};
