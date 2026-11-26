// ============================================================
// scenes/leaderboard.js — Local Leaderboard Screen
// ============================================================

const LeaderboardScene = {
    time: 0,
    stars: [],

    enter() {
        SceneBase.initStage(this, 30);
        GameState.load();
    },

    update(dt) {
        SceneBase.updateStage(this, dt);
        if (InputManager.isAnyJustPressed(['Escape', 'Enter', ' ']) || InputManager.mouseJustClicked) {
            AudioManager.playBack();
            SceneManager.switchTo('hub');
        }
    },

    render(ctx, w, h) {
        SceneBase.renderBackdrop(this, ctx, w, h, 'arcade', 0.25);

        Utils.drawText(ctx, '★ HIGH SCORES ★', w / 2, 22, {
            size: 18, color: '#ffb703', align: 'center', font: 'display'
        });

        const cols = [125, 315, 510, 665, 810];
        const headerY = 74;

        Utils.drawPanel(ctx, 70, headerY, w - 140, 34, {
            fillColor: 'rgba(255, 183, 3, 0.14)',
            borderColor: '#ffb703',
            radius: 10
        });

        Utils.drawText(ctx, 'RANK', cols[0], headerY + 10, { size: 9, color: '#ffb703', align: 'center', font: 'display' });
        Utils.drawText(ctx, 'NAME', cols[1], headerY + 10, { size: 9, color: '#ffb703', align: 'center', font: 'display' });
        Utils.drawText(ctx, 'SCORE', cols[2], headerY + 10, { size: 9, color: '#ffb703', align: 'center', font: 'display' });
        Utils.drawText(ctx, 'DIFF', cols[3], headerY + 10, { size: 9, color: '#ffb703', align: 'center', font: 'display' });
        Utils.drawText(ctx, 'CABINETS', cols[4], headerY + 10, { size: 9, color: '#ffb703', align: 'center', font: 'display' });

        const entries = GameState.leaderboard;
        if (entries.length === 0) {
            Utils.drawText(ctx, 'No high scores yet! Clear a cabinet to claim #1.', w / 2, 210, {
                size: 11, color: '#94a3b8', align: 'center', shadow: false
            });
        } else {
            const totalCabs = ContentBank.getCabinetOrder().length;
            for (let i = 0; i < Math.min(8, entries.length); i++) {
                const entry = entries[i];
                const rowY = 118 + i * 34;

                if (i < 3) {
                    const colors = ['rgba(255, 183, 3, 0.12)', 'rgba(56, 189, 248, 0.08)', 'rgba(168, 85, 247, 0.08)'];
                    Utils.drawPanel(ctx, 70, rowY, w - 140, 28, {
                        fillColor: colors[i],
                        borderColor: '#334155',
                        borderWidth: 1,
                        radius: 8
                    });
                }

                const medals = ['#1', '#2', '#3'];
                const rankText = i < 3 ? medals[i] : `${i + 1}.`;
                const rankColor = i === 0 ? '#ffb703' : i === 1 ? '#e2e8f0' : i === 2 ? '#fb923c' : '#94a3b8';

                Utils.drawText(ctx, rankText, cols[0], rowY + 8, { size: 10, color: rankColor, align: 'center', font: 'mono' });
                Utils.drawText(ctx, entry.name, cols[1], rowY + 8, { size: 10, color: '#22f3d2', align: 'center', font: 'display' });
                Utils.drawText(ctx, `${entry.score}`, cols[2], rowY + 8, { size: 10, color: '#ffb703', align: 'center', font: 'mono' });
                Utils.drawText(ctx, entry.difficulty || 'NORMAL', cols[3], rowY + 8, { size: 9, color: '#38bdf8', align: 'center', shadow: false, font: 'mono' });
                Utils.drawText(ctx, `${entry.cabinets}/${totalCabs}`, cols[4], rowY + 8, { size: 9, color: '#cbd5e1', align: 'center', shadow: false, font: 'mono' });
            }
        }

        Utils.drawPanel(ctx, 70, h - 106, w - 140, 56, {
            fillColor: 'rgba(11, 18, 40, 0.92)',
            borderColor: '#22f3d2',
            radius: 10
        });
        Utils.drawText(ctx, `PLAYER: ${GameState.playerName}   |   TOTAL SCORE: ${GameState.totalScore}   |   CLEARED: ${GameState.cabinetsCleared.length}/${ContentBank.getCabinetOrder().length}`, w / 2, h - 84, {
            size: 10, color: '#38e58d', align: 'center', font: 'mono'
        });

        Utils.drawText(ctx, 'PRESS ENTER, ESC, OR CLICK TO RETURN', w / 2, h - 22, {
            size: 9, color: '#94a3b8', align: 'center', shadow: false
        });
    },

    exit() { }
};
