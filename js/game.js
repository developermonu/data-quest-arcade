// ============================================================
// game.js — Main Game Controller for Data Quest Arcade
// Initializes everything, scales logical 960x540 cleanly
// ============================================================

const Game = {
    canvas: null,
    ctx: null,
    renderWidth: 960,
    renderHeight: 540,
    logicalWidth: 960,
    logicalHeight: 540,
    lastTime: 0,
    running: false,
    fps: 60,
    _fpsFrames: 0,
    _fpsTimer: 0,

    init() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');

        GameState.load();

        this.applyResolution();
        this.applyCrtMode();

        InputManager.init(this.canvas);
        AudioManager.setSfxVolume(GameState.sfxVolume);
        AudioManager.setMusicVolume(GameState.musicVolume);
        AudioManager.muted = !!GameState.muted;

        SceneManager.register('title', TitleScene);
        SceneManager.register('tutorial', TutorialScene);
        SceneManager.register('hub', HubScene);
        SceneManager.register('briefing', BriefingScene);
        SceneManager.register('drill', DrillScene);
        SceneManager.register('challenge', ChallengeScene);
        SceneManager.register('boss-quiz', BossQuizScene);
        SceneManager.register('codex', CodexScene);
        SceneManager.register('settings', SettingsScene);
        SceneManager.register('leaderboard', LeaderboardScene);
        SceneManager.register('game-over', GameOverScene);
        SceneManager.register('victory', VictoryScene);

        SceneManager.setInitialScene('title');

        this._hideLoading();

        this.running = true;
        this.lastTime = performance.now();
        requestAnimationFrame((t) => this.loop(t));
    },

    applyResolution() {
        let w = 960;
        let h = 540;

        switch (GameState.resolution) {
            case '1280x720':
                w = 1280; h = 720;
                break;
            case '1366x768':
                w = 1366; h = 768;
                break;
            case '1920x1080':
                w = 1920; h = 1080;
                break;
            case 'auto':
            default:
                w = 960; h = 540;
                break;
        }

        this.renderWidth = w;
        this.renderHeight = h;
        this.canvas.width = w;
        this.canvas.height = h;

        const container = document.getElementById('game-container');
        const aspect = 16 / 9;
        const maxW = Math.max(320, window.innerWidth - 16);
        const maxH = Math.max(180, window.innerHeight - 16);
        const windowAspect = maxW / maxH;

        let displayW, displayH;
        if (windowAspect > aspect) {
            displayH = maxH;
            displayW = displayH * aspect;
        } else {
            displayW = maxW;
            displayH = displayW / aspect;
        }

        container.style.width = Math.round(displayW) + 'px';
        container.style.height = Math.round(displayH) + 'px';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
    },

    applyCrtMode() {
        const crt = document.getElementById('crt-overlay');
        if (!crt) return;
        crt.classList.remove('crt-off', 'crt-subtle', 'crt-classic');
        const mode = GameState.crtMode || 'classic';
        crt.classList.add(`crt-${mode}`);
    },

    toggleFullscreen() {
        const wrapper = document.getElementById('game-wrapper');
        if (!document.fullscreenElement) {
            if (wrapper && wrapper.requestFullscreen) {
                wrapper.requestFullscreen().catch(() => {});
                GameState.fullscreen = true;
            }
        } else {
            document.exitFullscreen().catch(() => {});
            GameState.fullscreen = false;
        }
        GameState.save();
    },

    _hideLoading() {
        const loading = document.getElementById('loading-screen');
        const fill = document.getElementById('loading-fill');
        if (!loading || !fill) return;
        fill.style.width = '100%';
        setTimeout(() => {
            loading.style.opacity = '0';
            setTimeout(() => {
                loading.style.display = 'none';
            }, 220);
        }, 80);
    },

    loop(timestamp) {
        if (!this.running) return;

        const dt = Math.min(0.1, Math.max(0.001, (timestamp - this.lastTime) / 1000));
        this.lastTime = timestamp;

        this._fpsFrames++;
        this._fpsTimer += dt;
        if (this._fpsTimer >= 1) {
            this.fps = this._fpsFrames;
            this._fpsFrames = 0;
            this._fpsTimer = 0;
        }

        SceneManager.update(dt);

        const scaleX = this.renderWidth / this.logicalWidth;
        const scaleY = this.renderHeight / this.logicalHeight;

        this.ctx.setTransform(1, 0, 0, 1, 0, 0);
        this.ctx.clearRect(0, 0, this.renderWidth, this.renderHeight);
        this.ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
        this.ctx.imageSmoothingEnabled = false;

        SceneManager.render(this.ctx, this.logicalWidth, this.logicalHeight);

        this.ctx.setTransform(1, 0, 0, 1, 0, 0);

        InputManager.endFrame();
        requestAnimationFrame((t) => this.loop(t));
    },

    resize() {
        this.applyResolution();
    }
};

document.addEventListener('DOMContentLoaded', () => {
    Game.init();
});

window.addEventListener('resize', () => Game.resize());

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        AudioManager.stopMusic(false);
    } else if (AudioManager.currentMusicType && !AudioManager.muted) {
        AudioManager.playMusic(AudioManager.currentMusicType);
    }
});

document.addEventListener('click', () => {
    AudioManager.init();
    AudioManager.resume();
});
