// ============================================================
// scenes/title.js — 3D Cyber-Arcade Title & Guided Start Screen
// First-time players are guided cleanly through Tutorial -> Play!
// ============================================================

const TitleScene = {
    stars: [],
    time: 0,
    blinkTimer: 0,
    showText: true,
    logoY: 0,
    logoTargetY: 0,
    titleOffset: 0,
    glitchTimer: 0,

    enter() {
        SceneBase.initStage(this, 85);
        this.blinkTimer = 0;
        this.showText = true;
        this.logoTargetY = 56;
        this.logoY = -60;
        this.titleOffset = 1;
        GameState.load();
    },

    update(dt) {
        this.time += dt;
        this.blinkTimer += dt;
        this.glitchTimer += dt;

        if (this.blinkTimer > 0.65) {
            this.blinkTimer = 0;
            this.showText = !this.showText;
        }

        this.logoY = Utils.lerp(this.logoY, this.logoTargetY, dt * 5);
        this.titleOffset = Utils.lerp(this.titleOffset, 0, dt * 6);

        if (this.time > 0.35) {
            // Tutorial explicit button
            if (InputManager.isClickInRect(510, 366, 265, 48) || InputManager.isJustPressed('t')) {
                AudioManager.init();
                AudioManager.resume();
                AudioManager.playConfirm();
                SceneManager.switchTo('tutorial');
                return;
            }
            // Start / Play CTA: guides new players through Tutorial first, or Hub when completed
            if (InputManager.isClickInRect(185, 366, 305, 48) ||
                InputManager.isAnyJustPressed(['Enter', ' ']) ||
                InputManager.mouseJustClicked) {
                AudioManager.init();
                AudioManager.resume();
                AudioManager.playCoinInsert();
                if (!GameState.tutorialCompleted) {
                    SceneManager.switchTo('tutorial');
                } else {
                    SceneManager.switchTo('hub');
                }
            }
        }
    },

    render(ctx, w, h) {
        SceneBase.renderBackdrop(this, ctx, w, h, 'arcade', 1);

        // Orbiting 3D Holographic Polyhedra in depth
        Gfx3D.drawFloatingPolyhedra(ctx, w, h, this.time, '#22f3d2', '#a855f7');
        Gfx3D.drawMesh(ctx, 'octahedron', 155, 240 + Math.sin(this.time * 2) * 8, 1.0, {
            x: this.time * 0.5, y: this.time * 0.9, z: 0.2
        }, { color: '#38bdf8', alpha: 0.45, fov: 210, viewDist: 5.5 });
        Gfx3D.drawMesh(ctx, 'cube', w - 155, 240 + Math.cos(this.time * 2) * 8, 0.9, {
            x: -this.time * 0.4, y: this.time * 0.85, z: 0.3
        }, { color: '#ffb703', alpha: 0.45, fov: 210, viewDist: 5.5 });

        // Extruded 3D Title Logo ("BYTE & BOLT") — aligned per-word depth layers
        const ty = this.logoY;
        const spread = this.titleOffset * 260;
        Utils.drawText(ctx, 'BYTE', w / 2 - 118 - spread + 4, ty + 5, {
            size: 42, color: '#1b1140', align: 'center', shadow: false, font: 'display'
        });
        Utils.drawText(ctx, '&', w / 2 + 4, ty + 7, {
            size: 38, color: '#1b1140', align: 'center', shadow: false, font: 'display'
        });
        Utils.drawText(ctx, 'BOLT', w / 2 + 118 + spread + 4, ty + 5, {
            size: 42, color: '#1b1140', align: 'center', shadow: false, font: 'display'
        });
        // Split animated main title
        Utils.drawText(ctx, 'BYTE', w / 2 - 118 - spread, ty, {
            size: 42, color: '#22f3d2', align: 'center', shadowColor: '#22f3d2', font: 'display'
        });
        Utils.drawText(ctx, '&', w / 2, ty + 2, {
            size: 38, color: '#ffb703', align: 'center', shadowColor: '#ffb703', font: 'display'
        });
        Utils.drawText(ctx, 'BOLT', w / 2 + 118 + spread, ty, {
            size: 42, color: '#38bdf8', align: 'center', shadowColor: '#38bdf8', font: 'display'
        });

        Utils.drawBadge(ctx, w / 2 - 118, ty + 62, 'DATA QUEST ARCADE  •  3D EDITION', '#ffb703', 0.16);

        // Glassmorphic Story & Curriculum Overview Card
        const teaserAlpha = Math.min(1, Math.max(0, (this.time - 0.25) * 2.5));
        ctx.save();
        ctx.globalAlpha = teaserAlpha;
        Utils.drawPanel(ctx, w / 2 - 315, 168, 630, 164, {
            fillColor: 'rgba(11, 18, 40, 0.9)',
            borderColor: '#22f3d2',
            radius: 12
        });
        Utils.drawSprite(ctx, Renderer.sprites.pixel, w / 2 - 292, 192, 4.2);

        Utils.drawText(ctx, 'WELCOME TO BYTE & BOLT ARCADE!', w / 2 - 208, 186, {
            size: 12, color: '#ffb703', font: 'display'
        });
        Utils.drawWrappedText(
            ctx,
            'Rogue AI NULL scrambled all 8 Data Structure cabinets! Start with our visual Tutorial to master memory, Big-O, and controls, then restore every machine.',
            w / 2 - 208, 212, 495, 19, { size: 9.5, color: '#eef4ff', shadow: false, font: 'ui' }
        );

        // Structured Loop Badges inside Story Card
        const pills = [
            { text: '1. TUTORIAL', c: '#22f3d2' },
            { text: '2. BRIEFING', c: '#38bdf8' },
            { text: '3. DRILL', c: '#38e58d' },
            { text: '4. CHALLENGE', c: '#ffb703' },
            { text: '5. BOSS FIGHT', c: '#ff4d6d' }
        ];
        let px = w / 2 - 208;
        for (const pill of pills) {
            const pw = Utils.drawBadge(ctx, px, 294, pill.text, pill.c, 0.15);
            px += pw + 8;
        }
        ctx.restore();

        // Action CTAs
        const playHov = InputManager.isHoverInRect(185, 366, 305, 48);
        const primaryLabel = GameState.tutorialCompleted ? 'ENTER ARCADE HUB ▶' : 'START: TUTORIAL & PLAY ▶';
        Utils.drawButton(ctx, 185, 366, 305, 48, primaryLabel, {
            color: '#ffb703', hovered: playHov || this.showText, fontSize: 10.5
        });

        const tutHov = InputManager.isHoverInRect(510, 366, 265, 48);
        Utils.drawButton(ctx, 510, 366, 265, 48, 'ACADEMY TUTORIAL', {
            shortcut: '[T]', color: '#22f3d2', hovered: tutHov, fontSize: 10
        });

        const hintMsg = GameState.tutorialCompleted
            ? 'ENTER / CLICK: ARCADE HUB   •   [T]: REPLAY VISUAL TUTORIAL'
            : 'NEW PLAYER RECOMMENDED PATH: CLICK START FOR GUIDED 3D TUTORIAL -> PLAY!';
        Utils.drawText(ctx, hintMsg, w / 2, 434, {
            size: 9, color: '#94a3b8', align: 'center', shadow: false, font: 'ui'
        });

        const diff = GameState.getDifficultySettings();
        Utils.drawText(ctx, `v2.0 3D Edition  •  8 Data Structures + Midpoint + System Core  •  DIFF: ${diff.label}  •  [M] AUDIO: ${GameState.muted ? 'MUTED' : 'ON'}`, w / 2, h - 24, {
            size: 8.5, color: '#64748b', align: 'center', shadow: false, font: 'mono'
        });

        if (this.glitchTimer > 3.2 && Math.random() < 0.04) {
            Renderer.drawGlitch(ctx, w, h, 0.3);
            this.glitchTimer = 0;
        }
    },

    exit() {
        AudioManager.playMusic('hub');
    }
};
