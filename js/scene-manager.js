// ============================================================
// scene-manager.js — SceneManager + Pause Overlay for Data Quest Arcade
// ============================================================

const SceneManager = {
    scenes: {},
    currentScene: null,
    currentSceneId: null,
    transitioning: false,
    transitionAlpha: 0,
    transitionTarget: null,
    transitionData: null,
    transitionSpeed: 4,

    paused: false,
    pauseOption: 0,
    showConceptModal: false,

    register(id, scene) {
        this.scenes[id] = scene;
    },

    setInitialScene(id, data = {}) {
        const scene = this.scenes[id];
        if (!scene) return;
        this.transitioning = false;
        this.transitionAlpha = 0;
        this.transitionTarget = null;
        this.transitionData = null;
        this.paused = false;
        this.currentScene = scene;
        this.currentSceneId = id;
        GameState.currentScene = id;
        if (scene.enter) scene.enter(data);
    },

    switchTo(id, data = {}) {
        if (this.transitioning) return;
        if (this.currentScene && id === this.currentSceneId) return;

        this.paused = false;
        this.showConceptModal = false;
        this.transitioning = true;
        this.transitionTarget = id;
        this.transitionData = data;
        this.transitionAlpha = 0;
    },

    _completeTransition() {
        if (this.currentScene && this.currentScene.exit) {
            this.currentScene.exit();
        }

        const newScene = this.scenes[this.transitionTarget];
        if (newScene) {
            this.currentScene = newScene;
            this.currentSceneId = this.transitionTarget;
            GameState.currentScene = this.transitionTarget;
            if (newScene.enter) {
                newScene.enter(this.transitionData);
            }
            if (typeof EventBus !== 'undefined') {
                EventBus.emit('scene:changed', { target: this.transitionTarget, data: this.transitionData });
            }
        }

        this.transitionTarget = null;
        this.transitionData = null;
    },

    _canPause() {
        return ['briefing', 'drill', 'challenge', 'boss-quiz'].includes(this.currentSceneId);
    },

    update(dt) {
        const typingName = (this.currentSceneId === 'hub' && typeof HubScene !== 'undefined' && HubScene.editingName) ||
            (this.currentSceneId === 'tutorial' && typeof TutorialScene !== 'undefined' && TutorialScene.st && TutorialScene.st.inputFocused);
        if (!typingName && InputManager.isJustPressed('m')) {
            AudioManager.toggleMute();
        }

        Utils.updateAudioCues(dt);

        if (this.transitioning) {
            this.transitionAlpha += dt * this.transitionSpeed;
            if (this.transitionAlpha >= 1 && this.transitionTarget) {
                this._completeTransition();
            }
            if (this.transitionAlpha >= 2) {
                this.transitioning = false;
                this.transitionAlpha = 0;
            }
            return;
        }

        if (this._canPause() && InputManager.isJustPressed('p')) {
            this.paused = !this.paused;
            this.pauseOption = 0;
            this.showConceptModal = false;
            AudioManager.playSelect();
            return;
        }

        if (this.paused) {
            this._updatePause();
            return;
        }

        if (this.currentScene && this.currentScene.update) {
            this.currentScene.update(dt);
        }
    },

    _updatePause() {
        if (this.showConceptModal) {
            if (InputManager.isAnyJustPressed(['Escape', 'Enter', ' ', 'p']) || InputManager.mouseJustClicked) {
                this.showConceptModal = false;
                AudioManager.playBack();
            }
            return;
        }

        const optionsCount = 4;
        if (InputManager.isAnyJustPressed(['ArrowUp', 'w'])) {
            this.pauseOption = (this.pauseOption - 1 + optionsCount) % optionsCount;
            AudioManager.playSelect();
        }
        if (InputManager.isAnyJustPressed(['ArrowDown', 's'])) {
            this.pauseOption = (this.pauseOption + 1) % optionsCount;
            AudioManager.playSelect();
        }
        if (InputManager.isJustPressed('Escape')) {
            this.paused = false;
            AudioManager.playBack();
            return;
        }

        for (let i = 0; i < optionsCount; i++) {
            const oy = 215 + i * 44;
            if (InputManager.isClickInRect(340, oy, 280, 34)) {
                this.pauseOption = i;
                this._triggerPauseOption();
                return;
            }
        }

        if (InputManager.isAnyJustPressed(['Enter', ' '])) {
            this._triggerPauseOption();
        }
    },

    _triggerPauseOption() {
        const cabId = GameState.currentCabinet || (this.currentScene && this.currentScene.cabinetId);
        AudioManager.playConfirm();
        switch (this.pauseOption) {
            case 0:
                this.paused = false;
                break;
            case 1:
                this.showConceptModal = true;
                break;
            case 2:
                this.paused = false;
                if (this.currentScene && this.currentScene.enter) {
                    this.currentScene.enter({ cabinetId: cabId });
                }
                break;
            case 3:
                this.paused = false;
                AudioManager.playMusic('hub');
                this.switchTo('hub');
                break;
        }
    },

    render(ctx, width, height) {
        if (this.currentScene && this.currentScene.render) {
            this.currentScene.render(ctx, width, height);
        }

        if (this.paused) {
            this._renderPause(ctx, width, height);
        }

        Utils.drawAudioCues(ctx, width, height);

        if (this.transitioning) {
            const rawT = this.transitionAlpha <= 1 ? this.transitionAlpha : 2 - this.transitionAlpha;
            const t = Math.min(1, Math.max(0, rawT));
            const easeT = t * t * (3 - 2 * t);
            const shutH = (height / 2) * easeT;

            ctx.save();
            // Subtle backdrop fade + dual cyber shutters
            ctx.fillStyle = `rgba(4, 7, 18, ${(easeT * 0.72).toFixed(3)})`;
            ctx.fillRect(0, 0, width, height);

            ctx.fillStyle = '#070b1a';
            ctx.fillRect(0, 0, width, shutH);
            ctx.fillRect(0, height - shutH, width, shutH);

            // Neon laser seam lines
            ctx.fillStyle = `rgba(34, 243, 210, ${(0.4 + easeT * 0.6).toFixed(3)})`;
            ctx.fillRect(0, Math.max(0, shutH - 2), width, 2);
            ctx.fillStyle = `rgba(255, 77, 210, ${(0.4 + easeT * 0.6).toFixed(3)})`;
            ctx.fillRect(0, Math.min(height - 2, height - shutH), width, 2);

            // Central cyber portal iris ring
            const irisR = Math.max(4, (1 - easeT * 0.92) * 140);
            ctx.strokeStyle = `rgba(34, 243, 210, ${(easeT * 0.85).toFixed(3)})`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(width / 2, height / 2, irisR, 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = `rgba(255, 77, 210, ${(easeT * 0.65).toFixed(3)})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(width / 2, height / 2, Math.max(2, irisR * 0.65), 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }
    },

    _renderPause(ctx, w, h) {
        ctx.save();
        ctx.fillStyle = 'rgba(4, 7, 18, 0.8)';
        ctx.fillRect(0, 0, w, h);

        if (this.showConceptModal) {
            const cabId = GameState.currentCabinet || (this.currentScene && this.currentScene.cabinetId);
            const cab = ContentBank.getCabinet(cabId);
            Utils.drawPanel(ctx, w / 2 - 280, 90, 560, 350, {
                borderColor: '#ffb703',
                radius: 14
            });
            Utils.drawText(ctx, `CONCEPT CARD: ${cab ? cab.name.toUpperCase() : ''}`, w / 2, 110, {
                size: 13, color: '#ffb703', align: 'center', font: 'display'
            });
            if (cab) {
                Renderer.drawConceptCardFields(ctx, cab.conceptCard, {
                    x: w / 2 - 250, y: 150, valueX: w / 2 - 140, maxW: 390,
                    lineH: 16, minRowH: 24, gap: 10, titleShadow: true
                });
            }
            Utils.drawText(ctx, 'PRESS ENTER / CLICK TO CLOSE', w / 2, 415, {
                size: 9, color: '#94a3b8', align: 'center', shadow: false
            });
            ctx.restore();
            return;
        }

        Utils.drawPanel(ctx, w / 2 - 180, 140, 360, 270, {
            borderColor: '#ffb703',
            radius: 14
        });

        Utils.drawText(ctx, 'GAME PAUSED', w / 2, 165, {
            size: 15, color: '#ffb703', align: 'center', font: 'display'
        });

        const items = ['RESUME GAME', 'VIEW CONCEPT CARD', 'RESTART STAGE', 'EXIT TO HUB'];
        for (let i = 0; i < items.length; i++) {
            const oy = 215 + i * 44;
            const hovered = InputManager.isHoverInRect(340, oy, 280, 34);
            Utils.drawButton(ctx, 340, oy, 280, 34, items[i], {
                color: i === 3 ? '#ff4d6d' : '#22f3d2',
                hovered: hovered || this.pauseOption === i,
                fontSize: 10
            });
        }
        ctx.restore();
    }
};
