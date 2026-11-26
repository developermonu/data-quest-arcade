// ============================================================
// js/core/mechanic-factory.js — Registry + Factory Method for Mechanics
// Eliminates duplication across multi-bay classifier mechanics (Midpoint & Finale).
// ============================================================

const StructureMechanics = {
    registry: {},

    register(name, impl) {
        this.registry[name] = impl;
    },

    get(name) {
        return this.registry[name] || null;
    }
};

const MechanicFactory = {
    /**
     * Factory Method building a 4-Bay Interactive Classifier Mechanic
     * (used cleanly by both Midpoint Checkpoint and System Core Finale).
     */
    createClassifierMechanic(cfg) {
        const bayIds = cfg.bays.map(b => b.id);

        return {
            briefingInit() {
                return { pulse: 0, activeCard: 0 };
            },

            briefingUpdate(state, scriptIndex, dt) {
                state.pulse += dt;
                if (state.pulse > 1.2) {
                    state.pulse = 0;
                    state.activeCard = (state.activeCard + 1) % cfg.briefingCards.length;
                }
            },

            briefingRender(ctx, state, rect) {
                const cx = rect.x + rect.w / 2;
                Utils.drawText(ctx, cfg.briefingTitle, cx, rect.y + 14, {
                    size: 10, color: cfg.accentColor, align: 'center', font: 'display'
                });
                Utils.drawSprite(ctx, Renderer.sprites[cfg.bossSprite], cx - 32, rect.y + 40, 4);

                const cols = cfg.briefingCols || 2;
                const cards = cfg.briefingCards;
                const cardW = cols === 4 ? 92 : 188;
                const cardH = cols === 4 ? 46 : 64;
                const stepX = cols === 4 ? 100 : 200;
                const stepY = cols === 4 ? 62 : 76;
                const startY = cols === 4 ? rect.y + 145 : rect.y + 132;

                for (let i = 0; i < cards.length; i++) {
                    const bx = rect.x + 20 + (i % cols) * stepX;
                    const by = startY + Math.floor(i / cols) * stepY;
                    const hi = state.activeCard === (i % cards.length);
                    Utils.drawPanel(ctx, bx, by, cardW, cardH, {
                        fillColor: hi ? Gfx3D.rgba(cfg.accentColor, 0.18) : 'rgba(13, 20, 42, 0.9)',
                        borderColor: hi ? cfg.accentColor : cards[i].c,
                        radius: 8
                    });
                    if (cols === 4) {
                        Utils.drawText(ctx, cards[i].t, bx + cardW / 2, by + 16, {
                            size: 9, color: '#eef4ff', align: 'center', shadow: false, font: 'display'
                        });
                    } else {
                        Utils.drawText(ctx, cards[i].t, bx + 94, by + 14, {
                            size: 9, color: cards[i].c, align: 'center', font: 'display'
                        });
                        Utils.drawText(ctx, cards[i].d, bx + 94, by + 36, {
                            size: 8, color: '#eef4ff', align: 'center', shadow: false
                        });
                    }
                }
            },

            drillInit() {
                return { solved: [] };
            },

            drillButtons() {
                return cfg.drillButtons;
            },

            drillAction(state, actionId, op) {
                if (actionId === op.expected) {
                    state.solved.push(actionId.toUpperCase());
                    AudioManager.playCorrect();
                    return {
                        handled: true, correct: true, advance: true,
                        message: `Correct! ${op.reason}`,
                        particlePos: { x: 480, y: 200, color: cfg.accentColor }
                    };
                }
                AudioManager.playWrong();
                return {
                    handled: true, correct: false, advance: false,
                    message: cfg.wrongDrillPrefix
                        ? `${cfg.wrongDrillPrefix} Hint: ${op.hint}`
                        : `Not ${actionId.toUpperCase()}! Hint: ${op.hint}`
                };
            },

            drillRender(ctx, state, rect, cabinet, time, op) {
                const cx = rect.x + rect.w / 2;
                Utils.drawSprite(ctx, Renderer.sprites[cfg.bossSprite], cx - 32, rect.y + 18, 4);
                Utils.drawText(ctx, cfg.drillHeading, cx, rect.y + 92, {
                    size: 12, color: cfg.accentColor, align: 'center', font: 'display'
                });
                Utils.drawPanel(ctx, rect.x + 75, rect.y + 125, rect.w - 150, 95, {
                    fillColor: 'rgba(22, 14, 46, 0.9)', borderColor: '#ffb703', radius: 10
                });
                Utils.drawWrappedText(ctx, op ? op.scenario : '', rect.x + 95, rect.y + 150, rect.w - 190, 20, {
                    size: 11, color: '#eef4ff', shadow: false
                });
                if (cfg.showDrillMatched) {
                    Utils.drawText(ctx, `Matched so far: ${state.solved.join(' • ') || 'None'}`, cx, rect.y + 248, {
                        size: 9, color: '#38e58d', align: 'center', shadow: false
                    });
                }
            },

            challengeInit(cabinet, diff) {
                const baysState = {};
                const counts = {};
                for (const id of bayIds) {
                    baysState[id] = [];
                    counts[id] = 0;
                }
                return {
                    prompts: cfg.prompts,
                    current: Utils.randomChoice(cfg.prompts),
                    timer: cfg.baseTimer / diff.speedMultiplier,
                    maxTimer: cfg.baseTimer / diff.speedMultiplier,
                    bays: baysState,
                    counts,
                    routed: [],
                    totalRouted: 0,
                    beamAnim: 1,
                    beamIdx: 0,
                    beamTag: ''
                };
            },

            challengeButtons() {
                return cfg.bays.map((b, idx) => ({
                    id: b.id,
                    label: b.buttonLabel,
                    shortcut: `[${idx + 1}]`,
                    key: String(idx + 1),
                    color: b.c
                }));
            },

            challengeUpdate(state, dt, level, api) {
                if (state.beamAnim < 1) state.beamAnim = Math.min(1, state.beamAnim + dt * 2.8);
                for (let i = 0; i < bayIds.length; i++) {
                    if (InputManager.isClickInRect(42 + i * 162, 290, 148, 90)) {
                        this.challengeAction(state, bayIds[i], api);
                        return;
                    }
                }
                state.timer -= dt * (1 + (level - 1) * 0.16);
                if (state.timer <= 0) {
                    api.loseLife(cfg.timeoutMessage);
                    state.current = Utils.randomChoice(state.prompts);
                    state.timer = state.maxTimer;
                }
            },

            challengeAction(state, actionId, api) {
                if (actionId === state.current.answer) {
                    state.totalRouted++;
                    state.counts[actionId] = (state.counts[actionId] || 0) + 1;
                    state.routed.unshift(`${actionId.toUpperCase()}:${state.current.tag}`);
                    state.routed = state.routed.slice(0, 5);
                    state.bays[actionId].push(state.current.tag);
                    if (state.bays[actionId].length > 3) state.bays[actionId].shift();
                    state.beamIdx = bayIds.indexOf(actionId);
                    state.beamTag = state.current.tag;
                    state.beamAnim = 0;
                    const msg = state.current.app
                        ? `${state.current.app} STABILIZED WITH ${state.current.tag}!`
                        : `ROUTED ${state.current.tag} -> ${actionId.toUpperCase()}!`;
                    api.addScore(cfg.pointsPerHit, msg);
                    api.spawnParticles(355, 230, cfg.particleColor);
                    AudioManager.playCorrect();
                    state.current = Utils.randomChoice(state.prompts);
                    state.timer = state.maxTimer;
                } else {
                    const errMsg = state.current.app
                        ? `Sub-optimal engine! ${state.current.app} needed ${state.current.tag}!`
                        : `Wrong bay! Needed ${state.current.answer.toUpperCase()}!`;
                    api.loseLife(errMsg);
                    AudioManager.playWrong();
                }
            },

            challengeRender(ctx, state) {
                Utils.drawSprite(ctx, Renderer.sprites[cfg.bossSprite], 326, 74, 3.8);
                Utils.drawPanel(ctx, 56, 146, 596, 98, {
                    fillColor: 'rgba(22, 14, 46, 0.92)',
                    borderColor: cfg.accentColor,
                    radius: 12
                });
                const heading = typeof cfg.challengeHeading === 'function'
                    ? cfg.challengeHeading(state)
                    : cfg.challengeHeading;
                Utils.drawText(ctx, heading, 355, 160, {
                    size: 9.5, color: '#ffb703', align: 'center', font: 'display'
                });
                Utils.drawWrappedText(ctx, state.current.text, 82, 188, 545, 19, {
                    size: 11, color: '#eef4ff', shadow: false
                });
                Utils.drawBar(ctx, 160, 258, 390, 12, state.timer, state.maxTimer, { fillColor: cfg.accentColor });

                if (state.beamAnim < 1 && state.beamIdx >= 0) {
                    const tx = 42 + state.beamIdx * 162 + 74;
                    if (cfg.beamDirection === 'inward') {
                        Gfx3D.drawAnimatedPacket(ctx, tx, 294, 355, 110, state.beamAnim, '#38e58d', state.beamTag, 22);
                    } else {
                        Gfx3D.drawAnimatedPacket(ctx, 355, 240, tx, 290, state.beamAnim, '#22f3d2', state.beamTag, 24);
                    }
                }

                for (let i = 0; i < cfg.bays.length; i++) {
                    const b = cfg.bays[i];
                    const bx = 42 + i * 162;
                    const hov = InputManager.isHoverInRect(bx, 290, 148, 90);
                    Utils.drawPanel(ctx, bx, 290, 148, 90, {
                        fillColor: hov ? Gfx3D.rgba(b.c, 0.16) : 'rgba(13, 20, 42, 0.9)',
                        borderColor: b.c,
                        radius: 10
                    });
                    Utils.drawText(ctx, b.title, bx + 74, 304, { size: 8.5, color: b.c, align: 'center', font: 'display' });
                    if (b.desc) {
                        Utils.drawText(ctx, b.desc, bx + 74, 330, { size: 8, color: '#cbd5e1', align: 'center', shadow: false, font: 'mono' });
                        Utils.drawText(ctx, `Deployed: ${state.counts[b.id] || 0}x`, bx + 74, 354, { size: 8, color: '#ffb703', align: 'center', shadow: false, font: 'mono' });
                    } else {
                        const items = state.bays[b.id];
                        if (items.length === 0) {
                            Utils.drawText(ctx, 'READY', bx + 74, 338, { size: 8.5, color: '#64748b', align: 'center', shadow: false, font: 'mono' });
                        } else {
                            for (let k = 0; k < items.length; k++) {
                                Utils.drawText(ctx, items[k], bx + 74, 326 + k * 16, { size: 8, color: '#eef4ff', align: 'center', shadow: false, font: 'mono' });
                            }
                        }
                    }
                }
            },

            challengeRenderLive(ctx, state, panel) {
                if (cfg.liveStyle === 'power') {
                    Utils.drawText(ctx, 'SYSTEM CORE', panel.x + panel.w / 2, panel.y + 10, { size: 10, color: cfg.accentColor, align: 'center', font: 'display' });
                    Utils.drawText(ctx, `Apps Saved: ${state.totalRouted}`, panel.x + panel.w / 2, panel.y + 34, { size: 9, color: '#38e58d', align: 'center', shadow: false, font: 'mono' });
                    const pct = Math.min(100, state.totalRouted * 20);
                    Utils.drawBar(ctx, panel.x + 25, panel.y + 70, panel.w - 50, 22, pct, 100, {
                        fillColor: '#38e58d', showText: true, label: `POWER ${pct}%`
                    });
                } else {
                    Utils.drawText(ctx, 'ROUTED SYSTEMS', panel.x + panel.w / 2, panel.y + 10, { size: 10, color: cfg.accentColor, align: 'center', font: 'display' });
                    for (let i = 0; i < state.routed.length; i++) {
                        const y = panel.y + 46 + i * 48;
                        Utils.drawPanel(ctx, panel.x + 18, y, panel.w - 36, 36, { borderColor: '#38e58d', radius: 8 });
                        Utils.drawText(ctx, `OK ${state.routed[i]}`, panel.x + panel.w / 2, y + 11, { size: 8.5, color: '#38e58d', align: 'center', font: 'mono' });
                    }
                }
            }
        };
    }
};
