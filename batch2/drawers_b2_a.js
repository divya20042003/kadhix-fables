/* Batch 2 Bespoke Animated Drawers (51-75) — Beat-by-beat sc=0..4 progression */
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
    // 51. Fox & High Grapes (sc 0: sees grapes; sc 1-2: jumps & misses; sc 3-4: walks away)
    sour_grapes(c, sc, lt, now, p) {
      sky(c, '#1e2959', '#944a63', '#fde68a', false, now);
      orb(c, 820, 320, 88, '#fffbeb', 'rgba(251,191,36,0.45)', 300);
      floor(c, H * 0.74, '#15803d', '#052e16');
      // High vine & purple grape cluster
      c.fillStyle = '#5c3116'; c.fillRect(680, H * 0.24, 28, H * 0.5); c.fillRect(460, H * 0.24, 260, 24);
      c.fillStyle = '#9333ea';
      [[520, H * 0.34], [555, H * 0.34], [538, H * 0.37], [522, H * 0.4], [552, H * 0.4], [536, H * 0.43]].forEach(([gx, gy]) => { c.beginPath(); c.arc(gx, gy, 24, 0, Math.PI * 2); c.fill(); });
      // Fox: sc 0 stands; sc 1-2 jumps; sc 3-4 walks away left
      const fx = sc >= 3 ? 440 - (sc - 3 + p) * 140 : 440;
      const fy = (sc === 1 || sc === 2) ? H * 0.72 - Math.abs(Math.sin(now * 5)) * 180 : H * 0.72;
      c.save(); c.translate(fx, fy);
      if (sc >= 3) c.scale(-1, 1);
      c.fillStyle = '#ea580c'; c.beginPath(); c.ellipse(0, -34, 68, 38, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(54, -56, 30, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(42, -80); c.lineTo(54, -110); c.lineTo(66, -80); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.ellipse(-74, -44, 42, 18, -0.3, 0, Math.PI * 2); c.fill();
      c.restore(); vig(c);
    },

    // 52. Honey Trap Fly (sc 0: flies near bowl; sc 1: lands; sc 2-4: stuck sinking)
    honey_fly(c, sc, lt, now, p) {
      sky(c, '#1c120d', '#451a03', '#140c0a', false, now);
      floor(c, H * 0.72, '#29150b', '#0d0704');
      // Golden honey bowl
      c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(W / 2, H * 0.62, 180, 0, Math.PI); c.closePath(); c.fill();
      c.fillStyle = '#f59e0b'; c.beginPath(); c.ellipse(W / 2, H * 0.62, 165, 36, 0, 0, Math.PI * 2); c.fill();
      const fx = sc === 0 ? 220 + p * 260 : W / 2;
      const fy = sc === 0 ? H * 0.42 + Math.sin(now * 6) * 20 : sc === 1 ? H * 0.56 : H * 0.59 + Math.min(1, (sc - 2 + p) * 0.5) * 22;
      c.save(); c.translate(fx, fy);
      const fl = sc <= 1 ? Math.sin(now * 24) * 18 : Math.sin(now * 6) * 4;
      c.fillStyle = 'rgba(226,232,240,0.65)';
      c.beginPath(); c.ellipse(-22, -26 + fl * 0.3, 36, 16, -0.5, 0, Math.PI * 2); c.ellipse(22, -26 + fl * 0.3, 36, 16, 0.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.ellipse(0, 0, 32, 22, 0, 0, Math.PI * 2); c.fill();
      c.restore(); vig(c);
    },

    // 53. Woodpecker & Plastic Tree (sc 0: lands; sc 1-3: pecks plastic; sc 4: flies off)
    woodpecker_plastic(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e3a5f', '#475569', false, now);
      floor(c, H * 0.74, '#1e293b', '#05080f');
      // Rigid shiny plastic tree
      c.fillStyle = '#64748b'; c.fillRect(620, H * 0.28, 76, H * 0.46);
      c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(658, H * 0.28, 130, 0, Math.PI * 2); c.fill();
      const wx = sc === 0 ? 220 + p * 300 : sc <= 3 ? 545 : 545 - p * 340;
      const wy = sc === 4 ? H * 0.44 - p * 120 : H * 0.48;
      const peck = (sc >= 1 && sc <= 3) ? Math.sin(now * 22) * 0.22 : 0;
      c.save(); c.translate(wx, wy); c.rotate(peck);
      c.fillStyle = '#1e293b'; c.beginPath(); c.ellipse(0, 0, 44, 28, -0.3, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ef4444'; c.beginPath(); c.arc(28, -22, 20, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#facc15'; c.beginPath(); c.moveTo(46, -24); c.lineTo(84, -18); c.lineTo(46, -12); c.closePath(); c.fill();
      c.restore(); vig(c);
    },

    // 54. Cat Drinking Milk With Eyes Closed
    cat_milk_eyes(c, sc, lt, now, p) {
      sky(c, '#161b33', '#293252', '#1e293b', false, now);
      floor(c, H * 0.72, '#452814', '#1a0e06');
      // Milk bowl
      c.fillStyle = '#ef4444'; c.beginPath(); c.roundRect(220, H * 0.66, 170, 56, 16); c.fill();
      c.fillStyle = '#fff'; c.fillRect(236, H * 0.65, 138, 14);
      // Cat with tightly shut eyes
      c.save(); c.translate(450, H * 0.68);
      c.fillStyle = '#f59e0b'; c.beginPath(); c.ellipse(0, -32, 68, 42, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(-58, -52, 34, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#0f172a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-76, -54); c.lineTo(-60, -54); c.stroke(); // closed eyes!
      c.restore();
      // Watching silhouettes appearing behind in sc 1-4
      const cnt = sc === 0 ? 0 : Math.min(3, sc);
      for (let i = 0; i < cnt; i++) {
        c.fillStyle = '#cbd5e1'; c.beginPath(); c.arc(680 + i * 110, H * 0.48, 28, 0, Math.PI * 2); c.fill();
        c.fillRect(656 + i * 110, H * 0.52, 48, 120);
      }
      vig(c);
    },

    // 55. Crow With Peacock Feathers (sc 0: puts on feathers; sc 1-2: struts; sc 3-4: feathers fall off)
    crow_feathers(c, sc, lt, now, p) {
      sky(c, '#0b3c68', '#2596be', '#fef3c7', false, now);
      floor(c, H * 0.74, '#15803d', '#052e16');
      const cx = W / 2, cy = H * 0.68;
      if (sc <= 2) {
        [-0.5, -0.25, 0, 0.25, 0.5].forEach(a => {
          c.save(); c.translate(cx - 24, cy - 30); c.rotate(a);
          c.strokeStyle = '#10b981'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 0); c.lineTo(-90, -110); c.stroke();
          c.fillStyle = '#1d4ed8'; c.beginPath(); c.arc(-90, -110, 16, 0, Math.PI * 2); c.fill();
          c.restore();
        });
      } else {
        // Feathers falling down
        [-60, 0, 60].forEach((dx, i) => {
          c.fillStyle = '#10b981'; c.beginPath(); c.ellipse(cx + dx, H * 0.55 + p * 180 + i * 20, 14, 34, 0.4, 0, Math.PI * 2); c.fill();
        });
      }
      c.fillStyle = '#0f172a'; c.beginPath(); c.ellipse(cx, cy - 28, 48, 34, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(cx + 34, cy - 58, 24, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#facc15'; c.beginPath(); c.moveTo(cx + 54, cy - 62); c.lineTo(cx + 84, cy - 54); c.lineTo(cx + 54, cy - 48); c.closePath(); c.fill();
      vig(c);
    },

    // 56. Dog & Bone Shadow (sc 0-1: walks bridge with bone; sc 2: sees reflection; sc 3-4: drops bone!)
    dog_shadow(c, sc, lt, now, p) {
      sky(c, '#1e2959', '#3b6285', '#fde68a', false, now);
      floor(c, H * 0.68, '#0284c7', '#082f49');
      // Wooden bridge
      c.fillStyle = '#5c3116'; c.fillRect(0, H * 0.56, W, 32);
      const dx = sc === 0 ? 220 + p * 260 : W / 2;
      c.save(); c.translate(dx, H * 0.54);
      c.fillStyle = '#b45309'; c.beginPath(); c.ellipse(0, -34, 68, 38, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(54, -56, 30, 0, Math.PI * 2); c.fill();
      if (sc <= 2) { c.fillStyle = '#f8fafc'; c.fillRect(66, -48, 48, 14); }
      c.restore();
      // Falling bone in sc 3-4
      if (sc >= 3) {
        const by = H * 0.58 + Math.min(1, (sc - 3 + p) * 0.8) * 200;
        c.fillStyle = '#f8fafc'; c.fillRect(dx + 58, by, 48, 14);
      }
      // Reflection in water
      c.fillStyle = 'rgba(180,83,9,0.45)'; c.beginPath(); c.ellipse(dx, H * 0.78, 68, 28, 0, 0, Math.PI * 2); c.fill();
      vig(c);
    },

    // 57. Porcupine Cold (sc 0: shivering apart; sc 1: too close hurts; sc 2-4: ideal gap!)
    porcupine_cold(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e3a8a', '#bae6fd', true, now);
      floor(c, H * 0.74, '#e2e8f0', '#64748b');
      const gap = sc === 0 ? 280 : sc === 1 ? 70 : 145;
      [-1, 1].forEach(dir => {
        const px = W / 2 + dir * gap;
        c.save(); c.translate(px, H * 0.72);
        c.fillStyle = '#451a03'; c.beginPath(); c.arc(0, -24, 56, Math.PI, 0); c.closePath(); c.fill();
        c.strokeStyle = '#fde68a'; c.lineWidth = 5;
        for (let a = 0.3; a < Math.PI - 0.3; a += 0.35) { c.beginPath(); c.moveTo(0, -24); c.lineTo(Math.cos(a) * -86, -24 - Math.sin(a) * 86); c.stroke(); }
        c.restore();
      });
      if (sc >= 2) orb(c, W / 2, H * 0.62, 22, '#fef08a', 'rgba(251,191,36,0.45)', 180);
      vig(c);
    },

    // 58. Fly & Glass Window (sc 0-2: hits glass; sc 3-4: spots open door on right & exits)
    fly_glass(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#090d16', false, now);
      // Glass window on left, open bright door on right
      c.strokeStyle = '#38bdf8'; c.lineWidth = 12; c.strokeRect(140, H * 0.34, 340, 420);
      c.fillStyle = 'rgba(186,230,253,0.14)'; c.fillRect(140, H * 0.34, 340, 420);
      c.fillStyle = '#fef08a'; c.fillRect(660, H * 0.34, 240, 420);
      const fx = sc <= 2 ? 310 + Math.sin(now * 16) * 20 : 310 + (sc - 3 + p) * 260;
      const fy = H * 0.54 + Math.cos(now * 10) * 18;
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(fx, fy, 22, 0, Math.PI * 2); c.fill();
      vig(c);
    },

    // 59. Snake & Saw (sc 0: crawls near saw; sc 1-3: bites saw; sc 4: backs off)
    snake_saw(c, sc, lt, now, p) {
      sky(c, '#1c120d', '#2d1b14', '#090605', false, now);
      floor(c, H * 0.74, '#3b2416', '#0d0704');
      // Steel saw blade
      c.fillStyle = '#94a3b8'; c.fillRect(520, H * 0.62, 320, 48);
      for (let x = 520; x < 840; x += 28) { c.beginPath(); c.moveTo(x, H * 0.62); c.lineTo(x + 14, H * 0.59); c.lineTo(x + 28, H * 0.62); c.fill(); }
      const sx = sc === 0 ? 220 + p * 180 : sc <= 3 ? 470 + Math.sin(now * 14) * 15 : 420 - p * 180;
      c.strokeStyle = '#22c55e'; c.lineWidth = 34; c.lineCap = 'round';
      c.beginPath(); c.moveTo(sx - 220, H * 0.7); c.quadraticCurveTo(sx - 100, H * 0.62, sx, H * 0.65); c.stroke();
      if (sc >= 1 && sc <= 3) { c.fillStyle = '#ef4444'; c.beginPath(); c.arc(sx + 16, H * 0.65, 14, 0, Math.PI * 2); c.fill(); }
      vig(c);
    },

    // 60. Ostrich Head in Sand (sc 0: sees storm; sc 1-3: hides head; sc 4: storm arrives!)
    ostrich_sand(c, sc, lt, now, p) {
      sky(c, '#1e293b', '#475569', '#94a3b8', false, now);
      floor(c, H * 0.72, '#d97706', '#78350f');
      // Approaching storm cloud
      const cx = sc === 0 ? 120 : 120 + (sc + p) * 160;
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(cx, H * 0.28, 120, 0, Math.PI * 2); c.arc(cx + 100, H * 0.3, 95, 0, Math.PI * 2); c.fill();
      // Ostrich
      c.fillStyle = '#334155'; c.beginPath(); c.ellipse(680, H * 0.62, 74, 52, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#fda4af'; c.lineWidth = 18; c.beginPath();
      if (sc === 0) { c.moveTo(630, H * 0.6); c.lineTo(600, H * 0.44); }
      else { c.moveTo(630, H * 0.6); c.lineTo(570, H * 0.75); }
      c.stroke(); vig(c);
    },

    // 61. Bamboo 5 Years (sc 0-2: roots growing down; sc 3-4: shoots up!)
    bamboo_years(c, sc, lt, now, p) {
      sky(c, '#064e3b', '#0f766e', '#fef08a', false, now);
      floor(c, H * 0.56, '#451a03', '#1a0b02');
      // Deep underground roots growing in sc 0-2
      const rootD = Math.min(1, (sc + p) / 2.5);
      c.strokeStyle = '#d97706'; c.lineWidth = 10;
      for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(W / 2, H * 0.56); c.quadraticCurveTo(W / 2 + i * 60, H * 0.68, W / 2 + i * 110 * rootD, H * 0.56 + 260 * rootD); c.stroke(); }
      // Sudden bamboo shoot in sc 3-4
      if (sc >= 3) {
        const bh = ((sc - 3 + p) / 2) * 440;
        c.fillStyle = '#22c55e'; c.fillRect(W / 2 - 22, H * 0.56 - bh, 44, bh);
      }
      vig(c);
    },

    // 62. Caterpillar & Leaf (sc 0-4: eats leaf bite by bite -> grows)
    caterpillar_leaf(c, sc, lt, now, p) {
      sky(c, '#064e3b', '#15803d', '#fde68a', false, now);
      // Leaf getting eaten progressively
      c.fillStyle = '#4ade80'; c.beginPath(); c.ellipse(W / 2 + 120, H * 0.58, 220 * (1 - (sc + p) * 0.12), 110, 0, 0, Math.PI * 2); c.fill();
      const sz = 28 + (sc + p) * 6;
      for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 === 0 ? '#facc15' : '#eab308'; c.beginPath(); c.arc(320 + i * 44, H * 0.58 + Math.sin(now * 6 + i) * 8, sz, 0, Math.PI * 2); c.fill(); }
      vig(c);
    },

    // 63. Acorn to Oak (sc 0: tiny seed; sc 1-2: sapling; sc 3-4: huge tree)
    acorn_oak(c, sc, lt, now, p) {
      sky(c, '#1e2959', '#2596be', '#fde68a', false, now);
      orb(c, 820, 300, 88, '#fffbeb', 'rgba(251,191,36,0.45)', 300);
      floor(c, H * 0.74, '#15803d', '#052e16');
      const g = Math.min(1, (sc + p) / 4.5);
      c.fillStyle = '#78350f'; c.fillRect(W / 2 - 28 * g - 6, H * 0.74 - 360 * g, 56 * g + 12, 360 * g);
      c.fillStyle = '#22c55e'; c.beginPath(); c.arc(W / 2, H * 0.74 - 360 * g, 220 * g + 22, 0, Math.PI * 2); c.fill();
      vig(c);
    },

    // 64. River & Rock (water smoothing rock over sc 0..4)
    river_rock(c, sc, lt, now, p) {
      sky(c, '#0e1b33', '#1e40af', '#7dd3fc', false, now);
      floor(c, H * 0.62, '#0284c7', '#082f49');
      const round = Math.min(1, (sc + p) / 4.5);
      c.fillStyle = '#64748b'; c.beginPath(); c.roundRect(W / 2 - 140, H * 0.52, 280, 180, 16 + round * 74); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 6;
      for (let i = 0; i < 4; i++) { const wx = (now * 320 + i * 280) % W; c.beginPath(); c.moveTo(wx, H * 0.68 + i * 24); c.lineTo(wx + 120, H * 0.68 + i * 24); c.stroke(); }
      vig(c);
    },

    // 65. Eagle Above Storm (sc 0-1: storm below; sc 2-4: eagle climbs above clouds into sun)
    eagle_storm(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#334155', false, now);
      orb(c, W / 2, 260, 96, '#fffbeb', 'rgba(251,191,36,0.55)', 360);
      // Dark storm clouds in lower half
      c.fillStyle = '#334155';
      [200, 480, 760].forEach(x => { c.beginPath(); c.arc(x, H * 0.66, 170, 0, Math.PI * 2); c.fill(); });
      const ey = H * 0.72 - ((sc + p) / 4.8) * 620;
      const fl = Math.sin(now * 7) * 32;
      c.fillStyle = '#78350f'; c.beginPath(); c.ellipse(W / 2, ey, 48, 28, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(W / 2 - 20, ey); c.quadraticCurveTo(W / 2 - 110, ey - 70 + fl, W / 2 - 170, ey + fl); c.lineTo(W / 2, ey + 14); c.fill();
      c.beginPath(); c.moveTo(W / 2 + 20, ey); c.quadraticCurveTo(W / 2 + 110, ey - 70 + fl, W / 2 + 170, ey + fl); c.lineTo(W / 2, ey + 14); c.fill();
      vig(c);
    },

    // 66. Gold in Fire (sc 0: muddy rock; sc 1-2: fire burns dirt; sc 3-4: shining pure gold!)
    gold_fire(c, sc, lt, now, p) {
      sky(c, '#1c0f0a', '#451a03', '#090504', false, now);
      floor(c, H * 0.74, '#29150b', '#0a0503');
      if (sc >= 1 && sc <= 3) orb(c, W / 2, H * 0.62, 110, '#fef08a', 'rgba(239,68,68,0.65)', 360);
      c.fillStyle = sc <= 1 ? '#78350f' : '#facc15';
      c.beginPath(); c.roundRect(W / 2 - 110, H * 0.54, 220, 140, 28); c.fill();
      if (sc >= 3) orb(c, W / 2, H * 0.58, 34, '#fffbeb', 'rgba(250,204,21,0.7)', 300);
      vig(c);
    },

    // 67. Wheel in Mud (sc 0-2: spins sinking; sc 3-4: wooden plank placed -> drives out!)
    wheel_mud(c, sc, lt, now, p) {
      sky(c, '#1e293b', '#334155', '#0f172a', false, now);
      floor(c, H * 0.7, '#451a03', '#1a0b02');
      if (sc >= 3) { c.fillStyle = '#d97706'; c.fillRect(260, H * 0.7, 560, 24); }
      const wx = sc <= 2 ? 420 : 420 + (sc - 3 + p) * 200;
      const wy = sc <= 2 ? H * 0.7 : H * 0.65;
      c.save(); c.translate(wx, wy); c.rotate(now * 6);
      c.strokeStyle = '#94a3b8'; c.lineWidth = 22; c.beginPath(); c.arc(0, 0, 96, 0, Math.PI * 2); c.stroke();
      c.restore(); vig(c);
    },

    // 68. Bonsai Pot vs Open Ground
    bonsai_pot(c, sc, lt, now, p) {
      sky(c, '#0b3c68', '#2596be', '#fde68a', false, now);
      floor(c, H * 0.74, '#15803d', '#052e16');
      if (sc <= 2) {
        c.fillStyle = '#9a3412'; c.fillRect(W / 2 - 90, H * 0.64, 180, 100);
        c.fillStyle = '#78350f'; c.fillRect(W / 2 - 14, H * 0.52, 28, 120);
        c.fillStyle = '#22c55e'; c.beginPath(); c.arc(W / 2, H * 0.5, 68, 0, Math.PI * 2); c.fill();
      } else {
        const g = (sc - 3 + p) / 2;
        c.fillStyle = '#78350f'; c.fillRect(W / 2 - 30, H * 0.74 - 380 * g - 120, 60, 380 * g + 120);
        c.fillStyle = '#22c55e'; c.beginPath(); c.arc(W / 2, H * 0.74 - 380 * g - 120, 110 + 140 * g, 0, Math.PI * 2); c.fill();
      }
      vig(c);
    },

    // 69. Hammer & Chisel (sc 0-1: rough block; sc 2-4: carefully sculpted statue!)
    hammer_chisel(c, sc, lt, now, p) {
      sky(c, '#141b2d', '#283655', '#0f172a', false, now);
      floor(c, H * 0.74, '#334155', '#0b0f19');
      const r = Math.min(1, (sc + p) / 4.5);
      c.fillStyle = '#cbd5e1';
      c.beginPath(); c.roundRect(W / 2 - 120 + r * 35, H * 0.44, 240 - r * 70, 290, 8 + r * 72); c.fill();
      if (sc >= 2) { c.beginPath(); c.arc(W / 2, H * 0.37, 56 * r, 0, Math.PI * 2); c.fill(); }
      vig(c);
    },

    // 70. Squirrel & Winter (sc 0-1: gathers acorns; sc 2-4: snowy outside, cozy inside!)
    squirrel_winter(c, sc, lt, now, p) {
      sky(c, sc >= 2 ? '#1e3a8a' : '#7c2d12', sc >= 2 ? '#60a5fa' : '#d97706', '#fde68a', false, now);
      floor(c, H * 0.74, sc >= 2 ? '#f8fafc' : '#78350f', '#1e293b');
      c.fillStyle = '#451a03'; c.fillRect(620, H * 0.28, 180, H * 0.46);
      c.fillStyle = '#f59e0b'; c.beginPath(); c.arc(710, H * 0.54, 58, 0, Math.PI * 2); c.fill();
      const sx = sc <= 1 ? 240 + p * 320 : 710;
      c.fillStyle = '#ea580c'; c.beginPath(); c.arc(sx, sc <= 1 ? H * 0.7 : H * 0.55, 34, 0, Math.PI * 2); c.fill();
      vig(c);
    },

    // 71. Eagle With Chickens (sc 0-2: on ground with chickens; sc 3-4: spreads wings & flies!)
    eagle_chickens(c, sc, lt, now, p) {
      sky(c, '#0b3c68', '#2596be', '#fde68a', false, now);
      floor(c, H * 0.74, '#15803d', '#052e16');
      [220, 380, 760].forEach(x => { c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(x, H * 0.71, 32, 0, Math.PI * 2); c.fill(); });
      const ey = sc <= 2 ? H * 0.7 : H * 0.7 - (sc - 3 + p) * 240;
      c.fillStyle = '#78350f'; c.beginPath(); c.ellipse(W / 2, ey, 52, 34, 0, 0, Math.PI * 2); c.fill();
      if (sc >= 3) {
        const fl = Math.sin(now * 8) * 28;
        c.beginPath(); c.moveTo(W / 2, ey); c.lineTo(W / 2 - 150, ey - 50 + fl); c.lineTo(W / 2 + 150, ey - 50 + fl); c.fill();
      }
      vig(c);
    },

    // 72. Crushed Rupee Note (sc 0-2: stepped on/crumpled; sc 3-4: lifted & still shines!)
    coin_crushed(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#05080f', false, now);
      floor(c, H * 0.74, '#334155', '#0b0f19');
      const ny = sc <= 2 ? H * 0.66 : H * 0.66 - (sc - 3 + p) * 140;
      c.fillStyle = '#22c55e'; c.beginPath(); c.roundRect(W / 2 - 170, ny, 340, 160, 16); c.fill();
      c.fillStyle = '#fff'; c.font = '900 64px sans-serif'; c.textAlign = 'center'; c.fillText('₹500', W / 2, ny + 100);
      vig(c);
    },

    // 73. Sun Behind Dark Cloud (sc 0: bright; sc 1-2: cloud blocks; sc 3-4: cloud clears!)
    sun_cloud(c, sc, lt, now, p) {
      sky(c, sc === 1 || sc === 2 ? '#1e293b' : '#1e3a8a', sc === 1 || sc === 2 ? '#334155' : '#f59e0b', '#fde68a', false, now);
      orb(c, W / 2, H * 0.44, 120, '#fffbeb', 'rgba(251,191,36,0.65)', 380);
      const cx = sc === 0 ? -240 : sc <= 2 ? W / 2 : W / 2 + (sc - 3 + p) * 320;
      c.fillStyle = '#475569'; c.beginPath(); c.arc(cx, H * 0.45, 165, 0, Math.PI * 2); c.arc(cx - 110, H * 0.48, 120, 0, Math.PI * 2); c.arc(cx + 110, H * 0.48, 120, 0, Math.PI * 2); c.fill();
      vig(c);
    },

    // 74. Violin Broken String (sc 0-1: string snaps; sc 2-4: plays golden music notes!)
    violin_broken(c, sc, lt, now, p) {
      sky(c, '#1c120d', '#3b1d0b', '#0f0805', false, now);
      c.fillStyle = '#b45309'; c.beginPath(); c.ellipse(W / 2, H * 0.58, 130, 175, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#451a03'; c.fillRect(W / 2 - 22, H * 0.24, 44, 240);
      c.strokeStyle = '#fde047'; c.lineWidth = 4;
      [-12, -4, 4, 12].forEach((dx, i) => {
        if (i === 3 && sc >= 1) return;
        c.beginPath(); c.moveTo(W / 2 + dx, H * 0.26); c.lineTo(W / 2 + dx, H * 0.68); c.stroke();
      });
      if (sc >= 2) orb(c, W / 2, H * 0.46, 36, '#fef08a', 'rgba(250,204,21,0.55)', 280);
      vig(c);
    },

    // 75. Salt vs Sugar Ant (sc 0-1: tastes salt on left & turns; sc 2-4: goes to sugar!)
    salt_sugar_ant(c, sc, lt, now, p) {
      sky(c, '#141b2d', '#283655', '#0f172a', false, now);
      floor(c, H * 0.72, '#334155', '#0b0f19');
      // Two white bowls
      c.fillStyle = '#ef4444'; c.fillRect(190, H * 0.64, 180, 72);
      c.fillStyle = '#22c55e'; c.fillRect(710, H * 0.64, 180, 72);
      c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(280, H * 0.64, 70, Math.PI, 0); c.arc(800, H * 0.64, 70, Math.PI, 0); c.fill();
      const ax = sc <= 1 ? 340 : 340 + (sc - 2 + p) * 180;
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(ax, H * 0.7, 22, 0, Math.PI * 2); c.arc(ax + 34, H * 0.7, 18, 0, Math.PI * 2); c.fill();
      vig(c);
    },
  };

  window.FABLE50_DRAWERS = Object.assign(window.FABLE50_DRAWERS || {}, D);
})();
