/* Viral 50 Original Fables — Cinematic Geometric Art Drawers (26–50)
 * Layered gradients, atmospheric depth, contact shadows, vignettes & detailed geometric forms
 */
(function () {
  const W = 1080, H = 1920;
  const rng = (s => () => { s = (s * 9301 + 49297) % 233280; return s / 233280; })(919);
  const STARS = Array.from({ length: 95 }, () => ({ x: rng() * W, y: rng() * H * 0.56, r: 1 + rng() * 3, p: rng() * 6.28 }));
  const MOTES = Array.from({ length: 30 }, () => ({ x: rng() * W, y: rng() * H, r: 2 + rng() * 5.5, v: 14 + rng() * 26, p: rng() * 6.28 }));

  function sky(c, a, b, d, st, now) {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, a); g.addColorStop(0.54, b); g.addColorStop(1, d);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (st && now != null) STARS.forEach(s => { c.fillStyle = `rgba(255,250,224,${0.35 + 0.6 * Math.sin(now * 2 + s.p)})`; c.beginPath(); c.arc(s.x, s.y, s.r, 0, Math.PI * 2); c.fill(); });
  }
  function vig(c, al = 0.36) {
    const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.2, W / 2, H * 0.5, H * 0.72);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${al})`);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  function orb(c, x, y, r, col, glow, hr) {
    const g = c.createRadialGradient(x, y, r * 0.2, x, y, hr);
    g.addColorStop(0, col); g.addColorStop(0.38, glow); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, hr, 0, Math.PI * 2); c.fill();
    c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  }
  function floor(c, y, top, bot) {
    const g = c.createLinearGradient(0, y, 0, H);
    g.addColorStop(0, top); g.addColorStop(1, bot || '#05080f');
    c.fillStyle = g; c.fillRect(0, y, W, H - y);
  }
  function shadow(c, x, y, rx, ry, al = 0.44) {
    c.fillStyle = `rgba(0,0,0,${al})`; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill();
  }
  function motes(c, now, col = 'rgba(254,240,138,0.42)') {
    c.fillStyle = col;
    MOTES.forEach(m => {
      const mx = (m.x + Math.sin(now * 0.7 + m.p) * 32 + W) % W;
      const my = ((m.y - now * m.v) % H + H) % H;
      c.beginPath(); c.arc(mx, my, m.r, 0, Math.PI * 2); c.fill();
    });
  }

  const D = {
    // 26. Detailed Chameleon with crest, gripping legs & spiral tail
    chameleon_colors(c, sc, lt, now) {
      const cols = ['#ef4444', '#3b82f6', '#eab308', '#a855f7', '#06b6d4', '#10b981'];
      const col = sc >= 4 ? '#10b981' : cols[Math.floor(now * 2.2) % cols.length];
      sky(c, '#0a1424', '#16283d', '#070d16', true, now);
      // Leafy branch
      c.strokeStyle = '#4a2b17'; c.lineWidth = 36; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, H * 0.65); c.quadraticCurveTo(W / 2, H * 0.59, W, H * 0.68); c.stroke();
      c.fillStyle = '#15803d'; c.beginPath(); c.ellipse(180, H * 0.6, 72, 26, -0.5, 0, Math.PI * 2); c.ellipse(890, H * 0.63, 76, 26, 0.4, 0, Math.PI * 2); c.fill();
      c.save(); c.translate(W / 2, H * 0.54);
      // Coiled tail
      c.strokeStyle = col; c.lineWidth = 28; c.lineCap = 'round';
      c.beginPath(); c.arc(-185, 22, 58, 0.2, Math.PI * 1.65); c.stroke();
      // Gripping legs
      c.strokeStyle = col; c.lineWidth = 18;
      c.beginPath(); c.moveTo(-62, 62); c.lineTo(-78, 118); c.moveTo(64, 60); c.lineTo(82, 116); c.stroke();
      // Shaded body + stripes + dorsal ridge
      c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, 158, 88, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(0,0,0,0.22)';
      [-60, 0, 60].forEach(sx => { c.beginPath(); c.ellipse(sx, 0, 16, 72, 0.15, 0, Math.PI * 2); c.fill(); });
      // Helmet head crest
      c.fillStyle = col; c.beginPath(); c.moveTo(100, -42); c.lineTo(148, -110); c.lineTo(204, -22); c.lineTo(140, 42); c.closePath(); c.fill();
      // Swivel eye dome
      c.fillStyle = '#fff'; c.beginPath(); c.arc(162, -26, 24, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(164 + Math.sin(now * 3) * 5, -26, 10, 0, Math.PI * 2); c.fill();
      c.restore(); motes(c, now); vig(c, 0.34);
    },

    // 27. Ornate Golden Cage & Soaring Bluebird
    caged_bird(c, sc, lt, now, p) {
      sky(c, sc >= 3 ? '#1e3a8a' : '#1c1917', sc >= 3 ? '#f59e0b' : '#44403c', '#fef08a', false, now);
      if (sc >= 3) orb(c, W * 0.62, 340, 102, '#fffbeb', 'rgba(251,191,36,0.52)', 380);
      const gx = W / 2, gy = H * 0.58;
      // Cage hanging chain
      c.strokeStyle = '#ca8a04'; c.lineWidth = 8; c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, gy - 255); c.stroke();
      c.strokeStyle = '#facc15'; c.lineWidth = 10;
      c.beginPath(); c.arc(gx, gy - 80, 178, Math.PI, 0); c.lineTo(gx + 178, gy + 185); c.lineTo(gx - 178, gy + 185); c.closePath(); c.stroke();
      c.fillStyle = 'rgba(250,204,21,0.12)'; c.fill();
      for (let i = -3; i <= 3; i++) {
        if (sc >= 3 && (i === 1 || i === 2)) continue;
        c.beginPath(); c.moveTo(gx + i * 48, gy - 245); c.lineTo(gx + i * 48, gy + 185); c.stroke();
      }
      c.fillStyle = '#ca8a04'; c.beginPath(); c.roundRect(gx - 190, gy + 175, 380, 26, 12); c.fill();
      // Expressive bird
      const bx = sc <= 2 ? gx : gx + 120 + p * 270, by = sc <= 2 ? gy + 20 : gy - 140 - p * 185;
      const fl = Math.sin(now * 7) * 32;
      c.save(); c.translate(bx, by);
      const bg = c.createRadialGradient(-10, -10, 8, 0, 0, 56); bg.addColorStop(0, '#7dd3fc'); bg.addColorStop(1, '#0284c7');
      c.fillStyle = bg; c.beginPath(); c.ellipse(0, 0, 44, 32, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(-12, -8); c.quadraticCurveTo(-56, -64 + fl, -94, -8 + fl); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(12, -8); c.quadraticCurveTo(56, -64 + fl, 94, -8 + fl); c.closePath(); c.fill();
      c.fillStyle = '#fbbf24'; c.beginPath(); c.moveTo(38, -8); c.lineTo(64, -2); c.lineTo(38, 6); c.closePath(); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(24, -10, 5, 0, Math.PI * 2); c.fill();
      c.restore(); vig(c, 0.28);
    },

    // 28. Tight Shoe vs Perfect Fit Sneaker
    shoe_size(c, sc, lt, now) {
      sky(c, '#1e1b4b', '#3b2868', '#0f172a', false, now);
      floor(c, H * 0.72, '#1e293b', '#06080f');
      const tight = sc <= 2;
      shadow(c, W / 2, H * 0.73, 210, 24, 0.48);
      c.save(); c.translate(W / 2, H * 0.62);
      const sg = c.createLinearGradient(0, -140, 0, 60);
      sg.addColorStop(0, tight ? '#f87171' : '#4ade80'); sg.addColorStop(1, tight ? '#991b1b' : '#15803d');
      c.fillStyle = sg;
      c.beginPath(); c.moveTo(-185, 58); c.lineTo(-185, -138); c.lineTo(-52, -138); c.lineTo(28, -22); c.quadraticCurveTo(188, -12, 192, 58); c.closePath(); c.fill();
      c.fillStyle = '#f8fafc'; c.beginPath(); c.roundRect(-188, 52, 384, 30, 14); c.fill();
      // Laces
      c.strokeStyle = '#fff'; c.lineWidth = 7;
      for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-40 + i * 32, -88 + i * 26); c.lineTo(4 + i * 32, -96 + i * 26); c.stroke(); }
      c.fillStyle = '#fff'; c.font = '800 40px "Segoe UI",sans-serif'; c.textAlign = 'center';
      c.fillText(tight ? 'Hurts to Walk!' : 'Perfect Fit!', 0, -185);
      c.restore(); vig(c, 0.3);
    },

    // 29. Starfish on golden sunset beach
    starfish_beach(c, sc, lt, now) {
      sky(c, '#1e3a5f', '#f97316', '#fde68a', false, now);
      if (sc >= 3) orb(c, W / 2, H * 0.42, 74, '#fffbeb', 'rgba(251,191,36,0.52)', 300);
      c.fillStyle = '#0284c7'; c.fillRect(0, H * 0.56, W, H * 0.16);
      c.fillStyle = 'rgba(224,242,254,0.6)'; c.fillRect(0, H * 0.71, W, 14);
      floor(c, H * 0.72, '#d97706', '#78350f');
      const sy = sc >= 3 ? H * 0.62 + Math.sin(now * 3) * 10 : H * 0.79;
      shadow(c, W / 2, sy + 72, 108, 18, 0.36);
      c.save(); c.translate(W / 2, sy); c.rotate(sc >= 3 ? now * 0.5 : 0);
      const sg = c.createRadialGradient(-16, -16, 12, 0, 0, 120); sg.addColorStop(0, '#fdba74'); sg.addColorStop(1, '#c2410c');
      c.fillStyle = sg; c.beginPath();
      for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 === 0 ? 118 : 48; if (i === 0) c.moveTo(Math.cos(a) * r, Math.sin(a) * r); else c.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      c.closePath(); c.fill();
      c.fillStyle = '#fff7ed'; for (let i = 0; i < 5; i++) { const a = i * Math.PI * 0.4 - Math.PI / 2; c.beginPath(); c.arc(Math.cos(a) * 58, Math.sin(a) * 58, 8, 0, Math.PI * 2); c.fill(); }
      c.restore(); vig(c, 0.24);
    },

    // 30. Chasing Sunlight — Shadow follows behind
    shadow_sun(c, sc, lt, now) {
      sky(c, '#1e2959', '#d97742', '#fef08a', false, now);
      orb(c, sc >= 3 ? W * 0.78 : W * 0.24, H * 0.36, 104, '#fffbeb', 'rgba(251,191,36,0.54)', 380);
      floor(c, H * 0.74, '#78350f', '#241006');
      c.fillStyle = 'rgba(0,0,0,0.5)';
      c.beginPath(); c.moveTo(W / 2 - 28, H * 0.74); c.lineTo(W / 2 + 28, H * 0.74);
      c.lineTo(sc >= 3 ? 90 : 970, H * 0.89); c.lineTo(sc >= 3 ? 210 : 830, H * 0.89); c.closePath(); c.fill();
      // Silhouetted bold human with scarf & golden rim
      c.fillStyle = '#0f172a';
      c.beginPath(); c.arc(W / 2, H * 0.46, 36, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.roundRect(W / 2 - 30, H * 0.5, 60, 148, 22); c.fill();
      c.fillRect(W / 2 - 24, H * 0.64, 18, 102); c.fillRect(W / 2 + 6, H * 0.64, 18, 102);
      c.fillStyle = '#f59e0b'; c.beginPath(); c.moveTo(W / 2 - 12, H * 0.51); c.quadraticCurveTo(W / 2 - 74, H * 0.55 + Math.sin(now * 4) * 14, W / 2 - 110, H * 0.59); c.lineTo(W / 2 - 96, H * 0.62); c.closePath(); c.fill();
      vig(c, 0.25);
    },

    // 31. Donkey climbing dry brick well (falling dirt + shake-off + step out!)
    donkey_well(c, sc, lt, now, p) {
      sky(c, '#0c4a6e', '#0284c7', '#fde68a', false, now);
      c.fillStyle = '#3b2416'; c.fillRect(0, H * 0.4, W, H * 0.6);
      c.fillStyle = '#1e293b'; c.fillRect(290, H * 0.4, 500, H * 0.6);
      c.strokeStyle = '#475569'; c.lineWidth = 4;
      for (let y = H * 0.44; y < H; y += 52) { c.beginPath(); c.moveTo(290, y); c.lineTo(790, y); c.stroke(); }
      const pileH = sc === 0 ? 45 : sc === 1 ? 45 + p * 130 : sc === 2 ? 175 + p * 165 : sc === 3 ? 340 + p * 190 : 640;
      c.fillStyle = '#78350f'; c.fillRect(290, H - Math.min(H * 0.6, pileH), 500, Math.min(H * 0.6, pileH));
      // Falling brown dirt clods pouring down in sc 1-3!
      if (sc >= 1 && sc <= 3) {
        c.fillStyle = '#b45309';
        for (let i = 0; i < 14; i++) {
          const dx = 360 + (i * 29) % 360;
          const dy = H * 0.38 + ((now * 380 + i * 70) % (H * 0.42));
          c.beginPath(); c.arc(dx, dy, 10 + (i % 3) * 4, 0, Math.PI * 2); c.fill();
        }
      }
      const dx = sc >= 4 ? W / 2 + p * 280 : W / 2;
      const shake = sc === 3 ? Math.sin(now * 28) * 8 : 0;
      const dy = sc >= 4 ? H * 0.4 - 76 : H - pileH - 76;
      c.save(); c.translate(dx + shake, dy);
      // Tufted tail
      c.strokeStyle = '#64748b'; c.lineWidth = 9; c.beginPath(); c.moveTo(-74, -12); c.quadraticCurveTo(-110, 8, -104, 40); c.stroke();
      c.fillStyle = '#334155'; c.beginPath(); c.ellipse(-104, 46, 9, 16, 0.2, 0, Math.PI * 2); c.fill();
      // 4 legs with dark hooves
      [[-50, '#64748b'], [-30, '#94a3b8'], [28, '#64748b'], [48, '#94a3b8']].forEach(([lx, col]) => {
        c.fillStyle = col; c.fillRect(lx, 18, 20, 56);
        c.fillStyle = '#0f172a'; c.fillRect(lx - 2, 70, 24, 12);
      });
      // Rounded body & dark neck mane
      c.fillStyle = '#94a3b8'; c.beginPath(); c.ellipse(0, 0, 80, 50, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#cbd5e1'; c.beginPath(); c.ellipse(0, 22, 54, 22, 0, 0, Math.PI * 2); c.fill();
      // Neck + tufted dark mane
      c.fillStyle = '#94a3b8'; c.beginPath(); c.moveTo(42, -14); c.lineTo(68, -74); c.lineTo(96, -62); c.lineTo(68, 12); c.closePath(); c.fill();
      c.strokeStyle = '#334155'; c.lineWidth = 10; c.beginPath(); c.moveTo(44, -22); c.lineTo(66, -78); c.stroke();
      // Upright long donkey ears with cream inner cups
      [-10, 14].forEach(ox => {
        c.fillStyle = '#94a3b8'; c.beginPath(); c.ellipse(72 + ox, -112, 11, 40, ox * 0.015, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#e2e8f0'; c.beginPath(); c.ellipse(72 + ox, -112, 5, 28, ox * 0.015, 0, Math.PI * 2); c.fill();
      });
      // Sculpted donkey head + light muzzle + nose + bright eye
      c.fillStyle = '#94a3b8'; c.beginPath(); c.ellipse(90, -64, 42, 26, 0.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#e2e8f0'; c.beginPath(); c.ellipse(122, -52, 20, 16, 0.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(92, -72, 5, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(130, -56, 3.5, 0, Math.PI * 2); c.fill();
      c.restore(); vig(c, 0.28);
    },

    // 32. Dew-sparkling Spider Web
    spider_web(c, sc, lt, now) {
      sky(c, '#0b1020', '#1e293b', '#060a14', true, now);
      const cx = W / 2, cy = H * 0.48, rings = sc === 0 ? 2 : sc === 1 ? 1 : sc === 2 ? 3 : sc === 3 ? 4 : 6;
      c.strokeStyle = 'rgba(226,232,240,0.72)'; c.lineWidth = 4;
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * 330, cy + Math.sin(a) * 330); c.stroke(); }
      for (let r = 1; r <= rings; r++) { c.beginPath(); c.arc(cx, cy, r * 48, 0, Math.PI * 2); c.stroke(); }
      const sy = cy - 42 + Math.sin(now * 3) * 44;
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(cx, sy, 28, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#94a3b8'; c.lineWidth = 6;
      for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(cx - 20, sy); c.lineTo(cx - 60, sy + k * 26); c.moveTo(cx + 20, sy); c.lineTo(cx + 60, sy + k * 26); c.stroke(); }
      c.fillStyle = '#ef4444'; c.beginPath(); c.arc(cx - 9, sy - 6, 4, 0, Math.PI * 2); c.arc(cx + 9, sy - 6, 4, 0, Math.PI * 2); c.fill();
      motes(c, now, 'rgba(186,230,253,0.4)'); vig(c, 0.34);
    },

    // 33. Detailed Segmented Lobster shedding tight shell
    lobster_shell(c, sc, lt, now) {
      sky(c, '#042138', '#0369a1', '#082f49', false, now);
      floor(c, H * 0.78, '#1e293b', '#040812');
      const sz = sc <= 2 ? 0.96 : 1.3;
      if (sc >= 3) orb(c, W / 2, H * 0.54, 42, '#fde047', 'rgba(251,191,36,0.4)', 320);
      c.save(); c.translate(W / 2, H * 0.58 + Math.sin(now * 2) * 12); c.scale(sz, sz);
      // Walking legs below carapace
      c.strokeStyle = '#991b1b'; c.lineWidth = 7; c.lineCap = 'round';
      [-32, -8, 16, 40].forEach(lx => { c.beginPath(); c.moveTo(lx, 36); c.lineTo(lx - 14, 72); c.lineTo(lx - 26, 94); c.stroke(); });
      // Fanned lobster tail flipper
      c.fillStyle = sc <= 2 ? '#7f1d1d' : '#dc2626';
      [-0.5, 0, 0.5].forEach(a => { c.save(); c.translate(-172, 0); c.rotate(a); c.beginPath(); c.ellipse(-34, 0, 38, 16, 0, 0, Math.PI * 2); c.fill(); c.restore(); });
      // 4 overlapping segmented tail plates
      for (let i = 0; i < 4; i++) {
        c.fillStyle = i % 2 === 0 ? (sc <= 2 ? '#7f1d1d' : '#dc2626') : (sc <= 2 ? '#991b1b' : '#ef4444');
        c.beginPath(); c.ellipse(-148 + i * 32, 0, 26, 36 + i * 5, 0, 0, Math.PI * 2); c.fill();
      }
      // Main carapace body
      c.fillStyle = sc <= 2 ? '#991b1b' : '#ef4444';
      c.beginPath(); c.ellipse(26, 0, 92, 52, 0, 0, Math.PI * 2); c.fill();
      // Sweeping antennae & stalked eyes
      c.strokeStyle = '#fca5a5'; c.lineWidth = 4.5;
      c.beginPath(); c.moveTo(110, -14); c.bezierCurveTo(185, -90, 240, -110, 278, -62); c.moveTo(110, 10); c.bezierCurveTo(180, -32, 224, -46, 264, -10); c.stroke();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(106, -24, 7, 0, Math.PI * 2); c.arc(106, 20, 7, 0, Math.PI * 2); c.fill();
      // Heavy asymmetrical pincer claws!
      c.strokeStyle = '#dc2626'; c.lineWidth = 18; c.beginPath(); c.moveTo(96, -26); c.lineTo(148, -56); c.moveTo(96, 26); c.lineTo(148, 56); c.stroke();
      c.fillStyle = sc <= 2 ? '#b91c1c' : '#f87171';
      c.beginPath(); c.arc(178, -62, 34, 0.35, Math.PI * 1.9); c.fill();
      c.beginPath(); c.arc(176, 62, 30, -Math.PI * 0.9, Math.PI * 0.65); c.fill();
      c.restore(); motes(c, now, 'rgba(186,230,253,0.42)'); vig(c, 0.3);
    },

    // 34. Bridging the broken canyon gap
    bridge_gap(c, sc, lt, now) {
      sky(c, '#1e2959', '#9d4a6e', '#fde68a', false, now);
      if (sc >= 4) orb(c, W / 2, H * 0.34, 92, '#fffbeb', 'rgba(251,191,36,0.5)', 320);
      c.fillStyle = '#0f172a'; c.fillRect(0, H * 0.58, 340, H * 0.45); c.fillRect(740, H * 0.58, 360, H * 0.45);
      const n = Math.min(5, sc + 1);
      for (let i = 0; i < n; i++) {
        c.fillStyle = '#d97706'; c.strokeStyle = '#451a03'; c.lineWidth = 4;
        c.beginPath(); c.roundRect(340 + i * 80, H * 0.58, 74, 28, 6); c.fill(); c.stroke();
      }
      vig(c, 0.28);
    },

    // 35. Two Sculpted Wolves (Dark Anger vs White Peace)
    two_wolves(c, sc, lt, now) {
      sky(c, '#0a081e', '#2e2458', '#141226', true, now);
      orb(c, W / 2, 290, 78, '#fffbeb', 'rgba(226,232,240,0.34)', 300);
      floor(c, H * 0.76, '#0b0f19', '#03050a');
      const drawW = (x, col, hi, glow, sz, dir) => {
        c.save(); c.translate(x, H * 0.7); c.scale(dir * sz, sz);
        // Thick wolf neck fur ruff
        c.fillStyle = col;
        c.beginPath(); c.moveTo(-78, 36); c.lineTo(-92, -62); c.lineTo(-64, -142); c.lineTo(-42, -214); c.lineTo(-8, -148);
        c.lineTo(36, -146); c.lineTo(84, -92); c.lineTo(106, -66); c.lineTo(54, -44); c.lineTo(24, 36); c.closePath(); c.fill();
        // Secondary fur cheek highlight
        c.fillStyle = hi; c.beginPath(); c.moveTo(-58, -50); c.lineTo(10, -82); c.lineTo(54, -64); c.lineTo(20, -28); c.closePath(); c.fill();
        // Nose & fierce glowing eye
        c.fillStyle = '#090d16'; c.beginPath(); c.arc(104, -68, 9, 0, Math.PI * 2); c.fill();
        c.fillStyle = glow; c.beginPath(); c.ellipse(26, -108, 13, 7, -0.25, 0, Math.PI * 2); c.fill();
        c.restore();
      };
      drawW(275, '#1f2937', '#334155', '#ef4444', sc <= 2 ? 1.15 : 0.8, 1);
      drawW(805, '#e2e8f0', '#cbd5e1', '#38bdf8', sc >= 3 ? 1.24 : 0.85, -1);
      vig(c, 0.36);
    },

    // 36. Sleek Perched Crow dropping pebbles in pot (animated splash & rise!)
    crow_pot(c, sc, lt, now, p) {
      sky(c, '#0c4a6e', '#0284c7', '#fef08a', false, now);
      floor(c, H * 0.76, '#78350f', '#241006');
      shadow(c, W / 2, H * 0.78, 165, 22, 0.45);
      c.fillStyle = '#9a3412'; c.beginPath(); c.roundRect(W / 2 - 142, H * 0.48, 284, 304, 64); c.fill();
      const lvl = sc === 0 ? 0.22 : sc === 1 ? 0.25 + p * 0.14 : sc === 2 ? 0.39 + p * 0.2 : sc === 3 ? 0.59 + p * 0.24 : 0.88;
      c.fillStyle = '#38bdf8'; c.fillRect(W / 2 - 115, H * 0.76 - 260 * lvl, 230, 260 * lvl);
      c.fillStyle = '#64748b'; for (let i = 0; i < sc + 2; i++) { c.beginPath(); c.arc(W / 2 - 55 + (i % 3) * 55, H * 0.73 - Math.floor(i / 3) * 28, 22, 0, Math.PI * 2); c.fill(); }
      // Animated falling pebble into pot during sc 2-3!
      if (sc === 2 || sc === 3) {
        const py = H * 0.45 + ((now * 320) % 240);
        c.fillStyle = '#94a3b8'; c.beginPath(); c.arc(W / 2 + 12, py, 12, 0, Math.PI * 2); c.fill();
      }
      // Realistic perched crow bending down to drink in sc 4!
      c.save(); c.translate(W / 2 + 128, H * 0.47); c.rotate(sc === 4 ? -0.45 : 0);
      // Legs & toes
      c.strokeStyle = '#334155'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(-6, 12); c.lineTo(-10, 34); c.moveTo(8, 12); c.lineTo(12, 34); c.stroke();
      // Fanned dark tail
      c.fillStyle = '#090d16'; c.beginPath(); c.moveTo(28, 4); c.lineTo(86, 46); c.lineTo(68, 62); c.lineTo(18, 14); c.closePath(); c.fill();
      // Sleek body, wing sheen & head
      c.fillStyle = '#0f172a'; c.beginPath(); c.ellipse(0, -4, 42, 26, 0.3, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#1e293b'; c.beginPath(); c.ellipse(6, -6, 30, 14, 0.35, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(-28, -32, 24, 0, Math.PI * 2); c.fill();
      // Sharp curved beak holding small pebble!
      c.fillStyle = '#334155'; c.beginPath(); c.moveTo(-46, -38); c.lineTo(-92, -24); c.lineTo(-46, -20); c.closePath(); c.fill();
      if (sc <= 3) { c.fillStyle = '#94a3b8'; c.beginPath(); c.arc(-84, -20, 11, 0, Math.PI * 2); c.fill(); }
      c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(-34, -36, 3.8, 0, Math.PI * 2); c.fill();
      c.restore(); vig(c, 0.24);
    },

    // 37. Patterned Tortoise & Cute Sleeping Hare
    tortoise_hare(c, sc, lt, now, p) {
      sky(c, '#064e3b', '#15803d', '#fde68a', false, now);
      floor(c, H * 0.72, '#365314', '#0f1f06');
      c.strokeStyle = '#fff'; c.lineWidth = 10; c.beginPath(); c.moveTo(910, H * 0.74); c.lineTo(910, H * 0.48); c.stroke();
      c.fillStyle = '#ef4444'; c.fillRect(910, H * 0.48, 100, 62);
      // Scene 0: Hare sprints ahead; Scene 1-3: Hare sleeps while tortoise passes; Scene 4: Hare wakes shocked!
      const hx = sc === 0 ? 180 + p * 340 : 520;
      const sleeping = sc >= 1 && sc <= 3;
      c.save(); c.translate(hx, H * 0.71 - (sc === 0 ? Math.abs(Math.sin(now * 10)) * 22 : 0));
      shadow(c, 0, 14, 82, 14, 0.38);
      c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(-62, -16, 18, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#d4a373'; c.beginPath(); c.ellipse(0, -22, 62, 36, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(54, -26, 28, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(36, -56, 12, 36, -0.5, 0, Math.PI * 2); c.ellipse(54, -58, 10, 34, -0.3, 0, Math.PI * 2); c.fill();
      if (sleeping) {
        c.strokeStyle = '#29150b'; c.lineWidth = 3.5; c.beginPath(); c.arc(62, -28, 7, 0.2, Math.PI - 0.2); c.stroke();
        c.fillStyle = '#fff'; c.font = '800 30px sans-serif'; c.fillText('zZ', 82, -62 - (now * 18) % 24);
      } else {
        c.fillStyle = '#0f172a'; c.beginPath(); c.arc(62, -28, 5, 0, Math.PI * 2); c.fill();
        if (sc >= 4) { c.fillStyle = '#ef4444'; c.font = '900 42px sans-serif'; c.fillText('!', 78, -68); }
      }
      c.restore();
      // Detailed patterned Tortoise marching steadily!
      const tx = sc === 0 ? 150 + p * 60 : 210 + ((sc - 1 + p) / 4) * 690;
      c.save(); c.translate(tx, H * 0.71);
      shadow(c, 0, 14, 72, 13, 0.42);
      c.fillStyle = '#4ade80'; c.fillRect(-46, -12, 22, 22); c.fillRect(22, -12, 22, 22);
      c.fillStyle = '#4ade80'; c.beginPath(); c.ellipse(68, -24, 24, 16, -0.1, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(76, -28, 3.5, 0, Math.PI * 2); c.fill();
      // Domed shell with hexagonal scute highlights
      c.fillStyle = '#14532d'; c.beginPath(); c.arc(0, -8, 60, Math.PI, 0); c.closePath(); c.fill();
      c.strokeStyle = '#86efac'; c.lineWidth = 3.5;
      c.beginPath(); c.arc(-26, -28, 18, 0, Math.PI * 2); c.arc(0, -40, 20, 0, Math.PI * 2); c.arc(26, -28, 18, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#eab308'; c.fillRect(-62, -10, 124, 8);
      c.restore(); vig(c, 0.22);
    },

    // 38. Firewood logs burning together vs alone
    fire_wood_log(c, sc, lt, now) {
      sky(c, '#050814', '#161b33', '#0a0d18', true, now);
      floor(c, H * 0.76, '#140c0a', '#060302');
      const sz = (sc >= 3 || sc === 0) ? 1.38 : 0.42;
      orb(c, W / 2, H * 0.66, 28 * sz, '#fef08a', 'rgba(249,115,22,0.52)', 400 * sz);
      c.fillStyle = '#451a03'; c.beginPath(); c.roundRect(W / 2 - 120, H * 0.74, 240, 28, 10); c.fill();
      c.fillStyle = '#f97316'; c.beginPath(); c.moveTo(W / 2 - 58 * sz, H * 0.74); c.quadraticCurveTo(W / 2, H * 0.74 - 200 * sz, W / 2 + 58 * sz, H * 0.74); c.closePath(); c.fill();
      c.fillStyle = '#fde047'; c.beginPath(); c.moveTo(W / 2 - 28 * sz, H * 0.74); c.quadraticCurveTo(W / 2, H * 0.74 - 115 * sz, W / 2 + 28 * sz, H * 0.74); c.closePath(); c.fill();
      motes(c, now, 'rgba(253,224,71,0.5)'); vig(c, 0.36);
    },

    // 39. Brass Compass in Storm
    compass_storm(c, sc, lt, now) {
      sky(c, '#091834', '#1e3a5f', '#040a14', true, now);
      const cx = W / 2, cy = H * 0.5;
      orb(c, cx, cy, 44, '#fde047', 'rgba(251,191,36,0.42)', 360);
      c.fillStyle = '#0f172a'; c.strokeStyle = '#fbbf24'; c.lineWidth = 24;
      c.beginPath(); c.arc(cx, cy, 224, 0, Math.PI * 2); c.fill(); c.stroke();
      const ang = sc <= 2 ? Math.sin(now * 5) * 0.45 : 0;
      c.save(); c.translate(cx, cy); c.rotate(ang);
      c.fillStyle = '#ef4444'; c.beginPath(); c.moveTo(0, -172); c.lineTo(34, 0); c.lineTo(-34, 0); c.closePath(); c.fill();
      c.fillStyle = '#f8fafc'; c.beginPath(); c.moveTo(0, 172); c.lineTo(34, 0); c.lineTo(-34, 0); c.closePath(); c.fill();
      c.fillStyle = '#fbbf24'; c.beginPath(); c.arc(0, 0, 18, 0, Math.PI * 2); c.fill();
      c.restore(); vig(c, 0.34);
    },

    // 40. Sparrow healing & soaring
    broken_wing(c, sc, lt, now, p) {
      sky(c, sc >= 3 ? '#1e3a8a' : '#1b263b', sc >= 3 ? '#f59e0b' : '#415a77', '#fef08a', false, now);
      const bx = sc <= 2 ? W / 2 : W / 2 - 140 + p * 340;
      const by = sc <= 2 ? H * 0.62 : H * 0.42 - p * 90;
      const fl = sc >= 3 ? Math.sin(now * 6) * 34 : 0;
      c.save(); c.translate(bx, by);
      c.fillStyle = '#f59e0b';
      c.beginPath(); c.ellipse(0, 0, 58, 40, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(-12, -8); c.quadraticCurveTo(-78, -68 + fl, -130, -6 + fl); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(12, -8); c.quadraticCurveTo(78, -68 + fl, 130, -6 + fl); c.closePath(); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(34, -10, 6, 0, Math.PI * 2); c.fill();
      c.restore(); if (sc <= 2) floor(c, H * 0.67, '#3b2416', '#120a05'); vig(c, 0.25);
    },

    // 41. Balance Scale
    scale_balance(c, sc, lt, now) {
      sky(c, '#0f172a', '#1e293b', '#04070e', false, now);
      const tilt = sc <= 2 ? 0.34 : 0;
      c.fillStyle = '#fbbf24'; c.fillRect(W / 2 - 18, H * 0.4, 36, 344); c.beginPath(); c.roundRect(W / 2 - 148, H * 0.72, 296, 30, 12); c.fill();
      c.save(); c.translate(W / 2, H * 0.42); c.rotate(tilt);
      c.fillRect(-290, -14, 580, 28);
      c.fillStyle = '#ef4444'; c.beginPath(); c.roundRect(-306, 40, 126, 98, 20); c.fill();
      c.fillStyle = '#22c55e'; c.beginPath(); c.roundRect(180, 40, 126, 98, 20); c.fill();
      c.restore(); vig(c, 0.3);
    },

    // 42. Shared Umbrella in Rain
    umbrella_share(c, sc, lt, now) {
      sky(c, '#0f172a', '#1e3a5f', '#090d16', true, now);
      floor(c, H * 0.76, '#0b1220', '#03050a');
      c.fillStyle = '#ef4444'; c.beginPath(); c.arc(W / 2, H * 0.48, 224, Math.PI, 0); c.closePath(); c.fill();
      c.strokeStyle = '#e2e8f0'; c.lineWidth = 10; c.beginPath(); c.moveTo(W / 2, H * 0.48); c.lineTo(W / 2, H * 0.66); c.stroke();
      [W / 2 - 75, W / 2 + 75].forEach(x => {
        c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(x, H * 0.56, 30, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.roundRect(x - 24, H * 0.59, 48, 122, 20); c.fill();
      });
      vig(c, 0.3);
    },

    // 43. Ornate Hourglass
    hourglass_sand(c, sc, lt, now) {
      sky(c, '#0b1020', '#2b1d38', '#090a12', true, now);
      const cx = W / 2, cy = H * 0.5, frac = Math.min(0.95, 0.15 + sc * 0.16);
      c.fillStyle = '#fbbf24'; c.beginPath(); c.roundRect(cx - 178, cy - 266, 356, 28, 12); c.roundRect(cx - 178, cy + 238, 356, 28, 12); c.fill();
      c.fillStyle = 'rgba(226,232,240,0.18)';
      c.beginPath(); c.moveTo(cx - 144, cy - 238); c.lineTo(cx + 144, cy - 238); c.lineTo(cx + 22, cy); c.lineTo(cx + 144, cy + 238); c.lineTo(cx - 144, cy + 238); c.lineTo(cx - 22, cy); c.closePath(); c.fill();
      c.fillStyle = '#fbbf24'; c.fillRect(cx - 122, cy + 238 - 172 * frac, 244, 172 * frac); c.fillRect(cx - 5, cy, 10, 238);
      motes(c, now); vig(c, 0.34);
    },

    // 44. Overflowing Teacup with animated pouring teapot!
    tea_cup_overflow(c, sc, lt, now, p) {
      sky(c, '#1c120d', '#451a03', '#140c0a', false, now);
      floor(c, H * 0.72, '#29150b', '#0d0704');
      // Tilted teapot pouring hot golden tea!
      if (sc <= 2 || sc === 4) {
        c.save(); c.translate(W / 2 + 170, H * 0.34); c.rotate(-0.55);
        c.fillStyle = '#e2e8f0'; c.beginPath(); c.ellipse(0, 0, 88, 64, 0, 0, Math.PI * 2); c.fill();
        c.fillRect(-130, -14, 58, 26); c.restore();
        c.fillStyle = '#d97706'; c.fillRect(W / 2 + 38, H * 0.39, 14, 150);
      }
      c.fillStyle = '#f8fafc'; c.beginPath(); c.roundRect(W / 2 - 148, H * 0.5, 296, 224, 44); c.fill();
      c.strokeStyle = '#f8fafc'; c.lineWidth = 22; c.beginPath(); c.arc(W / 2 + 150, H * 0.6, 46, -Math.PI * 0.5, Math.PI * 0.5); c.stroke();
      const fill = sc === 3 ? 0.15 : sc === 4 ? 0.15 + p * 0.7 : 1.0;
      c.fillStyle = '#b45309'; c.beginPath(); c.ellipse(W / 2, H * 0.7 - 175 * fill, 132, 28, 0, 0, Math.PI * 2); c.fill();
      if (sc <= 2) { c.fillRect(W / 2 + 122, H * 0.52, 22, 190); c.fillRect(W / 2 - 142, H * 0.52, 22, 190); }
      vig(c, 0.32);
    },

    // 45. Lock hit by bouncing hammer -> unlocked by turning golden key!
    lock_key(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#050812', true, now);
      const open = sc >= 3;
      // Swinging hammer bouncing off in sc 0-1
      if (sc <= 1) {
        const hit = Math.sin(now * 8) * 0.55;
        c.save(); c.translate(220, H * 0.44); c.rotate(hit);
        c.fillStyle = '#78350f'; c.fillRect(0, -10, 210, 20);
        c.fillStyle = '#64748b'; c.fillRect(195, -44, 64, 88); c.restore();
      }
      // Golden key sliding into keyhole & turning in sc 2-4!
      if (sc >= 2) {
        const kx = sc === 2 ? W / 2 + 280 - p * 260 : W / 2;
        c.save(); c.translate(kx, H * 0.56); c.rotate(sc >= 3 ? Math.min(1.57, p * 2.2) : 0);
        c.fillStyle = '#facc15'; c.beginPath(); c.arc(92, 0, 32, 0, Math.PI * 2); c.fill();
        c.fillRect(0, -8, 86, 16); c.restore();
      }
      c.strokeStyle = '#e2e8f0'; c.lineWidth = 36; c.beginPath(); c.arc(W / 2, H * (open ? 0.34 : 0.42), 112, Math.PI, 0); c.stroke();
      c.fillStyle = open ? '#22c55e' : '#f59e0b'; c.beginPath(); c.roundRect(W / 2 - 170, H * 0.44, 340, 285, 44); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(W / 2, H * 0.56, 38, 0, Math.PI * 2); c.fill(); c.fillRect(W / 2 - 15, H * 0.58, 30, 72);
      if (open) orb(c, W / 2, H * 0.56, 26, '#bbf7d0', 'rgba(74,222,128,0.45)', 300);
      vig(c, 0.32);
    },

    // 46. Two Connected Trees & Glowing Roots
    two_trees_root(c, sc, lt, now) {
      sky(c, '#0c4a6e', '#15803d', '#fde68a', false, now);
      floor(c, H * 0.64, '#3b2416', '#120a05');
      [330, 750].forEach(tx => {
        c.fillStyle = '#2c180e'; c.fillRect(tx - 26, H * 0.34, 52, H * 0.32);
        c.fillStyle = '#22c55e'; c.beginPath(); c.arc(tx, H * 0.32, 130, 0, Math.PI * 2); c.fill();
      });
      c.strokeStyle = '#fbbf24'; c.lineWidth = 11;
      c.beginPath(); c.moveTo(330, H * 0.66); c.quadraticCurveTo(W / 2, H * 0.85, 750, H * 0.66); c.stroke();
      vig(c, 0.24);
    },

    // 47. Glowing Lantern Next Step
    lantern_path(c, sc, lt, now) {
      sky(c, '#050814', '#161b33', '#090d16', true, now);
      floor(c, H * 0.72, '#0b1020', '#03050a');
      const lx = W / 2, ly = H * 0.54;
      orb(c, lx, ly, 38, '#fef08a', 'rgba(251,191,36,0.55)', 400);
      c.fillStyle = '#fef08a'; c.strokeStyle = '#78350f'; c.lineWidth = 12;
      c.beginPath(); c.roundRect(lx - 60, ly - 80, 120, 160, 22); c.fill(); c.stroke();
      for (let i = 0; i < 4; i++) { c.fillStyle = `rgba(254,240,138,${0.6 - i * 0.14})`; c.beginPath(); c.ellipse(lx, H * 0.76 + i * 54, 114 + i * 42, 18, 0, 0, Math.PI * 2); c.fill(); }
      motes(c, now); vig(c, 0.38);
    },

    // 48. Open Book Pages (animated page flipping past the stained page!)
    book_pages(c, sc, lt, now, p) {
      sky(c, '#1e2959', '#4c2c52', '#fef08a', false, now);
      c.fillStyle = '#f8fafc';
      c.beginPath(); c.roundRect(156, H * 0.36, 372, 424, 20); c.roundRect(552, H * 0.36, 372, 424, 20); c.fill();
      c.fillStyle = '#78350f'; c.fillRect(528, H * 0.35, 24, 444);
      c.strokeStyle = '#cbd5e1'; c.lineWidth = 8;
      for (let y = 0; y < 8; y++) { c.beginPath(); c.moveTo(210, H * 0.43 + y * 42); c.lineTo(480, H * 0.43 + y * 42); c.stroke(); }
      if (sc <= 1) { c.fillStyle = '#dc2626'; c.beginPath(); c.roundRect(610, H * 0.44, 240, 120, 16); c.fill(); }
      else if (sc === 2) {
        // Animated flipping white sheet turning right -> left!
        const fw = Math.cos(p * Math.PI) * 365;
        c.fillStyle = '#e2e8f0'; c.fillRect(540, H * 0.36, fw, 424);
      } else {
        c.strokeStyle = '#94a3b8'; c.lineWidth = 7;
        for (let y = 0; y < 8; y++) { c.beginPath(); c.moveTo(600, H * 0.43 + y * 42); c.lineTo(870, H * 0.43 + y * 42); c.stroke(); }
        orb(c, 738, H * 0.56, 26, '#fef08a', 'rgba(251,191,36,0.45)', 240);
      }
      vig(c, 0.28);
    },

    // 49. Glowing Coin Jar Savings
    coin_jar(c, sc, lt, now) {
      sky(c, '#0f172a', '#1e3a5f', '#090d16', true, now);
      floor(c, H * 0.78, '#1e293b', '#05080f');
      c.strokeStyle = 'rgba(248,250,252,0.8)'; c.lineWidth = 12;
      c.beginPath(); c.roundRect(W / 2 - 178, H * 0.38, 356, 395, 52); c.stroke();
      const fill = Math.min(1, 0.14 + sc * 0.17);
      c.fillStyle = '#facc15'; c.beginPath(); c.roundRect(W / 2 - 156, H * 0.76 - 332 * fill, 312, 332 * fill, 32); c.fill();
      const cy = H * 0.16 + ((now * 260) % 240);
      c.fillStyle = '#fde047'; c.strokeStyle = '#ca8a04'; c.lineWidth = 6;
      c.beginPath(); c.arc(W / 2, cy, 36, 0, Math.PI * 2); c.fill(); c.stroke();
      motes(c, now); vig(c, 0.32);
    },

    // 50. === HERO UPGRADE: REAL BEVELED REFLECTIVE MIRROR & SPIDER-WEB CRACK ===
    mirror_crack(c, sc, lt, now, p) {
      // Warm indoor room wall & dresser shelf
      sky(c, '#161b2e', '#262f4a', '#1b1e2e', false, now);
      floor(c, H * 0.75, '#452814', '#140c06');
      // Subtle hanging hook & cord on wall when hung
      const fall = sc === 1 ? Math.min(1, p * 1.4) : 0;
      const my = sc === 1 ? H * 0.5 + fall * 135 : H * 0.5;
      const tilt = sc === 1 ? fall * 0.16 : 0;

      if (sc !== 1) {
        c.strokeStyle = '#94a3b8'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(W / 2, H * 0.2); c.lineTo(W / 2 - 150, H * 0.28); c.moveTo(W / 2, H * 0.2); c.lineTo(W / 2 + 150, H * 0.28); c.stroke();
        c.fillStyle = '#fbbf24'; c.beginPath(); c.arc(W / 2, H * 0.2, 12, 0, Math.PI * 2); c.fill();
      }
      shadow(c, W / 2, H * 0.78, 225, 22, 0.45);

      c.save(); c.translate(W / 2, my); c.rotate(tilt);
      // Ornate beveled gold-bronze outer frame + silver inner trim
      const fg = c.createLinearGradient(-230, -270, 230, 270);
      fg.addColorStop(0, '#fde047'); fg.addColorStop(0.5, '#b45309'); fg.addColorStop(1, '#78350f');
      c.fillStyle = fg; c.beginPath(); c.roundRect(-224, -264, 448, 528, 36); c.fill();
      c.fillStyle = '#cbd5e1'; c.beginPath(); c.roundRect(-198, -238, 396, 476, 22); c.fill();

      // Glossy Reflective Mirror Glass!
      c.save();
      c.beginPath(); c.roundRect(-186, -226, 372, 452, 16); c.clip();
      const gg = c.createLinearGradient(-186, -226, 186, 226);
      gg.addColorStop(0, '#bae6fd'); gg.addColorStop(0.32, '#e0f2fe'); gg.addColorStop(0.65, '#7dd3fc'); gg.addColorStop(1, '#38bdf8');
      c.fillStyle = gg; c.fillRect(-186, -226, 372, 452);
      // Subtle reflected sunlit window silhouette inside mirror!
      c.fillStyle = 'rgba(255,255,255,0.28)';
      c.fillRect(-130, -170, 120, 160);
      // Diagonal animated specular glass sheen
      const sh = ((now * 140) % 700) - 350;
      c.fillStyle = 'rgba(255,255,255,0.42)';
      c.beginPath(); c.moveTo(sh - 90, -240); c.lineTo(sh - 30, -240); c.lineTo(sh - 190, 240); c.lineTo(sh - 250, 240); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(sh - 10, -240); c.lineTo(sh + 16, -240); c.lineTo(sh - 144, 240); c.lineTo(sh - 170, 240); c.closePath(); c.fill();

      // Spider-web fracture lines across glass from impact point (sc >= 1)!
      if (sc >= 1) {
        const ix = 18, iy = 24;
        c.strokeStyle = '#0f172a'; c.lineWidth = 6; c.lineCap = 'round';
        [[ix, iy, -140, -180], [ix, iy, 160, -160], [ix, iy, -170, 90], [ix, iy, 175, 130], [ix, iy, -40, 220], [ix, iy, 95, -220]].forEach(([x1, y1, x2, y2]) => {
          c.beginPath(); c.moveTo(x1, y1); c.lineTo((x1 + x2) * 0.5 + 14, (y1 + y2) * 0.5 - 12); c.lineTo(x2, y2); c.stroke();
        });
        c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2.5;
        c.beginPath(); c.arc(ix, iy, 58, 0.2, 5.2); c.stroke();
        c.beginPath(); c.arc(ix, iy, 118, 1.1, 4.6); c.stroke();
        // Translucent repair tape strips in sc >= 2 (still shows crack underneath!)
        if (sc >= 2) {
          c.fillStyle = 'rgba(254,240,138,0.45)';
          c.save(); c.translate(ix, iy); c.rotate(-0.4); c.fillRect(-52, -16, 104, 32); c.restore();
          c.save(); c.translate(-48, -68); c.rotate(0.6); c.fillRect(-38, -12, 76, 24); c.restore();
        }
      }
      c.restore();

      // Sparkles when spotless (sc 0)
      if (sc === 0) {
        orb(c, -110, -150, 12, '#fff', 'rgba(255,255,255,0.5)', 70);
        orb(c, 125, 130, 10, '#fff', 'rgba(255,255,255,0.5)', 60);
      }
      c.restore();

      // Falling glass shards on impact (sc 1)
      if (sc === 1 && p > 0.45) {
        c.fillStyle = '#e0f2fe';
        [[-120, 20], [95, 35], [-40, 48], [140, 16]].forEach(([ox, oy]) => {
          c.beginPath(); c.moveTo(W / 2 + ox, H * 0.74 + oy); c.lineTo(W / 2 + ox + 22, H * 0.74 + oy + 8); c.lineTo(W / 2 + ox + 8, H * 0.74 + oy + 22); c.closePath(); c.fill();
        });
      }
      motes(c, now); vig(c, 0.3);
    },
  };

  window.FABLE50_DRAWERS = Object.assign(window.FABLE50_DRAWERS || {}, D);
})();
