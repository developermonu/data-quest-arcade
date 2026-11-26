// ============================================================
// input.js — InputManager for Data Quest Arcade
// Maps mouse coordinates to logical 960x540 space + keyboard
// ============================================================

const InputManager = {
    keys: {},
    justPressed: {},
    typedChars: [],
    mouseX: 0,
    mouseY: 0,
    mouseDown: false,
    mouseJustClicked: false,
    _listeners: [],
    canvas: null,

    init(canvas) {
        this.canvas = canvas;

        const mapMouse = (e) => {
            const rect = canvas.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            this.mouseX = (e.clientX - rect.left) * (Utils.LOGICAL_WIDTH / rect.width);
            this.mouseY = (e.clientY - rect.top) * (Utils.LOGICAL_HEIGHT / rect.height);
        };

        const onKeyDown = (e) => {
            if (!this.keys[e.key]) {
                this.justPressed[e.key] = true;
            }
            this.keys[e.key] = true;

            if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
                this.typedChars.push(e.key);
            } else if (e.key === 'Backspace') {
                this.typedChars.push('Backspace');
            }

            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Enter'].includes(e.key)) {
                e.preventDefault();
            }
        };

        const onKeyUp = (e) => {
            this.keys[e.key] = false;
        };

        const onMouseMove = (e) => mapMouse(e);

        const onMouseDown = (e) => {
            if (e.button !== 0) return;
            this.mouseDown = true;
            this.mouseJustClicked = true;
            mapMouse(e);
        };

        const onMouseUp = () => {
            this.mouseDown = false;
        };

        const onBlur = () => {
            this.keys = {};
            this.justPressed = {};
            this.mouseDown = false;
        };

        document.addEventListener('keydown', onKeyDown);
        document.addEventListener('keyup', onKeyUp);
        window.addEventListener('blur', onBlur);
        canvas.addEventListener('mousemove', onMouseMove);
        canvas.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);

        this._listeners = [
            ['keydown', onKeyDown, document],
            ['keyup', onKeyUp, document],
            ['blur', onBlur, window],
            ['mousemove', onMouseMove, canvas],
            ['mousedown', onMouseDown, canvas],
            ['mouseup', onMouseUp, window]
        ];
    },

    endFrame() {
        this.justPressed = {};
        this.typedChars = [];
        this.mouseJustClicked = false;
    },

    isJustPressed(key) {
        return !!this.justPressed[key];
    },

    isAnyJustPressed(keys) {
        return keys.some(k => !!this.justPressed[k]);
    },

    isHeld(key) {
        return !!this.keys[key];
    },

    isClickInRect(x, y, w, h) {
        return this.mouseJustClicked &&
            this.mouseX >= x && this.mouseX <= x + w &&
            this.mouseY >= y && this.mouseY <= y + h;
    },

    isHoverInRect(x, y, w, h) {
        return this.mouseX >= x && this.mouseX <= x + w &&
            this.mouseY >= y && this.mouseY <= y + h;
    },

    destroy() {
        for (const [event, handler, target] of this._listeners) {
            target.removeEventListener(event, handler);
        }
        this._listeners = [];
    }
};
