// ============================================================
// audio.js — AudioManager for Data Quest Arcade
// Web Audio API chiptune SFX & music + visual accessibility cues
// ============================================================

const AudioManager = {
    ctx: null,
    muted: false,
    sfxVolume: 0.5,
    musicVolume: 0.3,
    currentMusic: null,
    currentMusicType: null,
    initialized: false,

    init() {
        if (this.initialized) return;
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) {
                this.ctx = new AudioCtx();
                this.initialized = true;
            }
        } catch (e) {
            console.warn('Web Audio API not available:', e);
        }
    },

    resume() {
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
    },

    setMuted(muted) {
        this.muted = muted;
        if (typeof GameState !== 'undefined') {
            GameState.muted = muted;
            GameState.save();
        }
        if (muted) {
            this.stopMusic(false);
        } else if (this.currentMusicType) {
            this.playMusic(this.currentMusicType);
        }
        if (typeof EventBus !== 'undefined') {
            EventBus.emit('audio:cue', {
                label: muted ? 'AUDIO MUTED' : 'AUDIO ON',
                color: muted ? '#ff4444' : '#33ff33'
            });
        } else if (typeof Utils !== 'undefined') {
            Utils.pushAudioCue(muted ? 'AUDIO MUTED' : 'AUDIO ON', muted ? '#ff4444' : '#33ff33');
        }
    },

    toggleMute() {
        this.setMuted(!this.muted);
        return this.muted;
    },

    setSfxVolume(vol) {
        this.sfxVolume = Utils.clamp(vol, 0, 1);
    },

    setMusicVolume(vol) {
        this.musicVolume = Utils.clamp(vol, 0, 1);
    },

    _playTone(frequency, duration, type = 'square', volume = 0.5, delay = 0) {
        if (this.muted || !this.ctx) return;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.value = frequency;

        const startAt = this.ctx.currentTime + delay;
        const level = Math.max(0.001, volume * this.sfxVolume);
        gain.gain.setValueAtTime(0.001, startAt);
        gain.gain.linearRampToValueAtTime(level, startAt + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, startAt + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(startAt);
        osc.stop(startAt + duration + 0.02);
    },

    _playMusicTone(frequency, duration, type = 'square', volume = 0.3, delay = 0) {
        if (this.muted || !this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.value = frequency;
        const startAt = this.ctx.currentTime + delay;
        const level = Math.max(0.001, volume * this.musicVolume);
        gain.gain.setValueAtTime(0.001, startAt);
        gain.gain.linearRampToValueAtTime(level, startAt + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, startAt + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(startAt);
        osc.stop(startAt + duration + 0.02);
    },

    _playMelody(notes, baseDelay = 0) {
        let time = baseDelay;
        for (const note of notes) {
            this._playTone(note.freq, note.dur, note.type || 'square', note.vol || 0.4, time);
            time += note.gap || note.dur;
        }
    },

    _cue(label, color) {
        if (typeof EventBus !== 'undefined') {
            EventBus.emit('audio:cue', { label, color });
        } else if (typeof Utils !== 'undefined') {
            Utils.pushAudioCue(label, color);
        }
    },

    playCorrect() {
        this._playTone(523, 0.1, 'square', 0.4);
        this._playTone(659, 0.1, 'square', 0.4, 0.08);
        this._playTone(784, 0.15, 'square', 0.5, 0.16);
        this._cue('CORRECT!', '#33ff33');
    },

    playWrong() {
        this._playTone(200, 0.15, 'sawtooth', 0.4);
        this._playTone(145, 0.2, 'sawtooth', 0.5, 0.12);
        this._cue('ERROR!', '#ff4444');
    },

    playSelect() {
        this._playTone(440, 0.06, 'square', 0.25);
    },

    playConfirm() {
        this._playTone(523, 0.08, 'square', 0.3);
        this._playTone(659, 0.12, 'square', 0.3, 0.07);
    },

    playBack() {
        this._playTone(330, 0.08, 'square', 0.25);
        this._playTone(262, 0.1, 'square', 0.25, 0.06);
    },

    playHit() {
        this._playTone(880, 0.05, 'square', 0.5);
        this._playTone(1100, 0.08, 'square', 0.4, 0.04);
        this._playTone(1320, 0.12, 'square', 0.3, 0.1);
        this._cue('BOSS HIT!', '#ffcc00');
    },

    playPlayerHit() {
        this._playTone(220, 0.1, 'sawtooth', 0.5);
        this._playTone(165, 0.15, 'sawtooth', 0.6, 0.08);
        this._playTone(110, 0.2, 'sawtooth', 0.5, 0.2);
        this._cue('OUCH!', '#ff4444');
    },

    playPush() {
        this._playTone(330, 0.06, 'square', 0.3);
        this._playTone(440, 0.08, 'square', 0.3, 0.05);
        this._cue('ADD', '#33ff33');
    },

    playPop() {
        this._playTone(440, 0.06, 'square', 0.3);
        this._playTone(330, 0.08, 'square', 0.3, 0.05);
        this._cue('REMOVE', '#00ffcc');
    },

    playCoinInsert() {
        this._playMelody([
            { freq: 988, dur: 0.08, vol: 0.4 },
            { freq: 1319, dur: 0.15, vol: 0.5, gap: 0.09 }
        ]);
        this._cue('COIN INSERTED!', '#ffcc00');
    },

    playVictory() {
        this._playMelody([
            { freq: 523, dur: 0.12, vol: 0.4 },
            { freq: 659, dur: 0.12, vol: 0.4, gap: 0.14 },
            { freq: 784, dur: 0.12, vol: 0.4, gap: 0.14 },
            { freq: 1047, dur: 0.3, vol: 0.5, gap: 0.14 },
            { freq: 784, dur: 0.1, vol: 0.4, gap: 0.12 },
            { freq: 1047, dur: 0.4, vol: 0.6, gap: 0.12 }
        ]);
        this._cue('VICTORY!', '#ffcc00');
    },

    playGameOver() {
        this._playMelody([
            { freq: 392, dur: 0.15, type: 'sawtooth', vol: 0.4 },
            { freq: 370, dur: 0.15, type: 'sawtooth', vol: 0.4, gap: 0.18 },
            { freq: 349, dur: 0.15, type: 'sawtooth', vol: 0.4, gap: 0.18 },
            { freq: 262, dur: 0.4, type: 'sawtooth', vol: 0.5, gap: 0.18 }
        ]);
        this._cue('GAME OVER', '#ff4444');
    },

    playBossAppear() {
        this._playMelody([
            { freq: 110, dur: 0.15, type: 'sawtooth', vol: 0.5 },
            { freq: 130, dur: 0.15, type: 'sawtooth', vol: 0.5, gap: 0.1 },
            { freq: 110, dur: 0.15, type: 'sawtooth', vol: 0.5, gap: 0.1 },
            { freq: 165, dur: 0.3, type: 'sawtooth', vol: 0.6, gap: 0.1 }
        ]);
        this._cue('BOSS APPROACHES!', '#ff44ff');
    },

    playLevelUp() {
        this._playMelody([
            { freq: 523, dur: 0.08, vol: 0.3 },
            { freq: 587, dur: 0.08, vol: 0.3, gap: 0.06 },
            { freq: 659, dur: 0.08, vol: 0.3, gap: 0.06 },
            { freq: 784, dur: 0.08, vol: 0.3, gap: 0.06 },
            { freq: 880, dur: 0.08, vol: 0.3, gap: 0.06 },
            { freq: 1047, dur: 0.2, vol: 0.5, gap: 0.06 }
        ]);
        this._cue('STAGE CLEAR!', '#33ff33');
    },

    playMusic(type = 'hub') {
        this.currentMusicType = type;
        if (this.muted || !this.ctx || this.musicVolume <= 0) return;
        this.stopMusic(false);

        const melodies = {
            hub: [
                { freq: 262, dur: 0.22 }, { freq: 330, dur: 0.22 }, { freq: 392, dur: 0.22 }, { freq: 523, dur: 0.32 },
                { freq: 392, dur: 0.22 }, { freq: 330, dur: 0.22 }, { freq: 262, dur: 0.32 }, { freq: 196, dur: 0.22 },
                { freq: 262, dur: 0.22 }, { freq: 294, dur: 0.22 }, { freq: 330, dur: 0.32 }, { freq: 392, dur: 0.22 },
                { freq: 330, dur: 0.22 }, { freq: 294, dur: 0.22 }, { freq: 262, dur: 0.44 }
            ],
            battle: [
                { freq: 165, dur: 0.15 }, { freq: 196, dur: 0.15 }, { freq: 220, dur: 0.15 }, { freq: 262, dur: 0.2 },
                { freq: 220, dur: 0.15 }, { freq: 196, dur: 0.15 }, { freq: 165, dur: 0.2 }, { freq: 131, dur: 0.15 },
                { freq: 165, dur: 0.15 }, { freq: 220, dur: 0.15 }, { freq: 262, dur: 0.2 }, { freq: 330, dur: 0.3 }
            ],
            challenge: [
                { freq: 330, dur: 0.11 }, { freq: 392, dur: 0.11 }, { freq: 440, dur: 0.11 }, { freq: 523, dur: 0.15 },
                { freq: 440, dur: 0.11 }, { freq: 523, dur: 0.11 }, { freq: 587, dur: 0.15 }, { freq: 523, dur: 0.11 },
                { freq: 440, dur: 0.11 }, { freq: 392, dur: 0.11 }, { freq: 330, dur: 0.22 }
            ]
        };

        const melody = melodies[type] || melodies.hub;
        const totalDur = melody.reduce((sum, n) => sum + n.dur, 0);

        const loopMusic = () => {
            if (this.muted || this.currentMusicType !== type) return;
            const restored = typeof GameState !== 'undefined' ? (GameState.cabinetsCleared.length > 0) : false;
            let t = 0;
            for (const note of melody) {
                this._playMusicTone(note.freq, note.dur * 0.85, 'square', 0.25, t);
                this._playMusicTone(note.freq / 2, note.dur * 0.85, 'triangle', 0.18, t);
                if (type === 'hub' && restored) {
                    this._playMusicTone(note.freq * 1.25, note.dur * 0.6, 'sine', 0.12, t);
                }
                t += note.dur;
            }
            this.currentMusic = setTimeout(loopMusic, totalDur * 1000);
        };

        loopMusic();
    },

    stopMusic(clearType = true) {
        if (this.currentMusic) {
            clearTimeout(this.currentMusic);
            this.currentMusic = null;
        }
        if (clearType) {
            this.currentMusicType = null;
        }
    }
};
