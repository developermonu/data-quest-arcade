// ============================================================
// js/core/event-bus.js — Lightweight Observer / Pub-Sub EventBus
// Decouples GameState, Audio cues, Scene transitions, and Tutorial XP.
// ============================================================

const EventBus = {
    _listeners: {},

    /** Subscribe to an event; returns an unsubscribe callback. */
    on(eventName, handler) {
        if (typeof handler !== 'function') return () => { };
        if (!this._listeners[eventName]) {
            this._listeners[eventName] = [];
        }
        this._listeners[eventName].push(handler);
        return () => this.off(eventName, handler);
    },

    /** Subscribe for a single emission only. */
    once(eventName, handler) {
        const unsub = this.on(eventName, (payload) => {
            unsub();
            handler(payload);
        });
        return unsub;
    },

    /** Remove a listener from an event. */
    off(eventName, handler) {
        const list = this._listeners[eventName];
        if (!list) return;
        this._listeners[eventName] = list.filter(fn => fn !== handler);
    },

    /** Synchronously publish an event payload to all subscribers. */
    emit(eventName, payload) {
        const list = this._listeners[eventName];
        if (!list || list.length === 0) return;
        for (const fn of [...list]) {
            fn(payload);
        }
    },

    /** Clear listeners for one event or all events (useful in test isolation). */
    clear(eventName = null) {
        if (eventName) {
            delete this._listeners[eventName];
        } else {
            this._listeners = {};
        }
    }
};
