// ============================================================
// state.js — GameState singleton for Data Quest Arcade
// Single source of truth, persisted to localStorage
// ============================================================

const GameState = {
    STORAGE_KEY: 'dataQuestArcade_save',

    currentCabinet: null,
    currentScene: 'title',
    lives: 3,
    score: 0,
    challengeScore: 0,
    bossBonus: 0,
    totalScore: 0,

    difficulty: 'normal',       // 'easy', 'normal', 'hard'
    resolution: 'auto',         // 'auto', '1280x720', '1366x768', '1920x1080'
    fullscreen: false,

    sfxVolume: 0.5,
    musicVolume: 0.3,
    muted: false,
    crtMode: 'subtle',         // 'off', 'subtle', 'classic'
    screenShake: true,
    audioCaptions: true,

    tutorialCompleted: false,
    cabinetsCleared: [],
    cabinetScores: {},
    hubRestored: 0,
    floor: 1,

    playerName: 'ROOKIE',
    playerColor: '#38e58d',
    unlockedCosmetics: ['green'],

    leaderboard: [],
    wrongAnswers: {},
    topicMistakes: {},
    cabinetAttempts: {},
    sessionStartTime: null,

    COSMETICS: [
        { id: 'green', name: 'Emerald Neon', color: '#38e58d', unlockHint: 'Default suit' },
        { id: 'cyan', name: 'Electric Cyan', color: '#22f3d2', unlockHint: 'Clear Stack cabinet' },
        { id: 'blue', name: 'Sky Azure', color: '#38bdf8', unlockHint: 'Clear Queue cabinet' },
        { id: 'gold', name: 'Arcade Amber', color: '#ffb703', unlockHint: 'Clear Midpoint Checkpoint' },
        { id: 'magenta', name: 'Orchid Pulse', color: '#e879f9', unlockHint: 'Clear System Core Finale' }
    ],

    getDifficultySettings() {
        const settings = {
            easy: {
                lives: 5,
                timeMultiplier: 1.25,
                speedMultiplier: 0.8,
                scoreThreshold: 0.65,
                bossHitsNeeded: 4,
                playerHitsAllowed: 5,
                drillReps: 4,
                label: 'EASY',
                description: '5 lives, +25% time, slower speed, 4 boss hits'
            },
            normal: {
                lives: 3,
                timeMultiplier: 1.0,
                speedMultiplier: 1.0,
                scoreThreshold: 1.0,
                bossHitsNeeded: 5,
                playerHitsAllowed: 4,
                drillReps: 5,
                label: 'NORMAL',
                description: '3 lives, standard timer & speed, 5 boss hits'
            },
            hard: {
                lives: 2,
                timeMultiplier: 0.8,
                speedMultiplier: 1.25,
                scoreThreshold: 1.3,
                bossHitsNeeded: 6,
                playerHitsAllowed: 3,
                drillReps: 5,
                label: 'HARD',
                description: '2 lives, faster speed, higher target, 6 boss hits'
            }
        };
        return settings[this.difficulty] || settings.normal;
    },

    newGame() {
        this.lives = this.getDifficultySettings().lives;
        this.score = 0;
        this.challengeScore = 0;
        this.bossBonus = 0;
        this.currentCabinet = null;
        this.sessionStartTime = Date.now();
    },

    startCabinet(cabinetId) {
        this.currentCabinet = cabinetId;
        this.lives = this.getDifficultySettings().lives;
        this.score = 0;
        this.challengeScore = 0;
        this.bossBonus = 0;
        this.cabinetAttempts[cabinetId] = (this.cabinetAttempts[cabinetId] || 0) + 1;
        this.save();
    },

    clearCabinet(cabinetId, runScore = null) {
        const finalScore = runScore !== null ? runScore : (this.challengeScore + this.bossBonus || this.score);
        this.score = finalScore;
        if (!this.cabinetsCleared.includes(cabinetId)) {
            this.cabinetsCleared.push(cabinetId);
        }
        if (!this.cabinetScores[cabinetId] || finalScore > this.cabinetScores[cabinetId]) {
            this.cabinetScores[cabinetId] = finalScore;
        }
        this.totalScore = Object.values(this.cabinetScores).reduce((sum, s) => sum + s, 0);

        const totalCabinets = typeof ContentBank !== 'undefined'
            ? Math.max(1, ContentBank.getCabinetOrder().length)
            : 10;
        this.hubRestored = Math.min(100, Math.round((this.cabinetsCleared.length / totalCabinets) * 100));

        this._checkCosmeticUnlocks(cabinetId, finalScore);
        this.currentCabinet = null;
        this.save();
        if (typeof EventBus !== 'undefined') {
            EventBus.emit('cabinet:cleared', {
                cabinetId,
                finalScore,
                hubRestored: this.hubRestored
            });
        }
    },

    _checkCosmeticUnlocks(cabinetId) {
        const unlock = (id) => {
            if (!this.unlockedCosmetics.includes(id)) {
                this.unlockedCosmetics.push(id);
            }
        };
        if (cabinetId === 'stack') unlock('cyan');
        if (cabinetId === 'queue') unlock('blue');
        if (cabinetId === 'midpoint') unlock('gold');
        if (cabinetId === 'finale') unlock('magenta');
    },

    trackWrongAnswer(questionId, cabinetId = null, conceptTag = null) {
        this.wrongAnswers[questionId] = (this.wrongAnswers[questionId] || 0) + 1;
        if (cabinetId && conceptTag) {
            const key = `${cabinetId}:${conceptTag}`;
            this.topicMistakes[key] = (this.topicMistakes[key] || 0) + 1;
        }
        this.save();
    },

    getWeakTopics() {
        return Object.entries(this.topicMistakes)
            .sort((a, b) => b[1] - a[1])
            .map(([key, count]) => {
                const [cabinetId, concept] = key.split(':');
                return { cabinetId, concept, count };
            });
    },

    addLeaderboardEntry(name, score) {
        const cleanName = (name || this.playerName || 'ROOKIE').trim().slice(0, 10) || 'ROOKIE';
        this.leaderboard.push({
            name: cleanName,
            score,
            cabinets: this.cabinetsCleared.length,
            difficulty: this.difficulty.toUpperCase(),
            date: new Date().toLocaleDateString()
        });
        this.leaderboard.sort((a, b) => b.score - a.score);
        this.leaderboard = this.leaderboard.slice(0, 10);
        this.save();
    },

    isCabinetUnlocked(cabinetId) {
        const order = typeof ContentBank !== 'undefined'
            ? ContentBank.getCabinetOrder()
            : ['stack', 'queue', 'array', 'linked-list', 'midpoint', 'hash-table', 'bst', 'heap', 'graph', 'finale'];
        const idx = order.indexOf(cabinetId);
        if (idx <= 0) return true;
        return this.cabinetsCleared.includes(order[idx - 1]);
    },

    save() {
        const data = {
            difficulty: this.difficulty,
            resolution: this.resolution,
            fullscreen: this.fullscreen,
            sfxVolume: this.sfxVolume,
            musicVolume: this.musicVolume,
            muted: this.muted,
            crtMode: this.crtMode,
            screenShake: this.screenShake,
            audioCaptions: this.audioCaptions,
            tutorialCompleted: this.tutorialCompleted,
            cabinetsCleared: this.cabinetsCleared,
            cabinetScores: this.cabinetScores,
            hubRestored: this.hubRestored,
            floor: this.floor,
            playerName: this.playerName,
            playerColor: this.playerColor,
            unlockedCosmetics: this.unlockedCosmetics,
            leaderboard: this.leaderboard,
            wrongAnswers: this.wrongAnswers,
            topicMistakes: this.topicMistakes,
            cabinetAttempts: this.cabinetAttempts,
            totalScore: this.totalScore
        };
        try {
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
            }
        } catch (e) {
            console.warn('Failed to save to localStorage:', e);
        }
    },

    load() {
        try {
            if (typeof localStorage === 'undefined') return false;
            const raw = localStorage.getItem(this.STORAGE_KEY);
            if (raw) {
                const data = JSON.parse(raw);
                Object.assign(this, data);
                if (!Array.isArray(this.unlockedCosmetics) || this.unlockedCosmetics.length === 0) {
                    this.unlockedCosmetics = ['green'];
                }
                return true;
            }
        } catch (e) {
            console.warn('Failed to load from localStorage:', e);
        }
        return false;
    },

    resetProgress() {
        this.tutorialCompleted = false;
        this.cabinetsCleared = [];
        this.cabinetScores = {};
        this.hubRestored = 0;
        this.floor = 1;
        this.totalScore = 0;
        this.wrongAnswers = {};
        this.topicMistakes = {};
        this.cabinetAttempts = {};
        this.unlockedCosmetics = ['green'];
        this.playerColor = '#38e58d';
        this.save();
        if (typeof EventBus !== 'undefined') {
            EventBus.emit('progress:reset', {});
        }
    }
};
