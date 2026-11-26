// ============================================================
// renderer.js — Shared rendering utilities & sprite definitions
// Includes custom pixel-art bosses, cabinets, & structure primitives
// ============================================================

const Renderer = {
    sprites: {
        player: [
            [null,null,null,null,null,'#33ff33','#33ff33','#33ff33','#33ff33','#33ff33','#33ff33',null,null,null,null,null],
            [null,null,null,null,'#33ff33','#33ff33','#33ff33','#33ff33','#33ff33','#33ff33','#33ff33','#33ff33',null,null,null,null],
            [null,null,null,'#33ff33','#33ff33','#fff','#fff','#33ff33','#33ff33','#fff','#fff','#33ff33','#33ff33',null,null,null],
            [null,null,null,'#33ff33','#33ff33','#000','#fff','#33ff33','#33ff33','#000','#fff','#33ff33','#33ff33',null,null,null],
            [null,null,null,'#33ff33','#33ff33','#33ff33','#33ff33','#33ff33','#33ff33','#33ff33','#33ff33','#33ff33','#33ff33',null,null,null],
            [null,null,null,null,'#33ff33','#33ff33','#ff4444','#ff4444','#ff4444','#33ff33','#33ff33',null,null,null,null,null],
            [null,null,null,null,null,'#33ff33','#33ff33','#33ff33','#33ff33','#33ff33',null,null,null,null,null,null],
            [null,null,null,'#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff',null,null,null],
            [null,null,'#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff',null,null],
            [null,null,'#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff',null,null],
            [null,null,null,'#33ff33','#33ff33',null,'#44aaff','#44aaff','#44aaff','#44aaff',null,'#33ff33','#33ff33',null,null,null],
            [null,null,null,'#33ff33','#33ff33',null,null,null,null,null,null,'#33ff33','#33ff33',null,null,null],
            [null,null,null,null,'#33ff33',null,null,null,null,null,null,'#33ff33',null,null,null,null],
            [null,null,null,'#333','#333','#333',null,null,null,null,'#333','#333','#333',null,null,null],
            [null,null,'#333','#333','#333','#333',null,null,null,null,'#333','#333','#333','#333',null,null],
        ],

        pixel: [
            [null,null,'#666','#666','#666','#666','#666','#666','#666','#666','#666','#666','#666','#666',null,null],
            [null,'#666','#333','#333','#333','#333','#333','#333','#333','#333','#333','#333','#333','#333','#666',null],
            ['#666','#333','#111','#111','#111','#111','#111','#111','#111','#111','#111','#111','#111','#111','#333','#666'],
            ['#666','#333','#111','#00ffcc','#00ffcc','#111','#111','#111','#111','#00ffcc','#00ffcc','#111','#111','#111','#333','#666'],
            ['#666','#333','#111','#00ffcc','#fff','#111','#111','#111','#111','#00ffcc','#fff','#111','#111','#111','#333','#666'],
            ['#666','#333','#111','#111','#111','#111','#111','#111','#111','#111','#111','#111','#111','#111','#333','#666'],
            ['#666','#333','#111','#111','#111','#00ffcc','#111','#111','#00ffcc','#111','#111','#111','#111','#111','#333','#666'],
            ['#666','#333','#111','#111','#111','#111','#00ffcc','#00ffcc','#111','#111','#111','#111','#111','#111','#333','#666'],
            ['#666','#333','#111','#111','#111','#111','#111','#111','#111','#111','#111','#111','#111','#111','#333','#666'],
            [null,'#666','#333','#333','#333','#333','#333','#333','#333','#333','#333','#333','#333','#333','#666',null],
            [null,null,'#666','#666','#666','#666','#666','#666','#666','#666','#666','#666','#666','#666',null,null],
            [null,null,null,null,'#666','#666',null,null,null,null,'#666','#666',null,null,null,null],
            [null,null,null,'#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00',null,null,null],
            [null,null,null,'#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00',null,null,null],
            [null,null,null,null,'#333','#333',null,null,null,null,'#333','#333',null,null,null,null],
        ],

        // Boss 1: The Infinite Loop (Stack)
        boss_stack: [
            [null,null,null,'#ff00ff','#ff00ff','#ff00ff','#ff00ff','#ff00ff','#ff00ff','#ff00ff','#ff00ff','#ff00ff','#ff00ff',null,null,null],
            [null,null,'#ff00ff','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#ff00ff',null,null],
            [null,'#ff00ff','#8833cc','#ff4444','#ff4444','#8833cc','#8833cc','#8833cc','#8833cc','#ff4444','#ff4444','#8833cc','#8833cc','#8833cc','#ff00ff',null],
            [null,'#ff00ff','#8833cc','#ff4444','#fff','#8833cc','#8833cc','#8833cc','#8833cc','#ff4444','#fff','#8833cc','#8833cc','#8833cc','#ff00ff',null],
            [null,'#ff00ff','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#ff00ff',null],
            [null,'#ff00ff','#8833cc','#8833cc','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#8833cc','#8833cc','#8833cc','#ff00ff',null],
            [null,'#ff00ff','#8833cc','#8833cc','#8833cc','#ff4444','#8833cc','#8833cc','#8833cc','#ff4444','#8833cc','#8833cc','#8833cc','#8833cc','#ff00ff',null],
            [null,null,'#ff00ff','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#8833cc','#ff00ff',null,null],
            [null,null,null,'#ff00ff','#ff00ff','#ff00ff','#ff00ff','#ff00ff','#ff00ff','#ff00ff','#ff00ff','#ff00ff','#ff00ff',null,null,null],
            [null,null,'#ff00ff','#8833cc','#8833cc','#ff00ff',null,'#ff00ff',null,'#ff00ff','#8833cc','#8833cc','#ff00ff',null,null,null],
            [null,'#ff00ff','#8833cc','#8833cc','#8833cc','#ff00ff',null,'#ff00ff',null,'#ff00ff','#8833cc','#8833cc','#8833cc','#ff00ff',null,null],
            [null,'#ff00ff','#8833cc','#8833cc','#8833cc','#8833cc','#ff00ff','#ff00ff','#ff00ff','#8833cc','#8833cc','#8833cc','#8833cc','#ff00ff',null,null],
            [null,null,'#ff00ff','#8833cc','#8833cc',null,null,null,null,null,'#8833cc','#8833cc','#ff00ff',null,null,null],
            [null,null,null,'#ff00ff','#8833cc',null,null,null,null,null,'#8833cc','#ff00ff',null,null,null,null],
            [null,null,null,null,'#ff00ff','#ff00ff',null,null,null,'#ff00ff','#ff00ff',null,null,null,null,null],
        ],

        // Boss 2: Cutter Bot (Queue)
        boss_queue: [
            [null,null,null,null,null,'#ff4444','#ff4444',null,null,'#ff4444','#ff4444',null,null,null,null,null],
            [null,null,null,null,'#44aaff','#ffcc00','#ffcc00','#44aaff','#44aaff','#ffcc00','#ffcc00','#44aaff',null,null,null,null],
            [null,null,null,'#44aaff','#225588','#225588','#225588','#225588','#225588','#225588','#225588','#225588','#44aaff',null,null,null],
            [null,null,'#44aaff','#225588','#111','#ff4444','#fff','#111','#111','#fff','#ff4444','#111','#225588','#44aaff',null,null],
            [null,null,'#44aaff','#225588','#111','#ff4444','#ff4444','#111','#111','#ff4444','#ff4444','#111','#225588','#44aaff',null,null],
            [null,null,'#44aaff','#225588','#225588','#225588','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#225588','#225588','#225588','#44aaff',null,null],
            [null,null,'#44aaff','#225588','#ff4444','#225588','#225588','#225588','#225588','#225588','#225588','#ff4444','#225588','#44aaff',null,null],
            [null,null,null,'#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff',null,null,null],
            [null,'#ffcc00','#ffcc00','#225588','#44aaff','#ffcc00','#225588','#225588','#225588','#225588','#ffcc00','#44aaff','#225588','#ffcc00','#ffcc00',null],
            ['#ff4444','#ffcc00',null,'#225588','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#44aaff','#225588',null,'#ffcc00','#ff4444'],
            ['#ff4444',null,null,'#225588','#225588','#225588','#225588','#225588','#225588','#225588','#225588','#225588','#225588',null,null,'#ff4444'],
            [null,null,null,null,'#44aaff','#44aaff',null,null,null,null,'#44aaff','#44aaff',null,null,null,null],
            [null,null,null,null,'#44aaff','#44aaff',null,null,null,null,'#44aaff','#44aaff',null,null,null,null],
            [null,null,null,'#ffcc00','#ffcc00','#ffcc00',null,null,null,null,'#ffcc00','#ffcc00','#ffcc00',null,null,null],
            [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
        ],

        // Boss 3: Index OutOfBounds (Array — blocky grid golem)
        boss_array: [
            [null,'#ffcc00','#ffcc00','#ffcc00',null,null,'#ff4444','#ff4444','#ff4444','#ff4444',null,null,'#ffcc00','#ffcc00','#ffcc00',null],
            ['#ffcc00','#aa6600','#aa6600','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#aa6600','#aa6600','#ffcc00'],
            ['#ffcc00','#aa6600','#111','#ff4444','#ff4444','#111','#ffcc00','#aa6600','#aa6600','#ffcc00','#111','#ff4444','#ff4444','#111','#aa6600','#ffcc00'],
            ['#ffcc00','#aa6600','#111','#ff4444','#fff','#111','#ffcc00','#aa6600','#aa6600','#ffcc00','#111','#ff4444','#fff','#111','#aa6600','#ffcc00'],
            ['#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00'],
            [null,'#ffcc00','#aa6600','#111','#111','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#111','#111','#aa6600','#ffcc00',null],
            [null,'#ffcc00','#aa6600','#aa6600','#aa6600','#111','#ff4444','#111','#111','#ff4444','#111','#aa6600','#aa6600','#aa6600','#ffcc00',null],
            [null,null,'#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00','#ffcc00',null,null],
            [null,'#ff4444','#ffcc00','#aa6600','#ffcc00','#aa6600','#ffcc00','#aa6600','#aa6600','#ffcc00','#aa6600','#ffcc00','#aa6600','#ffcc00','#ff4444',null],
            ['#ff4444','#ff4444',null,'#ffcc00','#aa6600','#aa6600','#ffcc00','#aa6600','#aa6600','#ffcc00','#aa6600','#aa6600','#ffcc00',null,'#ff4444','#ff4444'],
            [null,null,null,'#ffcc00','#ffcc00','#ffcc00',null,null,null,null,'#ffcc00','#ffcc00','#ffcc00',null,null,null],
            [null,null,null,'#aa6600','#aa6600','#aa6600',null,null,null,null,'#aa6600','#aa6600','#aa6600',null,null,null],
            [null,null,'#ff4444','#ff4444','#ff4444',null,null,null,null,null,null,'#ff4444','#ff4444','#ff4444',null,null]
        ],

        // Boss 4: NullPointer (Linked List — spectral chained phantom)
        boss_linked_list: [
            [null,null,null,null,'#00ffcc','#00ffcc','#00ffcc','#00ffcc','#00ffcc','#00ffcc','#00ffcc','#00ffcc',null,null,null,null],
            [null,null,null,'#00ffcc','#004444','#004444','#004444','#004444','#004444','#004444','#004444','#004444','#00ffcc',null,null,null],
            [null,null,'#00ffcc','#004444','#ff4444','#fff','#004444','#004444','#004444','#004444','#ff4444','#fff','#004444','#00ffcc',null,null],
            [null,null,'#00ffcc','#004444','#ff4444','#ff4444','#004444','#004444','#004444','#004444','#ff4444','#ff4444','#004444','#00ffcc',null,null],
            [null,null,'#00ffcc','#004444','#004444','#00ffcc','#ff4444','#ff4444','#ff4444','#ff4444','#00ffcc','#004444','#004444','#00ffcc',null,null],
            [null,null,null,'#00ffcc','#004444','#004444','#004444','#004444','#004444','#004444','#004444','#004444','#00ffcc',null,null,null],
            [null,null,null,null,'#00ffcc','#00ffcc','#00ffcc','#00ffcc','#00ffcc','#00ffcc','#00ffcc','#00ffcc',null,null,null,null],
            [null,null,null,'#ffcc00','#ffcc00',null,null,'#00ffcc','#00ffcc',null,null,'#ffcc00','#ffcc00',null,null,null],
            [null,null,'#ffcc00',null,'#ffcc00',null,'#00ffcc','#004444','#004444','#00ffcc',null,'#ffcc00',null,'#ffcc00',null,null],
            [null,null,null,'#ffcc00','#ffcc00',null,'#00ffcc','#004444','#004444','#00ffcc',null,'#ffcc00','#ffcc00',null,null,null],
            [null,null,null,null,null,null,null,'#00ffcc','#00ffcc',null,null,null,null,null,null,null],
            [null,null,null,null,null,null,'#ff4444','#ff4444','#ff4444','#ff4444',null,null,null,null,null,null]
        ],

        // Midpoint Boss: Corrupted PIXEL
        boss_pixel_corrupted: [
            [null,null,'#ff00ff','#666','#ff00ff','#666','#666','#ff00ff','#666','#666','#ff00ff','#666','#ff00ff',null,null,null],
            [null,'#666','#ff00ff','#220022','#220022','#220022','#220022','#220022','#220022','#220022','#220022','#220022','#ff00ff','#666',null,null],
            ['#ff00ff','#220022','#111','#111','#111','#111','#111','#111','#111','#111','#111','#111','#111','#220022','#ff00ff',null],
            ['#666','#220022','#111','#ff4444','#ff4444','#111','#111','#111','#ff4444','#ff4444','#111','#111','#111','#220022','#666',null],
            ['#ff00ff','#220022','#111','#ff4444','#fff','#111','#111','#111','#ff4444','#fff','#111','#111','#111','#220022','#ff00ff',null],
            ['#666','#220022','#111','#111','#111','#111','#ff00ff','#ff00ff','#111','#111','#111','#111','#111','#220022','#666',null],
            ['#666','#220022','#111','#111','#ff4444','#ff4444','#111','#111','#ff4444','#ff4444','#111','#111','#111','#220022','#666',null],
            ['#ff00ff','#220022','#111','#ff4444','#111','#111','#111','#111','#111','#111','#ff4444','#111','#111','#220022','#ff00ff',null],
            [null,'#666','#ff00ff','#220022','#220022','#220022','#220022','#220022','#220022','#220022','#220022','#ff00ff','#666',null,null,null],
            [null,null,null,'#ff00ff','#666','#ff00ff',null,null,'#ff00ff','#666','#ff00ff',null,null,null,null,null],
            [null,null,'#ff00ff','#ff4444','#ff00ff','#ff4444','#ff00ff','#ff4444','#ff00ff','#ff4444','#ff00ff','#ff4444',null,null,null,null],
            [null,null,null,null,'#666','#ff00ff',null,null,'#ff00ff','#666',null,null,null,null,null,null]
        ],

        // Boss 5: Collision Golem (Hash Table)
        boss_hash: [
            [null,null,'#ffaa00','#ffaa00','#ffaa00','#ffaa00','#ffaa00','#ffaa00','#ffaa00','#ffaa00','#ffaa00','#ffaa00',null,null,null,null],
            [null,'#ffaa00','#884400','#884400','#ff4444','#ff4444','#884400','#884400','#ff4444','#ff4444','#884400','#884400','#ffaa00',null,null,null],
            ['#ffaa00','#884400','#111','#ffaa00','#fff','#111','#884400','#884400','#111','#fff','#ffaa00','#111','#884400','#ffaa00',null,null],
            ['#ffaa00','#884400','#884400','#884400','#884400','#884400','#ff4444','#ff4444','#884400','#884400','#884400','#884400','#884400','#ffaa00',null,null],
            ['#ffaa00','#884400','#111','#ff4444','#ffaa00','#ff4444','#111','#111','#ff4444','#ffaa00','#ff4444','#111','#884400','#ffaa00',null,null],
            [null,'#ffaa00','#884400','#884400','#884400','#884400','#884400','#884400','#884400','#884400','#884400','#884400','#ffaa00',null,null,null],
            [null,'#ff4444','#ffaa00','#ffaa00','#884400','#ffaa00','#ffaa00','#ffaa00','#ffaa00','#884400','#ffaa00','#ffaa00','#ff4444',null,null,null],
            ['#ff4444','#ffaa00',null,'#884400','#884400','#ffaa00','#884400','#884400','#ffaa00','#884400','#884400',null,'#ffaa00','#ff4444',null,null],
            ['#ff4444',null,null,'#ffaa00','#ffaa00','#ffaa00',null,null,'#ffaa00','#ffaa00','#ffaa00',null,null,'#ff4444',null,null],
            [null,null,null,'#884400','#884400','#884400',null,null,'#884400','#884400','#884400',null,null,null,null,null]
        ],

        // Boss 6: Unbalanced One (BST — crooked dark tree spirit)
        boss_bst: [
            [null,null,null,null,null,null,'#33ff33','#33ff33','#33ff33','#33ff33',null,null,null,null,null,null],
            [null,null,null,null,'#33ff33','#006622','#006622','#33ff33','#006622','#006622','#33ff33',null,null,null,null,null],
            [null,null,null,'#33ff33','#006622','#ff4444','#fff','#006622','#ff4444','#fff','#006622','#33ff33',null,null,null,null],
            [null,null,null,'#33ff33','#006622','#006622','#006622','#ffcc00','#006622','#006622','#006622','#33ff33',null,null,null,null],
            [null,null,null,null,'#33ff33','#006622','#ff4444','#ff4444','#ff4444','#006622','#33ff33',null,null,null,null,null],
            [null,null,null,null,null,'#885522','#885522','#885522','#885522',null,null,null,null,null,null,null],
            [null,null,null,null,null,null,'#885522','#885522','#885522','#885522',null,null,null,null,null,null],
            [null,null,null,null,null,null,null,'#885522','#885522','#885522','#885522',null,null,null,null,null],
            [null,null,null,null,null,null,null,null,'#885522','#885522','#885522','#ff4444',null,null,null,null],
            [null,null,null,null,null,null,null,null,null,'#885522','#ff4444','#ff4444',null,null,null,null],
            [null,null,null,null,null,null,null,null,null,null,'#885522','#885522','#885522',null,null,null]
        ],

        // Boss 7: Chaos Patient (Heap)
        boss_heap: [
            [null,null,null,null,'#ff4444','#ff4444','#fff','#ff4444','#ff4444','#fff','#ff4444','#ff4444',null,null,null,null],
            [null,null,null,'#ff88aa','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#ff88aa',null,null,null],
            [null,null,'#ff88aa','#fff','#111','#ff4444','#fff','#fff','#fff','#ff4444','#111','#fff','#ff88aa',null,null,null],
            [null,null,'#ff88aa','#fff','#ff4444','#fff','#fff','#fff','#fff','#fff','#ff4444','#fff','#ff88aa',null,null,null],
            [null,null,'#ff88aa','#fff','#fff','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#fff','#fff','#ff88aa',null,null,null],
            [null,null,null,'#ff88aa','#fff','#fff','#ffcc00','#ffcc00','#fff','#fff','#ff88aa',null,null,null,null,null],
            [null,null,'#fff','#fff','#ff4444','#fff','#fff','#fff','#fff','#ff4444','#fff','#fff',null,null,null,null],
            [null,'#fff','#fff',null,'#fff','#ff4444','#ff4444','#ff4444','#ff4444','#fff',null,'#fff','#fff',null,null,null],
            [null,null,null,null,'#ff88aa','#ff88aa',null,null,'#ff88aa','#ff88aa',null,null,null,null,null,null],
            [null,null,null,'#ff4444','#ff4444',null,null,null,null,'#ff4444','#ff4444',null,null,null,null,null]
        ],

        // Boss 8: Disconnected (Graph — severed network hydra)
        boss_graph: [
            ['#cc55ff','#cc55ff',null,null,null,'#cc55ff','#cc55ff','#cc55ff','#cc55ff',null,null,null,null,'#cc55ff','#cc55ff',null],
            ['#cc55ff','#111',null,null,'#cc55ff','#441166','#ff4444','#441166','#ff4444','#cc55ff',null,null,null,'#111','#cc55ff',null],
            [null,null,'#ffcc00',null,'#cc55ff','#441166','#fff','#441166','#fff','#cc55ff',null,'#ffcc00',null,null,null,null],
            [null,null,null,'#ffcc00','#cc55ff','#441166','#441166','#ff4444','#441166','#cc55ff','#ffcc00',null,null,null,null,null],
            [null,null,null,null,null,'#cc55ff','#cc55ff','#cc55ff','#cc55ff',null,null,null,null,null,null,null],
            [null,null,null,'#ff4444',null,null,'#cc55ff','#cc55ff',null,null,'#ff4444',null,null,null,null,null],
            [null,null,'#ff4444',null,'#cc55ff','#441166','#441166','#441166','#441166','#cc55ff',null,'#ff4444',null,null,null,null],
            ['#cc55ff','#cc55ff',null,null,null,'#cc55ff',null,null,'#cc55ff',null,null,null,'#cc55ff','#cc55ff',null,null],
            ['#cc55ff','#111',null,null,null,'#cc55ff',null,null,'#cc55ff',null,null,null,'#111','#cc55ff',null,null]
        ],

        // Finale Boss: NULL (System Core)
        boss_null: [
            [null,null,null,'#ff00ff','#ff4444','#ff00ff','#ff4444','#ff00ff','#ff4444','#ff00ff','#ff4444','#ff00ff',null,null,null,null],
            [null,null,'#ff00ff','#110018','#ff4444','#110018','#ff00ff','#110018','#ff00ff','#110018','#ff4444','#110018','#ff00ff',null,null,null],
            [null,'#ff4444','#110018','#ff00ff','#fff','#ff4444','#110018','#110018','#110018','#ff4444','#fff','#ff00ff','#110018','#ff4444',null,null],
            [null,'#ff4444','#110018','#ff4444','#ff4444','#110018','#00ffcc','#00ffcc','#110018','#ff4444','#ff4444','#110018','#110018','#ff4444',null,null],
            [null,'#ff00ff','#110018','#110018','#110018','#ff4444','#ff00ff','#ff00ff','#ff4444','#110018','#110018','#110018','#110018','#ff00ff',null,null],
            [null,'#ff00ff','#110018','#ff4444','#fff','#ff4444','#ff00ff','#ff00ff','#ff4444','#fff','#ff4444','#110018','#110018','#ff00ff',null,null],
            [null,null,'#ff4444','#110018','#110018','#110018','#110018','#110018','#110018','#110018','#110018','#110018','#ff4444',null,null,null],
            [null,null,null,'#ff00ff','#ff4444','#ff00ff','#ffcc00','#ffcc00','#ff00ff','#ff4444','#ff00ff',null,null,null,null,null],
            [null,'#ff4444','#ff00ff',null,'#ff4444',null,'#00ffcc','#00ffcc',null,'#ff4444',null,'#ff00ff','#ff4444',null,null,null],
            ['#ff4444',null,'#ff00ff',null,null,'#ff00ff','#ff4444','#ff4444','#ff00ff',null,null,'#ff00ff',null,'#ff4444',null,null],
            [null,null,null,null,'#ff00ff',null,null,null,null,'#ff00ff',null,null,null,null,null,null]
        ],

        cabinet: [
            ['#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a'],
            ['#3a3a4a','#555','#555','#555','#555','#555','#555','#555','#555','#555','#555','#3a3a4a'],
            ['#3a3a4a','#555','#111','#111','#111','#111','#111','#111','#111','#111','#555','#3a3a4a'],
            ['#3a3a4a','#555','#111','#111','#111','#111','#111','#111','#111','#111','#555','#3a3a4a'],
            ['#3a3a4a','#555','#111','#111','#111','#111','#111','#111','#111','#111','#555','#3a3a4a'],
            ['#3a3a4a','#555','#111','#111','#111','#111','#111','#111','#111','#111','#555','#3a3a4a'],
            ['#3a3a4a','#555','#111','#111','#111','#111','#111','#111','#111','#111','#555','#3a3a4a'],
            ['#3a3a4a','#555','#555','#555','#555','#555','#555','#555','#555','#555','#555','#3a3a4a'],
            ['#3a3a4a','#555','#555','#ff4444','#555','#555','#555','#555','#ffcc00','#555','#555','#3a3a4a'],
            ['#3a3a4a','#555','#555','#555','#555','#555','#555','#555','#555','#555','#555','#3a3a4a'],
            ['#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a','#3a3a4a'],
            ['#2a2a36','#2a2a36','#2a2a36','#2a2a36','#2a2a36','#2a2a36','#2a2a36','#2a2a36','#2a2a36','#2a2a36','#2a2a36','#2a2a36'],
        ],

        crate: [
            ['#cc8833','#cc8833','#cc8833','#cc8833','#cc8833','#cc8833','#cc8833','#cc8833'],
            ['#cc8833','#aa6622','#aa6622','#aa6622','#aa6622','#aa6622','#aa6622','#cc8833'],
            ['#cc8833','#aa6622','#101828','#101828','#101828','#101828','#aa6622','#cc8833'],
            ['#cc8833','#aa6622','#101828','#101828','#101828','#101828','#aa6622','#cc8833'],
            ['#cc8833','#aa6622','#101828','#101828','#101828','#101828','#aa6622','#cc8833'],
            ['#cc8833','#aa6622','#101828','#101828','#101828','#101828','#aa6622','#cc8833'],
            ['#cc8833','#aa6622','#aa6622','#aa6622','#aa6622','#aa6622','#aa6622','#cc8833'],
            ['#cc8833','#cc8833','#cc8833','#cc8833','#cc8833','#cc8833','#cc8833','#cc8833'],
        ],

        heart: [
            [null,'#ff4444','#ff4444',null,null,'#ff4444','#ff4444',null],
            ['#ff4444','#ff8888','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444'],
            ['#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444'],
            ['#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444'],
            [null,'#ff4444','#ff4444','#ff4444','#ff4444','#ff4444','#ff4444',null],
            [null,null,'#ff4444','#ff4444','#ff4444','#ff4444',null,null],
            [null,null,null,'#ff4444','#ff4444',null,null,null],
        ],

        conveyor: [
            ['#555','#777','#555','#777','#555','#777','#555','#777'],
            ['#444','#444','#444','#444','#444','#444','#444','#444'],
            ['#333','#333','#333','#333','#333','#333','#333','#333'],
        ],
    },

    // Reusable 3D & vector/diagram drawing primitives for data structures
    drawArrow(ctx, x1, y1, x2, y2, color = '#22f3d2', width = 2.4) {
        const angle = Math.atan2(y2 - y1, x2 - x1);
        const headLen = 9;
        ctx.save();
        // Soft outer laser aura
        ctx.strokeStyle = (typeof Gfx3D !== 'undefined') ? Gfx3D.rgba(color, 0.25) : color;
        ctx.lineWidth = width + 4;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2 - headLen * 0.5 * Math.cos(angle), y2 - headLen * 0.5 * Math.sin(angle));
        ctx.stroke();

        // Core vector beam
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    },

    drawEdge(ctx, x1, y1, x2, y2, color = '#38bdf8', width = 2.2) {
        ctx.save();
        ctx.strokeStyle = (typeof Gfx3D !== 'undefined') ? Gfx3D.rgba(color, 0.22) : color;
        ctx.lineWidth = width + 4;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
    },

    drawCircleNode(ctx, x, y, radius, label, color = '#22f3d2', fillColor = '#0c1628', textColor = '#ffffff') {
        if (typeof Gfx3D !== 'undefined') {
            const isActive = fillColor && fillColor !== '#0c1628' && fillColor !== '#091124';
            Gfx3D.drawSphere3D(ctx, x, y, radius, color, label, { active: isActive });
            return;
        }
        ctx.save();
        ctx.fillStyle = fillColor;
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        Utils.drawText(ctx, String(label), x, y, {
            size: radius >= 18 ? 10 : 8,
            color: textColor,
            align: 'center',
            baseline: 'middle',
            shadow: false
        });
    },

    drawCabinet(ctx, x, y, scale, options = {}) {
        const { cleared, locked, hovered, label, color, time = 0, isBoss = false } = options;
        if (typeof Gfx3D !== 'undefined') {
            Gfx3D.drawCabinet3D(ctx, x, y, {
                cleared,
                locked,
                hovered,
                label,
                color,
                time,
                isBoss,
                scale: scale / 6
            });
            return;
        }
    },

    // 3D Extruded Conveyor Belt Track
    drawConveyor(ctx, x, y, width, time) {
        const h = 14;
        const depth = 6;
        const offset = Math.floor(time * 65) % 24;
        ctx.save();

        // Underside shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.fillRect(x + 4, y + h, width, 6);

        // Top 3D bevel track surface
        ctx.fillStyle = '#1e294a';
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + depth, y - depth);
        ctx.lineTo(x + width + depth, y - depth);
        ctx.lineTo(x + width, y);
        ctx.closePath();
        ctx.fill();

        // Front brushed metallic frame
        ctx.fillStyle = '#121a33';
        ctx.fillRect(x, y, width, h);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x, y, width, h);

        // Moving 3D neon belt rollers / chevrons
        ctx.fillStyle = '#22f3d2';
        for (let px = x + 12 - offset; px < x + width - 6; px += 24) {
            if (px >= x + 4) {
                ctx.fillRect(px, y + 4, 8, 5);
                ctx.fillStyle = '#38bdf8';
                ctx.fillRect(px + 2, y - 3, 6, 3);
                ctx.fillStyle = '#22f3d2';
            }
        }
        ctx.restore();
    },

    // 3D Extruded Crate Cube
    drawCrate(ctx, x, y, scale = 3, label = '', color = null) {
        const size = Math.round(scale * 8);
        const c = color || '#ffb703';
        if (typeof Gfx3D !== 'undefined') {
            Gfx3D.drawBox3D(ctx, Math.round(x), Math.round(y), size, size, Math.max(6, Math.round(scale * 2.2)), {
                color: c,
                label: label || ''
            });
            return;
        }
    },

    drawLives(ctx, x, y, lives, maxLives = 5) {
        for (let i = 0; i < maxLives; i++) {
            const sprite = this.sprites.heart;
            const alpha = i < lives ? 1 : 0.2;
            ctx.save();
            ctx.globalAlpha = alpha;
            for (let row = 0; row < sprite.length; row++) {
                for (let col = 0; col < sprite[row].length; col++) {
                    if (sprite[row][col]) {
                        ctx.fillStyle = sprite[row][col];
                        ctx.fillRect(x + i * 22 + col * 2, y + row * 2, 2, 2);
                    }
                }
            }
            ctx.restore();
        }
    },

    drawGrid(ctx, width, height, time) {
        if (typeof Gfx3D !== 'undefined') {
            Gfx3D.drawHorizonStage(ctx, width, height, time, 'arcade');
            return;
        }
        ctx.save();
        ctx.strokeStyle = Utils.COLORS.GRID;
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.28;

        const gridSize = 40;
        const offset = (time * 10) % gridSize;

        for (let x = -gridSize + offset; x < width + gridSize; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }
        for (let y = -gridSize + offset; y < height + gridSize; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }
        ctx.restore();
    },

    drawGlitch(ctx, width, height, intensity = 0.1) {
        if (Math.random() > intensity) return;
        try {
            ctx.save();
            const sliceY = Math.floor(Math.random() * Math.max(1, height - 25));
            const sliceH = Math.floor(Math.random() * 18 + 4);
            const shift = Math.floor((Math.random() - 0.5) * 18);

            const imgData = ctx.getImageData(0, sliceY, width, sliceH);
            ctx.putImageData(imgData, shift, sliceY);
            ctx.restore();
        } catch (_) {}
    },

    /** Composite UI component shared by BriefingScene, CodexScene, and Pause Overlay. */
    drawConceptCardFields(ctx, card, opts = {}) {
        if (!card) return;
        const {
            x = 48,
            y = 116,
            valueX = 145,
            maxW = 315,
            lineH = 16,
            minRowH = 22,
            gap = 8,
            titleShadow = false,
            labels = {}
        } = opts;
        const rows = [
            [labels.definition || 'DEFINITION', card.definition],
            [labels.example || 'EXAMPLE', card.example],
            [labels.time || 'TIME', card.timeComplexity],
            [labels.space || 'SPACE', card.spaceComplexity],
            [labels.comparedTo || 'VS.', card.comparedTo],
            [labels.useCase || 'USE CASE', card.useCase]
        ];
        let cy = y;
        for (const [label, value] of rows) {
            Utils.drawText(ctx, `${label}:`, x, cy, { size: 8.5, color: '#ffb703', shadow: titleShadow, font: 'mono' });
            const lines = Utils.drawWrappedText(ctx, value, valueX, cy, maxW, lineH, { size: 9, color: '#eef4ff', shadow: false });
            cy += Math.max(minRowH, lines * lineH + gap);
        }
    }
};
