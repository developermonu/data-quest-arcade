// ============================================================
// js/core/ds-algorithms.js — Pure Algorithmic Domain Utilities
// Single Source of Truth shared by Challenge mechanics and Tutorial labs.
// ============================================================

const DSAlgorithms = {
    /** Hash an alphanumeric string by summing ASCII char codes modulo capacity. */
    hashAsciiMod(key, capacity = 5) {
        const raw = String(key || '');
        const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, '') || 'A';
        const letters = [];
        let sum = 0;
        for (let i = 0; i < raw.length; i++) {
            const code = raw.charCodeAt(i);
            sum += code;
            letters.push({ ch: raw[i].toUpperCase(), code });
        }
        return { key: clean, letters, sum, bucket: sum % capacity, capacity };
    },

    /** Probe flat hash slots linearly starting from target bucket; returns path and slot index (-1 if full). */
    linearProbe(slots, startBucket) {
        const cap = slots.length;
        const path = [];
        let pos = startBucket;
        let step = 0;
        while (slots[pos] !== null && step < cap) {
            path.push(pos);
            pos = (pos + 1) % cap;
            step++;
        }
        if (step >= cap) {
            return { slot: -1, path, steps: step, full: true };
        }
        path.push(pos);
        return { slot: pos, path, steps: step, full: false };
    },

    /** Next circular buffer index using modulo arithmetic. */
    ringNext(index, capacity) {
        return (index + 1) % capacity;
    },

    /** Binary search single step advancing bounds [low, high]. */
    binarySearchStep(arr, target, low, high) {
        if (low > high) return { done: true, found: false, low, high, mid: -1 };
        const mid = Math.floor((low + high) / 2);
        const val = arr[mid];
        if (val === target) {
            return { done: true, found: true, low, high, mid, val, cmp: '==', action: 'FOUND!' };
        }
        const newLow = val < target ? mid + 1 : low;
        const newHigh = val > target ? mid - 1 : high;
        return {
            done: newLow > newHigh,
            found: false,
            low: newLow,
            high: newHigh,
            mid,
            val,
            cmp: val < target ? '<' : '>',
            action: val < target ? `low=${newLow}` : `high=${newHigh}`
        };
    },

    /** Binary Min-Heap index mapping & restoration operations. */
    heapParent(i) { return Math.floor((i - 1) / 2); },
    heapLeft(i) { return 2 * i + 1; },
    heapRight(i) { return 2 * i + 2; },

    heapFindViolation(heap) {
        for (let i = heap.length - 1; i > 0; i--) {
            if (heap[i] < heap[this.heapParent(i)]) return i;
        }
        return -1;
    },

    heapBubbleStep(heap) {
        const idx = this.heapFindViolation(heap);
        if (idx <= 0) return null;
        const p = this.heapParent(idx);
        [heap[idx], heap[p]] = [heap[p], heap[idx]];
        return { from: idx, to: p, promoted: heap[p], demoted: heap[idx] };
    },

    heapSinkDown(heap) {
        let i = 0;
        const swaps = [];
        while (true) {
            const l = this.heapLeft(i);
            const r = this.heapRight(i);
            let smallest = i;
            if (l < heap.length && heap[l] < heap[smallest]) smallest = l;
            if (r < heap.length && heap[r] < heap[smallest]) smallest = r;
            if (smallest === i) break;
            [heap[i], heap[smallest]] = [heap[smallest], heap[i]];
            swaps.push({ from: i, to: smallest });
            i = smallest;
        }
        return swaps;
    },

    heapNodePosition(i, cx, topY, dx, dy) {
        if (i === 0) return { x: cx, y: topY };
        if (i === 1) return { x: cx - dx, y: topY + dy };
        if (i === 2) return { x: cx + dx, y: topY + dy };
        const parent = this.heapNodePosition(this.heapParent(i), cx, topY, dx, dy);
        const isLeft = i % 2 === 1;
        return { x: parent.x + (isLeft ? -dx * 0.48 : dx * 0.48), y: topY + dy * 2 };
    },

    /** Binary Search Tree recursive analytics. */
    bstHeight(node) {
        if (!node) return 0;
        return 1 + Math.max(this.bstHeight(node.left), this.bstHeight(node.right));
    },

    bstInOrder(node, out = []) {
        if (!node) return out;
        this.bstInOrder(node.left, out);
        out.push(node.val);
        this.bstInOrder(node.right, out);
        return out;
    }
};
