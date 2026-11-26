// ============================================================
// scenes/game-over.js — Game Over Screen
// ============================================================

const GameOverScene = {
    time: 0,
    stars: [],

    enter() {
        SceneBase.initStage(this, 30);
        AudioManager.stopMusic();
        AudioManager.playGameOver();
    },

    update(dt) {
        SceneBase.updateStage(this, dt);
        if (this.time > 0.8 && (InputManager.isAnyJustPressed(['Enter', ' ']) || InputManager.mouseJustClicked)) {
            AudioManager.playMusic('hub');
            SceneManager.switchTo('hub');
        }
    },

    render(ctx, w, h) {
        SceneBase.renderBackdrop(this, ctx, w, h, 'boss', 0.4);

        Renderer.drawGlitch(ctx, w, h, 0.12);

        const scale = Math.min(1, this.time * 2.5);
        Utils.drawText(ctx, 'GAME OVER', w / 2, h / 2 - 70, {
            size: Math.floor(34 * scale),
            color: '#ff4d6d',
            align: 'center',
            shadowColor: '#ff4d6d',
            font: 'display'
        });

        Utils.drawText(ctx, `Run Score: ${GameState.score}`, w / 2, h / 2 - 10, {
            size: 13, color: '#ffb703', align: 'center', font: 'mono'
        });
        Utils.drawText(ctx, 'Every glitch is just a debug step in disguise, Rookie!', w / 2, h / 2 + 32, {
            size: 10, color: '#eef4ff', align: 'center', shadow: false
        });

        if (this.time > 0.8 && Math.sin(this.time * 4) > 0) {
            Utils.drawText(ctx, 'PRESS ENTER / CLICK TO RETURN TO HUB ▶', w / 2, h / 2 + 88, {
                size: 11, color: '#22f3d2', align: 'center', font: 'display'
            });
        }
    },

    exit() {}
};
