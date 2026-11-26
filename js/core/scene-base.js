// ============================================================
// js/core/scene-base.js — Template Lifecycle & Command Control Helpers
// Eliminates duplicated backdrop boilerplate and button click/render drift.
// ============================================================

const SceneBase = {
    /** Initialize common visual stage state on a scene instance. */
    initStage(scene, starCount = 40) {
        scene.time = 0;
        scene.particles = [];
        scene.stars = Utils.generateStars(starCount, 960, 540);
    },

    /** Advance common stage timers and particle effects. */
    updateStage(scene, dt) {
        scene.time += dt;
        if (scene.particles) Utils.updateParticles(scene.particles, dt);
    },

    /** Render 3D synthwave horizon and twinkling starfield. */
    renderBackdrop(scene, ctx, w, h, theme = 'arcade', speed = 1) {
        Gfx3D.drawHorizonStage(ctx, w, h, (scene.time || 0) * speed, theme);
        if (scene.stars) Utils.drawStars(ctx, scene.stars, scene.time || 0);
    },

    /**
     * Command Pattern Dispatcher: checks a declarative list of ControlSpecs
     * ({ id, x, y, w, h, keys, label, color, active }) against both keyboard
     * and mouse clicks, invoking `onTrigger(control.id)` for the first hit.
     */
    dispatchControls(controls, onTrigger) {
        for (const c of controls) {
            if (c.disabled) continue;
            const keyHit = c.keys && c.keys.some(k => InputManager.isJustPressed(k));
            const clickHit = InputManager.isClickInRect(c.x, c.y, c.w, c.h);
            if (keyHit || clickHit) {
                onTrigger(c.id, c);
                return true;
            }
        }
        return false;
    },

    /** Render a declarative list of ControlSpecs using identical bounds for zero drift. */
    renderControls(ctx, controls, defaultFontSize = 8.5) {
        for (const c of controls) {
            Utils.drawButton(ctx, c.x, c.y, c.w, c.h, c.label, {
                color: c.color,
                active: !!c.active,
                disabled: !!c.disabled,
                hovered: !c.disabled && InputManager.isHoverInRect(c.x, c.y, c.w, c.h),
                fontSize: c.fontSize !== undefined ? c.fontSize : defaultFontSize
            });
        }
    }
};
