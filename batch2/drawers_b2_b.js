/* Batch 2 Bespoke Animated Drawers (76-100) — High-Detail Recognizable Characters & Props */
(function () {
  const W = 1080, H = 1920;
  function sky(c, a, b, d, st, now) {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, a); g.addColorStop(0.55, b); g.addColorStop(1, d);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (st) { c.fillStyle = 'rgba(255,255,255,0.55)'; for (let i = 0; i < 36; i++) { const x = (i * 197 + 41) % W, y = (i * 131 + 29) % (H * 0.56); c.beginPath(); c.arc(x, y, 1.5 + Math.sin(now * 2 + i) * 0.6, 0, Math.PI * 2); c.fill(); } }
  }
  function orb(c, x, y, r, col, glow, hr) {
    const g = c.createRadialGradient(x, y, r * 0.2, x, y, hr);
    g.addColorStop(0, col); g.addColorStop(0.35, glow); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, hr, 0, Math.PI * 2); c.fill();
    c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  }
  function floor(c, y, top, bot) {
    const g = c.createLinearGradient(0, y, 0, H);
    g.addColorStop(0, top); g.addColorStop(1, bot || '#05080f');
    c.fillStyle = g; c.fillRect(0, y, W, H - y);
  }
  function vig(c, al = 0.28) {
    const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.22, W / 2, H * 0.5, H * 0.72);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${al})`);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }

  const D = {
    mirror_mud(c, sc, lt, now, p) {
      sky(c, '#0e1b33', '#2563eb', '#93c5fd', false, now);
      floor(c, H * 0.58, sc <= 2 ? '#78350f' : '#0284c7', '#082f49');
      if (sc <= 2) {
        c.fillStyle = 'rgba(180,83,9,0.6)';
        for (let i = 0; i < 12; i++) { c.beginPath(); c.arc((i * 150 + now * 80) % W, H * 0.66 + (i % 3) * 35, 32, 0, Math.PI * 2); c.fill(); }
      } else { orb(c, W / 2, H * 0.68, 56, '#fffbeb', 'rgba(251,191,36,0.45)', 220); }
      vig(c);
    },
    lighthouse_fog(c, sc, lt, now, p) {
      sky(c, '#050814', '#1e293b', '#0b1220', true, now);
      floor(c, H * 0.74, '#0284c7', '#082f49');
      c.fillStyle = '#f8fafc'; c.fillRect(W / 2 - 44, H * 0.36, 88, H * 0.38);
      c.fillStyle = '#ef4444'; c.fillRect(W / 2 - 44, H * 0.46, 88, 64);
      orb(c, W / 2, H * 0.34, 34, '#fef08a', 'rgba(250,204,21,0.7)', 360);
      const bx = sc === 0 ? 120 : 120 + (sc + p) * 140;
      c.fillStyle = '#78350f'; c.beginPath(); c.moveTo(Math.min(780, bx), H * 0.7); c.lineTo(Math.min(780, bx) + 110, H * 0.7); c.lineTo(Math.min(780, bx) + 90, H * 0.74); c.lineTo(Math.min(780, bx) + 20, H * 0.74); c.closePath(); c.fill();
      vig(c);
    },
    magnet_dust(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#05080f', false, now);
      floor(c, H * 0.74, '#78350f', '#29150b');
      c.strokeStyle = '#ef4444'; c.lineWidth = 36; c.beginPath(); c.arc(W / 2, H * 0.36, 110, Math.PI, 0); c.stroke();
      c.fillStyle = '#cbd5e1'; c.fillRect(W / 2 - 128, H * 0.36, 36, 38); c.fillRect(W / 2 + 92, H * 0.36, 36, 38);
      const lift = sc <= 1 ? 0 : Math.min(1, (sc - 2 + p) / 2);
      for (let i = 0; i < 8; i++) {
        c.fillStyle = '#94a3b8'; c.beginPath(); c.arc(320 + i * 62, H * 0.72 - lift * 240, 14, 0, Math.PI * 2); c.fill();
      }
      vig(c);
    },
    feather_stone(c, sc, lt, now, p) {
      sky(c, '#141b2d', '#283655', '#0f172a', false, now);
      c.fillStyle = '#fbbf24'; c.fillRect(W / 2 - 16, H * 0.42, 32, 320);
      c.save(); c.translate(W / 2, H * 0.44); c.rotate(sc <= 1 ? -0.15 : 0.34);
      c.fillRect(-260, -12, 520, 24);
      c.fillStyle = '#f8fafc'; c.beginPath(); c.ellipse(-200, 56, 56, 22, 0.3, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#64748b'; c.beginPath(); c.arc(200, 74, 62, 0, Math.PI * 2); c.fill();
      c.restore(); vig(c);
    },
    bell_silent(c, sc, lt, now, p) {
      sky(c, '#1c120d', '#3b1d0b', '#0f0805', false, now);
      const sw = sc >= 2 ? Math.sin(now * 10) * 0.32 : 0;
      c.save(); c.translate(W / 2, H * 0.32); c.rotate(sw);
      c.fillStyle = '#fbbf24'; c.beginPath(); c.arc(0, 120, 130, Math.PI, 0); c.lineTo(150, 260); c.lineTo(-150, 260); c.closePath(); c.fill();
      c.fillStyle = '#b45309'; c.beginPath(); c.arc(0, 272, 26, 0, Math.PI * 2); c.fill();
      c.restore();
      if (sc >= 2) orb(c, W / 2, H * 0.48, 30, '#fef08a', 'rgba(250,204,21,0.55)', 300);
      vig(c);
    },
    frogs_cream(c, sc, lt, now, p) {
      sky(c, '#0e1b33', '#1e3a8a', '#0f172a', false, now);
      c.fillStyle = '#64748b'; c.fillRect(W / 2 - 190, H * 0.44, 380, 340);
      c.fillStyle = sc >= 3 ? '#fde047' : '#f8fafc'; c.fillRect(W / 2 - 170, H * 0.54, 340, 220);
      const fy = sc >= 3 ? H * 0.48 - Math.abs(Math.sin(now * 6)) * 120 : H * 0.58 + Math.sin(now * 10) * 14;
      c.fillStyle = '#22c55e'; c.beginPath(); c.ellipse(W / 2, fy, 52, 36, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(W / 2 - 18, fy - 24, 12, 0, Math.PI * 2); c.arc(W / 2 + 18, fy - 24, 12, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(W / 2 - 18, fy - 24, 6, 0, Math.PI * 2); c.arc(W / 2 + 18, fy - 24, 6, 0, Math.PI * 2); c.fill();
      vig(c);
    },
    fish_upstream(c, sc, lt, now, p) {
      sky(c, '#064e3b', '#0284c7', '#082f49', false, now);
      const fx = 220 + ((sc + p) / 4.8) * 620, fy = H * 0.54 + Math.sin(now * 6) * 24;
      c.fillStyle = '#f97316'; c.beginPath(); c.ellipse(fx, fy, 68, 36, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(fx - 56, fy); c.lineTo(fx - 98, fy - 28); c.lineTo(fx - 98, fy + 28); c.closePath(); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(fx + 36, fy - 10, 9, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(fx + 38, fy - 10, 5, 0, Math.PI * 2); c.fill();
      vig(c);
    },
    axe_sharp(c, sc, lt, now, p) {
      sky(c, '#064e3b', '#15803d', '#fde68a', false, now);
      floor(c, H * 0.74, '#451a03', '#1a0b02');
      c.fillStyle = '#78350f'; c.fillRect(620, H * 0.36, 110, H * 0.38);
      if (sc === 2) orb(c, W / 2, H * 0.54, 24, '#fef08a', 'rgba(250,204,21,0.75)', 240);
      c.save(); c.translate(420, H * 0.56); c.rotate(Math.sin(now * 8) * 0.4);
      c.fillStyle = '#78350f'; c.fillRect(0, -10, 180, 20);
      c.fillStyle = sc >= 2 ? '#e2e8f0' : '#64748b'; c.fillRect(150, -40, 56, 80);
      c.restore(); vig(c);
    },
    domino_tiny(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#05080f', false, now);
      floor(c, H * 0.74, '#334155', '#0b0f19');
      for (let i = 0; i < 5; i++) {
        const h = 70 + i * 75, x = 220 + i * 155, fallen = (sc + p) > i * 0.9;
        c.save(); c.translate(x, H * 0.74); c.rotate(fallen ? 1.15 : 0);
        c.fillStyle = i === 4 ? '#facc15' : '#38bdf8'; c.fillRect(-18, -h, 36, h);
        c.restore();
      }
      vig(c);
    },
    boat_hole(c, sc, lt, now, p) {
      sky(c, '#0e1b33', '#1e3a8a', '#0f172a', false, now);
      floor(c, H * 0.66, '#0284c7', '#082f49');
      const sink = sc <= 2 ? (sc + p) * 24 : 20;
      c.fillStyle = '#78350f'; c.beginPath(); c.moveTo(240, H * 0.56 + sink); c.lineTo(840, H * 0.56 + sink); c.lineTo(740, H * 0.68 + sink); c.lineTo(340, H * 0.68 + sink); c.closePath(); c.fill();
      c.fillStyle = '#f8fafc'; c.beginPath(); c.moveTo(540, H * 0.3 + sink); c.lineTo(680, H * 0.54 + sink); c.lineTo(540, H * 0.54 + sink); c.closePath(); c.fill();
      if (sc <= 2) { c.fillStyle = '#38bdf8'; c.fillRect(520, H * 0.6 + sink, 24, 90); }
      vig(c);
    },
    match_box(c, sc, lt, now, p) {
      sky(c, '#09070a', '#1c1012', '#050405', false, now);
      c.fillStyle = '#d97706'; c.fillRect(W / 2 - 12, H * 0.52, 24, 240);
      c.fillStyle = '#dc2626'; c.beginPath(); c.arc(W / 2, H * 0.5, 24, 0, Math.PI * 2); c.fill();
      if (sc >= 1) orb(c, W / 2, H * 0.46, 36 + sc * 14, '#fef08a', 'rgba(239,68,68,0.7)', 280 + sc * 40);
      vig(c);
    },
    parrot_open(c, sc, lt, now, p) {
      sky(c, '#0b3c68', '#2596be', '#fde68a', false, now);
      c.strokeStyle = '#fbbf24'; c.lineWidth = 10; c.strokeRect(W / 2 - 150, H * 0.42, 300, 320);
      const px = sc <= 2 ? W / 2 : W / 2 + (sc - 3 + p) * 240, py = sc <= 2 ? H * 0.58 : H * 0.52 - (sc - 3 + p) * 140;
      c.fillStyle = '#22c55e'; c.beginPath(); c.ellipse(px, py, 46, 32, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ef4444'; c.beginPath(); c.arc(px + 34, py - 18, 19, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#facc15'; c.beginPath(); c.moveTo(px + 50, py - 20); c.lineTo(px + 72, py - 12); c.lineTo(px + 50, py - 6); c.closePath(); c.fill();
      vig(c);
    },
    clock_hands(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#05080f', false, now);
      c.fillStyle = '#f8fafc'; c.strokeStyle = '#fbbf24'; c.lineWidth = 18;
      c.beginPath(); c.arc(W / 2, H * 0.48, 220, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = '#0f172a'; c.lineWidth = 12;
      c.beginPath(); c.moveTo(W / 2, H * 0.48); c.lineTo(W / 2 + Math.cos(now * 2) * 160, H * 0.48 + Math.sin(now * 2) * 160); c.stroke();
      c.lineWidth = 16; c.beginPath(); c.moveTo(W / 2, H * 0.48); c.lineTo(W / 2 + Math.cos(now * 0.3) * 105, H * 0.48 + Math.sin(now * 0.3) * 105); c.stroke();
      vig(c);
    },
    bridge_burn(c, sc, lt, now, p) {
      sky(c, '#1c120d', '#451a03', '#090605', false, now);
      floor(c, H * 0.68, '#0284c7', '#082f49');
      c.fillStyle = '#5c3116'; c.fillRect(0, H * 0.56, 320, 32); c.fillRect(760, H * 0.56, 320, 32);
      if (sc <= 1) c.fillRect(320, H * 0.56, 440, 32);
      if (sc === 1 || sc === 2) orb(c, W / 2, H * 0.54, 64, '#fef08a', 'rgba(239,68,68,0.75)', 280);
      vig(c);
    },
    anchor_ship(c, sc, lt, now, p) {
      sky(c, '#0e1b33', '#2563eb', '#93c5fd', false, now);
      floor(c, H * 0.62, '#0284c7', '#082f49');
      const sx = sc <= 2 ? W / 2 : W / 2 + (sc - 3 + p) * 200;
      c.fillStyle = '#78350f'; c.beginPath(); c.moveTo(sx - 180, H * 0.54); c.lineTo(sx + 180, H * 0.54); c.lineTo(sx + 120, H * 0.64); c.lineTo(sx - 120, H * 0.64); c.closePath(); c.fill();
      c.fillStyle = '#f8fafc'; c.beginPath(); c.moveTo(sx, H * 0.26); c.lineTo(sx + 120, H * 0.52); c.lineTo(sx, H * 0.52); c.closePath(); c.fill();
      if (sc <= 2) { c.strokeStyle = '#94a3b8'; c.lineWidth = 10; c.beginPath(); c.moveTo(sx, H * 0.64); c.lineTo(sx, H * 0.86); c.stroke(); }
      vig(c);
    },
    two_buckets(c, sc, lt, now, p) {
      sky(c, '#1e2959', '#3b6285', '#fde68a', false, now);
      floor(c, H * 0.72, '#15803d', '#052e16');
      c.fillStyle = '#64748b'; c.fillRect(W / 2 - 140, H * 0.54, 280, 180);
      const y1 = H * 0.44 + Math.sin(now * 2) * 50, y2 = H * 0.44 - Math.sin(now * 2) * 50;
      c.fillStyle = '#94a3b8'; c.fillRect(300, y1, 90, 90);
      c.fillStyle = '#38bdf8'; c.fillRect(690, y2, 90, 90);
      vig(c);
    },
    candle_share(c, sc, lt, now, p) {
      sky(c, '#09070f', '#1a1228', '#050408', false, now);
      c.fillStyle = '#fde68a'; c.fillRect(340, H * 0.52, 80, 220); c.fillRect(660, H * 0.52, 80, 220);
      orb(c, 380, H * 0.49, 26, '#fffbeb', 'rgba(251,191,36,0.75)', 240);
      if (sc >= 1) orb(c, 700, H * 0.49, 26, '#fffbeb', 'rgba(251,191,36,0.75)', 240 + sc * 35);
      vig(c);
    },
    glass_hold(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#05080f', false, now);
      const shake = sc >= 2 && sc <= 3 ? Math.sin(now * 20) * 10 : 0;
      const gy = sc >= 4 ? H * 0.68 : H * 0.48;
      c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 10; c.strokeRect(W / 2 - 70 + shake, gy, 140, 180);
      c.fillStyle = '#38bdf8'; c.fillRect(W / 2 - 62 + shake, gy + 50, 124, 122);
      vig(c);
    },
    echo_mountain(c, sc, lt, now, p) {
      sky(c, '#1e2959', '#c2515f', '#fef08a', false, now);
      c.fillStyle = '#334155'; c.beginPath(); c.moveTo(0, H * 0.78); c.lineTo(360, H * 0.42); c.lineTo(720, H * 0.64); c.lineTo(W, H * 0.36); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
      const r = (now * 160) % 240;
      c.strokeStyle = sc >= 2 ? '#4ade80' : '#f87171'; c.lineWidth = 6;
      c.beginPath(); c.arc(360, H * 0.4, 40 + r, -0.8, 0.8); c.stroke();
      vig(c);
    },
    key_bunch(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#05080f', false, now);
      c.fillStyle = sc >= 3 ? '#fef08a' : '#475569'; c.fillRect(W / 2 - 140, H * 0.34, 280, 400);
      c.fillStyle = '#fbbf24'; c.beginPath(); c.arc(280 + sc * 55, H * 0.54, 34, 0, Math.PI * 2); c.fill();
      c.fillRect(304 + sc * 55, H * 0.53, 84, 18);
      vig(c);
    },
    roots_leaves(c, sc, lt, now, p) {
      sky(c, '#0b3c68', '#2596be', '#fde68a', false, now);
      floor(c, H * 0.58, '#451a03', '#1a0b02');
      c.fillStyle = '#78350f';
      c.beginPath(); c.moveTo(W / 2 - 48, H * 0.58); c.lineTo(W / 2 - 26, H * 0.34); c.lineTo(W / 2 + 26, H * 0.34); c.lineTo(W / 2 + 48, H * 0.58); c.closePath(); c.fill();
      [[0, H * 0.28, 125], [-105, H * 0.33, 95], [105, H * 0.33, 95], [0, H * 0.21, 95]].forEach(([fx, fy, fr]) => {
        c.fillStyle = '#16a34a'; c.beginPath(); c.arc(W / 2 + fx, fy, fr, 0, Math.PI * 2); c.fill();
      });
      c.strokeStyle = '#d97706'; c.lineWidth = 14;
      [-1, 0, 1].forEach(d => { c.beginPath(); c.moveTo(W / 2, H * 0.58); c.quadraticCurveTo(W / 2 + d * 80, H * 0.7, W / 2 + d * 160, H * 0.84); c.stroke(); });
      vig(c);
    },
    paper_plane(c, sc, lt, now, p) {
      sky(c, '#1e3a8a', '#3b82f6', '#fde68a', false, now);
      const px = sc <= 1 ? W / 2 : 240 + (sc - 2 + p) * 260, py = sc <= 1 ? H * 0.58 : H * 0.58 - (sc - 2 + p) * 90;
      c.fillStyle = '#f8fafc';
      if (sc === 0) c.fillRect(px - 110, py - 80, 220, 160);
      else { c.beginPath(); c.moveTo(px - 90, py); c.lineTo(px + 120, py - 24); c.lineTo(px - 60, py + 64); c.closePath(); c.fill(); }
      vig(c);
    },
    door_knock(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#05080f', false, now);
      c.fillStyle = sc >= 3 ? '#fef08a' : '#5c3116'; c.fillRect(W / 2 - 140, H * 0.32, 280, 420);
      if (sc <= 2) orb(c, W / 2, H * 0.52, 24 + Math.sin(now * 10) * 8, '#fbbf24', 'rgba(251,191,36,0.5)', 180);
      vig(c);
    },
    sandcastle_wave(c, sc, lt, now, p) {
      sky(c, '#1e2959', '#f97316', '#fde68a', false, now);
      floor(c, H * 0.72, '#0284c7', '#082f49');
      c.fillStyle = '#fbbf24'; c.fillRect(0, H * 0.68, W, 90);
      if (sc !== 2) { c.fillStyle = '#d97706'; c.fillRect(W / 2 - 110, H * 0.54, 220, 140); }
      if (sc === 1 || sc === 2) { c.fillStyle = 'rgba(56,189,248,0.75)'; c.fillRect(0, H * 0.6, W, 130); }
      vig(c);
    },
    compass_heart(c, sc, lt, now, p) {
      sky(c, '#0e1b33', '#274469', '#fde68a', true, now);
      orb(c, W / 2, H * 0.48, 130, '#1e293b', 'rgba(251,191,36,0.35)', 360);
      c.strokeStyle = '#fbbf24'; c.lineWidth = 14; c.beginPath(); c.arc(W / 2, H * 0.48, 140, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#ef4444'; c.beginPath(); c.moveTo(W / 2, H * 0.48 - 110); c.lineTo(W / 2 + 24, H * 0.48); c.lineTo(W / 2 - 24, H * 0.48); c.closePath(); c.fill();
      vig(c);
    },
  };

  window.FABLE50_DRAWERS = Object.assign(window.FABLE50_DRAWERS || {}, D);
})();
