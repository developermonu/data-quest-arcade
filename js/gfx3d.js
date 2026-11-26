// ============================================================
// gfx3d.js — Real-Time Software 3D Engine for HTML5 Canvas 2D
// Perspective projection, 3D mesh shading, 3D synthwave grids,
// extruded 3D boxes, lit 3D orbs, and 3D arcade cabinets.
// ============================================================

const Gfx3D = {
    LIGHT_DIR: { x: -0.45, y: -0.72, z: 0.53 },

    // Parse #rrggbb or #rgb cleanly into [r, g, b]
    hexToRgb(hex) {
        if (!hex || hex[0] !== '#') return [34, 243, 210];
        const h = hex.slice(1);
        if (h.length === 3) {
            return [
                parseInt(h[0] + h[0], 16),
                parseInt(h[1] + h[1], 16),
                parseInt(h[2] + h[2], 16)
            ];
        }
        return [
            parseInt(h.slice(0, 2), 16) || 0,
            parseInt(h.slice(2, 4), 16) || 0,
            parseInt(h.slice(4, 6), 16) || 0
        ];
    },

    shadeColor(hex, factor) {
        const [r, g, b] = this.hexToRgb(hex);
        const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
        return `rgb(${clamp(r * factor)}, ${clamp(g * factor)}, ${clamp(b * factor)})`;
    },

    rgba(hex, alpha = 1) {
        const [r, g, b] = this.hexToRgb(hex);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    },

    // --------------------------------------------------------
    // 3D Geometry Definitions (Cube, Octahedron, Pyramid)
    // --------------------------------------------------------
    MESHES: {
        cube: {
            verts: [
                [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
                [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
            ],
            faces: [
                [0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7],
                [1, 5, 6, 2], [4, 5, 1, 0], [3, 2, 6, 7]
            ]
        },
        octahedron: {
            verts: [
                [0, -1.35, 0], [1, 0, 0], [0, 0, 1],
                [-1, 0, 0], [0, 0, -1], [0, 1.35, 0]
            ],
            faces: [
                [0, 2, 1], [0, 3, 2], [0, 4, 3], [0, 1, 4],
                [5, 1, 2], [5, 2, 3], [5, 3, 4], [5, 4, 1]
            ]
        },
        pyramid: {
            verts: [
                [0, -1.2, 0], [-1, 0.9, -1], [1, 0.9, -1],
                [1, 0.9, 1], [-1, 0.9, 1]
            ],
            faces: [
                [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1],
                [4, 3, 2, 1]
            ]
        }
    },

    rotatePoint(v, rx, ry, rz) {
        let [x, y, z] = v;
        if (rx) {
            const c = Math.cos(rx), s = Math.sin(rx);
            const ny = y * c - z * s;
            const nz = y * s + z * c;
            y = ny; z = nz;
        }
        if (ry) {
            const c = Math.cos(ry), s = Math.sin(ry);
            const nx = x * c + z * s;
            const nz = -x * s + z * c;
            x = nx; z = nz;
        }
        if (rz) {
            const c = Math.cos(rz), s = Math.sin(rz);
            const nx = x * c - y * s;
            const ny = x * s + y * c;
            x = nx; y = ny;
        }
        return [x, y, z];
    },

    project(pt, camX = 0, camY = 0, fov = 420, viewDist = 5.5) {
        const z = pt[2] + viewDist;
        const factor = fov / Math.max(0.4, z);
        return {
            x: camX + pt[0] * factor,
            y: camY + pt[1] * factor,
            z
        };
    },

    // Draw a shaded rotating 3D polyhedron with glow rim
    drawMesh(ctx, meshName, cx, cy, scale, rot, options = {}) {
        const mesh = this.MESHES[meshName] || this.MESHES.octahedron;
        const {
            color = '#22f3d2',
            wireColor = null,
            alpha = 0.88,
            fov = 380,
            viewDist = 5.2,
            wireframe = true,
            solid = true
        } = options;

        const transformed = mesh.verts.map(v => {
            const r = this.rotatePoint([v[0] * scale, v[1] * scale, v[2] * scale], rot.x || 0, rot.y || 0, rot.z || 0);
            return r;
        });

        const projected = transformed.map(v => this.project(v, cx, cy, fov, viewDist));

        const faceList = [];
        for (const f of mesh.faces) {
            const v0 = transformed[f[0]];
            const v1 = transformed[f[1]];
            const v2 = transformed[f[2]];

            // Face normal via cross product
            const ax = v1[0] - v0[0], ay = v1[1] - v0[1], az = v1[2] - v0[2];
            const bx = v2[0] - v0[0], by = v2[1] - v0[1], bz = v2[2] - v0[2];
            const nx = ay * bz - az * by;
            const ny = az * bx - ax * bz;
            const nz = ax * by - ay * bx;
            const nLen = Math.hypot(nx, ny, nz) || 1;
            const nnx = nx / nLen, nny = ny / nLen, nnz = nz / nLen;

            // Backface culling against camera looking down -Z (towards camera +Z)
            if (solid && nnz > 0.15) continue;

            let avgZ = 0;
            for (const vi of f) avgZ += transformed[vi][2];
            avgZ /= f.length;

            const lightDot = Math.max(0, -(nnx * this.LIGHT_DIR.x + nny * this.LIGHT_DIR.y + nnz * this.LIGHT_DIR.z));
            const intensity = 0.36 + lightDot * 0.72;
            faceList.push({ f, avgZ, intensity });
        }

        // Painter's algorithm (back to front)
        faceList.sort((a, b) => b.avgZ - a.avgZ);

        ctx.save();
        ctx.globalAlpha = alpha;
        for (const item of faceList) {
            const pts = item.f.map(vi => projected[vi]);
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
            ctx.closePath();

            if (solid) {
                ctx.fillStyle = this.shadeColor(color, item.intensity);
                ctx.fill();
            }
            if (wireframe) {
                ctx.strokeStyle = wireColor || this.shadeColor(color, 1.35);
                ctx.lineWidth = 1.4;
                ctx.stroke();
            }
        }
        ctx.restore();
    },

    // --------------------------------------------------------
    // 3D Synthwave Cyber-World Backdrop (Sky + Sun + 3D Floor)
    // --------------------------------------------------------
    drawHorizonStage(ctx, w, h, time, theme = 'arcade') {
        const themes = {
            arcade: {
                skyTop: '#070b1a', skyMid: '#121b3d', skyBot: '#1d1c4a',
                sunTop: '#ffb703', sunBot: '#ff4d6d', grid: '#22f3d2', accent: '#a855f7', horizonY: 295
            },
            academy: {
                skyTop: '#06111f', skyMid: '#0e2240', skyBot: '#153459',
                sunTop: '#22f3d2', sunBot: '#38bdf8', grid: '#38bdf8', accent: '#22f3d2', horizonY: 310
            },
            challenge: {
                skyTop: '#090d1f', skyMid: '#14193b', skyBot: '#211c4f',
                sunTop: '#38bdf8', sunBot: '#a855f7', grid: '#38bdf8', accent: '#ffb703', horizonY: 300
            },
            boss: {
                skyTop: '#140718', skyMid: '#260b2c', skyBot: '#3b1138',
                sunTop: '#ff4d6d', sunBot: '#a855f7', grid: '#ff4d6d', accent: '#ffb703', horizonY: 280
            },
            finale: {
                skyTop: '#11061c', skyMid: '#240c3d', skyBot: '#39135c',
                sunTop: '#e879f9', sunBot: '#ff4d6d', grid: '#e879f9', accent: '#22f3d2', horizonY: 285
            },
            victory: {
                skyTop: '#081426', skyMid: '#12274a', skyBot: '#1c3a63',
                sunTop: '#ffb703', sunBot: '#38e58d', grid: '#38e58d', accent: '#ffb703', horizonY: 300
            }
        };
        const cfg = themes[theme] || themes.arcade;
        const hy = cfg.horizonY;

        // Multi-stop atmospheric sky gradient
        const grad = ctx.createLinearGradient(0, 0, 0, hy);
        grad.addColorStop(0, cfg.skyTop);
        grad.addColorStop(0.55, cfg.skyMid);
        grad.addColorStop(1, cfg.skyBot);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, hy);

        // Floor base depth gradient
        const fGrad = ctx.createLinearGradient(0, hy, 0, h);
        fGrad.addColorStop(0, '#0c1026');
        fGrad.addColorStop(1, '#050814');
        ctx.fillStyle = fGrad;
        ctx.fillRect(0, hy, w, h - hy);

        // Synthwave 3D Horizon Sun / Cyber Halo
        const sunX = w / 2;
        const sunY = hy - 22;
        const sunR = 68;
        ctx.save();
        const sGrad = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, sunR * 1.9);
        sGrad.addColorStop(0, this.rgba(cfg.sunTop, 0.35));
        sGrad.addColorStop(0.5, this.rgba(cfg.sunBot, 0.14));
        sGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sGrad;
        ctx.beginPath();
        ctx.arc(sunX, sunY, sunR * 1.9, 0, Math.PI * 2);
        ctx.fill();

        const sunDisc = ctx.createLinearGradient(sunX, sunY - sunR, sunX, hy);
        sunDisc.addColorStop(0, cfg.sunTop);
        sunDisc.addColorStop(1, cfg.sunBot);
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = sunDisc;
        ctx.beginPath();
        ctx.arc(sunX, sunY, sunR, Math.PI, 0);
        ctx.closePath();
        ctx.fill();

        // Retro horizon slices across sun
        ctx.globalAlpha = 0.45;
        ctx.fillStyle = cfg.skyBot;
        for (let k = 0; k < 5; k++) {
            const sy = hy - 8 - k * 11;
            ctx.fillRect(sunX - sunR, sy, sunR * 2, 2 + k * 0.5);
        }
        ctx.restore();

        // Distant Cyber Skyline Silhouettes on horizon
        ctx.save();
        ctx.fillStyle = 'rgba(10, 14, 34, 0.72)';
        const towers = [40, 75, 45, 95, 58, 82, 35, 68, 92, 52, 74, 42, 86, 62, 78, 48, 90, 55];
        const tw = Math.ceil(w / towers.length);
        for (let i = 0; i < towers.length; i++) {
            const th = towers[i] * 0.55;
            ctx.fillRect(i * tw, hy - th, tw - 3, th);
        }
        ctx.restore();

        // Horizon neon laser bar
        ctx.save();
        ctx.strokeStyle = cfg.accent;
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.moveTo(0, hy);
        ctx.lineTo(w, hy);
        ctx.stroke();
        ctx.restore();

        // True 3D Perspective Grid Floor
        ctx.save();
        const vanishX = w / 2;
        const floorH = h - hy;

        // Perspective radiating floor rails
        ctx.strokeStyle = cfg.grid;
        ctx.lineWidth = 1;
        for (let i = -12; i <= 12; i++) {
            ctx.globalAlpha = Math.max(0.06, 0.24 - Math.abs(i) * 0.012);
            ctx.beginPath();
            ctx.moveTo(vanishX + i * 24, hy);
            ctx.lineTo(vanishX + i * 115, h);
            ctx.stroke();
        }

        // Exponentially spaced perspective horizontal ribs scrolling toward viewer
        const speed = (time * 0.75) % 1;
        for (let row = 0; row < 12; row++) {
            const t = (row + speed) / 12;
            const depthY = hy + Math.pow(t, 2.15) * floorH;
            ctx.globalAlpha = 0.05 + t * 0.28;
            ctx.beginPath();
            ctx.moveTo(0, depthY);
            ctx.lineTo(w, depthY);
            ctx.stroke();
        }
        ctx.restore();
    },

    // Draw subtle floating 3D geometric ornaments in depth
    drawFloatingPolyhedra(ctx, w, h, time, accent = '#22f3d2', secondary = '#a855f7') {
        const items = [
            { mesh: 'octahedron', x: 92, y: 120, s: 0.72, speed: 0.9, c: accent },
            { mesh: 'cube', x: w - 95, y: 135, s: 0.65, speed: -0.7, c: secondary },
            { mesh: 'pyramid', x: w - 140, y: 380, s: 0.52, speed: 1.1, c: '#ffb703' }
        ];
        for (let i = 0; i < items.length; i++) {
            const it = items[i];
            const bob = Math.sin(time * 1.8 + i * 2) * 10;
            this.drawMesh(ctx, it.mesh, it.x, it.y + bob, it.s, {
                x: time * 0.45 * it.speed + i,
                y: time * 0.75 * it.speed,
                z: time * 0.2
            }, { color: it.c, alpha: 0.28, fov: 220, viewDist: 5.5 });
        }
    },

    // --------------------------------------------------------
    // True 3D Extruded Isometric/Oblique Box (for Data Cubes & Crates)
    // --------------------------------------------------------
    drawBox3D(ctx, x, y, w, h, depth = 8, options = {}) {
        const {
            color = '#ffb703',
            label = '',
            sublabel = '',
            highlighted = false,
            textColor = '#ffffff'
        } = options;

        const dx = depth * 0.75;
        const dy = -depth * 0.65;

        ctx.save();
        // Ground drop shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
        ctx.fillRect(x + 4, y + h - 2, w + dx, 6);

        // Top beveled 3D face
        ctx.fillStyle = this.shadeColor(color, highlighted ? 1.25 : 1.05);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + dx, y + dy);
        ctx.lineTo(x + w + dx, y + dy);
        ctx.lineTo(x + w, y);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = this.shadeColor(color, 1.35);
        ctx.lineWidth = 1;
        ctx.stroke();

        // Right 3D extruded wall
        ctx.fillStyle = this.shadeColor(color, 0.48);
        ctx.beginPath();
        ctx.moveTo(x + w, y);
        ctx.lineTo(x + w + dx, y + dy);
        ctx.lineTo(x + w + dx, y + h + dy);
        ctx.lineTo(x + w, y + h);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = this.shadeColor(color, 0.85);
        ctx.stroke();

        // Front main face with dark rich interior + bright rim
        const fGrad = ctx.createLinearGradient(x, y, x, y + h);
        fGrad.addColorStop(0, highlighted ? this.rgba(color, 0.34) : '#162040');
        fGrad.addColorStop(1, highlighted ? this.rgba(color, 0.16) : '#0c1328');
        ctx.fillStyle = fGrad;
        ctx.fillRect(x, y, w, h);

        // Inner top gloss highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.fillRect(x + 2, y + 2, w - 4, 3);

        ctx.strokeStyle = highlighted ? '#ffb703' : color;
        ctx.lineWidth = highlighted ? 2 : 1.5;
        ctx.strokeRect(x, y, w, h);
        ctx.restore();

        if (label) {
            Utils.drawText(ctx, label, x + w / 2, y + h / 2 + (sublabel ? -4 : 0), {
                size: w >= 48 ? 13 : 10,
                color: textColor,
                align: 'center',
                baseline: 'middle',
                font: 'display'
            });
        }
        if (sublabel) {
            Utils.drawText(ctx, sublabel, x + w / 2, y + h - 8, {
                size: 7,
                color: '#cbd5e1',
                align: 'center',
                baseline: 'middle',
                shadow: false,
                font: 'mono'
            });
        }
    },

    // --------------------------------------------------------
    // Lit 3D Sphere Node (BST / Heap / Graph Vertices)
    // --------------------------------------------------------
    drawSphere3D(ctx, x, y, radius, baseColor = '#22f3d2', label = '', options = {}) {
        const { active = false, shadow = true } = options;

        ctx.save();
        if (shadow) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
            ctx.beginPath();
            ctx.arc(x + 3, y + 5, radius * 0.96, 0, Math.PI * 2);
            ctx.fill();
        }

        // Outer ambient halo when active
        if (active) {
            ctx.fillStyle = this.rgba(baseColor, 0.25);
            ctx.beginPath();
            ctx.arc(x, y, radius + 6, 0, Math.PI * 2);
            ctx.fill();
        }

        // 3D sphere radial gradient lit from top-left
        const grad = ctx.createRadialGradient(
            x - radius * 0.35, y - radius * 0.35, radius * 0.1,
            x, y, radius
        );
        grad.addColorStop(0, this.shadeColor(baseColor, 1.35));
        grad.addColorStop(0.55, this.shadeColor(baseColor, 0.65));
        grad.addColorStop(1, '#091024');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp specular rim
        ctx.strokeStyle = active ? '#ffb703' : baseColor;
        ctx.lineWidth = active ? 2.5 : 2;
        ctx.stroke();

        // Glossy specular dot
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.beginPath();
        ctx.arc(x - radius * 0.32, y - radius * 0.34, Math.max(2, radius * 0.2), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (label !== '' && label !== null && label !== undefined) {
            Utils.drawText(ctx, String(label), x, y, {
                size: radius >= 18 ? 10 : 8,
                color: '#ffffff',
                align: 'center',
                baseline: 'middle',
                font: 'display'
            });
        }
    },

    // --------------------------------------------------------
    // Authentic 3D Arcade Cabinet (Extruded Side, Tilted CRT, Deck)
    // --------------------------------------------------------
    drawCabinet3D(ctx, x, y, options = {}) {
        const {
            cleared = false,
            locked = false,
            hovered = false,
            label = '',
            color = '#22f3d2',
            time = 0,
            isBoss = false,
            scale = 1
        } = options;

        const w = 66 * scale;
        const h = 84 * scale;
        const sideD = 12 * scale;
        const sideDy = -7 * scale;
        const rimColor = locked ? '#334155' : (isBoss ? '#e879f9' : color);

        ctx.save();

        // Floor elliptical/perspective shadow
        ctx.fillStyle = hovered && !locked ? this.rgba(rimColor, 0.25) : 'rgba(0, 0, 0, 0.55)';
        ctx.fillRect(x - 4, y + h - 2, w + sideD + 8, 9);

        if (hovered && !locked) {
            ctx.shadowColor = rimColor;
            ctx.shadowBlur = 18;
        }

        // Right 3D Side Wall (receded dark slate)
        ctx.fillStyle = locked ? '#111827' : '#1b2442';
        ctx.beginPath();
        ctx.moveTo(x + w, y);
        ctx.lineTo(x + w + sideD, y + sideDy + 4);
        ctx.lineTo(x + w + sideD, y + h + sideDy);
        ctx.lineTo(x + w, y + h);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = locked ? '#273248' : this.shadeColor(rimColor, 0.6);
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Side stripe neon trim
        if (!locked) {
            ctx.strokeStyle = rimColor;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(x + w + sideD * 0.4, y + 18);
            ctx.lineTo(x + w + sideD * 0.4, y + h - 8);
            ctx.stroke();
        }

        // Main Cabinet Front Body
        const bodyGrad = ctx.createLinearGradient(x, y, x, y + h);
        bodyGrad.addColorStop(0, locked ? '#1a2033' : '#253156');
        bodyGrad.addColorStop(1, locked ? '#0e1320' : '#121933');
        ctx.fillStyle = bodyGrad;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = rimColor;
        ctx.lineWidth = hovered ? 2.2 : 1.5;
        ctx.strokeRect(x, y, w, h);

        // Glowing Top Marquee Banner
        ctx.fillStyle = locked ? '#1e293b' : rimColor;
        ctx.fillRect(x + 4, y + 4, w - 8, 12);
        if (!locked) {
            ctx.fillStyle = 'rgba(255,255,255,0.28)';
            ctx.fillRect(x + 6, y + 5, w - 12, 3);
        }

        // Recessed Tilted CRT Monitor Bezel
        const scrX = x + 8;
        const scrY = y + 20;
        const scrW = w - 16;
        const scrH = 30 * scale;
        ctx.fillStyle = '#070b18';
        ctx.fillRect(scrX, scrY, scrW, scrH);
        ctx.strokeStyle = locked ? '#334155' : this.shadeColor(rimColor, 0.85);
        ctx.lineWidth = 1.5;
        ctx.strokeRect(scrX, scrY, scrW, scrH);

        // Screen content
        if (!locked) {
            if (cleared) {
                // Restored emerald glowing screen + check
                ctx.fillStyle = this.rgba(rimColor, 0.16);
                ctx.fillRect(scrX + 2, scrY + 2, scrW - 4, scrH - 4);
                ctx.strokeStyle = '#38e58d';
                ctx.lineWidth = 2.6;
                ctx.beginPath();
                ctx.moveTo(scrX + scrW * 0.25, scrY + scrH * 0.52);
                ctx.lineTo(scrX + scrW * 0.44, scrY + scrH * 0.75);
                ctx.lineTo(scrX + scrW * 0.78, scrY + scrH * 0.28);
                ctx.stroke();
            } else {
                // Animated holographic scan waves
                for (let s = 0; s < 3; s++) {
                    const waveY = scrY + 8 + s * 8;
                    const barW = 12 + Math.sin(time * 4 + s * 1.7) * 14 + 14;
                    ctx.fillStyle = s === 0 ? '#ffb703' : rimColor;
                    ctx.globalAlpha = 0.8;
                    ctx.fillRect(scrX + 6, waveY, Math.min(scrW - 12, barW), 3);
                }
                ctx.globalAlpha = 1;
            }
            // Glass glare diagonal reflection
            ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
            ctx.beginPath();
            ctx.moveTo(scrX + 2, scrY + 2);
            ctx.lineTo(scrX + scrW * 0.65, scrY + 2);
            ctx.lineTo(scrX + 2, scrY + scrH * 0.7);
            ctx.closePath();
            ctx.fill();
        } else {
            // Crisp padlock icon
            const lx = scrX + scrW / 2 - 6;
            const ly = scrY + scrH / 2 - 3;
            ctx.fillStyle = '#475569';
            ctx.fillRect(lx, ly, 12, 9);
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(lx + 2, ly - 5, 8, 5);
        }

        // Protruding 3D Control Deck (angled shelf + joystick + buttons)
        const deckY = y + 53 * scale;
        ctx.fillStyle = locked ? '#1e293b' : '#2f3d68';
        ctx.beginPath();
        ctx.moveTo(x - 3, deckY + 8);
        ctx.lineTo(x + 4, deckY);
        ctx.lineTo(x + w - 4, deckY);
        ctx.lineTo(x + w + 3, deckY + 8);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = locked ? '#334155' : rimColor;
        ctx.lineWidth = 1;
        ctx.stroke();

        if (!locked) {
            // 3D Joystick knob + buttons
            ctx.fillStyle = '#94a3b8';
            ctx.fillRect(x + 15, deckY - 3, 2, 6);
            ctx.fillStyle = '#ff4d6d';
            ctx.beginPath();
            ctx.arc(x + 16, deckY - 4, 3.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffb703';
            ctx.beginPath();
            ctx.arc(x + w - 21, deckY + 3, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#22f3d2';
            ctx.beginPath();
            ctx.arc(x + w - 13, deckY + 4, 2.5, 0, Math.PI * 2);
            ctx.fill();
        }

        // Coin Slot Door Panel below deck
        ctx.fillStyle = '#0b1022';
        ctx.fillRect(x + w / 2 - 12, deckY + 12, 24, 14);
        ctx.strokeStyle = '#334155';
        ctx.strokeRect(x + w / 2 - 12, deckY + 12, 24, 14);
        ctx.fillStyle = locked ? '#334155' : '#ffb703';
        ctx.fillRect(x + w / 2 - 6, deckY + 16, 4, 6);
        ctx.fillRect(x + w / 2 + 2, deckY + 16, 4, 6);

        ctx.restore();

        if (label) {
            Utils.drawText(ctx, label, x + w / 2, y + h + 9, {
                size: 8,
                color: locked ? '#64748b' : '#eef4ff',
                align: 'center',
                shadow: !locked,
                font: 'display'
            });
        }
    },

    // ---- Smooth Animation & Telemetry Primitives ----

    drawGlowRing(ctx, x, y, r, color = '#22f3d2', time = 0, label = '') {
        const pulse = Math.sin(time * 4) * 2.5;
        ctx.save();
        ctx.strokeStyle = this.rgba(color, 0.25);
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(x, y, Math.max(4, r + 4 + pulse), 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = this.rgba(color, 0.85);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, Math.max(2, r), 0, Math.PI * 2);
        ctx.stroke();

        // Orbiting telemetry nodes
        for (let k = 0; k < 2; k++) {
            const ang = time * 3.2 + k * Math.PI;
            const sx = x + Math.cos(ang) * (r + 3);
            const sy = y + Math.sin(ang) * (r + 3);
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(sx, sy, 2.3, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();

        if (label) {
            Utils.drawText(ctx, label, x, y - r - 12, {
                size: 8, color, align: 'center', shadow: true, font: 'display'
            });
        }
    },

    drawSignalBeam(ctx, x1, y1, x2, y2, time = 0, color = '#22f3d2', lineWidth = 2.2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const dist = Math.hypot(dx, dy) || 1;

        ctx.save();
        ctx.strokeStyle = this.rgba(color, 0.28);
        ctx.lineWidth = lineWidth + 3;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        ctx.strokeStyle = this.rgba(color, 0.9);
        ctx.lineWidth = lineWidth;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Traveling photon pulses along beam
        const count = Math.max(2, Math.min(4, Math.floor(dist / 55)));
        for (let i = 0; i < count; i++) {
            const phase = ((time * 1.4) + i / count) % 1;
            const px = x1 + dx * phase;
            const py = y1 + dy * phase;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(px, py, 2.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = this.rgba(color, 0.55);
            ctx.beginPath();
            ctx.arc(px, py, 4.5, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    },

    drawSwapArc(ctx, x1, y1, x2, y2, progress = 1, color = '#ffb703', curveLift = -36, dashed = false) {
        const tMax = Math.max(0.02, Math.min(1, progress));
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2 + curveLift;
        const steps = 18;

        const ptAt = (t) => {
            const omt = 1 - t;
            return {
                x: omt * omt * x1 + 2 * omt * t * mx + t * t * x2,
                y: omt * omt * y1 + 2 * omt * t * my + t * t * y2
            };
        };

        ctx.save();
        ctx.strokeStyle = this.rgba(color, 0.28);
        ctx.lineWidth = 5;
        ctx.beginPath();
        const p0 = ptAt(0);
        ctx.moveTo(p0.x, p0.y);
        for (let i = 1; i <= steps; i++) {
            const p = ptAt((i / steps) * tMax);
            ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        ctx.strokeStyle = color;
        ctx.lineWidth = 2.4;
        if (dashed) ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        for (let i = 1; i <= steps; i++) {
            const p = ptAt((i / steps) * tMax);
            ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Arrowhead at tip
        const pPrev = ptAt(Math.max(0, tMax - 0.06));
        const pEnd = ptAt(tMax);
        const ang = Math.atan2(pEnd.y - pPrev.y, pEnd.x - pPrev.x);
        const headLen = 7.5;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(pEnd.x, pEnd.y);
        ctx.lineTo(pEnd.x - headLen * Math.cos(ang - 0.45), pEnd.y - headLen * Math.sin(ang - 0.45));
        ctx.lineTo(pEnd.x - headLen * Math.cos(ang + 0.45), pEnd.y - headLen * Math.sin(ang + 0.45));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    },

    drawAnimatedPacket(ctx, x1, y1, x2, y2, progress, color = '#22f3d2', label = '', arcHeight = 28) {
        const t = Math.max(0, Math.min(1, progress));
        const u = t * t * (3 - 2 * t);
        const arc = Math.sin(u * Math.PI) * arcHeight;
        const px = x1 + (x2 - x1) * u;
        const py = y1 + (y2 - y1) * u - arc;

        // Motion trail behind packet
        ctx.save();
        for (let i = 3; i >= 1; i--) {
            const tu = Math.max(0, u - i * 0.06);
            const tArc = Math.sin(tu * Math.PI) * arcHeight;
            const tx = x1 + (x2 - x1) * tu;
            const ty = y1 + (y2 - y1) * tu - tArc;
            ctx.fillStyle = this.rgba(color, 0.35 - i * 0.08);
            ctx.beginPath();
            ctx.arc(tx, ty, 5.5 - i * 1.1, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();

        this.drawSphere3D(ctx, px, py, 9.5, color, '', { active: true });
        if (label) {
            Utils.drawBadge(ctx, px - 24, py - 30, label, color, 0.25);
        }
        return { x: px, y: py };
    }
};
