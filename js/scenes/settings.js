// ============================================================
// scenes/settings.js — Settings Screen
// Difficulty, resolution, fullscreen, audio, CRT mode, reset modal
// ============================================================

const SettingsScene = {
    time: 0,
    selectedOption: 0,
    options: [],
    stars: [],
    confirmReset: false,

    // Strategy Dispatch Map handling control input and rendering cleanly by option type.
    _TYPE_HANDLERS: {
        select: {
            onKey(opt) {
                const vals = opt.values;
                if (InputManager.isAnyJustPressed(['ArrowLeft', 'a'])) {
                    opt.set(vals[(vals.indexOf(opt.get()) - 1 + vals.length) % vals.length]);
                    AudioManager.playConfirm();
                } else if (InputManager.isAnyJustPressed(['ArrowRight', 'd', 'Enter', ' '])) {
                    opt.set(vals[(vals.indexOf(opt.get()) + 1) % vals.length]);
                    AudioManager.playConfirm();
                }
            },
            onClick(opt) {
                const vals = opt.values;
                opt.set(vals[(vals.indexOf(opt.get()) + 1) % vals.length]);
                AudioManager.playConfirm();
            },
            render(ctx, opt, valX, y) {
                const idx = opt.values.indexOf(opt.get());
                Utils.drawText(ctx, `◀ ${opt.labels[idx]} ▶`, valX, y + 9, {
                    size: 10, color: '#ffb703', align: 'center', font: 'mono'
                });
            }
        },
        slider: {
            onKey(opt) {
                if (InputManager.isAnyJustPressed(['ArrowLeft', 'a'])) {
                    opt.set(Math.max(opt.min, opt.get() - opt.step));
                    AudioManager.playSelect();
                } else if (InputManager.isAnyJustPressed(['ArrowRight', 'd'])) {
                    opt.set(Math.min(opt.max, opt.get() + opt.step));
                    AudioManager.playSelect();
                }
            },
            onClick(opt) {
                const next = opt.get() >= opt.max ? 0 : opt.get() + opt.step;
                opt.set(next);
                AudioManager.playSelect();
            },
            render(ctx, opt, valX, y) {
                const val = opt.get();
                Utils.drawBar(ctx, valX - 75, y + 8, 120, 14, val, opt.max, {
                    fillColor: '#38e58d', borderColor: '#334155', dynamicColor: false
                });
                Utils.drawText(ctx, `${val}%`, valX + 58, y + 9, {
                    size: 9, color: '#eef4ff', shadow: false, font: 'mono'
                });
            }
        },
        toggle: {
            onKey(opt) {
                if (InputManager.isAnyJustPressed(['Enter', ' ', 'ArrowLeft', 'ArrowRight', 'a', 'd'])) {
                    opt.set(!opt.get());
                    AudioManager.playConfirm();
                }
            },
            onClick(opt) {
                opt.set(!opt.get());
                AudioManager.playConfirm();
            },
            render(ctx, opt, valX, y) {
                const val = opt.get();
                Utils.drawText(ctx, val ? '[ON]' : '[OFF]', valX, y + 9, {
                    size: 10, color: val ? '#38e58d' : '#ff4d6d', align: 'center', font: 'mono'
                });
            }
        },
        action: {
            onKey(opt) {
                if (InputManager.isAnyJustPressed(['Enter', ' '])) {
                    opt.action();
                    AudioManager.playConfirm();
                }
            },
            onClick(opt) {
                opt.action();
                AudioManager.playConfirm();
            },
            render(ctx, opt, valX, y) {
                if (opt.display) {
                    Utils.drawText(ctx, opt.display(), valX, y + 9, {
                        size: 10, color: '#ffb703', align: 'center', font: 'mono'
                    });
                }
            }
        }
    },

    enter() {
        SceneBase.initStage(this, 30);
        this.selectedOption = 0;
        this.confirmReset = false;
        this._buildOptions();
    },

    _buildOptions() {
        this.options = [
            {
                label: 'DIFFICULTY',
                type: 'select',
                values: ['easy', 'normal', 'hard'],
                labels: ['EASY', 'NORMAL', 'HARD'],
                get: () => GameState.difficulty,
                set: (v) => { GameState.difficulty = v; GameState.save(); }
            },
            {
                label: 'RESOLUTION',
                type: 'select',
                values: ['auto', '1280x720', '1366x768', '1920x1080'],
                labels: ['AUTO (960x540)', '1280x720', '1366x768', '1920x1080'],
                get: () => GameState.resolution,
                set: (v) => {
                    GameState.resolution = v;
                    GameState.save();
                    if (typeof Game !== 'undefined') Game.applyResolution();
                }
            },
            {
                label: 'FULLSCREEN',
                type: 'action',
                display: () => document.fullscreenElement ? '[ON]' : '[OFF]',
                action: () => {
                    if (typeof Game !== 'undefined') Game.toggleFullscreen();
                }
            },
            {
                label: 'SFX VOLUME',
                type: 'slider',
                min: 0, max: 100, step: 10,
                get: () => Math.round(GameState.sfxVolume * 100),
                set: (v) => {
                    GameState.sfxVolume = v / 100;
                    AudioManager.setSfxVolume(v / 100);
                    GameState.save();
                }
            },
            {
                label: 'MUSIC VOLUME',
                type: 'slider',
                min: 0, max: 100, step: 10,
                get: () => Math.round(GameState.musicVolume * 100),
                set: (v) => {
                    GameState.musicVolume = v / 100;
                    AudioManager.setMusicVolume(v / 100);
                    GameState.save();
                }
            },
            {
                label: 'CRT SCANLINES',
                type: 'select',
                values: ['off', 'subtle', 'classic'],
                labels: ['OFF', 'SUBTLE', 'CLASSIC'],
                get: () => GameState.crtMode,
                set: (v) => {
                    GameState.crtMode = v;
                    GameState.save();
                    if (typeof Game !== 'undefined') Game.applyCrtMode();
                }
            },
            {
                label: 'SCREEN SHAKE',
                type: 'toggle',
                get: () => GameState.screenShake,
                set: (v) => { GameState.screenShake = v; GameState.save(); }
            },
            {
                label: 'AUDIO CAPTIONS',
                type: 'toggle',
                get: () => GameState.audioCaptions,
                set: (v) => { GameState.audioCaptions = v; GameState.save(); }
            },
            {
                label: 'RESET PROGRESS',
                type: 'action',
                action: () => {
                    this.confirmReset = true;
                }
            },
            {
                label: 'BACK TO HUB',
                type: 'action',
                action: () => {
                    SceneManager.switchTo('hub');
                }
            }
        ];
    },

    update(dt) {
        SceneBase.updateStage(this, dt);

        // In-canvas reset confirmation dialog
        if (this.confirmReset) {
            if (InputManager.isClickInRect(290, 305, 170, 38) || InputManager.isJustPressed('y')) {
                GameState.resetProgress();
                AudioManager.playGameOver();
                this.confirmReset = false;
                return;
            }
            if (InputManager.isClickInRect(500, 305, 170, 38) || InputManager.isAnyJustPressed(['n', 'Escape', 'Enter'])) {
                AudioManager.playBack();
                this.confirmReset = false;
                return;
            }
            return;
        }

        if (InputManager.isAnyJustPressed(['ArrowUp', 'w'])) {
            this.selectedOption = (this.selectedOption - 1 + this.options.length) % this.options.length;
            AudioManager.playSelect();
        }
        if (InputManager.isAnyJustPressed(['ArrowDown', 's'])) {
            this.selectedOption = (this.selectedOption + 1) % this.options.length;
            AudioManager.playSelect();
        }

        const opt = this.options[this.selectedOption];
        const keyHandler = this._TYPE_HANDLERS[opt.type];
        if (keyHandler) keyHandler.onKey(opt);

        for (let i = 0; i < this.options.length; i++) {
            const oy = 96 + i * 38;
            if (InputManager.isClickInRect(160, oy, 640, 32)) {
                this.selectedOption = i;
                const o = this.options[i];
                const clickHandler = this._TYPE_HANDLERS[o.type];
                if (clickHandler) clickHandler.onClick(o);
                return;
            }
        }

        if (InputManager.isJustPressed('Escape')) {
            AudioManager.playBack();
            SceneManager.switchTo('hub');
        }
    },

    render(ctx, w, h) {
        SceneBase.renderBackdrop(this, ctx, w, h, 'arcade', 0.25);

        Utils.drawText(ctx, '[*] ARCADE SETTINGS', w / 2, 22, {
            size: 18, color: '#ffb703', align: 'center', font: 'display'
        });

        const diff = GameState.getDifficultySettings();
        Utils.drawText(ctx, `Difficulty Preview: ${diff.label} — ${diff.description}`, w / 2, 54, {
            size: 9.5, color: '#22f3d2', align: 'center', shadow: false
        });

        for (let i = 0; i < this.options.length; i++) {
            const opt = this.options[i];
            const y = 96 + i * 38;
            const selected = i === this.selectedOption;
            const hovered = InputManager.isHoverInRect(160, y, 640, 32);

            if (selected || hovered) {
                Utils.drawPanel(ctx, 160, y, 640, 32, {
                    fillColor: 'rgba(34, 243, 210, 0.1)',
                    borderColor: selected ? '#22f3d2' : '#475569',
                    borderWidth: selected ? 2 : 1,
                    radius: 8
                });
            }

            Utils.drawText(ctx, opt.label, 185, y + 9, {
                size: 10,
                color: opt.label === 'RESET PROGRESS' ? '#ff4d6d' : (selected ? '#22f3d2' : '#cbd5e1'),
                shadow: false
            });

            const valX = 640;
            const renderHandler = this._TYPE_HANDLERS[opt.type];
            if (renderHandler) renderHandler.render(ctx, opt, valX, y);
        }

        Utils.drawText(ctx, '↑↓ NAVIGATE   ←→ ADJUST   ENTER / CLICK SELECT   ESC BACK', w / 2, h - 22, {
            size: 9, color: '#94a3b8', align: 'center', shadow: false
        });

        if (this.confirmReset) {
            ctx.fillStyle = 'rgba(4, 7, 18, 0.82)';
            ctx.fillRect(0, 0, w, h);
            Utils.drawPanel(ctx, 250, 175, 460, 190, { borderColor: '#ff4d6d', radius: 14 });
            Utils.drawText(ctx, 'RESET ALL PROGRESS?', 480, 200, { size: 15, color: '#ff4d6d', align: 'center', font: 'display' });
            Utils.drawText(ctx, 'Clears cabinet unlocks, scores, and weak-topic history.', 480, 240, {
                size: 9.5, color: '#eef4ff', align: 'center', shadow: false
            });

            Utils.drawButton(ctx, 290, 305, 170, 38, 'YES, RESET [Y]', {
                color: '#ff4d6d',
                hovered: InputManager.isHoverInRect(290, 305, 170, 38),
                fontSize: 10
            });
            Utils.drawButton(ctx, 500, 305, 170, 38, 'CANCEL [N]', {
                color: '#38e58d',
                hovered: InputManager.isHoverInRect(500, 305, 170, 38),
                fontSize: 10
            });
        }
    },

    exit() {}
};
