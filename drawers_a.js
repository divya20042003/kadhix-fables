/* Viral 50 Original Fables — Cinematic Geometric Art Drawers (01–25)
 * Rich layered lighting, volumetric god-rays, contact shadows, specular rims & anatomical forms
 */
(function () {
  const W = 1080, H = 1920;
  const rng = (s => () => { s = (s * 9301 + 49297) % 233280; return s / 233280; })(314);
  const STARS = Array.from({ length: 110 }, () => ({ x: rng() * W, y: rng() * H * 0.6, r: 1 + rng() * 3.2, p: rng() * 6.28 }));
  const MOTES = Array.from({ length: 36 }, () => ({ x: rng() * W, y: rng() * H, r: 2 + rng() * 6, v: 16 + rng() * 28, p: rng() * 6.28 }));
  const BUBS = Array.from({ length: 30 }, () => ({ x: (rng() - 0.5) * 320, off: rng(), r: 5 + rng() * 14 }));

  function sky(c, a, b, d, st, now) {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, a); g.addColorStop(0.5, b); g.addColorStop(1, d);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (st) {
      STARS.forEach(s => {
        const al = 0.35 + 0.6 * Math.sin(now * 2 + s.p);
        c.fillStyle = `rgba(255,250,224,${al})`;
        c.beginPath(); c.arc(s.x, s.y, s.r, 0, Math.PI * 2); c.fill();
      });
    }
  }
  function vig(c, al = 0.42) {
    const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.2, W / 2, H * 0.5, H * 0.72);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${al})`);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  function rays(c, cx, cy, col, count = 4) {
    c.save(); c.fillStyle = col;
    for (let i = 0; i < count; i++) {
      const a = -0.35 + i * 0.24;
      c.beginPath(); c.moveTo(cx, cy);
      c.lineTo(cx + Math.sin(a - 0.08) * 1800, cy + Math.cos(a - 0.08) * 1800);
      c.lineTo(cx + Math.sin(a + 0.08) * 1800, cy + Math.cos(a + 0.08) * 1800);
      c.closePath(); c.fill();
    }
    c.restore();
  }
  function motes(c, now, col = 'rgba(254,240,138,0.45)') {
    c.fillStyle = col;
    MOTES.forEach(m => {
      const mx = (m.x + Math.sin(now * 0.7 + m.p) * 35 + W) % W;
      const my = (m.y - now * m.v % H + H) % H;
      c.beginPath(); c.arc(mx, my, m.r, 0, Math.PI * 2); c.fill();
    });
  }
  function orb(c, x, y, r, col, glow, hr) {
    const g = c.createRadialGradient(x, y, r * 0.2, x, y, hr);
    g.addColorStop(0, col); g.addColorStop(0.35, glow); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, hr, 0, Math.PI * 2); c.fill();
    c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  }
  function floor(c, y, topCol, botCol) {
    const g = c.createLinearGradient(0, y, 0, H);
    g.addColorStop(0, topCol); g.addColorStop(1, botCol || '#06080f');
    c.fillStyle = g; c.fillRect(0, y, W, H - y);
  }
  function shadow(c, x, y, rx, ry, al = 0.45) {
    c.fillStyle = `rgba(0,0,0,${al})`; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill();
  }
  function ridge(c, baseY, pts, col) {
    c.fillStyle = col; c.beginPath(); c.moveTo(0, H);
    pts.forEach((p, i) => c.lineTo((i / (pts.length - 1)) * W, baseY - p));
    c.lineTo(W, H); c.closePath(); c.fill();
  }
  function clouds(c, y, col, now, spd = 18) {
    c.fillStyle = col;
    for (let i = 0; i < 7; i++) {
      const cx = (i * 195 + now * spd) % (W + 360) - 180;
      c.beginPath(); c.arc(cx, y + (i % 2) * 28, 95 + (i % 3) * 30, 0, Math.PI * 2); c.fill();
    }
  }
  function expressiveEyes(c, x, y, sp, r, mood) {
    c.fillStyle = '#fff';
    c.beginPath(); c.ellipse(x - sp, y, r, r * 1.12, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(x + sp, y, r, r * 1.12, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#0f172a';
    c.beginPath(); c.arc(x - sp, y + (mood === 'lookDown' ? r * 0.25 : 0), r * 0.56, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(x + sp, y + (mood === 'lookDown' ? r * 0.25 : 0), r * 0.56, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff';
    c.beginPath(); c.arc(x - sp - r * 0.22, y - r * 0.28, r * 0.24, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(x + sp - r * 0.22, y - r * 0.28, r * 0.24, 0, Math.PI * 2); c.fill();
    if (mood === 'panic') {
      c.strokeStyle = '#1e1b18'; c.lineWidth = 4.5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - sp - r, y - r * 1.2); c.lineTo(x - sp + r * 0.8, y - r * 1.65);
      c.moveTo(x + sp + r, y - r * 1.2); c.lineTo(x + sp - r * 0.8, y - r * 1.65); c.stroke();
    }
  }
  function drawFrog(c, fx, fy, sc, panic, now) {
    c.save(); c.translate(fx, fy + (panic ? Math.sin(now * 14) * 8 : Math.sin(now * 2.5) * 4)); c.scale(sc, sc);
    // Hind folded legs
    c.fillStyle = '#15803d';
    c.beginPath(); c.ellipse(-68, 34, 38, 22, -0.4, 0, Math.PI * 2); c.ellipse(68, 34, 38, 22, 0.4, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#22c55e';
    c.beginPath(); c.ellipse(-86, 52, 26, 10, 0, 0, Math.PI * 2); c.ellipse(86, 52, 26, 10, 0, 0, Math.PI * 2); c.fill();
    // Main plump body shaded
    const bg = c.createRadialGradient(-20, -20, 12, 0, 10, 92);
    bg.addColorStop(0, '#4ade80'); bg.addColorStop(0.65, '#16a34a'); bg.addColorStop(1, '#14532d');
    c.fillStyle = bg; c.beginPath(); c.ellipse(0, 8, 76, 56, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#bbf7d0'; c.beginPath(); c.ellipse(0, 26, 48, 28, 0, 0, Math.PI * 2); c.fill();
    // Eye sockets
    c.fillStyle = '#16a34a'; c.beginPath(); c.arc(-36, -34, 26, 0, Math.PI * 2); c.arc(36, -34, 26, 0, Math.PI * 2); c.fill();
    expressiveEyes(c, 0, -36, 36, 14, panic ? 'panic' : 'calm');
    c.strokeStyle = '#052e16'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath();
    if (panic) c.ellipse(0, 2, 16, 12, 0, 0, Math.PI * 2);
    else c.arc(0, -10, 30, 0.25, Math.PI - 0.25);
    c.stroke();
    // Cute blush
    c.fillStyle = 'rgba(244,114,182,0.38)'; c.beginPath(); c.ellipse(-42, 0, 13, 7, 0, 0, Math.PI * 2); c.ellipse(42, 0, 13, 7, 0, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  function drawBanana(c, bx, by, rot, sc = 1) {
    c.save(); c.translate(bx, by); c.rotate(rot); c.scale(sc, sc);
    c.fillStyle = '#facc15'; c.strokeStyle = '#a16207'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(-42, 10); c.quadraticCurveTo(0, -48, 48, 8); c.quadraticCurveTo(4, -14, -42, 10); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#fef9c3'; c.beginPath(); c.moveTo(-26, -2); c.quadraticCurveTo(2, -32, 30, -2); c.quadraticCurveTo(2, -18, -26, -2); c.closePath(); c.fill();
    c.fillStyle = '#713f12'; c.fillRect(42, 2, 10, 8);
    c.restore();
  }
  // Ornate terracotta clay jar with shaded curve, ribbed neck, rim & specular highlight
  function drawClayJar(c, cx, cy, rx, ry, rimCol = '#fbbf24') {
    c.save();
    shadow(c, cx, cy + ry * 0.94, rx * 0.95, 24, 0.55);
    const jg = c.createRadialGradient(cx - rx * 0.35, cy - ry * 0.25, 20, cx, cy, rx * 1.35);
    jg.addColorStop(0, '#ea580c'); jg.addColorStop(0.5, '#9a3412'); jg.addColorStop(1, '#3b1206');
    c.fillStyle = jg; c.strokeStyle = '#290d04'; c.lineWidth = 6;
    c.beginPath();
    c.moveTo(cx - rx * 0.52, cy - ry * 0.88);
    c.bezierCurveTo(cx - rx * 1.16, cy - ry * 0.36, cx - rx * 1.14, cy + ry * 0.62, cx - rx * 0.56, cy + ry * 0.92);
    c.lineTo(cx + rx * 0.56, cy + ry * 0.92);
    c.bezierCurveTo(cx + rx * 1.14, cy + ry * 0.62, cx + rx * 1.16, cy - ry * 0.36, cx + rx * 0.52, cy - ry * 0.88);
    c.closePath(); c.fill(); c.stroke();
    // Decorative etched band
    c.strokeStyle = 'rgba(254,240,138,0.45)'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(cx - rx * 0.92, cy - ry * 0.05); c.quadraticCurveTo(cx, cy + ry * 0.14, cx + rx * 0.92, cy - ry * 0.05); c.stroke();
    c.beginPath(); c.moveTo(cx - rx * 0.94, cy + ry * 0.12); c.quadraticCurveTo(cx, cy + ry * 0.3, cx + rx * 0.94, cy + ry * 0.12); c.stroke();
    // Narrow flared jar neck & mouth opening
    c.fillStyle = '#7c2d12';
    c.beginPath(); c.roundRect(cx - rx * 0.54, cy - ry * 1.05, rx * 1.08, ry * 0.24, 24); c.fill(); c.stroke();
    c.fillStyle = '#240b04'; c.strokeStyle = rimCol; c.lineWidth = 5;
    c.beginPath(); c.ellipse(cx, cy - ry * 1.02, rx * 0.52, ry * 0.14, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    // Glossy specular curve
    c.strokeStyle = 'rgba(255,237,213,0.34)'; c.lineWidth = 10; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cx - rx * 0.64, cy - ry * 0.36); c.quadraticCurveTo(cx - rx * 0.78, cy + ry * 0.1, cx - rx * 0.52, cy + ry * 0.58); c.stroke();
    c.restore();
  }

  const D = {
    // 01. Frog in slowly boiling pot (Cinematic stove kitchen)
    frog_pot(c, sc, lt, now, p) {
      sky(c, '#1c120d', sc >= 2 ? '#7c2d12' : '#2a2232', '#0b0706', false, now);
      rays(c, 220, 0, 'rgba(254,215,170,0.08)', 3);
      floor(c, H * 0.78, '#291c16', '#0d0806');
      // Subtle kitchen tiled wall
      c.strokeStyle = 'rgba(255,255,255,0.05)'; c.lineWidth = 3;
      for (let y = 120; y < H * 0.78; y += 110) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
      const heat = sc === 0 ? 0.25 : sc === 1 ? 0.55 : sc === 2 ? 0.98 : sc === 3 ? 1.28 : 0.35;
      // Glowing under-pot burner aura
      orb(c, W / 2, H * 0.78, 32, 'rgba(251,146,60,0.9)', `rgba(239,68,68,${0.3 + heat * 0.35})`, 360 * (0.6 + heat * 0.45));
      for (let i = -4; i <= 4; i++) {
        const fx = W / 2 + i * 48, fh = (38 + Math.sin(now * 10 + i * 1.4) * 18) * heat;
        c.fillStyle = '#f97316'; c.beginPath(); c.moveTo(fx - 20, H * 0.78); c.quadraticCurveTo(fx, H * 0.78 - fh, fx + 20, H * 0.78); c.closePath(); c.fill();
        c.fillStyle = '#fef08a'; c.beginPath(); c.moveTo(fx - 9, H * 0.78); c.quadraticCurveTo(fx, H * 0.78 - fh * 0.6, fx + 9, H * 0.78); c.closePath(); c.fill();
      }
      // Shaded copper/steel pot with curved handles & rim
      const pg = c.createLinearGradient(W / 2 - 220, 0, W / 2 + 220, 0);
      pg.addColorStop(0, '#1e293b'); pg.addColorStop(0.32, '#64748b'); pg.addColorStop(0.7, '#334155'); pg.addColorStop(1, '#0f172a');
      c.fillStyle = pg; c.strokeStyle = '#0b1018'; c.lineWidth = 6;
      c.beginPath(); c.roundRect(W / 2 - 225, H * 0.49, 450, 285, 48); c.fill(); c.stroke();
      // Handles
      c.strokeStyle = '#475569'; c.lineWidth = 18;
      c.beginPath(); c.arc(W / 2 - 228, H * 0.56, 40, Math.PI * 0.5, Math.PI * 1.5); c.stroke();
      c.beginPath(); c.arc(W / 2 + 228, H * 0.56, 40, -Math.PI * 0.5, Math.PI * 0.5); c.stroke();
      // Water surface
      const wg = c.createRadialGradient(W / 2, H * 0.5, 20, W / 2, H * 0.5, 215);
      wg.addColorStop(0, sc >= 2 ? '#fde047' : '#7dd3fc'); wg.addColorStop(1, sc >= 2 ? '#dc2626' : '#0369a1');
      c.fillStyle = wg; c.beginPath(); c.ellipse(W / 2, H * 0.5, 206, 46, 0, 0, Math.PI * 2); c.fill();
      // Rising steam bubbles
      BUBS.forEach(b => {
        const tt = (now * (0.35 + heat * 0.65) + b.off) % 1;
        c.fillStyle = `rgba(255,255,255,${0.48 - tt * 0.44})`;
        c.beginPath(); c.arc(W / 2 + b.x * 0.85, H * 0.5 - tt * 260 * heat, b.r * (0.4 + heat * 0.6), 0, Math.PI * 2); c.fill();
      });
      if (sc <= 3) drawFrog(c, W / 2, H * 0.46, 1.12, sc >= 2, now);
      else drawFrog(c, W / 2 + 245 * (sc === 4 ? p : 1), H * 0.42 - Math.sin(p * Math.PI) * 155 + (sc === 5 ? 210 : 0), 1.05, false, now);
      vig(c, 0.35);
    },

    // 02. Crabs in a bucket (Coastal wooden bucket)
    crab_bucket(c, sc, lt, now, p) {
      sky(c, '#09233d', '#0c4a6e', '#bae6fd', false, now);
      orb(c, 810, 320, 90, '#fffbeb', 'rgba(251,191,36,0.45)', 330);
      clouds(c, 380, 'rgba(255,255,255,0.22)', now, 18);
      floor(c, H * 0.78, '#b08968', '#5c3a1e');
      shadow(c, W / 2, H * 0.8, 250, 26, 0.48);
      // Tapered wooden slat bucket with iron hoops
      const bg = c.createLinearGradient(260, 0, 820, 0);
      bg.addColorStop(0, '#451a03'); bg.addColorStop(0.35, '#92400e'); bg.addColorStop(0.75, '#78350f'); bg.addColorStop(1, '#291003');
      c.fillStyle = bg; c.strokeStyle = '#1c0b02'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(255, H * 0.42); c.lineTo(825, H * 0.42); c.lineTo(750, H * 0.79); c.lineTo(330, H * 0.79); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#334155'; c.fillRect(272, H * 0.52, 536, 22); c.fillRect(298, H * 0.67, 484, 22);
      c.fillStyle = '#1c0b02'; c.beginPath(); c.ellipse(W / 2, H * 0.42, 285, 36, 0, 0, Math.PI * 2); c.fill();

      const drawCrab = (cx, cy, col1, col2, scC, reach) => {
        c.save(); c.translate(cx, cy); c.scale(scC, scC);
        // 3 pairs of articulated legs
        c.strokeStyle = col2; c.lineWidth = 11; c.lineCap = 'round';
        for (let i = -1; i <= 1; i++) {
          c.beginPath(); c.moveTo(-42, i * 10); c.lineTo(-78, i * 16 + 18); c.lineTo(-92, i * 20 + 44); c.stroke();
          c.beginPath(); c.moveTo(42, i * 10); c.lineTo(78, i * 16 + 18); c.lineTo(92, i * 20 + 44); c.stroke();
        }
        // Big pincer claws
        c.strokeStyle = col1; c.lineWidth = 16;
        c.beginPath(); c.moveTo(-48, -8); c.lineTo(-88, reach ? -84 : -34); c.moveTo(48, -8); c.lineTo(88, reach ? -84 : -34); c.stroke();
        c.fillStyle = col1;
        c.beginPath(); c.arc(-92, reach ? -96 : -44, 22, 0.4, Math.PI * 1.9); c.fill();
        c.beginPath(); c.arc(92, reach ? -96 : -44, 22, -Math.PI * 0.9, Math.PI * 0.6); c.fill();
        // Shaded shell
        const sg = c.createRadialGradient(-16, -14, 8, 0, 0, 62);
        sg.addColorStop(0, col1); sg.addColorStop(1, col2);
        c.fillStyle = sg; c.beginPath(); c.ellipse(0, 0, 58, 40, 0, 0, Math.PI * 2); c.fill();
        expressiveEyes(c, 0, -28, 22, 9, false);
        c.restore();
      };
      const topY = sc === 0 ? H * 0.62
                 : sc === 1 ? H * 0.56 - p * 85
                 : sc === 2 ? H * 0.48 + p * 120
                 : sc === 3 ? H * 0.58 - p * 90
                 : H * 0.44 - p * 110;
      const topX = sc === 4 ? W / 2 + p * 260 : W / 2;
      drawCrab(topX, topY + (sc === 2 ? Math.sin(now * 8) * 14 : 0), '#fb923c', '#c2410c', 1.18, sc >= 4);
      if (sc <= 3) {
        drawCrab(W / 2 - 48, H * 0.63 - (sc === 2 ? p * 35 : 0), '#f87171', '#991b1b', 1.0, true);
        drawCrab(W / 2 + 86, H * 0.69 - (sc === 2 ? p * 25 : 0), '#ef4444', '#7f1d1d', 0.9, true);
      }
      motes(c, now, 'rgba(255,255,255,0.28)'); vig(c, 0.3);
    },

    // 03. Elephant & tiny wooden peg (Savanna sunset)
    elephant_rope(c, sc, lt, now, p) {
      sky(c, sc >= 4 ? '#1e2959' : '#2e1e36', sc >= 4 ? '#d97742' : '#8a5242', '#fef08a', false, now);
      orb(c, 790, sc >= 4 ? 380 : 340, 108, '#fffbeb', 'rgba(251,191,36,0.48)', 380);
      ridge(c, H * 0.68, [40, 120, 75, 190, 110, 150, 60], '#4a2824');
      floor(c, H * 0.72, '#6b3e24', '#24120a');
      // Peg + contact shadow
      const px = sc >= 4 ? 175 : 230, py = H * 0.74;
      shadow(c, px, py + 8, 36, 10, 0.4);
      c.fillStyle = '#78350f'; c.strokeStyle = '#3b1806'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(px - 16, py - 92); c.lineTo(px + 16, py - 92); c.lineTo(px + 20, py + 8); c.lineTo(px - 20, py + 8); c.closePath(); c.fill(); c.stroke();
      // Rope snaps & curls apart in sc 4!
      if (sc <= 3) {
        const pull = sc === 3 ? Math.sin(now * 16) * 6 : 0;
        c.strokeStyle = '#e7d5b8'; c.lineWidth = 8;
        c.beginPath(); c.moveTo(px + 12, py - 58); c.quadraticCurveTo(395, sc === 3 ? py - 54 + pull : py - 14, 520 + (sc === 3 ? p * 28 : 0), py - (sc === 3 ? 28 : 14)); c.stroke();
      } else {
        c.strokeStyle = '#e7d5b8'; c.lineWidth = 7;
        c.beginPath(); c.moveTo(px + 12, py - 58); c.quadraticCurveTo(px + 75, py - 24, px + 115, py + 4); c.stroke();
      }
      // Sculpted layered Elephant (smaller baby memory flash in sc 2!)
      const eScale = sc === 2 ? 0.56 : 1.0;
      const ex = sc >= 4 ? 640 + p * 180 : sc === 3 ? 620 + p * 28 : 620;
      shadow(c, ex, H * 0.75, 210 * eScale, 26 * eScale, 0.48);
      c.save(); c.translate(ex, H * 0.73); c.scale(eScale, eScale);
      // Tail
      c.strokeStyle = '#475569'; c.lineWidth = 10; c.beginPath(); c.moveTo(-175, -145); c.quadraticCurveTo(-225, -90, -210, -40); c.stroke();
      // Back legs
      c.fillStyle = '#334155'; c.beginPath(); c.roundRect(-140, -82, 54, 96, 18); c.roundRect(52, -82, 54, 96, 18); c.fill();
      // Body shaded
      const eg = c.createRadialGradient(-20, -180, 30, 0, -145, 210);
      eg.addColorStop(0, '#94a3b8'); eg.addColorStop(0.55, '#475569'); eg.addColorStop(1, '#1e293b');
      c.fillStyle = eg; c.beginPath(); c.ellipse(0, -152, 182, 132, 0, 0, Math.PI * 2); c.fill();
      // Front legs
      c.fillStyle = '#475569'; c.beginPath(); c.roundRect(-105, -72, 56, 92, 18); c.roundRect(88, -72, 56, 92, 18); c.fill();
      // Head, giant fan ear, ivory tusk, curving trunk
      c.fillStyle = eg; c.beginPath(); c.arc(140, -192, 92, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#64748b'; c.beginPath(); c.ellipse(66, -200, 62, 92, -0.18, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#cbd5e1'; c.beginPath(); c.ellipse(68, -200, 42, 68, -0.18, 0, Math.PI * 2); c.fill();
      // Trunk
      c.strokeStyle = '#475569'; c.lineWidth = 42; c.lineCap = 'round';
      const ty = sc >= 4 ? -335 - Math.sin(now * 3.2) * 26 : -54;
      c.beginPath(); c.moveTo(204, -162); c.quadraticCurveTo(268, sc >= 4 ? -260 : -108, 224, ty); c.stroke();
      // Curved ivory tusk
      c.fillStyle = '#fffbeb'; c.beginPath(); c.moveTo(174, -142); c.quadraticCurveTo(248, -110, 266, -152); c.quadraticCurveTo(222, -138, 182, -124); c.closePath(); c.fill();
      expressiveEyes(c, 168, -208, 0, 9, false);
      c.restore();
      motes(c, now); vig(c, 0.3);
    },

    // 04. === HERO UPGRADE: ADORABLE CINEMATIC MONKEY & TERRACOTTA BANANA JAR ===
    monkey_fist(c, sc, lt, now, p) {
      // Sunlit tropical jungle canopy with layered depth + volumetric god-rays!
      sky(c, '#0a261c', '#184e35', '#d9e3a8', false, now);
      rays(c, 280, -40, 'rgba(254,249,195,0.16)', 5);
      // Distant blurred tree trunks
      c.fillStyle = 'rgba(8,28,20,0.55)';
      [70, 210, 760, 940].forEach((tx, i) => c.fillRect(tx, 0, 62 + (i % 2) * 22, H * 0.78));
      // Lush hanging canopy leaves at top
      c.fillStyle = '#0f3d28';
      for (let i = 0; i < 8; i++) {
        c.beginPath(); c.arc(i * 165, 65 + (i % 2) * 38, 140, 0, Math.PI * 2); c.fill();
      }
      // Swaying jungle vines
      c.strokeStyle = '#15803d'; c.lineWidth = 10; c.lineCap = 'round';
      [150, 910].forEach((vx, idx) => {
        c.beginPath(); c.moveTo(vx, 0);
        c.quadraticCurveTo(vx + Math.sin(now * 1.4 + idx) * 26, 360, vx + Math.sin(now * 1.8 + idx) * 40, 680); c.stroke();
      });
      // Sunlit mossy forest floor
      floor(c, H * 0.77, '#3f5a2a', '#14210c');
      // Ground grass tufts
      c.fillStyle = '#22c55e';
      for (let gx = 40; gx < W; gx += 140) {
        c.beginPath(); c.moveTo(gx, H * 0.78); c.quadraticCurveTo(gx + 14, H * 0.72, gx + 32, H * 0.78); c.fill();
      }

      // === Detailed Shaded Terracotta Jar (center-right) ===
      const jarX = 560, jarY = H * 0.68;
      // Glowing golden bananas peeking inside!
      drawBanana(c, jarX - 24, jarY - 125, -0.35, 0.92);
      drawBanana(c, jarX + 26, jarY - 120, 0.42, 0.88);
      drawClayJar(c, jarX, jarY, 178, 152, '#fde047');

      // === Adorable Fully-Illustrated Monkey! ===
      const trapped = sc === 2 || sc === 3;
      const pull = trapped ? Math.sin(now * 9.5) * 14 : 0;
      const mx = sc === 0 ? 255 : sc >= 4 ? 300 - p * 40 : 345;
      const my = sc >= 4 ? H * 0.56 - Math.abs(Math.sin(now * 4)) * 34 : H * 0.56 - pull;

      c.save(); c.translate(mx, my);
      // Contact shadow when perched beside jar
      if (sc <= 3) shadow(c, -20, 320, 120, 22, 0.42);
      // Long curling playful tail behind
      c.strokeStyle = '#6b3e21'; c.lineWidth = 22; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-75, 130);
      c.bezierCurveTo(-195, 165, -245, 52 + Math.sin(now * 3) * 18, -192, -32);
      c.bezierCurveTo(-162, -74, -124, -42, -138, -10);
      c.stroke();

      // Back bent leg & cute peach foot
      c.fillStyle = '#5c3318'; c.beginPath(); c.ellipse(-34, 152, 42, 54, 0.35, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f2cfa9'; c.beginPath(); c.ellipse(-52, 206, 36, 18, -0.1, 0, Math.PI * 2); c.fill();

      // Plump shaded monkey torso + warm cream belly patch
      const mg = c.createRadialGradient(-20, 42, 16, 0, 82, 118);
      mg.addColorStop(0, '#9a5b2f'); mg.addColorStop(0.6, '#6e3d1d'); mg.addColorStop(1, '#3b1d0b');
      c.fillStyle = mg; c.beginPath(); c.ellipse(0, 86, 78, 96, 0.16, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f0cba6'; c.beginPath(); c.ellipse(24, 96, 42, 62, 0.16, 0, Math.PI * 2); c.fill();

      // Front bent knee & foot
      c.fillStyle = '#6e3d1d'; c.beginPath(); c.ellipse(22, 162, 42, 52, -0.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f2cfa9'; c.beginPath(); c.ellipse(38, 214, 38, 18, 0.08, 0, Math.PI * 2); c.fill();

      // Back left arm (expressively raised when panicked or cheering!)
      c.strokeStyle = '#5c3318'; c.lineWidth = 30; c.lineCap = 'round';
      if (sc >= 4) {
        c.beginPath(); c.moveTo(-42, 24); c.lineTo(-104, -52); c.lineTo(-82, -134); c.stroke();
        c.fillStyle = '#f2cfa9'; c.beginPath(); c.arc(-80, -142, 20, 0, Math.PI * 2); c.fill();
      } else {
        c.beginPath(); c.moveTo(-44, 32); c.lineTo(-104, 18); c.lineTo(-96, -34); c.stroke();
        c.fillStyle = '#f2cfa9'; c.beginPath(); c.arc(-96, -42, 18, 0, Math.PI * 2); c.fill();
      }

      // === Adorable Detailed Monkey Head ===
      c.save(); c.translate(16, -42); c.rotate(trapped ? 0.18 : -0.06);
      // Big round ears with peach inner cups
      c.fillStyle = '#6e3d1d';
      c.beginPath(); c.arc(-88, -14, 36, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(88, -14, 36, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f2cfa9';
      c.beginPath(); c.arc(-88, -14, 21, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(88, -14, 21, 0, Math.PI * 2); c.fill();
      // Main rounded fur skull + tuft on top!
      c.fillStyle = mg;
      c.beginPath(); c.ellipse(0, -12, 86, 76, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(-18, -82); c.quadraticCurveTo(0, -122, 22, -82); c.closePath(); c.fill();
      // Classic heart-shaped cream face mask!
      c.fillStyle = '#f5d7b5';
      c.beginPath(); c.arc(-28, -20, 38, 0, Math.PI * 2); c.arc(28, -20, 38, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(0, 22, 62, 44, 0, 0, Math.PI * 2); c.fill();
      // Big expressive glossy eyes
      expressiveEyes(c, 0, -22, 28, 16, trapped ? 'panic' : 'calm');
      // Cute nostrils
      c.fillStyle = '#5c3318';
      c.beginPath(); c.ellipse(-9, 6, 5, 4, -0.3, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(9, 6, 5, 4, 0.3, 0, Math.PI * 2); c.fill();
      // Expressive mouth (worried O when trapped, happy wide grin when free!)
      if (trapped) {
        c.fillStyle = '#451a03'; c.beginPath(); c.ellipse(0, 30, 18, 22, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#f87171'; c.beginPath(); c.ellipse(0, 42, 11, 7, 0, 0, Math.PI * 2); c.fill();
      } else {
        c.strokeStyle = '#451a03'; c.lineWidth = 6; c.lineCap = 'round';
        c.beginPath(); c.arc(0, 16, 30, 0.25, Math.PI - 0.25); c.stroke();
      }
      c.restore();

      // Right arm: sc 0 = curious reach toward jar; sc 1 = slides into jar; sc 2-3 = trapped fist; sc 4 = free!
      c.strokeStyle = '#6e3d1d'; c.lineWidth = 32; c.lineCap = 'round'; c.lineJoin = 'round';
      if (sc === 0) {
        c.beginPath(); c.moveTo(46, 32); c.lineTo(145, -10); c.lineTo(205, -35); c.stroke();
        c.fillStyle = '#f2cfa9'; c.beginPath(); c.arc(212, -38, 21, 0, Math.PI * 2); c.fill();
      } else if (sc === 1) {
        const reachY = -45 + Math.min(1, p * 1.2) * 127;
        c.beginPath(); c.moveTo(46, 32); c.lineTo(175, -18); c.lineTo(212, reachY); c.stroke();
        if (reachY < 20) { c.fillStyle = '#f2cfa9'; c.beginPath(); c.arc(212, reachY, 21, 0, Math.PI * 2); c.fill(); }
      } else if (trapped) {
        c.beginPath(); c.moveTo(46, 32); c.lineTo(175, -18); c.lineTo(212, 82); c.stroke();
      } else {
        // Celebrating free open hand!
        c.beginPath(); c.moveTo(46, 32); c.lineTo(126, -42); c.lineTo(148, -124); c.stroke();
        c.fillStyle = '#f2cfa9'; c.beginPath(); c.arc(150, -134, 23, 0, Math.PI * 2); c.fill();
      }
      // Small sweat droplets when struggling
      if (trapped) {
        const dy = (now * 44) % 24;
        c.fillStyle = 'rgba(186,230,253,0.9)'; c.beginPath(); c.arc(92, -62 + dy, 6, 0, Math.PI * 2); c.fill();
      }
      c.restore();

      // Free floating bananas glow above jar in sc 4-5!
      if (sc >= 4) {
        orb(c, jarX, H * 0.42, 26, '#fef08a', 'rgba(251,191,36,0.42)', 220);
        drawBanana(c, jarX - 38, H * 0.43 + Math.sin(now * 3) * 10, -0.3, 1.15);
        drawBanana(c, jarX + 42, H * 0.42 + Math.cos(now * 3) * 10, 0.35, 1.15);
      }
      motes(c, now, 'rgba(254,240,138,0.52)');
      vig(c, 0.3);
    },

    // 05. Moth & Candle Flame
    moth_flame(c, sc, lt, now) {
      sky(c, '#04060d', '#160d1e', '#08050b', true, now);
      if (sc >= 4) orb(c, 815, 290, 62, '#f8fafc', 'rgba(186,230,253,0.38)', 280);
      floor(c, H * 0.8, '#1a1110', '#070404');
      const fx = W / 2, fy = H * 0.59;
      orb(c, fx, fy - 52, 34, '#fef08a', 'rgba(249,115,22,0.58)', 440);
      // Shaded wax pillar candle + brass holder
      const cg = c.createLinearGradient(fx - 52, 0, fx + 52, 0);
      cg.addColorStop(0, '#cbd5e1'); cg.addColorStop(0.5, '#fffbeb'); cg.addColorStop(1, '#94a3b8');
      c.fillStyle = cg; c.beginPath(); c.roundRect(fx - 50, fy, 100, 320, 14); c.fill();
      c.fillStyle = '#d97706'; c.beginPath(); c.ellipse(fx, H * 0.8, 128, 26, 0, 0, Math.PI * 2); c.fill();
      // Flickering flame
      const wt = Math.sin(now * 9) * 10;
      c.fillStyle = '#f97316'; c.beginPath(); c.moveTo(fx - 30, fy); c.quadraticCurveTo(fx - 26, fy - 80, fx + wt, fy - 155); c.quadraticCurveTo(fx + 26, fy - 80, fx + 30, fy); c.closePath(); c.fill();
      c.fillStyle = '#fef08a'; c.beginPath(); c.moveTo(fx - 15, fy); c.quadraticCurveTo(fx - 12, fy - 48, fx + wt * 0.5, fy - 96); c.quadraticCurveTo(fx + 12, fy - 48, fx + 15, fy); c.closePath(); c.fill();
      // Detailed patterned moth
      const ang = now * (sc >= 4 ? 1.4 : 4.1), rad = sc <= 1 ? 260 : sc === 2 ? 150 : sc === 3 ? 115 : 320;
      const mx = sc >= 4 ? 805 : fx + Math.cos(ang) * rad, my = sc >= 4 ? 355 + Math.sin(now * 3) * 20 : fy - 45 + Math.sin(ang * 2) * 85;
      c.save(); c.translate(mx, my); c.rotate(Math.sin(now * 8) * 0.22);
      const fl = 0.65 + Math.abs(Math.sin(now * 16)) * 0.35;
      c.fillStyle = '#e2e8f0';
      c.beginPath(); c.ellipse(-38 * fl, -8, 42 * fl, 24, -0.35, 0, Math.PI * 2); c.ellipse(38 * fl, -8, 42 * fl, 24, 0.35, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fbbf24'; c.beginPath(); c.arc(-38 * fl, -8, 9, 0, Math.PI * 2); c.arc(38 * fl, -8, 9, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#334155'; c.beginPath(); c.ellipse(0, 4, 12, 26, 0, 0, Math.PI * 2); c.fill();
      c.restore(); motes(c, now, 'rgba(253,224,71,0.4)'); vig(c, 0.42);
    },

    // 06. === FULL SENTENCE-BY-SENTENCE CUTAWAY: CAMEL & TENT ===
    camel_tent(c, sc, lt, now, p) {
      // Cold starry desert night sky
      sky(c, '#06091e', '#1a1b3d', '#3e2744', true, now);
      orb(c, 845, 250, 56, '#f8fafc', 'rgba(186,230,253,0.28)', 250);
      // Cold blowing wind streaks outside!
      c.strokeStyle = 'rgba(186,230,253,0.26)'; c.lineWidth = 3;
      for (let i = 0; i < 9; i++) {
        const wx = ((W - now * 260 + i * 190) % (W + 240)) - 120;
        const wy = 420 + (i % 4) * 165;
        c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + 95, wy + Math.sin(now * 2 + i) * 8); c.stroke();
      }
      ridge(c, H * 0.72, [30, 140, 80, 210, 130, 180, 70], '#241a2c');
      floor(c, H * 0.74, '#6b4226', '#1c1008');

      // Cutaway Cozy Warm Tent (left/center) so viewer CLEARLY SEES INSIDE!
      const tL = 95, tR = 665, tTop = H * 0.36, tBase = H * 0.75;
      // Warm interior glow
      const ig = c.createRadialGradient(340, H * 0.62, 24, 340, H * 0.6, 310);
      ig.addColorStop(0, 'rgba(253,224,71,0.58)'); ig.addColorStop(0.6, 'rgba(217,119,6,0.28)'); ig.addColorStop(1, 'rgba(20,10,8,0.65)');
      c.fillStyle = ig;
      c.beginPath(); c.moveTo(tL, tBase); c.lineTo(380, tTop); c.lineTo(tR, tBase); c.closePath(); c.fill();
      // Hanging tent lantern inside
      c.strokeStyle = '#78350f'; c.lineWidth = 5; c.beginPath(); c.moveTo(380, tTop + 12); c.lineTo(380, tTop + 110); c.stroke();
      orb(c, 380, tTop + 125, 14, '#fef08a', 'rgba(251,191,36,0.55)', 120);

      // Smooth beat-matched positions for MAN & CAMEL!
      const lerp = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
      const shiver = (sc >= 3) ? Math.sin(now * 26) * 4 : 0;

      // Camel X & posture per sentence:
      // sc0: outside shivering, ONLY nose poking into door (x=905)
      // sc1: head & neck slide INSIDE doorway (x=765)
      // sc2: head + neck + front legs push DEEP inside (x=590)
      // sc3: camel pushes FULLY inside & drops down lying comfy! (x=420)
      // sc4: camel curled/sitting smugly warm asleep inside (x=395)
      const camX = sc === 0 ? lerp(925, 895, p)
                 : sc === 1 ? lerp(895, 755, p)
                 : sc === 2 ? lerp(755, 560, p)
                 : sc === 3 ? lerp(560, 415, p)
                 : 395;
      const lying = sc >= 3 ? (sc === 3 ? lerp(0, 1, p) : 1) : 0;

      // Man X & posture per sentence:
      // sc0: sitting warm inside tent (x=295)
      // sc1: scooting slightly left, welcoming nod (x=255)
      // sc2: squeezed tight against left wall (x=185)
      // sc3: shoved right OUTSIDE doorway into cold night! (x=820)
      // sc4: shivering miserably outside staring at warm tent! (x=845)
      const manX = sc === 0 ? 295
                 : sc === 1 ? lerp(295, 255, p)
                 : sc === 2 ? lerp(255, 185, p)
                 : sc === 3 ? lerp(710, 825, p)
                 : 845;
      const manOut = sc >= 3;

      // === Draw Man (inside sc0-2, pushed OUTSIDE shivering sc3-4!) ===
      c.save(); c.translate(manX + shiver, tBase - 2);
      if (manOut) {
        // Standing shivering outside wrapped in blue/gold shawl
        c.fillStyle = '#334155'; c.beginPath(); c.roundRect(-24, -124, 48, 86, 16); c.fill();
        c.fillStyle = '#1e293b'; c.fillRect(-18, -42, 14, 42); c.fillRect(4, -42, 14, 42);
        c.fillStyle = '#7c4d3a'; c.beginPath(); c.arc(0, -148, 24, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#e2e8f0'; c.beginPath(); c.ellipse(0, -162, 26, 14, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#93c5fd'; c.lineWidth = 14; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-22, -92); c.lineTo(22, -84); c.moveTo(22, -92); c.lineTo(-22, -84); c.stroke(); // hugging self cold!
      } else {
        // Seated cozy cross-legged inside warm tent
        c.fillStyle = '#92400e'; c.beginPath(); c.ellipse(0, -24, 46, 22, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#f59e0b'; c.beginPath(); c.roundRect(-26, -108, 52, 86, 16); c.fill();
        c.fillStyle = '#7c4d3a'; c.beginPath(); c.arc(0, -132, 24, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#e2e8f0'; c.beginPath(); c.ellipse(0, -146, 26, 14, 0, 0, Math.PI * 2); c.fill();
        // Welcoming hand wave in sc1, squeezed shock hands in sc2
        if (sc === 1) {
          c.strokeStyle = '#7c4d3a'; c.lineWidth = 12; c.lineCap = 'round';
          c.beginPath(); c.moveTo(22, -86); c.lineTo(58, -96); c.stroke();
        }
      }
      c.restore();

      // === Draw Camel (smoothly moves from nose-in -> head -> legs -> lying comfy inside!) ===
      c.save(); c.translate(camX, tBase - 2 + lying * 58);
      // Tufted tail
      c.strokeStyle = '#8d5b2c'; c.lineWidth = 10; c.beginPath(); c.moveTo(155, -148); c.quadraticCurveTo(205, -108, 192, -58); c.stroke();
      c.fillStyle = '#5c3a1e'; c.beginPath(); c.ellipse(190, -50, 10, 18, 0.2, 0, Math.PI * 2); c.fill();
      // Legs tuck up when lying down inside!
      const legY = -108;
      const drawLeg = (lx, col) => {
        c.strokeStyle = col; c.lineWidth = 24; c.lineCap = 'round'; c.lineJoin = 'round';
        if (lying > 0.5) {
          c.beginPath(); c.moveTo(lx, -78); c.lineTo(lx - 42, -56); c.lineTo(lx + 18, -56); c.stroke();
        } else {
          c.beginPath(); c.moveTo(lx, legY); c.lineTo(lx - 10, -52); c.lineTo(lx + 2, -6); c.stroke();
          c.fillStyle = '#452814'; c.beginPath(); c.ellipse(lx + 2, -2, 18, 9, 0, 0, Math.PI * 2); c.fill();
        }
      };
      drawLeg(-44, '#8d5b2c'); drawLeg(124, '#8d5b2c');
      // Camel body + cozy hump
      const cg = c.createRadialGradient(20, -170, 20, 42, -155, 175);
      cg.addColorStop(0, '#d49a6a'); cg.addColorStop(1, '#8d5b2c');
      c.fillStyle = cg; c.beginPath(); c.ellipse(42, -142, 140, 86, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(38, -214, 72, 62, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#6b4220'; c.beginPath(); c.ellipse(38, -264, 34, 14, 0, 0, Math.PI * 2); c.fill();
      drawLeg(-18, '#b87d48'); drawLeg(92, '#b87d48');
      // Sweeping S-curved neck (stretches INTO doorway in sc0-1!)
      const neckReach = sc === 0 ? -250 : sc === 1 ? -235 : -206;
      const neckY = sc >= 4 ? -198 : -248;
      c.strokeStyle = '#c48f54'; c.lineWidth = 44; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-62, -148); c.bezierCurveTo(-118, -112, -154, -222, neckReach, neckY); c.stroke();
      // Camel head + muzzle + ears + sleeping Zz when cozy inside!
      c.save(); c.translate(neckReach - 22, neckY - 4); c.rotate(sc >= 4 ? -0.18 : -0.06);
      c.fillStyle = '#c48f54'; c.beginPath(); c.ellipse(0, 0, 44, 25, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(-40, 10, 26, 15, 0.1, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#8d5b2c'; c.beginPath(); c.ellipse(24, -25, 9, 15, 0.3, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#452814'; c.beginPath(); c.ellipse(-54, 8, 6, 4, -0.2, 0, Math.PI * 2); c.fill();
      if (sc >= 4) {
        c.strokeStyle = '#29150b'; c.lineWidth = 4; c.beginPath(); c.arc(-4, -6, 8, 0.2, Math.PI - 0.2); c.stroke(); // sleeping peacefully!
      } else {
        c.fillStyle = '#0f172a'; c.beginPath(); c.arc(-4, -8, 6, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(-6, -10, 2, 0, Math.PI * 2); c.fill();
      }
      c.restore();
      if (sc >= 4) {
        c.fillStyle = '#fde68a'; c.font = '800 34px "Segoe UI",sans-serif';
        c.fillText('zZ', neckReach - 56, neckY - 62 - ((now * 26) % 28));
      }
      c.restore();

      // Tent outline roof poles drawn over foreground edge so cutaway feels authentic!
      c.strokeStyle = '#d6c7b2'; c.lineWidth = 14; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(tL, tBase); c.lineTo(380, tTop); c.lineTo(tR, tBase); c.stroke();
      c.strokeStyle = '#9a3412'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(tL + 22, tBase); c.lineTo(380, tTop + 26); c.lineTo(tR - 22, tBase); c.stroke();
      // Subtle step label indicator right above doorway in sc0-1? No text clutter — pure visual!
      vig(c, 0.3);
    },

    // 07. Sponge soaking mud vs clear water
    sponge_mud(c, sc, lt, now) {
      const muddy = sc <= 2;
      sky(c, muddy ? '#1c1512' : '#082f49', muddy ? '#443226' : '#0284c7', muddy ? '#0c0907' : '#bae6fd', false, now);
      floor(c, H * 0.78, '#1e293b', '#05080f');
      // Basin bowl
      c.fillStyle = '#334155'; c.beginPath(); c.ellipse(W / 2, H * 0.76, 290, 62, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = muddy ? '#5c3a1e' : '#38bdf8'; c.beginPath(); c.ellipse(W / 2, H * 0.74, 260, 44, 0, 0, Math.PI * 2); c.fill();
      // Shaded porous sponge squeezing droplets
      const sq = Math.sin(now * 4) * 0.14;
      c.save(); c.translate(W / 2, H * 0.44); c.scale(1 + sq, 1 - sq);
      const sg = c.createRadialGradient(-40, -30, 14, 0, 0, 190);
      if (muddy) { sg.addColorStop(0, '#a8a29e'); sg.addColorStop(1, '#44403c'); }
      else { sg.addColorStop(0, '#fef08a'); sg.addColorStop(1, '#ca8a04'); }
      c.fillStyle = sg; c.strokeStyle = muddy ? '#292524' : '#854d0e'; c.lineWidth = 8;
      c.beginPath(); c.roundRect(-150, -104, 300, 208, 42); c.fill(); c.stroke();
      c.fillStyle = muddy ? '#292524' : '#a16207';
      [[-76, -42, 22], [54, -30, 28], [-18, 46, 24], [86, 52, 18], [-90, 32, 14]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); });
      c.restore();
      for (let i = -2; i <= 2; i++) {
        const dy = ((now * 260 + i * 80) % 245);
        c.fillStyle = muddy ? '#78350f' : '#38bdf8';
        c.beginPath(); c.arc(W / 2 + i * 50, H * 0.54 + dy, 12, 0, Math.PI * 2); c.fill();
      }
      vig(c, 0.3);
    },

    // 08. Rust eating iron sword
    rust_iron(c, sc, lt, now) {
      sky(c, '#0f172a', '#1e293b', '#05080f', false, now);
      rays(c, W / 2, 0, 'rgba(186,230,253,0.08)', 3);
      floor(c, H * 0.8, '#0b0e14', '#020408');
      c.save(); c.translate(W / 2, H * 0.52);
      const rg = c.createLinearGradient(-74, 0, 74, 0);
      if (sc <= 2) { rg.addColorStop(0, '#451a03'); rg.addColorStop(0.5, '#c2410c'); rg.addColorStop(1, '#291003'); }
      else { rg.addColorStop(0, '#64748b'); rg.addColorStop(0.5, '#ffffff'); rg.addColorStop(1, '#475569'); }
      c.fillStyle = rg; c.beginPath(); c.moveTo(0, -350); c.lineTo(72, -175); c.lineTo(72, 165); c.lineTo(-72, 165); c.lineTo(-72, -175); c.closePath(); c.fill();
      c.fillStyle = '#d97706'; c.beginPath(); c.roundRect(-125, 160, 250, 34, 14); c.fill();
      c.fillStyle = '#5c3116'; c.beginPath(); c.roundRect(-30, 194, 60, 145, 16); c.fill();
      if (sc >= 2 && sc <= 3) {
        c.fillStyle = '#ea580c';
        for (let i = 0; i < 18; i++) { c.beginPath(); c.arc(Math.sin(i * 4.2) * 58, -170 + ((now * 95 + i * 48) % 310), 10, 0, Math.PI * 2); c.fill(); }
      }
      if (sc >= 4) orb(c, 0, -150, 24, '#fff', 'rgba(56,189,248,0.52)', 260);
      c.restore(); vig(c, 0.35);
    },

    // 09. Inflated balloon & tiny needle
    balloon_pin(c, sc, lt, now, p) {
      sky(c, '#1e1b4b', '#4c1d95', '#0f172a', true, now);
      const bx = W / 2, by = H * 0.48 + Math.sin(now * 2) * 14;
      if (sc <= 2) {
        const size = 152 + sc * 28;
        const bg = c.createRadialGradient(bx - size * 0.3, by - size * 0.35, 16, bx, by, size * 1.15);
        bg.addColorStop(0, '#fca5a5'); bg.addColorStop(0.5, '#ef4444'); bg.addColorStop(1, '#7f1d1d');
        c.fillStyle = bg; c.beginPath(); c.ellipse(bx, by, size * 0.85, size, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#cbd5e1'; c.lineWidth = 4; c.beginPath(); c.moveTo(bx, by + size); c.quadraticCurveTo(bx + 24, by + size + 120, bx - 12, H * 0.86); c.stroke();
        const nx = sc === 0 ? 870 : sc === 1 ? 765 : 695;
        c.strokeStyle = '#f8fafc'; c.lineWidth = 10; c.beginPath(); c.moveTo(nx, by); c.lineTo(nx + 145, by - 44); c.stroke();
        c.fillStyle = '#facc15'; c.beginPath(); c.arc(nx + 145, by - 44, 18, 0, Math.PI * 2); c.fill();
      } else {
        orb(c, bx, by, sc >= 4 ? 78 : 42, '#fde047', 'rgba(251,191,36,0.52)', 320);
        for (let i = 0; i < 24; i++) {
          const a = i * 0.26, d = 60 + p * 270;
          c.fillStyle = i % 2 === 0 ? '#f87171' : '#fde047';
          c.beginPath(); c.arc(bx + Math.cos(a) * d, by + Math.sin(a) * d, 9, 0, Math.PI * 2); c.fill();
        }
      }
      vig(c, 0.35);
    },

    // 10. Armored Scorpion on Frog crossing river (hero creature detail!)
    scorpion_frog(c, sc, lt, now, p) {
      sky(c, '#0e1b33', '#274469', '#94a3b8', false, now);
      orb(c, 810, 320, 66, '#fffbeb', 'rgba(226,232,240,0.3)', 260);
      const rv = c.createLinearGradient(0, H * 0.56, 0, H);
      rv.addColorStop(0, '#0284c7'); rv.addColorStop(1, '#082f49');
      c.fillStyle = rv; c.fillRect(0, H * 0.56, W, H * 0.45);
      // Riverbank shore on the left
      c.fillStyle = '#3f2e1d'; c.beginPath(); c.moveTo(0, H * 0.55); c.quadraticCurveTo(360, H * 0.58, 320, H); c.lineTo(0, H); c.closePath(); c.fill();
      c.fillStyle = '#365314'; c.fillRect(0, H * 0.54, 300, 22);

      // Scene 0: On riverbank talking; Scene 1: Hops onto back & swims; Scene 2+: Mid-river sting!
      let fx, fy, sx, sy;
      if (sc === 0) {
        fx = 275; fy = H * 0.59;
        sx = 140; sy = H * 0.57;
      } else if (sc === 1) {
        const hop = Math.min(1, p * 1.8);
        fx = 275 + Math.max(0, p - 0.35) * 320;
        fy = H * 0.62 + Math.sin(now * 3) * 8;
        sx = 140 * (1 - hop) + (fx - 10) * hop;
        sy = (H * 0.57) * (1 - hop) + (fy - 76) * hop - Math.sin(hop * Math.PI) * 70;
      } else {
        fx = 480 + (sc === 2 ? p * 140 : 140);
        fy = H * 0.64 + Math.sin(now * 3) * 10;
        sx = fx - 10; sy = fy - 76;
      }
      if (sc >= 1) {
        c.strokeStyle = 'rgba(255,255,255,0.42)'; c.lineWidth = 4;
        c.beginPath(); c.ellipse(fx, fy + 56, 114, 22, 0, 0, Math.PI * 2); c.stroke();
      }
      drawFrog(c, fx, fy, 1.12, sc >= 2, now);
      // Detailed segmented armored Scorpion!
      c.save(); c.translate(sx, sy);
      // 4 pairs of jointed legs
      c.strokeStyle = '#334155'; c.lineWidth = 6; c.lineCap = 'round';
      [-24, -8, 8, 22].forEach(lx => {
        c.beginPath(); c.moveTo(lx, 8); c.lineTo(lx - 18, 26); c.lineTo(lx - 26, 40); c.stroke();
        c.beginPath(); c.moveTo(lx, 8); c.lineTo(lx + 18, 24); c.lineTo(lx + 24, 38); c.stroke();
      });
      // Segmented arched tail + glowing venomous stinger!
      const sting = sc === 2 ? Math.min(1, p * 1.4) * 0.3 : sc >= 3 ? 0.3 : 0;
      const tailPts = [[-36, 0], [-62, -20], [-74, -52], [-60, -82], [-30, -96 + sting * 30]];
      tailPts.forEach(([tx, ty], i) => {
        c.fillStyle = i % 2 === 0 ? '#1e293b' : '#475569';
        c.beginPath(); c.ellipse(tx, ty, 17 - i * 1.5, 13 - i, 0.3 * i, 0, Math.PI * 2); c.fill();
      });
      c.fillStyle = '#ef4444'; c.beginPath(); c.moveTo(-26, -98 + sting * 30); c.lineTo(6, -78 + sting * 50); c.lineTo(-28, -82 + sting * 30); c.closePath(); c.fill();
      // Segmented carapace body
      c.fillStyle = '#1e293b'; c.beginPath(); c.ellipse(0, 0, 44, 24, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#64748b'; c.lineWidth = 3; [-16, 0, 16].forEach(x => { c.beginPath(); c.moveTo(x, -18); c.lineTo(x, 18); c.stroke(); });
      // Twin armored pincer claws
      c.strokeStyle = '#dc2626'; c.lineWidth = 10; c.beginPath(); c.moveTo(34, -4); c.lineTo(66, -24); c.moveTo(34, 8); c.lineTo(66, 26); c.stroke();
      c.fillStyle = '#ef4444';
      c.beginPath(); c.arc(76, -28, 12, 0.4, Math.PI * 1.9); c.fill();
      c.beginPath(); c.arc(76, 30, 12, -Math.PI * 0.9, Math.PI * 0.6); c.fill();
      c.fillStyle = '#facc15'; c.beginPath(); c.arc(30, -8, 4, 0, Math.PI * 2); c.fill();
      c.restore(); vig(c, 0.3);
    },

    // 11. Monarch Butterfly emerging from cocoon (hero wing veins & spots!)
    butterfly_cocoon(c, sc, lt, now) {
      sky(c, sc >= 4 ? '#1e3a8a' : '#1b2b1e', sc >= 4 ? '#ec4899' : '#3d5a3b', '#fef08a', false, now);
      orb(c, 820, 340, 96, '#fffbeb', 'rgba(251,191,36,0.48)', 340);
      c.strokeStyle = '#3b2416'; c.lineWidth = 30; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 340); c.quadraticCurveTo(420, 415, 820, 360); c.stroke();
      if (sc <= 2) {
        c.strokeStyle = '#d6b289'; c.lineWidth = 8; c.beginPath(); c.moveTo(W / 2, 395); c.lineTo(W / 2, 540); c.stroke();
        const cg = c.createRadialGradient(W / 2 - 20, 620, 14, W / 2, 650, 120);
        cg.addColorStop(0, '#d97706'); cg.addColorStop(1, '#451a03');
        c.fillStyle = cg; c.beginPath(); c.ellipse(W / 2, 650, 76 + (sc === 2 ? Math.sin(now * 10) * 10 : 0), 124, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = 'rgba(254,240,138,0.4)'; c.lineWidth = 4; c.beginPath(); c.arc(W / 2, 640, 56, 0.3, Math.PI - 0.3); c.stroke();
      } else {
        const bx = W / 2, by = H * 0.44 - (sc === 5 ? 70 : 0) + Math.sin(now * 3) * 20;
        const fl = 0.55 + Math.abs(Math.sin(now * 6)) * 0.45;
        c.save(); c.translate(bx, by);
        const drawWing = (dir) => {
          c.save(); c.scale(dir * fl, 1);
          // Upper scalloped monarch forewing
          c.fillStyle = '#0f172a';
          c.beginPath(); c.moveTo(8, -10); c.bezierCurveTo(100, -145, 255, -155, 275, -45); c.bezierCurveTo(260, 22, 160, 48, 8, 12); c.closePath(); c.fill();
          c.fillStyle = '#f97316';
          c.beginPath(); c.moveTo(18, -8); c.bezierCurveTo(96, -120, 224, -124, 240, -40); c.bezierCurveTo(222, 12, 134, 34, 18, 8); c.closePath(); c.fill();
          // Lower hindwing
          c.fillStyle = '#0f172a';
          c.beginPath(); c.moveTo(8, 16); c.bezierCurveTo(160, 32, 220, 128, 160, 178); c.bezierCurveTo(92, 204, 22, 140, 8, 52); c.closePath(); c.fill();
          c.fillStyle = '#fb923c';
          c.beginPath(); c.moveTo(18, 22); c.bezierCurveTo(138, 38, 188, 118, 138, 158); c.bezierCurveTo(84, 176, 28, 124, 18, 50); c.closePath(); c.fill();
          // Bold dark monarch veins
          c.strokeStyle = '#0f172a'; c.lineWidth = 6;
          c.beginPath(); c.moveTo(18, -4); c.lineTo(225, -42); c.moveTo(18, 0); c.lineTo(192, -88); c.moveTo(18, 26); c.lineTo(148, 112); c.stroke();
          // Crisp white wing border dots
          c.fillStyle = '#fff'; [[256, -42], [250, -18], [234, 4], [184, 118], [164, 148], [134, 168]].forEach(([dx, dy]) => { c.beginPath(); c.arc(dx, dy, 6, 0, Math.PI * 2); c.fill(); });
          c.restore();
        };
        drawWing(-1); drawWing(1);
        // Thorax, segmented abdomen & curled antennae
        c.fillStyle = '#0f172a'; c.beginPath(); c.ellipse(0, -12, 16, 36, 0, 0, Math.PI * 2); c.ellipse(0, 56, 14, 54, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#0f172a'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(-6, -46); c.quadraticCurveTo(-36, -110, -52, -96); c.moveTo(6, -46); c.quadraticCurveTo(36, -110, 52, -96); c.stroke();
        c.restore();
      }
      motes(c, now); vig(c, 0.28);
    },

    // 12. Arrow pulled back before launch
    arrow_pullback(c, sc, lt, now, p) {
      sky(c, '#0f172a', sc >= 4 ? '#b45309' : '#1e293b', sc >= 4 ? '#fde68a' : '#0f172a', sc < 4, now);
      if (sc <= 3) {
        const pull = sc === 0 ? 40 : sc === 1 ? 110 : sc === 2 ? 190 : 250;
        c.strokeStyle = '#d97706'; c.lineWidth = 26; c.lineCap = 'round';
        c.beginPath(); c.arc(460, H * 0.5, 290, -1.1, 1.1); c.stroke();
        c.strokeStyle = '#f8fafc'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(460 + Math.cos(-1.1) * 290, H * 0.5 + Math.sin(-1.1) * 290);
        c.lineTo(460 - pull, H * 0.5); c.lineTo(460 + Math.cos(1.1) * 290, H * 0.5 + Math.sin(1.1) * 290); c.stroke();
        c.strokeStyle = '#facc15'; c.lineWidth = 15;
        c.beginPath(); c.moveTo(460 - pull, H * 0.5); c.lineTo(820 - pull * 0.6, H * 0.5); c.stroke();
        c.fillStyle = '#fff'; c.beginPath(); c.moveTo(868 - pull * 0.6, H * 0.5); c.lineTo(800 - pull * 0.6, H * 0.5 - 24); c.lineTo(800 - pull * 0.6, H * 0.5 + 24); c.closePath(); c.fill();
      } else {
        const ax = 120 + p * 820;
        orb(c, 880, H * 0.42, 78, '#fef08a', 'rgba(251,191,36,0.52)', 320);
        c.strokeStyle = '#fde047'; c.lineWidth = 15;
        c.beginPath(); c.moveTo(ax - 210, H * 0.52 - p * 80); c.lineTo(ax + 60, H * 0.52 - p * 80); c.stroke();
        c.fillStyle = '#fff'; c.beginPath(); c.moveTo(ax + 105, H * 0.52 - p * 80); c.lineTo(ax + 40, H * 0.52 - p * 80 - 22); c.lineTo(ax + 40, H * 0.52 - p * 80 + 22); c.closePath(); c.fill();
      }
      vig(c, 0.34);
    },

    // 13. Pencil sharpened
    pencil_sharpener(c, sc, lt, now) {
      sky(c, '#1e293b', '#334155', '#0f172a', false, now);
      floor(c, H * 0.76, '#5c3116', '#241008');
      c.save(); c.translate(W / 2, H * 0.5); c.rotate(sc >= 4 ? -0.35 : -0.15);
      c.fillStyle = '#facc15'; c.fillRect(-54, -265, 108, 425);
      c.fillStyle = '#eab308'; c.fillRect(0, -265, 54, 425);
      c.fillStyle = '#f472b6'; c.beginPath(); c.roundRect(-54, -328, 108, 66, 20); c.fill();
      c.fillStyle = '#94a3b8'; c.fillRect(-54, -280, 108, 28);
      c.fillStyle = '#f5ebe0'; c.beginPath(); c.moveTo(-54, 160); c.lineTo(54, 160); c.lineTo(0, sc >= 3 ? 298 : 210); c.closePath(); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.moveTo(-19, sc >= 3 ? 248 : 196); c.lineTo(19, sc >= 3 ? 248 : 196); c.lineTo(0, sc >= 3 ? 298 : 210); c.closePath(); c.fill();
      c.restore();
      if (sc >= 1 && sc <= 3) {
        c.fillStyle = '#fde68a';
        for (let i = 0; i < 8; i++) { c.beginPath(); c.ellipse(W / 2 + Math.sin(i * 3) * 145, H * 0.62 + ((now * 165 + i * 65) % 240), 22, 10, now + i, 0, Math.PI * 2); c.fill(); }
      }
      if (sc >= 4) orb(c, W / 2 + 125, H * 0.71, 22, '#fef08a', 'rgba(251,191,36,0.52)', 200);
      vig(c, 0.3);
    },

    // 14. Pearl Oyster
    pearl_oyster(c, sc, lt, now) {
      sky(c, '#041f31', '#075985', '#02131f', false, now);
      rays(c, W / 2, -20, 'rgba(186,230,253,0.14)', 4);
      const open = sc <= 1 ? 0.2 : sc <= 3 ? 0.65 : 1.0;
      c.save(); c.translate(W / 2, H * 0.6);
      shadow(c, 0, 175, 220, 26, 0.5);
      c.fillStyle = '#475569'; c.beginPath(); c.ellipse(0, 62, 236, 124, 0, 0, Math.PI); c.fill();
      c.fillStyle = '#cbd5e1'; c.beginPath(); c.ellipse(0, 56, 204, 84, 0, 0, Math.PI * 2); c.fill();
      c.save(); c.translate(0, 44); c.scale(1, open);
      c.fillStyle = '#334155'; c.beginPath(); c.ellipse(0, -115, 230, 134, 0, Math.PI, 0); c.fill();
      c.restore();
      const pr = sc <= 1 ? 16 : sc === 2 ? 32 : sc === 3 ? 52 : 78;
      if (sc >= 3) orb(c, 0, 32, pr, '#ffffff', 'rgba(254,240,138,0.58)', 260);
      const pg = c.createRadialGradient(-pr * 0.3, 32 - pr * 0.3, 4, 0, 32, pr);
      pg.addColorStop(0, '#fff'); pg.addColorStop(1, sc <= 1 ? '#92400e' : '#cbd5e1');
      c.fillStyle = pg; c.beginPath(); c.arc(0, 32, pr, 0, Math.PI * 2); c.fill();
      c.restore(); motes(c, now, 'rgba(186,230,253,0.45)'); vig(c, 0.32);
    },

    // 15. Kite rising against wind
    kite_wind(c, sc, lt, now) {
      sky(c, '#0c4a6e', '#0284c7', '#fef08a', false, now);
      orb(c, 820, 300, 90, '#fffbeb', 'rgba(251,191,36,0.42)', 320);
      clouds(c, 360, 'rgba(255,255,255,0.36)', now, 28);
      floor(c, H * 0.84, '#15803d', '#052e16');
      const kx = W / 2 + Math.sin(now * 2.2) * 58;
      const ky = sc === 0 ? H * 0.72 : sc === 1 ? H * 0.6 : sc === 2 ? H * 0.48 : sc === 3 ? H * 0.36 : H * 0.28;
      c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(W / 2 - 42, H * 0.88); c.quadraticCurveTo(W / 2 + 80, H * 0.62, kx, ky + 40); c.stroke();
      c.save(); c.translate(kx, ky); c.rotate(Math.sin(now * 3) * 0.16);
      c.fillStyle = '#ef4444'; c.beginPath(); c.moveTo(0, -140); c.lineTo(108, 0); c.lineTo(0, 150); c.lineTo(-108, 0); c.closePath(); c.fill();
      c.fillStyle = '#facc15'; c.beginPath(); c.moveTo(0, -140); c.lineTo(108, 0); c.lineTo(0, 0); c.closePath(); c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -140); c.lineTo(0, 150); c.moveTo(-108, 0); c.lineTo(108, 0); c.stroke();
      c.restore(); vig(c, 0.22);
    },

    // 16. Potato, Egg, Coffee
    egg_potato_coffee(c, sc, lt, now) {
      sky(c, '#1c1917', '#44403c', '#0c0a09', false, now);
      floor(c, H * 0.77, '#292524', '#0c0a09');
      [{ x: 210, col: '#e7d5b8', lbl: 'Potato' }, { x: 540, col: '#fef3c7', lbl: 'Egg' }, { x: 870, col: '#78350f', lbl: 'Coffee' }].forEach((it, idx) => {
        const hi = (sc === idx + 1) || (sc >= 4 && idx === 2);
        c.fillStyle = hi ? '#f97316' : '#334155';
        c.beginPath(); c.roundRect(it.x - 118, H * 0.5, 236, 265, 32); c.fill();
        c.fillStyle = idx === 2 && sc >= 3 ? '#78350f' : '#38bdf8';
        c.beginPath(); c.ellipse(it.x, H * 0.51, 98, 22, 0, 0, Math.PI * 2); c.fill();
        if (hi) orb(c, it.x, H * 0.42, 24, '#fef08a', 'rgba(251,191,36,0.45)', 170);
        c.fillStyle = it.col; c.beginPath(); c.ellipse(it.x, H * 0.62, 46, 56, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#fff'; c.font = '800 32px "Segoe UI",sans-serif'; c.textAlign = 'center';
        c.fillText(it.lbl, it.x, H * 0.83);
      });
      motes(c, now); vig(c, 0.34);
    },

    // 17. Seed cracking rock
    seed_stone(c, sc, lt, now) {
      sky(c, sc >= 4 ? '#1e2959' : '#0b1220', sc >= 4 ? '#d97742' : '#1e293b', '#fef08a', false, now);
      floor(c, H * 0.68, '#3b2416', '#140c0a');
      shadow(c, W / 2, H * 0.72, 310, 26, 0.48);
      const rg = c.createLinearGradient(220, H * 0.44, 860, H * 0.72);
      rg.addColorStop(0, '#64748b'); rg.addColorStop(1, '#1e293b');
      c.fillStyle = rg; c.beginPath(); c.moveTo(210, H * 0.72); c.lineTo(310, H * 0.48); c.lineTo(520, H * 0.43); c.lineTo(790, H * 0.51); c.lineTo(870, H * 0.72); c.closePath(); c.fill();
      if (sc >= 1) { c.strokeStyle = '#0f172a'; c.lineWidth = 10; c.beginPath(); c.moveTo(W / 2, H * 0.44); c.lineTo(W / 2 - 22, H * 0.56); c.lineTo(W / 2 + 12, H * 0.69); c.stroke(); }
      if (sc >= 2) {
        const sh = sc === 2 ? 75 : sc === 3 ? 190 : 290;
        c.strokeStyle = '#4ade80'; c.lineWidth = 18; c.lineCap = 'round';
        c.beginPath(); c.moveTo(W / 2, H * 0.56); c.quadraticCurveTo(W / 2 + 18, H * 0.5 - sh * 0.5, W / 2, H * 0.46 - sh); c.stroke();
        c.fillStyle = '#22c55e';
        c.beginPath(); c.ellipse(W / 2 - 50, H * 0.46 - sh + 20, 50, 20, -0.4, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.ellipse(W / 2 + 50, H * 0.46 - sh + 20, 50, 20, 0.4, 0, Math.PI * 2); c.fill();
      }
      if (sc >= 4) orb(c, W / 2, H * 0.16, 48, '#facc15', 'rgba(251,191,36,0.55)', 260);
      vig(c, 0.28);
    },

    // 18. Cracked pot watering flowers
    cracked_pot(c, sc, lt, now) {
      sky(c, '#0c4a6e', '#38bdf8', '#fde68a', false, now);
      floor(c, H * 0.72, '#15803d', '#052e16');
      if (sc >= 2) {
        [140, 260, 380, 500].forEach((fx, i) => {
          c.strokeStyle = '#14532d'; c.lineWidth = 9; c.beginPath(); c.moveTo(fx, H * 0.76); c.lineTo(fx, H * 0.65 - (i % 2) * 36); c.stroke();
          c.fillStyle = i % 2 === 0 ? '#f472b6' : '#facc15';
          c.beginPath(); c.arc(fx, H * 0.65 - (i % 2) * 36, 28, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#fffbeb'; c.beginPath(); c.arc(fx, H * 0.65 - (i % 2) * 36, 10, 0, Math.PI * 2); c.fill();
        });
      }
      drawClayJar(c, 690, H * 0.56, 128, 140, '#fde68a');
      c.strokeStyle = '#3b1206'; c.lineWidth = 6; c.beginPath(); c.moveTo(585, H * 0.51); c.lineTo(622, H * 0.6); c.lineTo(600, H * 0.68); c.stroke();
      for (let i = 0; i < 6; i++) { c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(582, H * 0.64 + ((now * 160 + i * 40) % 155), 9, 0, Math.PI * 2); c.fill(); }
      vig(c, 0.2);
    },

    // 19. Clock & battery
    clock_battery(c, sc, lt, now) {
      sky(c, '#0f172a', '#1e293b', '#060a14', true, now);
      const run = sc >= 3, cx = W / 2, cy = H * 0.48;
      if (run) orb(c, cx, cy, 34, '#fef08a', 'rgba(251,191,36,0.48)', 380);
      c.fillStyle = '#f8fafc'; c.strokeStyle = run ? '#fbbf24' : '#475569'; c.lineWidth = 24;
      c.beginPath(); c.arc(cx, cy, 224, 0, Math.PI * 2); c.fill(); c.stroke();
      const ang = run ? now * 2.2 : 0.4;
      c.strokeStyle = '#0f172a'; c.lineWidth = 14; c.lineCap = 'round';
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(ang * 0.2) * 112, cy + Math.sin(ang * 0.2) * 112); c.stroke();
      c.strokeStyle = run ? '#ef4444' : '#64748b'; c.lineWidth = 8;
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(ang) * 168, cy + Math.sin(ang) * 168); c.stroke();
      c.fillStyle = run ? '#22c55e' : '#ef4444';
      c.beginPath(); c.roundRect(cx - 88, H * 0.72, 176, 78, 18); c.fill();
      c.fillStyle = '#fff'; c.font = '800 32px "Segoe UI",sans-serif'; c.textAlign = 'center';
      c.fillText(run ? 'CHARGED' : '0%', cx, H * 0.72 + 50);
      vig(c, 0.34);
    },

    // 20. Detailed Ant carrying golden grain uphill
    ant_sugar(c, sc, lt, now, p) {
      sky(c, sc <= 2 ? '#1e293b' : '#0c4a6e', sc <= 2 ? '#334155' : '#0284c7', sc >= 4 ? '#fde68a' : '#1e293b', false, now);
      c.fillStyle = '#5c3a1e'; c.beginPath(); c.moveTo(0, H); c.lineTo(0, H * 0.85); c.lineTo(W, H * 0.52); c.lineTo(W, H); c.closePath(); c.fill();
      const ax = 180 + p * 640, ay = H * 0.81 - p * 210, step = Math.sin(now * 10) * 10;
      c.save(); c.translate(ax, ay); c.rotate(-0.3); c.scale(1.35, 1.35);
      // 3 pairs of articulated elbowed ant legs
      c.strokeStyle = '#0b0e14'; c.lineWidth = 5; c.lineCap = 'round';
      [-14, 4, 22].forEach((lx, i) => {
        const s = (i % 2 === 0 ? 1 : -1) * step;
        c.beginPath(); c.moveTo(lx, 4); c.lineTo(lx - 12 + s, 20); c.lineTo(lx - 20 + s, 34); c.stroke();
        c.beginPath(); c.moveTo(lx, 4); c.lineTo(lx + 12 - s, 18); c.lineTo(lx + 18 - s, 32); c.stroke();
      });
      // Glossy gaster abdomen + narrow petiole + thorax + head
      const ag = c.createRadialGradient(-34, -8, 4, -30, 0, 32); ag.addColorStop(0, '#475569'); ag.addColorStop(1, '#0b0e14');
      c.fillStyle = ag; c.beginPath(); c.ellipse(-34, -2, 28, 19, -0.1, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.ellipse(4, 2, 18, 12, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(36, -6, 18, 15, 0.2, 0, Math.PI * 2); c.fill();
      // Elbowed antennae & tiny mandibles
      c.strokeStyle = '#0f172a'; c.lineWidth = 3.5;
      c.beginPath(); c.moveTo(46, -16); c.lineTo(62, -34); c.lineTo(76, -24); c.moveTo(42, -18); c.lineTo(52, -40); c.lineTo(68, -36); c.stroke();
      c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(42, -10, 3.2, 0, Math.PI * 2); c.fill();
      // Huge gleaming rice/sugar grain held above thorax
      c.fillStyle = '#fef3c7'; c.strokeStyle = '#d97706'; c.lineWidth = 2.5;
      c.beginPath(); c.ellipse(2, -34, 38, 22, -0.08, 0, Math.PI * 2); c.fill(); c.stroke();
      c.restore();
      if (sc <= 2) { c.strokeStyle = 'rgba(186,230,253,0.45)'; c.lineWidth = 3; for (let i = 0; i < 40; i++) { const rx = (i * 29) % W, ry = (now * 900 + i * 70) % H; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 12, ry + 34); c.stroke(); } }
      vig(c, 0.28);
    },

    // 21. Diamond shining in dust
    diamond_dust(c, sc, lt, now) {
      sky(c, '#0f172a', '#1e293b', '#04070e', true, now);
      floor(c, H * 0.78, '#1e293b', '#05080f');
      if (sc <= 2) { c.fillStyle = '#44403c'; c.beginPath(); c.ellipse(W / 2, H * 0.74, 270, 112, 0, 0, Math.PI * 2); c.fill(); }
      else orb(c, W / 2, H * 0.56, 38, '#e0f2fe', 'rgba(56,189,248,0.6)', 400);
      c.save(); c.translate(W / 2, H * (sc <= 2 ? 0.66 : 0.54) + Math.sin(now * 3) * 8);
      c.fillStyle = '#7dd3fc'; c.strokeStyle = '#e0f2fe'; c.lineWidth = 7;
      c.beginPath(); c.moveTo(-82, -44); c.lineTo(82, -44); c.lineTo(136, 18); c.lineTo(0, 158); c.lineTo(-136, 18); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.52)'; c.beginPath(); c.moveTo(-82, -44); c.lineTo(0, 158); c.lineTo(0, -44); c.closePath(); c.fill();
      c.restore(); motes(c, now, 'rgba(186,230,253,0.45)'); vig(c, 0.34);
    },

    // 22. === HERO UPGRADE: MAJESTIC ILLUSTRATED PEACOCK & SOARING CROW ===
    peacock_crow(c, sc, lt, now, p) {
      // Bright morning sky with soft golden horizon & distant hills
      sky(c, '#0b3c68', '#2596be', '#fef3c7', false, now);
      orb(c, 835, 300, 88, '#fffbeb', 'rgba(253,224,71,0.45)', 340);
      rays(c, 835, 300, 'rgba(254,249,195,0.12)', 4);
      clouds(c, 330, 'rgba(255,255,255,0.38)', now, 18);
      ridge(c, H * 0.72, [40, 120, 90, 165, 110, 145, 70], '#1b6b52');
      floor(c, H * 0.75, '#15803d', '#052e16');
      // Meadow grass tufts & tiny flowers
      for (let gx = 40; gx < W; gx += 120) {
        c.fillStyle = '#22c55e';
        c.beginPath(); c.moveTo(gx, H * 0.77); c.quadraticCurveTo(gx + 10, H * 0.72, gx + 24, H * 0.77); c.fill();
        if (gx % 240 === 40) { c.fillStyle = '#facc15'; c.beginPath(); c.arc(gx + 55, H * 0.79, 8, 0, Math.PI * 2); c.fill(); }
      }

      // === MAJESTIC PEACOCK (center-left, grounded) ===
      const px = 405, py = H * 0.79;
      shadow(c, px, py + 8, 165, 22, 0.45);
      c.save(); c.translate(px, py);

      // 1. Back emerald scalloped halo behind train feathers
      const haloR = 355;
      const hg = c.createRadialGradient(0, -185, 60, 0, -185, haloR);
      hg.addColorStop(0, '#065f46'); hg.addColorStop(0.6, '#0d9488'); hg.addColorStop(1, 'rgba(16,185,129,0)');
      c.fillStyle = hg;
      c.beginPath(); c.arc(0, -185, haloR, Math.PI * 0.92, Math.PI * 2.08); c.closePath(); c.fill();

      // 2. Helper to draw a realistic layered peacock feather with authentic ocellus eye
      const drawPlume = (ang, len, eyeR) => {
        c.save();
        c.translate(0, -145);
        c.rotate(ang + Math.sin(now * 1.6 + ang * 3) * 0.018);
        // Fine golden-green central stem (rachis)
        c.strokeStyle = '#15803d'; c.lineWidth = 5; c.lineCap = 'round';
        c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -len); c.stroke();
        // Barbed fan barbs along upper stem
        c.fillStyle = 'rgba(20,184,166,0.52)';
        c.beginPath(); c.ellipse(0, -len * 0.62, eyeR * 0.95, len * 0.44, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = 'rgba(167,243,208,0.45)'; c.lineWidth = 2;
        for (let b = 0.25; b < 0.88; b += 0.14) {
          c.beginPath(); c.moveTo(0, -len * b); c.lineTo(-eyeR * 1.15, -len * (b + 0.05));
          c.moveTo(0, -len * b); c.lineTo(eyeR * 1.15, -len * (b + 0.05)); c.stroke();
        }
        // Authentic 4-ring peacock eye ("ocellus")
        const ey = -len;
        c.fillStyle = '#ca8a04'; c.beginPath(); c.ellipse(0, ey, eyeR * 1.25, eyeR * 1.48, 0, 0, Math.PI * 2); c.fill(); // outer bronze-gold
        c.fillStyle = '#10b981'; c.beginPath(); c.ellipse(0, ey + 2, eyeR * 0.98, eyeR * 1.15, 0, 0, Math.PI * 2); c.fill(); // emerald green
        c.fillStyle = '#0284c7'; c.beginPath(); c.ellipse(0, ey + 5, eyeR * 0.68, eyeR * 0.82, 0, 0, Math.PI * 2); c.fill(); // royal turquoise
        c.fillStyle = '#1e1b4b'; c.beginPath(); c.ellipse(0, ey + 8, eyeR * 0.42, eyeR * 0.5, 0, 0, Math.PI * 2); c.fill(); // deep indigo heart
        c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.arc(-eyeR * 0.14, ey + 2, eyeR * 0.14, 0, Math.PI * 2); c.fill(); // glint
        c.restore();
      };

      // Outer fan row (11 tall majestic plumes)
      for (let i = -5; i <= 5; i++) drawPlume(i * 0.25, 345 - Math.abs(i) * 14, 24);
      // Inner fan row (9 shorter staggered plumes for rich density!)
      for (let i = -4; i <= 4; i++) drawPlume(i * 0.25 + 0.125, 250 - Math.abs(i) * 10, 19);
      // Lowest accent row (7 tight plumes framing body)
      for (let i = -3; i <= 3; i++) drawPlume(i * 0.22, 168 - Math.abs(i) * 6, 14);

      // 3. Slender Bird Legs & Grounded Clawed Toes
      c.strokeStyle = '#78716c'; c.lineWidth = 8; c.lineCap = 'round';
      [-20, 22].forEach(lx => {
        c.beginPath(); c.moveTo(lx, -88); c.lineTo(lx, 0); c.stroke();
        c.lineWidth = 6;
        c.beginPath(); c.moveTo(lx, 0); c.lineTo(lx - 18, 8); c.moveTo(lx, 0); c.lineTo(lx + 2, 10); c.moveTo(lx, 0); c.lineTo(lx + 22, 7); c.stroke();
        c.lineWidth = 8;
      });

      // 4. Rounded Iridescent Body & Tucked Barred Wing
      const bg = c.createRadialGradient(-10, -135, 16, 0, -125, 110);
      bg.addColorStop(0, '#0ea5e9'); bg.addColorStop(0.55, '#1d4ed8'); bg.addColorStop(1, '#1e3a8a');
      c.fillStyle = bg; c.beginPath(); c.ellipse(0, -124, 58, 76, 0.08, 0, Math.PI * 2); c.fill();
      // Left & right tucked brownish-gold barred wings
      c.fillStyle = '#92400e';
      c.beginPath(); c.ellipse(-42, -128, 22, 52, 0.24, 0, Math.PI * 2); c.ellipse(44, -128, 22, 52, -0.24, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#fde68a'; c.lineWidth = 2.5;
      for (let w = -152; w <= -102; w += 12) { c.beginPath(); c.moveTo(-54, w); c.lineTo(-28, w + 4); c.moveTo(28, w + 4); c.lineTo(54, w); c.stroke(); }

      // 5. Graceful Curved S-Shaped Royal-Blue Neck & Sculpted Head
      const headTurn = sc >= 2 && sc <= 4 ? 0.14 : Math.sin(now * 1.4) * 0.06;
      c.save(); c.translate(6, -182); c.rotate(headTurn);
      const ng = c.createLinearGradient(-22, 0, 22, -120);
      ng.addColorStop(0, '#1d4ed8'); ng.addColorStop(0.5, '#0284c7'); ng.addColorStop(1, '#1e3a8a');
      c.fillStyle = ng;
      c.beginPath();
      c.moveTo(-26, 8);
      c.bezierCurveTo(-24, -46, -12, -88, -14, -138);
      c.lineTo(14, -138);
      c.bezierCurveTo(18, -88, 28, -46, 28, 8);
      c.closePath(); c.fill();

      // Head dome
      c.fillStyle = '#1d4ed8'; c.beginPath(); c.ellipse(4, -146, 28, 24, 0, 0, Math.PI * 2); c.fill();
      // Royal crest / aigrette crown (3 delicate plumed pins!)
      [-12, 0, 12].forEach((ox, i) => {
        c.strokeStyle = '#0f172a'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(-2, -166); c.quadraticCurveTo(ox * 1.4, -196, ox * 1.9, -214 - (i === 1 ? 6 : 0)); c.stroke();
        c.fillStyle = '#06b6d4'; c.beginPath(); c.ellipse(ox * 1.9, -214 - (i === 1 ? 6 : 0), 7, 10, ox * 0.03, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#facc15'; c.beginPath(); c.arc(ox * 1.9, -214 - (i === 1 ? 6 : 0), 3, 0, Math.PI * 2); c.fill();
      });
      // Iconic white facial cheek patch + glossy dark eye + pointed golden beak
      c.fillStyle = '#f8fafc'; c.beginPath(); c.ellipse(12, -146, 13, 8, -0.1, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(14, -147, 5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(15.5, -148.5, 1.6, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fbbf24'; c.beginPath(); c.moveTo(28, -148); c.lineTo(58, -138); c.lineTo(26, -134); c.closePath(); c.fill();
      c.restore();
      c.restore();

      // === REALISTIC SOARING CROW (upper sky, free flight!) ===
      const cx = 310 + p * 540, cy = 380 - Math.sin(now * 2.2) * 38;
      const fl = Math.sin(now * 6.2) * 36;
      c.save(); c.translate(cx, cy); c.scale(1.08, 1.08);
      // Fanned tail feathers
      c.fillStyle = '#0f172a';
      c.beginPath(); c.moveTo(-26, 8); c.lineTo(-74, 24); c.lineTo(-68, 42); c.lineTo(-20, 22); c.closePath(); c.fill();
      // Swept primary wings with subtle blue-black sheen
      const wg = c.createLinearGradient(0, -60, 0, 20);
      wg.addColorStop(0, '#334155'); wg.addColorStop(1, '#020617');
      c.fillStyle = wg;
      // Far wing
      c.beginPath(); c.moveTo(-6, -2); c.quadraticCurveTo(-52, -78 + fl, -138, -28 + fl * 1.15);
      c.lineTo(-124, -12 + fl); c.lineTo(-108, -16 + fl * 0.9); c.lineTo(-94, 0 + fl * 0.7);
      c.quadraticCurveTo(-48, 8, -4, 10); c.closePath(); c.fill();
      // Near wing
      c.beginPath(); c.moveTo(10, -2); c.quadraticCurveTo(64, -84 + fl, 150, -30 + fl * 1.15);
      c.lineTo(136, -12 + fl); c.lineTo(118, -16 + fl * 0.9); c.lineTo(102, 2 + fl * 0.7);
      c.quadraticCurveTo(54, 12, 8, 14); c.closePath(); c.fill();
      // Sleek crow body, head & sharp dark beak
      c.fillStyle = '#090d16'; c.beginPath(); c.ellipse(0, 6, 36, 18, -0.15, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(34, -6, 16, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#1e293b'; c.beginPath(); c.moveTo(46, -10); c.lineTo(74, -2); c.lineTo(44, 2); c.closePath(); c.fill();
      c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(38, -8, 2.4, 0, Math.PI * 2); c.fill();
      c.restore();

      motes(c, now, 'rgba(255,255,255,0.34)');
      vig(c, 0.22);
    },

    // 23. Empty vs Full Vessel
    empty_vessel(c, sc, lt, now) {
      sky(c, '#1e1b4b', '#312e81', '#0f172a', false, now);
      floor(c, H * 0.78, '#1e293b', '#05080f');
      drawClayJar(c, 300, H * 0.64, 122, 136, '#fca5a5');
      if (sc <= 3) {
        const wr = (now * 140) % 165;
        c.strokeStyle = `rgba(248,113,113,${0.82 - wr / 200})`; c.lineWidth = 8;
        c.beginPath(); c.arc(300, H * 0.44, 60 + wr, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
      }
      orb(c, 770, H * 0.52, 26, '#fef08a', 'rgba(251,191,36,0.48)', 260);
      drawClayJar(c, 770, H * 0.64, 122, 136, '#fde047');
      vig(c, 0.32);
    },

    // 24. Water Bottle Price Tag
    water_bottle_price(c, sc, lt, now) {
      sky(c, '#0c4a6e', '#0369a1', '#0f172a', false, now);
      floor(c, H * 0.76, '#1e293b', '#05080f');
      c.fillStyle = 'rgba(186,230,253,0.44)'; c.strokeStyle = '#e0f2fe'; c.lineWidth = 10;
      c.beginPath(); c.roundRect(W / 2 - 115, H * 0.38, 230, 395, 48); c.fill(); c.stroke();
      c.fillStyle = '#0284c7'; c.fillRect(W / 2 - 100, H * 0.52, 200, 236);
      c.fillStyle = '#e0f2fe'; c.fillRect(W / 2 - 54, H * 0.32, 108, 56);
      const price = sc <= 1 ? '₹20  (Shop)' : sc === 2 ? '₹80  (Cinema)' : sc === 3 ? '₹250  (Airport)' : 'SAME WATER!';
      c.fillStyle = '#facc15'; c.beginPath(); c.roundRect(W / 2 - 195, H * 0.56, 390, 96, 22); c.fill();
      c.fillStyle = '#0f172a'; c.font = '900 44px "Segoe UI",sans-serif'; c.textAlign = 'center';
      c.fillText(price, W / 2, H * 0.56 + 62);
      vig(c, 0.28);
    },

    // 25. Majestic Sculpted Lion inside Golden Mirror
    lion_mirror(c, sc, lt, now) {
      sky(c, '#1c1917', '#451a03', '#0c0a09', false, now);
      c.fillStyle = '#1e293b'; c.strokeStyle = '#facc15'; c.lineWidth = 22;
      c.beginPath(); c.roundRect(W / 2 - 228, H * 0.27, 456, 536, 215); c.fill(); c.stroke();
      orb(c, W / 2, H * 0.5, 48, '#fde047', 'rgba(251,191,36,0.48)', 290);
      c.save(); c.translate(W / 2, H * 0.52);
      // Spiky majestic layered lion mane!
      c.fillStyle = '#6b3410';
      c.beginPath();
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2, r = i % 2 === 0 ? 168 : 132;
        if (i === 0) c.moveTo(Math.cos(a) * r, Math.sin(a) * r); else c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      c.closePath(); c.fill();
      // Rounded lion ears peeking out
      c.fillStyle = '#b45309'; c.beginPath(); c.arc(-78, -92, 28, 0, Math.PI * 2); c.arc(78, -92, 28, 0, Math.PI * 2); c.fill();
      // Sculpted lion head & muzzle
      const lg = c.createRadialGradient(-20, -25, 16, 0, 0, 110); lg.addColorStop(0, '#f59e0b'); lg.addColorStop(1, '#b45309');
      c.fillStyle = lg; c.beginPath(); c.ellipse(0, -4, 92, 96, 0, 0, Math.PI * 2); c.fill();
      // Cream muzzle cushions
      c.fillStyle = '#fef3c7'; c.beginPath(); c.ellipse(-26, 36, 32, 24, 0, 0, Math.PI * 2); c.ellipse(26, 36, 32, 24, 0, 0, Math.PI * 2); c.fill();
      // Dark triangular nose & calm confident mouth
      c.fillStyle = '#291003'; c.beginPath(); c.moveTo(-18, 12); c.lineTo(18, 12); c.lineTo(0, 32); c.closePath(); c.fill();
      c.strokeStyle = '#451a03'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 32); c.lineTo(0, 44); c.moveTo(0, 44); c.quadraticCurveTo(-22, 62, -34, 48); c.moveTo(0, 44); c.quadraticCurveTo(22, 62, 34, 48); c.stroke();
      // Intense amber eyes
      c.fillStyle = '#fef08a'; c.beginPath(); c.ellipse(-36, -24, 16, 11, 0.14, 0, Math.PI * 2); c.ellipse(36, -24, 16, 11, -0.14, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(-36, -24, 7, 0, Math.PI * 2); c.arc(36, -24, 7, 0, Math.PI * 2); c.fill();
      // Subtle whiskers
      c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 2.5;
      [-1, 1].forEach(d => { c.beginPath(); c.moveTo(d * 48, 32); c.lineTo(d * 98, 22); c.moveTo(d * 48, 42); c.lineTo(d * 98, 44); c.stroke(); });
      c.restore(); motes(c, now); vig(c, 0.34);
    },
  };

  window.FABLE50_DRAWERS = Object.assign(window.FABLE50_DRAWERS || {}, D);
})();
