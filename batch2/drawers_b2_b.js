/* Batch 2 Bespoke Animated Drawers (76-100) — Full High-Detail Shaded Artwork */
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
  function shadow(c, x, y, rx, ry, al = 0.35) {
    c.save(); c.fillStyle = `rgba(0,0,0,${al})`; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); c.restore();
  }
  function vig(c, al = 0.28) {
    const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.22, W / 2, H * 0.5, H * 0.72);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${al})`);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  function drawFlame(c, x, y, s = 1, now = 0) {
    const w = Math.sin(now * 9) * 4 * s;
    orb(c, x, y - 24 * s, 14 * s, '#fffbeb', 'rgba(251,191,36,0.55)', 140 * s);
    c.fillStyle = '#f97316';
    c.beginPath(); c.moveTo(x, y - 62 * s); c.quadraticCurveTo(x + 28 * s + w, y - 16 * s, x, y); c.quadraticCurveTo(x - 28 * s + w, y - 16 * s, x, y - 62 * s); c.fill();
    c.fillStyle = '#fef08a';
    c.beginPath(); c.moveTo(x, y - 42 * s); c.quadraticCurveTo(x + 14 * s + w * 0.5, y - 12 * s, x, y); c.quadraticCurveTo(x - 14 * s + w * 0.5, y - 12 * s, x, y - 42 * s); c.fill();
  }
  function miniPerson(c, x, y, sc, pose, now, shirt = '#1d4ed8', faceLeft = false) {
    c.save(); c.translate(x, y); c.scale(faceLeft ? -sc : sc, sc);
    c.lineCap = 'round';
    const st = pose === 'walk' ? Math.sin(now * 5) * 16 : 0;
    const hipY = pose === 'sit' ? -54 : -84;
    c.strokeStyle = '#0f172a'; c.lineWidth = 18;
    if (pose === 'sit') { c.beginPath(); c.moveTo(0, hipY); c.lineTo(36, hipY + 10); c.lineTo(44, 0); c.stroke(); }
    else { c.beginPath(); c.moveTo(-4, hipY); c.lineTo(-st, 0); c.moveTo(4, hipY); c.lineTo(st, 0); c.stroke(); }
    c.fillStyle = shirt; c.beginPath(); c.roundRect(-20, hipY - 76, 40, 82, 12); c.fill();
    c.fillStyle = '#b87654'; c.beginPath(); c.arc(2, hipY - 102, 22, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111827'; c.beginPath(); c.arc(0, hipY - 108, 21, Math.PI, 0); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(11, hipY - 103, 4.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#0f172a'; c.beginPath(); c.arc(12, hipY - 103, 2.5, 0, Math.PI * 2); c.fill();
    c.strokeStyle = shirt; c.lineWidth = 14;
    if (pose === 'point') { c.beginPath(); c.moveTo(10, hipY - 64); c.lineTo(64, hipY - 76); c.stroke(); }
    else if (pose === 'arms_up') { c.beginPath(); c.moveTo(-12, hipY - 64); c.lineTo(-42, hipY - 118); c.moveTo(12, hipY - 64); c.lineTo(42, hipY - 118); c.stroke(); }
    else if (pose === 'reach') { c.beginPath(); c.moveTo(10, hipY - 64); c.lineTo(54, hipY - 56); c.stroke(); }
    else { c.beginPath(); c.moveTo(8, hipY - 64); c.lineTo(24, hipY - 22); c.stroke(); }
    c.restore();
  }
  function drawBaby(c, x, y, sc, mood, now) {
    c.save(); c.translate(x, y); c.scale(sc, sc);
    // Cute sitting toddler legs & chubby romper body
    c.fillStyle = '#f472b6'; c.beginPath(); c.roundRect(-26, -58, 52, 46, 18); c.fill();
    c.fillStyle = '#d99b78';
    c.beginPath(); c.ellipse(26, -16, 24, 12, 0.1, 0, Math.PI * 2); c.ellipse(-18, -14, 22, 11, -0.1, 0, Math.PI * 2); c.fill();
    // Playful moving hands building sandcastle
    const pat = mood === 'build' ? Math.sin(now * 8) * 14 : 0;
    c.strokeStyle = '#d99b78'; c.lineWidth = 14; c.lineCap = 'round';
    if (mood === 'cheer') {
      c.beginPath(); c.moveTo(-20, -48); c.lineTo(-42, -88); c.moveTo(20, -48); c.lineTo(44, -88); c.stroke();
    } else {
      c.beginPath(); c.moveTo(20, -46); c.lineTo(54, -42 + pat); c.moveTo(16, -34); c.lineTo(48, -24 - pat * 0.5); c.stroke();
    }
    // Big adorable baby head + curl + rosy cheeks + big expressive eyes & smile!
    c.fillStyle = '#e5a985'; c.beginPath(); c.arc(0, -96, 38, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#1e293b'; c.lineWidth = 5; c.beginPath(); c.arc(-4, -134, 10, Math.PI * 0.8, Math.PI * 2.1); c.stroke();
    c.fillStyle = 'rgba(244,114,182,0.55)'; c.beginPath(); c.arc(-18, -86, 7, 0, Math.PI * 2); c.arc(20, -86, 7, 0, Math.PI * 2); c.fill();
    // Big sparkly eyes
    [[-12, -100], [14, -100]].forEach(([ex, ey]) => {
      c.fillStyle = '#fff'; c.beginPath(); c.arc(ex, ey, 8, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(ex + 1, ey, 5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(ex + 2.5, ey - 2, 2, 0, Math.PI * 2); c.fill();
    });
    // Clear visible smile / surprised O
    c.strokeStyle = '#7c2d12'; c.lineWidth = 4;
    if (mood === 'surprised') {
      c.fillStyle = '#7c2d12'; c.beginPath(); c.arc(2, -78, 7, 0, Math.PI * 2); c.fill();
    } else {
      c.beginPath(); c.arc(2, -84, 14, 0.2, Math.PI - 0.2); c.stroke();
    }
    c.restore();
  }

  const D = {
    // 76. Muddy Pond Clearing
    mirror_mud(c, sc, lt, now, p) {
      sky(c, '#0e1b33', '#2563eb', '#93c5fd', false, now);
      orb(c, 810, 290, 72, '#fffbeb', 'rgba(251,191,36,0.45)', 240);
      floor(c, H * 0.74, '#15803d', '#052e16');
      // Pond basin + muddy swirls clearing to crystal reflection
      c.fillStyle = '#78350f'; c.beginPath(); c.ellipse(W / 2, H * 0.68, 420, 120, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = sc <= 2 ? '#92400e' : '#0284c7'; c.beginPath(); c.ellipse(W / 2, H * 0.68, 395, 102, 0, 0, Math.PI * 2); c.fill();
      if (sc <= 2) {
        c.strokeStyle = 'rgba(253,230,138,0.45)'; c.lineWidth = 6;
        for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(320 + i * 90, H * 0.67 + Math.sin(now * 4 + i) * 14, 24, 0, Math.PI * 1.4); c.stroke(); }
      } else {
        orb(c, W / 2, H * 0.68, 44, '#fffbeb', 'rgba(251,191,36,0.45)', 170);
      }
      miniPerson(c, 220, H * 0.74, 1.15, sc <= 2 ? 'reach' : 'sit', now, '#0f766e');
      vig(c);
    },

    // 77. Lighthouse in Storm (tapered striped tower + sweeping volumetric light beam + boat)
    lighthouse_fog(c, sc, lt, now, p) {
      sky(c, '#050814', '#1e293b', '#0b1220', true, now);
      floor(c, H * 0.74, '#0284c7', '#082f49');
      // Rocky cliff
      c.fillStyle = '#334155'; c.beginPath(); c.moveTo(390, H * 0.76); c.lineTo(440, H * 0.66); c.lineTo(640, H * 0.66); c.lineTo(690, H * 0.76); c.closePath(); c.fill();
      // Tapered red-and-white lighthouse
      c.fillStyle = '#f8fafc'; c.beginPath(); c.moveTo(485, H * 0.66); c.lineTo(508, H * 0.36); c.lineTo(572, H * 0.36); c.lineTo(595, H * 0.66); c.closePath(); c.fill();
      c.fillStyle = '#dc2626'; c.beginPath(); c.moveTo(494, H * 0.56); c.lineTo(501, H * 0.46); c.lineTo(579, H * 0.46); c.lineTo(586, H * 0.56); c.closePath(); c.fill();
      c.fillStyle = '#0f172a'; c.fillRect(496, H * 0.34, 88, 16);
      c.fillStyle = '#fef08a'; c.fillRect(514, H * 0.29, 52, 52);
      c.fillStyle = '#dc2626'; c.beginPath(); c.moveTo(504, H * 0.29); c.lineTo(540, H * 0.24); c.lineTo(576, H * 0.29); c.closePath(); c.fill();
      // Volumetric sweeping light cone
      const g = c.createLinearGradient(540, H * 0.31, 90, H * 0.68);
      g.addColorStop(0, 'rgba(254,240,138,0.58)'); g.addColorStop(1, 'rgba(254,240,138,0)');
      c.fillStyle = g; c.beginPath(); c.moveTo(540, H * 0.31); c.lineTo(40, H * 0.58); c.lineTo(180, H * 0.74); c.closePath(); c.fill();
      orb(c, 540, H * 0.31, 26, '#fffbeb', 'rgba(250,204,21,0.7)', 240);
      // Sailing boat guided safely
      const bx = sc === 0 ? 110 : 110 + (sc + p) * 75;
      c.fillStyle = '#78350f'; c.beginPath(); c.moveTo(bx, H * 0.71); c.lineTo(bx + 120, H * 0.71); c.lineTo(bx + 96, H * 0.75); c.lineTo(bx + 24, H * 0.75); c.closePath(); c.fill();
      c.fillStyle = '#f8fafc'; c.beginPath(); c.moveTo(bx + 56, H * 0.61); c.lineTo(bx + 96, H * 0.7); c.lineTo(bx + 56, H * 0.7); c.closePath(); c.fill();
      vig(c);
    },

    // 78. Magnet & Iron Dust
    magnet_dust(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#05080f', false, now);
      floor(c, H * 0.74, '#78350f', '#29150b');
      c.strokeStyle = '#dc2626'; c.lineWidth = 38; c.beginPath(); c.arc(W / 2, H * 0.36, 112, Math.PI, 0); c.stroke();
      c.fillStyle = '#e2e8f0'; c.fillRect(W / 2 - 131, H * 0.36, 38, 42); c.fillRect(W / 2 + 93, H * 0.36, 38, 42);
      const lift = sc <= 1 ? 0 : Math.min(1, (sc - 2 + p) / 2);
      for (let i = 0; i < 8; i++) {
        const ix = 320 + i * 62, iy = H * 0.72 - lift * 240;
        c.fillStyle = '#cbd5e1'; c.beginPath(); c.roundRect(ix - 12, iy - 12, 24, 24, 5); c.fill();
      }
      vig(c);
    },

    // 79. Feather vs Stone on Ornate Brass Scale
    feather_stone(c, sc, lt, now, p) {
      sky(c, '#141b2d', '#283655', '#0f172a', false, now);
      floor(c, H * 0.75, '#29150b', '#0a0503');
      c.fillStyle = '#d97706'; c.beginPath(); c.roundRect(W / 2 - 120, H * 0.72, 240, 32, 12); c.fill();
      c.fillStyle = '#fbbf24'; c.fillRect(W / 2 - 14, H * 0.4, 28, 325);
      c.save(); c.translate(W / 2, H * 0.42); c.rotate(sc <= 1 ? -0.14 : 0.34);
      c.fillStyle = '#fbbf24'; c.fillRect(-260, -10, 520, 20);
      // Left pan + detailed Feather
      c.strokeStyle = '#94a3b8'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(-240, 0); c.lineTo(-275, 110); c.moveTo(-240, 0); c.lineTo(-205, 110); c.stroke();
      c.fillStyle = '#d97706'; c.beginPath(); c.arc(-240, 110, 60, 0, Math.PI); c.fill();
      c.fillStyle = '#f8fafc'; c.beginPath(); c.ellipse(-240, 92, 46, 18, -0.25, 0, Math.PI * 2); c.fill();
      // Right pan + faceted heavy Stone
      c.beginPath(); c.moveTo(240, 0); c.lineTo(205, 110); c.moveTo(240, 0); c.lineTo(275, 110); c.stroke();
      c.fillStyle = '#d97706'; c.beginPath(); c.arc(240, 110, 60, 0, Math.PI); c.fill();
      c.fillStyle = '#64748b'; c.beginPath(); c.moveTo(195, 108); c.lineTo(215, 62); c.lineTo(265, 58); c.lineTo(285, 108); c.closePath(); c.fill();
      c.restore(); vig(c);
    },

    // 80. Ornate Temple Bell (with top crown, rim flare, clapper & golden sound rings)
    bell_silent(c, sc, lt, now, p) {
      sky(c, '#1c120d', '#3b1d0b', '#0f0805', false, now);
      c.fillStyle = '#78350f'; c.fillRect(180, H * 0.28, 720, 28);
      const sw = sc >= 2 ? Math.sin(now * 10) * 0.28 : 0;
      c.save(); c.translate(W / 2, H * 0.3); c.rotate(sw);
      const bg = c.createLinearGradient(-120, 0, 120, 0);
      bg.addColorStop(0, '#b45309'); bg.addColorStop(0.5, '#fde047'); bg.addColorStop(1, '#92400e');
      c.fillStyle = bg;
      c.beginPath(); c.arc(0, 130, 115, Math.PI, 0); c.quadraticCurveTo(128, 225, 162, 265); c.lineTo(-162, 265); c.quadraticCurveTo(-128, 225, -115, 130); c.closePath(); c.fill();
      c.fillStyle = '#78350f'; c.beginPath(); c.arc(0, 275, 28, 0, Math.PI * 2); c.fill();
      c.restore();
      if (sc >= 2) {
        const r = (now * 150) % 180;
        c.strokeStyle = `rgba(250,204,21,${0.7 - r / 260})`; c.lineWidth = 6;
        c.beginPath(); c.arc(W / 2 - 190, H * 0.48, 30 + r, Math.PI * 0.7, Math.PI * 1.3); c.stroke();
        c.beginPath(); c.arc(W / 2 + 190, H * 0.48, 30 + r, -Math.PI * 0.3, Math.PI * 0.3); c.stroke();
        c.strokeStyle = '#d97706'; c.lineWidth = 6; c.beginPath(); c.moveTo(W / 2, H * 0.56); c.lineTo(W / 2 - 40, H * 0.68); c.stroke();
        miniPerson(c, W / 2 - 110, H * 0.78, 1.15, 'reach', now, '#b45309');
      }
      vig(c);
    },

    // 81. Frogs in Cream Bucket
    frogs_cream(c, sc, lt, now, p) {
      sky(c, '#0e1b33', '#1e3a8a', '#0f172a', false, now);
      floor(c, H * 0.76, '#29150b', '#0a0503');
      c.fillStyle = '#64748b'; c.beginPath(); c.moveTo(W / 2 - 200, H * 0.44); c.lineTo(W / 2 + 200, H * 0.44); c.lineTo(W / 2 + 165, H * 0.76); c.lineTo(W / 2 - 165, H * 0.76); c.closePath(); c.fill();
      c.fillStyle = sc >= 3 ? '#fde047' : '#f8fafc'; c.beginPath(); c.ellipse(W / 2, H * 0.54, 175, 36, 0, 0, Math.PI * 2); c.fill();
      const fy = sc >= 3 ? H * 0.46 - Math.abs(Math.sin(now * 6)) * 130 : H * 0.54 + Math.sin(now * 10) * 12;
      c.fillStyle = '#22c55e'; c.beginPath(); c.ellipse(W / 2, fy, 54, 38, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(W / 2 - 18, fy - 24, 13, 0, Math.PI * 2); c.arc(W / 2 + 18, fy - 24, 13, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(W / 2 - 18, fy - 24, 6, 0, Math.PI * 2); c.arc(W / 2 + 18, fy - 24, 6, 0, Math.PI * 2); c.fill();
      vig(c);
    },

    // 82. Fish Swimming Upstream
    fish_upstream(c, sc, lt, now, p) {
      sky(c, '#064e3b', '#0284c7', '#082f49', false, now);
      c.strokeStyle = 'rgba(255,255,255,0.28)'; c.lineWidth = 4;
      for (let i = 0; i < 6; i++) { const wx = W - ((now * 380 + i * 210) % W); c.beginPath(); c.moveTo(wx, H * 0.35 + i * 75); c.lineTo(wx - 90, H * 0.35 + i * 75); c.stroke(); }
      const fx = 220 + ((sc + p) / 4.8) * 620, fy = H * 0.54 + Math.sin(now * 6) * 24;
      c.fillStyle = '#f97316'; c.beginPath(); c.ellipse(fx, fy, 74, 38, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(fx - 58, fy); c.lineTo(fx - 104, fy - 32); c.lineTo(fx - 104, fy + 32); c.closePath(); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(fx + 38, fy - 10, 10, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(fx + 40, fy - 10, 5, 0, Math.PI * 2); c.fill();
      vig(c);
    },

    // 83. Axe Sharpening
    axe_sharp(c, sc, lt, now, p) {
      sky(c, '#064e3b', '#15803d', '#fde68a', false, now);
      floor(c, H * 0.74, '#451a03', '#1a0b02');
      c.fillStyle = '#78350f'; c.fillRect(620, H * 0.36, 110, H * 0.38);
      if (sc === 2) orb(c, W / 2, H * 0.54, 24, '#fef08a', 'rgba(250,204,21,0.75)', 240);
      c.save(); c.translate(420, H * 0.56); c.rotate(Math.sin(now * 8) * 0.4);
      c.fillStyle = '#78350f'; c.beginPath(); c.roundRect(0, -10, 190, 20, 8); c.fill();
      c.fillStyle = sc >= 2 ? '#e2e8f0' : '#64748b'; c.beginPath(); c.moveTo(155, -14); c.lineTo(220, -44); c.lineTo(220, 44); c.lineTo(155, 14); c.closePath(); c.fill();
      c.restore();
      miniPerson(c, 320, H * 0.74, 1.25, 'reach', now, '#047857');
      miniPerson(c, 860, H * 0.74, 1.15, sc >= 3 ? 'arms_up' : 'reach', now, '#7f1d1d', true);
      vig(c);
    },

    // 84. Real Domino Tiles With Pips
    domino_tiny(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#05080f', false, now);
      floor(c, H * 0.74, '#334155', '#0b0f19');
      for (let i = 0; i < 5; i++) {
        const h = 85 + i * 72, x = 220 + i * 155, fallen = (sc + p) > i * 0.9;
        c.save(); c.translate(x, H * 0.74); c.rotate(fallen ? 1.15 : 0);
        c.fillStyle = i === 4 ? '#facc15' : '#f8fafc'; c.strokeStyle = '#38bdf8'; c.lineWidth = 4;
        c.beginPath(); c.roundRect(-22, -h, 44, h, 8); c.fill(); c.stroke();
        c.fillStyle = '#0f172a'; c.fillRect(-16, -h / 2 - 2, 32, 4);
        c.beginPath(); c.arc(0, -h * 0.75, 6, 0, Math.PI * 2); c.arc(0, -h * 0.25, 6, 0, Math.PI * 2); c.fill();
        c.restore();
      }
      vig(c);
    },

    // 85. Boat Small Hole
    boat_hole(c, sc, lt, now, p) {
      sky(c, '#0e1b33', '#1e3a8a', '#0f172a', false, now);
      floor(c, H * 0.66, '#0284c7', '#082f49');
      const sink = sc <= 2 ? (sc + p) * 24 : 20;
      c.fillStyle = '#78350f'; c.beginPath(); c.moveTo(240, H * 0.56 + sink); c.lineTo(840, H * 0.56 + sink); c.lineTo(740, H * 0.68 + sink); c.lineTo(340, H * 0.68 + sink); c.closePath(); c.fill();
      c.fillStyle = '#f8fafc'; c.beginPath(); c.moveTo(540, H * 0.3 + sink); c.lineTo(680, H * 0.54 + sink); c.lineTo(540, H * 0.54 + sink); c.closePath(); c.fill();
      if (sc <= 2) { c.fillStyle = '#38bdf8'; c.fillRect(520, H * 0.6 + sink, 24, 90); }
      vig(c);
    },

    // 86. Matchbox & Matchstick Flame
    match_box(c, sc, lt, now, p) {
      sky(c, '#09070a', '#1c1012', '#050405', false, now);
      floor(c, H * 0.74, '#29150b', '#0a0503');
      c.fillStyle = '#991b1b'; c.beginPath(); c.roundRect(190, H * 0.62, 220, 110, 12); c.fill();
      c.fillStyle = '#d97706'; c.fillRect(W / 2 - 12, H * 0.5, 24, 240);
      c.fillStyle = '#dc2626'; c.beginPath(); c.arc(W / 2, H * 0.49, 22, 0, Math.PI * 2); c.fill();
      if (sc >= 1) drawFlame(c, W / 2, H * 0.48, 1.2 + sc * 0.25, now);
      vig(c);
    },

    // 87. Parrot & Open Cage
    parrot_open(c, sc, lt, now, p) {
      sky(c, '#0b3c68', '#2596be', '#fde68a', false, now);
      c.strokeStyle = '#fbbf24'; c.lineWidth = 10; c.strokeRect(W / 2 - 150, H * 0.42, 300, 320);
      const px = sc <= 2 ? W / 2 : W / 2 + (sc - 3 + p) * 240, py = sc <= 2 ? H * 0.58 : H * 0.52 - (sc - 3 + p) * 140;
      c.fillStyle = '#22c55e'; c.beginPath(); c.ellipse(px, py, 46, 32, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ef4444'; c.beginPath(); c.arc(px + 34, py - 18, 19, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#facc15'; c.beginPath(); c.moveTo(px + 50, py - 20); c.lineTo(px + 72, py - 12); c.lineTo(px + 50, py - 6); c.closePath(); c.fill();
      vig(c);
    },

    // 88. Detailed Clock With 12 Hour Ticks
    clock_hands(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#05080f', false, now);
      shadow(c, W / 2, H * 0.72, 190, 24, 0.4);
      c.fillStyle = '#f8fafc'; c.strokeStyle = '#fbbf24'; c.lineWidth = 20;
      c.beginPath(); c.arc(W / 2, H * 0.48, 220, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = '#334155'; c.lineWidth = 6;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        c.beginPath(); c.moveTo(W / 2 + Math.cos(a) * 175, H * 0.48 + Math.sin(a) * 175); c.lineTo(W / 2 + Math.cos(a) * 198, H * 0.48 + Math.sin(a) * 198); c.stroke();
      }
      c.strokeStyle = '#0f172a'; c.lineWidth = 10; c.lineCap = 'round';
      c.beginPath(); c.moveTo(W / 2, H * 0.48); c.lineTo(W / 2 + Math.cos(now * 2) * 155, H * 0.48 + Math.sin(now * 2) * 155); c.stroke();
      c.lineWidth = 14; c.beginPath(); c.moveTo(W / 2, H * 0.48); c.lineTo(W / 2 + Math.cos(now * 0.3) * 100, H * 0.48 + Math.sin(now * 0.3) * 100); c.stroke();
      c.fillStyle = '#ef4444'; c.beginPath(); c.arc(W / 2, H * 0.48, 14, 0, Math.PI * 2); c.fill();
      vig(c);
    },

    // 89. Bridge Burned
    bridge_burn(c, sc, lt, now, p) {
      sky(c, '#1c120d', '#451a03', '#090605', false, now);
      floor(c, H * 0.68, '#0284c7', '#082f49');
      c.fillStyle = '#5c3116'; c.fillRect(0, H * 0.56, 320, 32); c.fillRect(760, H * 0.56, 320, 32);
      c.fillRect(280, H * 0.56, 28, 140); c.fillRect(772, H * 0.56, 28, 140);
      if (sc <= 1) c.fillRect(320, H * 0.56, 440, 32);
      if (sc === 1 || sc === 2) { drawFlame(c, 450, H * 0.56, 1.5, now); drawFlame(c, 600, H * 0.56, 1.7, now + 1); }
      miniPerson(c, sc === 0 ? 320 + p * 460 : 840, H * 0.56, 1.1, sc >= 3 ? 'stop' : 'walk', now, '#1d4ed8', sc >= 2);
      vig(c);
    },

    // 90. Anchor & Ship (Sailor on deck lifting anchor!)
    anchor_ship(c, sc, lt, now, p) {
      sky(c, '#0e1b33', '#2563eb', '#93c5fd', false, now);
      floor(c, H * 0.62, '#0284c7', '#082f49');
      const sx = sc <= 2 ? W / 2 : W / 2 + (sc - 3 + p) * 200;
      c.fillStyle = '#78350f'; c.beginPath(); c.moveTo(sx - 180, H * 0.54); c.lineTo(sx + 180, H * 0.54); c.lineTo(sx + 120, H * 0.64); c.lineTo(sx - 120, H * 0.64); c.closePath(); c.fill();
      c.fillStyle = '#f8fafc'; c.beginPath(); c.moveTo(sx, H * 0.26); c.lineTo(sx + 120, H * 0.52); c.lineTo(sx, H * 0.52); c.closePath(); c.fill();
      miniPerson(c, sx - 65, H * 0.54, 0.85, sc >= 2 ? 'reach' : 'arms_up', now, '#f8fafc');
      if (sc <= 2) {
        c.strokeStyle = '#94a3b8'; c.lineWidth = 10;
        c.beginPath(); c.moveTo(sx, H * 0.64); c.lineTo(sx, H * 0.84); c.moveTo(sx - 44, H * 0.78); c.quadraticCurveTo(sx, H * 0.88, sx + 44, H * 0.78); c.stroke();
      }
      vig(c);
    },

    // 91. Two Buckets at Stone Well
    two_buckets(c, sc, lt, now, p) {
      sky(c, '#1e2959', '#3b6285', '#fde68a', false, now);
      floor(c, H * 0.72, '#15803d', '#052e16');
      // Well roof + pulley + stone wall
      c.fillStyle = '#78350f'; c.fillRect(340, H * 0.34, 24, H * 0.38); c.fillRect(716, H * 0.34, 24, H * 0.38);
      c.beginPath(); c.moveTo(280, H * 0.34); c.lineTo(540, H * 0.22); c.lineTo(800, H * 0.34); c.closePath(); c.fill();
      c.fillStyle = '#64748b'; c.beginPath(); c.roundRect(380, H * 0.58, 320, 150, 12); c.fill();
      const y1 = H * 0.44 + Math.sin(now * 2) * 50, y2 = H * 0.44 - Math.sin(now * 2) * 50;
      c.strokeStyle = '#d97706'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(450, H * 0.34); c.lineTo(450, y1); c.moveTo(630, H * 0.34); c.lineTo(630, y2); c.stroke();
      // Tapered buckets
      [450, 630].forEach((bx, idx) => {
        const by = idx === 0 ? y1 : y2;
        c.fillStyle = idx === 0 ? '#94a3b8' : '#38bdf8';
        c.beginPath(); c.moveTo(bx - 42, by); c.lineTo(bx + 42, by); c.lineTo(bx + 30, by + 76); c.lineTo(bx - 30, by + 76); c.closePath(); c.fill();
      });
      vig(c);
    },

    // 92. Candle Sharing Flame (wax drips + glowing teardrop flames)
    candle_share(c, sc, lt, now, p) {
      sky(c, '#09070f', '#1a1228', '#050408', false, now);
      floor(c, H * 0.74, '#29150b', '#0a0503');
      [380, 700].forEach(cx => {
        c.fillStyle = '#fef3c7'; c.beginPath(); c.roundRect(cx - 42, H * 0.52, 84, 220, 14); c.fill();
        c.fillStyle = '#fde68a'; c.beginPath(); c.ellipse(cx, H * 0.52, 42, 12, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#0f172a'; c.lineWidth = 4; c.beginPath(); c.moveTo(cx, H * 0.52); c.lineTo(cx, H * 0.49); c.stroke();
      });
      drawFlame(c, 380, H * 0.49, 1.35, now);
      if (sc >= 1) drawFlame(c, 700, H * 0.49, 1.35, now + 0.8);
      vig(c);
    },

    // 93. Glass of Water Hold
    glass_hold(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#05080f', false, now);
      floor(c, H * 0.76, '#3b2416', '#0d0704');
      const shake = sc >= 2 && sc <= 3 ? Math.sin(now * 20) * 10 : 0;
      const gy = sc >= 4 ? H * 0.58 : H * 0.44;
      c.fillStyle = 'rgba(186,230,253,0.18)'; c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 8;
      c.beginPath(); c.moveTo(W / 2 - 80 + shake, gy); c.lineTo(W / 2 + 80 + shake, gy); c.lineTo(W / 2 + 64 + shake, gy + 190); c.lineTo(W / 2 - 64 + shake, gy + 190); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#38bdf8';
      c.beginPath(); c.moveTo(W / 2 - 72 + shake, gy + 54); c.lineTo(W / 2 + 72 + shake, gy + 54); c.lineTo(W / 2 + 60 + shake, gy + 186); c.lineTo(W / 2 - 60 + shake, gy + 186); c.closePath(); c.fill();
      miniPerson(c, 280, H * 0.76, 1.25, sc >= 4 ? 'arms_up' : 'reach', now, '#0f766e');
      vig(c);
    },

    // 94. Snow-Capped Echo Mountain
    echo_mountain(c, sc, lt, now, p) {
      sky(c, '#1e2959', '#c2515f', '#fef08a', false, now);
      // Back & front mountains with snow caps
      c.fillStyle = '#1e293b'; c.beginPath(); c.moveTo(0, H * 0.8); c.lineTo(340, H * 0.36); c.lineTo(680, H * 0.62); c.lineTo(W, H * 0.32); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
      c.fillStyle = '#f8fafc'; c.beginPath(); c.moveTo(340, H * 0.36); c.lineTo(270, H * 0.45); c.lineTo(340, H * 0.43); c.lineTo(405, H * 0.45); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(W, H * 0.32); c.lineTo(W - 95, H * 0.43); c.lineTo(W, H * 0.41); c.closePath(); c.fill();
      const r = (now * 160) % 240;
      c.strokeStyle = sc >= 2 ? '#4ade80' : '#f87171'; c.lineWidth = 7;
      c.beginPath(); c.arc(380, H * 0.36, 40 + r, -0.7, 0.7); c.stroke();
      vig(c);
    },

    // 95. Key Bunch Opening Ornate Door
    key_bunch(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#05080f', false, now);
      floor(c, H * 0.76, '#29150b', '#0a0503');
      // Door frame + keyhole
      c.fillStyle = '#3b2416'; c.fillRect(W / 2 - 160, H * 0.28, 320, 480);
      c.fillStyle = sc >= 3 ? '#fef08a' : '#5c3116'; c.fillRect(W / 2 - 135, H * 0.31, 270, 445);
      if (sc <= 2) { c.fillStyle = '#0f172a'; c.beginPath(); c.arc(W / 2 + 80, H * 0.54, 16, 0, Math.PI * 2); c.fill(); }
      // Keyring with 3 keys (silver, copper, gold)
      const kx = 240 + sc * 55, ky = H * 0.54;
      c.strokeStyle = '#cbd5e1'; c.lineWidth = 7; c.beginPath(); c.arc(kx, ky, 36, 0, Math.PI * 2); c.stroke();
      ['#94a3b8', '#d97706', '#facc15'].forEach((col, i) => {
        c.fillStyle = col; c.fillRect(kx + 30, ky - 18 + i * 16, 76, 12);
        c.fillRect(kx + 88, ky - 18 + i * 16, 12, 20);
      });
      vig(c);
    },

    // 96. Roots & Leaves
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

    // 97. Paper Plane (3D shaded origami wings + motion trail)
    paper_plane(c, sc, lt, now, p) {
      sky(c, '#1e3a8a', '#3b82f6', '#fde68a', false, now);
      const px = sc <= 1 ? W / 2 : 240 + (sc - 2 + p) * 260, py = sc <= 1 ? H * 0.58 : H * 0.58 - (sc - 2 + p) * 90;
      if (sc === 0) {
        c.fillStyle = '#f8fafc'; c.fillRect(px - 110, py - 80, 220, 160);
      } else {
        c.fillStyle = '#f8fafc'; c.beginPath(); c.moveTo(px - 110, py - 10); c.lineTo(px + 130, py - 34); c.lineTo(px - 60, py + 44); c.closePath(); c.fill();
        c.fillStyle = '#cbd5e1'; c.beginPath(); c.moveTo(px - 60, py + 44); c.lineTo(px + 130, py - 34); c.lineTo(px - 35, py + 84); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 5; c.setLineDash([16, 12]);
        c.beginPath(); c.moveTo(px - 130, py + 10); c.lineTo(px - 310, py + 60); c.stroke(); c.setLineDash([]);
      }
      vig(c);
    },

    // 98. Ornate Door & Knock Ripples (panels, brass knob, warm golden spill when opened!)
    door_knock(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#05080f', false, now);
      floor(c, H * 0.76, '#29150b', '#0a0503');
      // Door frame
      c.fillStyle = '#3b2416'; c.fillRect(W / 2 - 175, H * 0.27, 350, 495);
      if (sc >= 3) {
        orb(c, W / 2, H * 0.52, 85, '#fffbeb', 'rgba(251,191,36,0.65)', 360);
        c.fillStyle = '#fef08a'; c.fillRect(W / 2 - 145, H * 0.3, 290, 455);
      } else {
        c.fillStyle = '#78350f'; c.fillRect(W / 2 - 145, H * 0.3, 290, 455);
        c.strokeStyle = '#451a03'; c.lineWidth = 8;
        c.strokeRect(W / 2 - 105, H * 0.35, 210, 145); c.strokeRect(W / 2 - 105, H * 0.54, 210, 165);
        c.fillStyle = '#fbbf24'; c.beginPath(); c.arc(W / 2 + 105, H * 0.52, 16, 0, Math.PI * 2); c.fill();
        // Expanding knock sound rings
        const kr = (now * 90) % 100;
        c.strokeStyle = `rgba(251,191,36,${0.8 - kr / 120})`; c.lineWidth = 5;
        c.beginPath(); c.arc(W / 2, H * 0.43, 22 + kr, 0, Math.PI * 2); c.stroke();
      }
      // Person inside distracted by phone on left; opportunity leaving in sc 3-4!
      miniPerson(c, 200, H * 0.76, 1.15, sc >= 3 ? 'reach' : 'sit', now, '#1d4ed8');
      if (sc <= 2) { c.fillStyle = '#38bdf8'; c.fillRect(245, H * 0.56, 22, 36); }
      if (sc >= 3) miniPerson(c, 840 + p * 140, H * 0.76, 1.15, 'walk', now, '#fbbf24');
      vig(c);
    },

    // 99. Detailed Sandcastle With Turrets, Flags, Wave & Child Actively Building Right Beside It!
    sandcastle_wave(c, sc, lt, now, p) {
      sky(c, '#1e2959', '#f97316', '#fde68a', false, now);
      orb(c, 810, 290, 82, '#fffbeb', 'rgba(251,191,36,0.5)', 280);
      floor(c, H * 0.72, '#0284c7', '#082f49');
      c.fillStyle = '#fbbf24'; c.beginPath(); c.moveTo(0, H * 0.68); c.quadraticCurveTo(W / 2, H * 0.65, W, H * 0.7); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
      // Sandcastle builds up in sc 0, washed in sc 2, rebuilt in sc 3-4!
      const build = sc === 0 ? Math.min(1, 0.35 + p * 0.65) : sc === 2 ? 0.15 : sc >= 3 ? Math.min(1, (sc - 3 + p) * 0.7 + 0.3) : 1;
      if (sc !== 2) {
        c.fillStyle = '#d97706';
        c.fillRect(W / 2 - 95, H * 0.7 - 165 * build, 65, 165 * build);
        c.fillRect(W / 2 + 110, H * 0.7 - 165 * build, 65, 165 * build);
        c.fillRect(W / 2 - 40, H * 0.7 - 205 * build, 160, 205 * build);
        if (build > 0.75) {
          c.fillStyle = '#451a03'; c.beginPath(); c.arc(W / 2 + 40, H * 0.7, 34, Math.PI, 0); c.fill();
          c.fillStyle = '#ef4444'; c.fillRect(W / 2 + 38, H * 0.42, 6, 80); c.fillRect(W / 2 + 44, H * 0.42, 42, 24);
        }
      }
      if (sc === 1 || sc === 2) {
        c.fillStyle = 'rgba(56,189,248,0.82)'; c.beginPath(); c.moveTo(0, H * 0.62); c.quadraticCurveTo(W / 2, H * 0.56, W, H * 0.62); c.lineTo(W, H * 0.74); c.lineTo(0, H * 0.74); c.closePath(); c.fill();
      }
      // Cute toddler/baby right beside sandcastle: building (sc 0-1), surprised/smiling (sc 2), happily rebuilding (sc 3-4)!
      const babyMood = sc === 2 ? 'cheer' : 'build';
      drawBaby(c, W / 2 - 195, H * 0.73, 1.18, babyMood, now);
      c.fillStyle = '#38bdf8'; c.fillRect(W / 2 - 135, H * 0.68, 40, 38);
      vig(c);
    },

    // 100. 100 People Shouting 100 Paths -> Confused Traveler Checks Compass & Walks Home!
    compass_heart(c, sc, lt, now, p) {
      sky(c, '#0e1b33', '#274469', '#fde68a', true, now);
      floor(c, H * 0.74, '#334155', '#0b0f19');
      // Market crowd shouting & pointing in conflicting directions in sc 0-2!
      if (sc <= 2) {
        [110, 220, 320].forEach((cx, i) => miniPerson(c, cx, H * 0.74, 0.96, 'point', now, ['#ef4444', '#f97316', '#9333ea'][i]));
        [760, 860, 970].forEach((cx, i) => miniPerson(c, cx, H * 0.74, 0.96, 'point', now, ['#0284c7', '#7c2d12', '#db2777'][i], true));
      }
      // Traveler in center -> checks golden compass in sc 2 -> walks peaceful path in sc 3-4!
      const tx = sc <= 2 ? W / 2 : W / 2 + (sc - 3 + p) * 180;
      miniPerson(c, tx, H * 0.76, 1.25, sc >= 3 ? 'walk' : sc === 2 ? 'reach' : 'arms_up', now, '#047857');
      if (sc >= 2) {
        const cx = sc === 2 ? W / 2 : 240, cy = sc === 2 ? H * 0.34 : H * 0.3;
        c.fillStyle = '#0f172a'; c.strokeStyle = '#fbbf24'; c.lineWidth = 14;
        c.beginPath(); c.arc(cx, cy, 105, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#fde047'; c.font = '900 24px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('N', cx, cy - 72); c.fillText('S', cx, cy + 72);
        c.fillStyle = '#ef4444'; c.beginPath(); c.moveTo(cx, cy - 58); c.lineTo(cx + 14, cy); c.lineTo(cx - 14, cy); c.closePath(); c.fill();
      }
      vig(c);
    },
  };

  window.FABLE50_DRAWERS = Object.assign(window.FABLE50_DRAWERS || {}, D);
})();
