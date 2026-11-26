// ============================================================
// utils.js — Modern UI, Typography, Color Theme & Shared Utilities
// ============================================================

const Utils = {
    LOGICAL_WIDTH: 960,
    LOGICAL_HEIGHT: 540,

    // Multi-role font stack for clear arcade visual hierarchy
    FONTS: {
        display: '"Noto Sans Display", "Liberation Sans", "Segoe UI", system-ui, sans-serif',
        ui: '"Noto Sans", "DejaVu Sans", "Liberation Sans", "Segoe UI", system-ui, sans-serif',
        mono: '"Noto Mono", "DejaVu Sans Mono", "Liberation Mono", monospace'
    },
    FONT_FAMILY: '"Noto Sans", "DejaVu Sans", "Liberation Sans", sans-serif',

    // Curated Midnight Cyber-Synth Palette
    COLORS: {
        BLACK: '#070b1a',
        DARK: '#0e152b',
        BG: '#121b38',
        PRIMARY: '#22f3d2',      // Electric Cyan-Mint
        EMERALD: '#38e58d',      // Mint Success
        SECONDARY: '#ffb703',    // Warm Arcade Amber
        DANGER: '#ff4d6d',       // Coral Crimson
        INFO: '#38bdf8',         // Sky Azure
        PURPLE: '#a855f7',       // Synth Violet
        CYAN: '#22f3d2',
        WHITE: '#eef4ff',        // Crisp Ice White
        LIGHT_GRAY: '#cbd5e1',   // Soft Slate
        GRAY: '#94a3b8',         // Muted Slate
        DARK_GRAY: '#334155',
        GRID: '#1e2c54',

        BOSS_RED: '#ff4d6d',
        BOSS_PURPLE: '#a855f7',
        BOSS_GLOW: '#e879f9',

        PANEL_BG: 'rgba(13, 20, 42, 0.88)',
        PANEL_BORDER: '#22f3d2',
    },

    audioCues: [],

    pushAudioCue(label, color = '#22f3d2') {
        if (typeof GameState !== 'undefined' && !GameState.audioCaptions) return;
        this.audioCues.push({
            label,
            color,
            timer: 1.2,
            maxTimer: 1.2
        });
        if (this.audioCues.length > 1) {
            this.audioCues.shift();
        }
    },

    updateAudioCues(dt) {
        for (let i = this.audioCues.length - 1; i >= 0; i--) {
            this.audioCues[i].timer -= dt;
            if (this.audioCues[i].timer <= 0) {
                this.audioCues.splice(i, 1);
            }
        }
    },

    _cleanText(text) {
        return String(text)
            .replace(/▶/g, '>>')
            .replace(/◀/g, '<')
            .replace(/▲/g, '^')
            .replace(/▼/g, 'v')
            .replace(/↑/g, 'UP')
            .replace(/↓/g, 'DN')
            .replace(/←/g, '<-')
            .replace(/→/g, '->')
            .replace(/★/g, '*')
            .replace(/✓/g, 'OK')
            .replace(/✗/g, 'X')
            .replace(/♥/g, 'HP')
            .replace(/♪/g, 'SFX');
    },

    drawAudioCues(ctx, w, h = 540) {
        for (let i = 0; i < this.audioCues.length; i++) {
            const cue = this.audioCues[i];
            const alpha = Math.min(1, cue.timer * 2);
            const y = h - 24 - i * 22;
            ctx.save();
            ctx.globalAlpha = alpha;
            this.drawPanel(ctx, 14, y, 158, 18, {
                fillColor: 'rgba(10, 16, 36, 0.94)',
                borderColor: cue.color,
                borderWidth: 1,
                glow: false,
                radius: 6
            });
            this.drawText(ctx, `[SFX] ${cue.label}`, 22, y + 4, {
                size: 7.5,
                color: cue.color,
                shadow: false,
                font: 'mono'
            });
            ctx.restore();
        }
    },

    // Draw rounded rectangle path cleanly across Browser Canvas2D + Cairo
    roundRectPath(ctx, x, y, w, h, r = 8) {
        const rad = Math.max(0, Math.min(r, w / 2, h / 2));
        ctx.beginPath();
        if (rad <= 0) {
            ctx.moveTo(x, y);
            ctx.lineTo(x + w, y);
            ctx.lineTo(x + w, y + h);
            ctx.lineTo(x, y + h);
            ctx.closePath();
            return;
        }
        ctx.moveTo(x + rad, y);
        ctx.lineTo(x + w - rad, y);
        ctx.arc(x + w - rad, y + rad, rad, -Math.PI / 2, 0);
        ctx.lineTo(x + w, y + h - rad);
        ctx.arc(x + w - rad, y + h - rad, rad, 0, Math.PI / 2);
        ctx.lineTo(x + rad, y + h);
        ctx.arc(x + rad, y + h - rad, rad, Math.PI / 2, Math.PI);
        ctx.lineTo(x, y + rad);
        ctx.arc(x + rad, y + rad, rad, Math.PI, Math.PI * 1.5);
        ctx.closePath();
    },

    _resolveFont(fontRole, weight, fontSize) {
        const family = this.FONTS[fontRole] || this.FONTS.ui;
        return `${weight} ${fontSize}px ${family}`;
    },

    // Auto-select typography role cleanly if caller didn't override
    _pickRole(size, font) {
        if (font) return font;
        if (size >= 13) return 'display';
        return 'ui';
    },

    drawText(ctx, text, x, y, {
        size = 12,
        color = '#eef4ff',
        align = 'left',
        baseline = 'top',
        shadow = true,
        shadowColor = null,
        maxWidth = null,
        font = null,
        weight = null
    } = {}) {
        const clean = this._cleanText(text);
        const role = this._pickRole(size, font);
        const fontSize = Math.max(10, Math.round(size * 1.18));
        const wStr = weight || (role === 'display' ? '800' : 'bold');
        ctx.save();
        ctx.font = this._resolveFont(role, wStr, fontSize);
        ctx.fillStyle = color;
        ctx.textAlign = align;
        ctx.textBaseline = baseline;

        if (shadow) {
            ctx.shadowColor = shadowColor || 'rgba(0, 0, 0, 0.75)';
            ctx.shadowBlur = 4;
        }

        if (maxWidth) {
            ctx.fillText(clean, x, y, maxWidth);
        } else {
            ctx.fillText(clean, x, y);
        }
        ctx.restore();
    },

    drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, options = {}) {
        const words = this._cleanText(text).split(' ');
        let line = '';
        let lines = 0;
        const size = options.size || 10;
        const role = this._pickRole(size, options.font);
        const fontSize = Math.max(10, Math.round(size * 1.18));
        const wStr = options.weight || (role === 'display' ? '800' : 'bold');

        ctx.save();
        ctx.font = this._resolveFont(role, wStr, fontSize);

        for (let i = 0; i < words.length; i++) {
            const testLine = line + words[i] + ' ';
            const metrics = ctx.measureText(testLine);
            if (metrics.width > maxWidth && i > 0) {
                Utils.drawText(ctx, line.trim(), x, y + lines * lineHeight, options);
                line = words[i] + ' ';
                lines++;
            } else {
                line = testLine;
            }
        }
        if (line.trim().length > 0) {
            Utils.drawText(ctx, line.trim(), x, y + lines * lineHeight, options);
        }
        ctx.restore();
        return lines + 1;
    },

    // Sleek Glassmorphic Rounded Panel with Depth Sheen & Bevel
    drawPanel(ctx, x, y, w, h, {
        fillColor = 'rgba(13, 20, 42, 0.88)',
        borderColor = '#22f3d2',
        borderWidth = 1.6,
        glow = true,
        radius = 10
    } = {}) {
        ctx.save();

        // Ambient soft drop shadow
        ctx.fillStyle = 'rgba(2, 5, 16, 0.52)';
        this.roundRectPath(ctx, x + 2, y + 4, w, h, radius);
        ctx.fill();

        if (glow) {
            ctx.shadowColor = borderColor;
            ctx.shadowBlur = 10;
        }

        // Translucent card body
        ctx.fillStyle = fillColor;
        this.roundRectPath(ctx, x, y, w, h, radius);
        ctx.fill();

        // Subtle top glass sheen highlight
        ctx.shadowBlur = 0;
        if (h >= 24 && w >= 40) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
            this.roundRectPath(ctx, x + 2, y + 2, w - 4, Math.min(10, Math.floor(h * 0.25)), Math.max(2, radius - 2));
            ctx.fill();
        }

        // Crisp glowing accent border
        ctx.strokeStyle = borderColor;
        ctx.lineWidth = borderWidth;
        this.roundRectPath(ctx, x, y, w, h, radius);
        ctx.stroke();

        ctx.restore();
    },

    // Pill Tag / Semantic Badge helper for clear UI hierarchy
    drawBadge(ctx, x, y, text, color = '#22f3d2', bgAlpha = 0.16) {
        const w = Math.max(46, text.length * 7.6 + 16);
        const h = 20;
        ctx.save();
        ctx.fillStyle = (typeof Gfx3D !== 'undefined') ? Gfx3D.rgba(color, bgAlpha) : 'rgba(34, 243, 210, 0.16)';
        this.roundRectPath(ctx, x, y, w, h, 10);
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.2;
        this.roundRectPath(ctx, x, y, w, h, 10);
        ctx.stroke();
        ctx.restore();
        this.drawText(ctx, text, x + w / 2, y + h / 2, {
            size: 8, color, align: 'center', baseline: 'middle', shadow: false, font: 'mono'
        });
        return w;
    },

    // Tactile 3D Arcade Button with bevel base, hover lift, and clean label
    drawButton(ctx, x, y, w, h, label, {
        color = '#22f3d2',
        hovered = false,
        active = false,
        disabled = false,
        fontSize = 10,
        shortcut = ''
    } = {}) {
        const lift = (hovered || active) && !disabled ? -1 : 0;
        const borderColor = disabled ? '#334155' : (hovered || active ? '#ffb703' : color);
        const textColor = disabled ? '#64748b' : (hovered || active ? '#ffffff' : '#eef4ff');
        const accentText = disabled ? '#475569' : (hovered || active ? '#ffb703' : color);

        ctx.save();
        // Tactile 3D button lower lip
        if (!disabled) {
            ctx.fillStyle = (typeof Gfx3D !== 'undefined') ? Gfx3D.shadeColor(borderColor, 0.45) : '#1e293b';
            this.roundRectPath(ctx, x, y + 3, w, h, 8);
            ctx.fill();
        }
        ctx.restore();

        const fillColor = disabled
            ? 'rgba(20, 27, 46, 0.72)'
            : (active
                ? 'rgba(255, 183, 3, 0.24)'
                : hovered
                    ? 'rgba(34, 243, 210, 0.20)'
                    : 'rgba(17, 26, 52, 0.94)');

        this.drawPanel(ctx, x, y + lift, w, h, {
            fillColor,
            borderColor,
            borderWidth: hovered || active ? 2 : 1.5,
            glow: (hovered || active) && !disabled,
            radius: 8
        });

        const display = shortcut ? `${shortcut} ${label}` : label;
        this.drawText(ctx, display, x + w / 2, y + h / 2 + lift, {
            size: fontSize,
            color: hovered || active ? accentText : textColor,
            align: 'center',
            baseline: 'middle',
            shadow: hovered || active,
            font: 'ui'
        });
    },

    // Sleek Rounded Progress Bar with Glossy Highlight
    drawBar(ctx, x, y, w, h, value, maxValue, {
        bgColor = '#0c1328',
        fillColor = '#38e58d',
        borderColor = '#334155',
        showText = false,
        label = '',
        dynamicColor = true
    } = {}) {
        const pct = maxValue > 0 ? Math.max(0, Math.min(1, value / maxValue)) : 0;

        let color = fillColor;
        if (dynamicColor) {
            if (pct <= 0.25) color = Utils.COLORS.DANGER;
            else if (pct <= 0.5) color = Utils.COLORS.SECONDARY;
        }

        const r = Math.min(6, Math.floor(h / 2));
        ctx.save();
        ctx.fillStyle = bgColor;
        this.roundRectPath(ctx, x, y, w, h, r);
        ctx.fill();

        if (pct > 0) {
            const fw = Math.max(r * 2, w * pct);
            ctx.fillStyle = color;
            this.roundRectPath(ctx, x, y, Math.min(w, fw), h, r);
            ctx.fill();

            // Specular top strip on bar fill
            ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
            this.roundRectPath(ctx, x + 2, y + 1, Math.max(2, Math.min(w, fw) - 4), Math.max(2, Math.floor(h * 0.32)), Math.max(1, r - 2));
            ctx.fill();
        }

        ctx.strokeStyle = borderColor;
        ctx.lineWidth = 1.5;
        this.roundRectPath(ctx, x, y, w, h, r);
        ctx.stroke();

        if (showText) {
            Utils.drawText(ctx, label || `${Math.round(pct * 100)}%`, x + w / 2, y + h / 2, {
                size: 8.5,
                color: '#ffffff',
                align: 'center',
                baseline: 'middle',
                shadow: true,
                shadowColor: 'rgba(0,0,0,0.85)',
                font: 'mono'
            });
        }
        ctx.restore();
    },

    drawSprite(ctx, spriteData, x, y, scale = 2, colorOverride = null) {
        if (!spriteData) return;
        ctx.save();
        ctx.imageSmoothingEnabled = false;

        for (let row = 0; row < spriteData.length; row++) {
            for (let col = 0; col < spriteData[row].length; col++) {
                let color = spriteData[row][col];
                if (color) {
                    if (colorOverride && (color === '#33ff33' || color === '#38e58d')) {
                        color = colorOverride;
                    }
                    ctx.fillStyle = color;
                    ctx.fillRect(
                        Math.round(x + col * scale),
                        Math.round(y + row * scale),
                        scale,
                        scale
                    );
                }
            }
        }
        ctx.restore();
    },

    createParticle(x, y, options = {}) {
        return {
            x,
            y,
            vx: options.vx !== undefined ? options.vx : (Math.random() - 0.5) * 4,
            vy: options.vy !== undefined ? options.vy : (Math.random() - 0.5) * 4 - 2,
            life: options.life || 1,
            decay: options.decay || 0.02,
            size: options.size || 4,
            color: options.color || Utils.COLORS.PRIMARY,
            gravity: options.gravity !== undefined ? options.gravity : 0.1
        };
    },

    spawnParticles(particles, x, y, count = 12, color = Utils.COLORS.PRIMARY) {
        for (let i = 0; i < count; i++) {
            particles.push(this.createParticle(x, y, { color }));
        }
    },

    updateParticles(particles, dt) {
        const step = dt * 60;
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx * step;
            p.y += p.vy * step;
            p.vy += p.gravity * step;
            p.life -= p.decay * step;
            if (p.life <= 0) {
                particles.splice(i, 1);
            }
        }
    },

    drawParticles(ctx, particles) {
        for (const p of particles) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
            ctx.restore();
        }
    },

    shakeScreen(duration = 280) {
        if (typeof document === 'undefined') return;
        const container = document.getElementById('game-container');
        if (!container) return;
        container.classList.remove('shake');
        void container.offsetWidth;
        container.classList.add('shake');
        setTimeout(() => container.classList.remove('shake'), duration);
    },

    flashScreen(color = 'green') {
        if (typeof document === 'undefined') return;
        const container = document.getElementById('game-container');
        if (!container) return;
        container.classList.remove(`flash-${color}`);
        void container.offsetWidth;
        container.classList.add(`flash-${color}`);
        setTimeout(() => container.classList.remove(`flash-${color}`), 250);
    },

    createTypewriter(text, speed = 25) {
        return {
            fullText: String(text),
            displayText: '',
            charIndex: 0,
            timer: 0,
            speed,
            done: false,

            update(dt) {
                if (this.done) return;
                this.timer += dt * 1000;
                while (this.timer >= this.speed && this.charIndex < this.fullText.length) {
                    this.displayText += this.fullText[this.charIndex];
                    this.charIndex++;
                    this.timer -= this.speed;
                }
                if (this.charIndex >= this.fullText.length) {
                    this.done = true;
                }
            },

            skip() {
                this.displayText = this.fullText;
                this.charIndex = this.fullText.length;
                this.done = true;
            }
        };
    },

    easeOutBounce(t) {
        if (t < 1 / 2.75) {
            return 7.5625 * t * t;
        } else if (t < 2 / 2.75) {
            return 7.5625 * (t -= 1.5 / 2.75) * t + 0.75;
        } else if (t < 2.5 / 2.75) {
            return 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375;
        } else {
            return 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
        }
    },

    lerp(a, b, t) {
        return a + (b - a) * Math.min(1, Math.max(0, t));
    },

    clamp(val, min, max) {
        return Math.max(min, Math.min(max, val));
    },

    randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    randomChoice(arr) {
        if (!arr || arr.length === 0) return null;
        return arr[Math.floor(Math.random() * arr.length)];
    },

    shuffle(arr) {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    },

    formatTime(seconds) {
        const clamped = Math.max(0, seconds);
        const m = Math.floor(clamped / 60);
        const s = Math.floor(clamped % 60);
        return `${m}:${s.toString().padStart(2, '0')}`;
    },

    generateStars(count, width = 960, height = 540) {
        const palette = ['#ffffff', '#bae6fd', '#a7f3d0', '#fde68a', '#e9d5ff'];
        const stars = [];
        for (let i = 0; i < count; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 2 + 1,
                color: palette[i % palette.length],
                twinkleSpeed: Math.random() * 2 + 1
            });
        }
        return stars;
    },

    drawStars(ctx, stars, time) {
        for (const star of stars) {
            const alpha = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(time * star.twinkleSpeed + star.x));
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = star.color || '#ffffff';
            ctx.fillRect(star.x, star.y, star.size, star.size);
            ctx.restore();
        }
    }
};

// Observer subscription: decouples AudioManager cues from Utils HUD rendering.
if (typeof EventBus !== 'undefined') {
    EventBus.on('audio:cue', (e) => {
        if (e && e.label) Utils.pushAudioCue(e.label, e.color);
    });
}
