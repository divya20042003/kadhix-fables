/* Batch 2 Bespoke Animated Drawers (51-75) — High-Detail Recognizable Characters & Props */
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
  function eyes(c, x, y, sp, r, mode = 'calm') {
    [-sp, sp].forEach(dx => {
      if (mode === 'shut') {
        c.strokeStyle = '#0f172a'; c.lineWidth = 4.5; c.lineCap = 'round';
        c.beginPath(); c.arc(x + dx, y, r * 0.85, 0.15, Math.PI - 0.15); c.stroke();
        return;
      }
      c.fillStyle = '#fff'; c.beginPath(); c.arc(x + dx, y, r, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(x + dx + 2, y, r * 0.56, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(x + dx + r * 0.25, y - r * 0.25, r * 0.22, 0, Math.PI * 2); c.fill();
    });
  }
  function drawLeaf(c, x, y, sc = 1, rot = 0) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc);
    c.fillStyle = '#16a34a'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(32, -26, 68, 0); c.quadraticCurveTo(32, 26, 0, 0); c.fill();
    c.strokeStyle = '#14532d'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(4, 0); c.lineTo(58, 0); c.stroke();
    c.restore();
  }
  function drawGrapes(c, x, y) {
    c.save(); c.translate(x, y);
    c.strokeStyle = '#78350f'; c.lineWidth = 7; c.beginPath(); c.moveTo(0, -45); c.lineTo(0, 0); c.stroke();
    drawLeaf(c, 4, -24, 1.1, -0.35);
    const pts = [[-36, 12], [0, 12], [36, 12], [-24, 42], [12, 42], [44, 42], [-10, 74], [24, 74], [6, 106]];
    pts.forEach(([gx, gy]) => {
      const g = c.createRadialGradient(gx - 6, gy - 6, 3, gx, gy, 22);
      g.addColorStop(0, '#d8b4fe'); g.addColorStop(0.55, '#9333ea'); g.addColorStop(1, '#4c1d95');
      c.fillStyle = g; c.beginPath(); c.arc(gx, gy, 21, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.arc(gx - 7, gy - 7, 5, 0, Math.PI * 2); c.fill();
    });
    c.restore();
  }
  function drawFox(c, x, y, flip = false, jump = false) {
    c.save(); c.translate(x, y); if (flip) c.scale(-1, 1);
    shadow(c, 0, 14, 92, 16, 0.4);
    // Bushy white-tipped tail
    c.save(); c.translate(-62, -52); c.rotate(jump ? 0.3 : -0.2);
    c.fillStyle = '#ea580c'; c.beginPath(); c.ellipse(-36, 0, 56, 26, -0.25, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff7ed'; c.beginPath(); c.ellipse(-74, -8, 22, 14, -0.25, 0, Math.PI * 2); c.fill();
    c.restore();
    // Legs
    c.fillStyle = '#431407';
    c.beginPath(); c.roundRect(-48, -42, 20, 52, 8); c.roundRect(-16, -42, 20, 52, 8); c.roundRect(22, -42, 20, 52, 8); c.roundRect(48, -42, 20, 52, 8); c.fill();
    // Body + cream chest
    const fg = c.createRadialGradient(0, -68, 12, 0, -68, 86);
    fg.addColorStop(0, '#fb923c'); fg.addColorStop(0.6, '#ea580c'); fg.addColorStop(1, '#9a3412');
    c.fillStyle = fg; c.beginPath(); c.ellipse(0, -66, 74, 42, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff7ed'; c.beginPath(); c.ellipse(46, -62, 28, 32, 0.2, 0, Math.PI * 2); c.fill();
    // Pointed Fox Head + Snout + Ears
    c.save(); c.translate(64, -108);
    // Ears
    c.fillStyle = '#9a3412';
    c.beginPath(); c.moveTo(-26, -24); c.lineTo(-40, -68); c.lineTo(-4, -36); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(8, -26); c.lineTo(24, -68); c.lineTo(30, -24); c.closePath(); c.fill();
    c.fillStyle = '#fed7aa';
    c.beginPath(); c.moveTo(-22, -28); c.lineTo(-32, -56); c.lineTo(-10, -34); c.closePath(); c.fill();
    // Skull + White cheeks + Black nose
    c.fillStyle = fg; c.beginPath(); c.ellipse(0, 0, 42, 34, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff7ed'; c.beginPath(); c.ellipse(10, 12, 30, 18, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ea580c'; c.beginPath(); c.moveTo(22, -6); c.lineTo(66, 8); c.lineTo(22, 18); c.closePath(); c.fill();
    c.fillStyle = '#0f172a'; c.beginPath(); c.arc(66, 8, 7, 0, Math.PI * 2); c.fill();
    eyes(c, 4, -8, 13, 8);
    c.restore(); c.restore();
  }
  function drawFly(c, x, y, sc, fl) {
    c.save(); c.translate(x, y); c.scale(sc, sc);
    // Translucent veined wings
    c.fillStyle = 'rgba(226,232,240,0.72)'; c.strokeStyle = '#94a3b8'; c.lineWidth = 2.5;
    c.beginPath(); c.ellipse(-28, -28 + fl * 0.3, 44, 18, -0.55, 0, Math.PI * 2); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(28, -28 + fl * 0.3, 44, 18, 0.55, 0, Math.PI * 2); c.fill(); c.stroke();
    // Segmented abdomen + thorax + big red compound eyes
    c.fillStyle = '#1e293b'; c.beginPath(); c.ellipse(-18, 8, 30, 22, 0.15, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#334155'; c.beginPath(); c.arc(14, 0, 20, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#dc2626'; c.beginPath(); c.arc(28, -8, 11, 0, Math.PI * 2); c.arc(28, 6, 11, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#0f172a'; c.lineWidth = 3.5;
    [-8, 6, 18].forEach(lx => { c.beginPath(); c.moveTo(lx, 18); c.lineTo(lx - 10, 34); c.stroke(); });
    c.restore();
  }

  const D = {
    // 51. Fox & High Grapes
    sour_grapes(c, sc, lt, now, p) {
      sky(c, '#1e2959', '#944a63', '#fde68a', false, now);
      orb(c, 820, 320, 88, '#fffbeb', 'rgba(251,191,36,0.45)', 300);
      floor(c, H * 0.74, '#15803d', '#052e16');
      // Wooden trellis + lush vine + detailed grapes
      c.fillStyle = '#5c3116'; c.fillRect(720, H * 0.22, 34, H * 0.52); c.fillRect(430, H * 0.22, 340, 26);
      drawLeaf(c, 500, H * 0.23, 1.3, 0.2); drawLeaf(c, 640, H * 0.23, 1.3, -0.2);
      drawGrapes(c, 580, H * 0.28);
      const fx = sc >= 3 ? 440 - (sc - 3 + p) * 140 : 440;
      const fy = (sc === 1 || sc === 2) ? H * 0.73 - Math.abs(Math.sin(now * 5)) * 185 : H * 0.73;
      drawFox(c, fx, fy, sc >= 3, sc === 1 || sc === 2);
      vig(c);
    },

    // 52. Honey Trap Fly
    honey_fly(c, sc, lt, now, p) {
      sky(c, '#1c120d', '#451a03', '#140c0a', false, now);
      floor(c, H * 0.72, '#29150b', '#0d0704');
      // Detailed terracotta honey pot with golden drips
      shadow(c, W / 2, H * 0.75, 195, 24, 0.45);
      c.fillStyle = '#b45309'; c.beginPath(); c.ellipse(W / 2, H * 0.65, 175, 115, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#78350f'; c.beginPath(); c.ellipse(W / 2, H * 0.55, 145, 34, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#facc15'; c.beginPath(); c.ellipse(W / 2, H * 0.55, 130, 26, 0, 0, Math.PI * 2); c.fill();
      c.fillRect(W / 2 - 60, H * 0.56, 22, 54); c.fillRect(W / 2 + 40, H * 0.56, 18, 42);
      const fx = sc === 0 ? 210 + p * 280 : W / 2;
      const fy = sc === 0 ? H * 0.38 + Math.sin(now * 6) * 24 : sc === 1 ? H * 0.52 : H * 0.55 + Math.min(1, (sc - 2 + p) * 0.5) * 18;
      drawFly(c, fx, fy, 1.35, sc <= 1 ? Math.sin(now * 24) * 18 : Math.sin(now * 6) * 4);
      vig(c);
    },

    // 53. Woodpecker & Plastic Tree (real branched tree with glossy plastic sheen & tag!)
    woodpecker_plastic(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e3a5f', '#475569', false, now);
      floor(c, H * 0.74, '#1e293b', '#05080f');
      // Branched fake plastic tree (sculpted trunk + roots + branches + layered glossy cyan-green canopy + price tag)
      c.fillStyle = '#475569';
      c.beginPath(); c.moveTo(640, H * 0.74); c.lineTo(662, H * 0.36); c.lineTo(704, H * 0.36); c.lineTo(732, H * 0.74); c.closePath(); c.fill();
      c.strokeStyle = '#475569'; c.lineWidth = 22; c.lineCap = 'round';
      c.beginPath(); c.moveTo(682, H * 0.48); c.lineTo(585, H * 0.36); c.moveTo(686, H * 0.45); c.lineTo(785, H * 0.34); c.stroke();
      // Multi-lobed glossy plastic foliage
      [[680, H * 0.25, 110], [585, H * 0.32, 86], [780, H * 0.32, 88], [630, H * 0.35, 82], [735, H * 0.35, 82]].forEach(([fx, fy, fr]) => {
        const tg = c.createRadialGradient(fx - 20, fy - 20, 10, fx, fy, fr);
        tg.addColorStop(0, '#7dd3fc'); tg.addColorStop(0.6, '#0284c7'); tg.addColorStop(1, '#0c4a6e');
        c.fillStyle = tg; c.beginPath(); c.arc(fx, fy, fr, 0, Math.PI * 2); c.fill();
      });
      // Hanging white price/plastic tag on branch
      c.strokeStyle = '#e2e8f0'; c.lineWidth = 3; c.beginPath(); c.moveTo(765, H * 0.38); c.lineTo(785, H * 0.44); c.stroke();
      c.fillStyle = '#f8fafc'; c.fillRect(760, H * 0.44, 58, 30);
      c.fillStyle = '#ef4444'; c.fillRect(768, H * 0.452, 42, 6);
      const wx = sc === 0 ? 220 + p * 310 : sc <= 3 ? 565 : 565 - p * 340;
      const wy = sc === 4 ? H * 0.44 - p * 120 : H * 0.48;
      const peck = (sc >= 1 && sc <= 3) ? Math.sin(now * 22) * 0.22 : 0;
      c.save(); c.translate(wx, wy); c.rotate(peck);
      c.fillStyle = '#0f172a'; c.beginPath(); c.ellipse(0, 0, 52, 32, -0.35, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f8fafc'; c.beginPath(); c.ellipse(6, 8, 34, 18, -0.35, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#dc2626'; c.beginPath(); c.arc(34, -28, 24, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#facc15'; c.beginPath(); c.moveTo(52, -32); c.lineTo(96, -24); c.lineTo(52, -16); c.closePath(); c.fill();
      eyes(c, 36, -30, 0, 6);
      c.restore(); vig(c);
    },

    // 54. Cat Drinking Milk With Eyes Closed
    cat_milk_eyes(c, sc, lt, now, p) {
      sky(c, '#161b33', '#293252', '#1e293b', false, now);
      floor(c, H * 0.72, '#452814', '#1a0e06');
      // Milk bowl
      c.fillStyle = '#dc2626'; c.beginPath(); c.roundRect(190, H * 0.66, 170, 56, 16); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.ellipse(275, H * 0.66, 76, 14, 0, 0, Math.PI * 2); c.fill();
      // Detailed Striped Cat with tightly shut eyes + whiskers + curled tail
      c.save(); c.translate(450, H * 0.7);
      shadow(c, 0, 10, 95, 16, 0.4);
      c.strokeStyle = '#d97706'; c.lineWidth = 18; c.lineCap = 'round';
      c.beginPath(); c.moveTo(58, -32); c.quadraticCurveTo(118, -68, 92, -116); c.stroke();
      c.fillStyle = '#f59e0b'; c.beginPath(); c.ellipse(0, -36, 72, 44, 0, 0, Math.PI * 2); c.fill();
      c.save(); c.translate(-62, -62);
      c.beginPath(); c.moveTo(-28, -18); c.lineTo(-34, -58); c.lineTo(-4, -28); c.fill();
      c.beginPath(); c.moveTo(4, -28); c.lineTo(28, -58); c.lineTo(28, -18); c.fill();
      c.beginPath(); c.arc(0, 0, 38, 0, Math.PI * 2); c.fill();
      eyes(c, -4, -6, 14, 8, 'shut');
      c.fillStyle = '#fda4af'; c.beginPath(); c.arc(-8, 6, 5, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#fef3c7'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(-24, 6); c.lineTo(-48, 2); c.moveTo(-24, 12); c.lineTo(-48, 16); c.stroke();
      c.restore(); c.restore();
      const cnt = sc === 0 ? 0 : Math.min(3, sc);
      for (let i = 0; i < cnt; i++) {
        c.fillStyle = '#cbd5e1'; c.beginPath(); c.arc(700 + i * 110, H * 0.48, 28, 0, Math.PI * 2); c.fill();
        c.fillRect(676 + i * 110, H * 0.52, 48, 120);
      }
      vig(c);
    },

    // 55. Crow With Peacock Feathers
    crow_feathers(c, sc, lt, now, p) {
      sky(c, '#0b3c68', '#2596be', '#fef3c7', false, now);
      floor(c, H * 0.74, '#15803d', '#052e16');
      const cx = W / 2, cy = H * 0.68;
      if (sc <= 2) {
        [-0.55, -0.28, 0, 0.28, 0.55].forEach(a => {
          c.save(); c.translate(cx - 24, cy - 35); c.rotate(a);
          c.strokeStyle = '#10b981'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 0); c.lineTo(-90, -135); c.stroke();
          c.fillStyle = '#1d4ed8'; c.beginPath(); c.arc(-90, -135, 18, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#fde047'; c.beginPath(); c.arc(-90, -135, 8, 0, Math.PI * 2); c.fill();
          c.restore();
        });
      } else {
        [-65, 0, 65].forEach((dx, i) => {
          c.fillStyle = '#10b981'; c.beginPath(); c.ellipse(cx + dx, H * 0.55 + p * 180 + i * 20, 14, 34, 0.4, 0, Math.PI * 2); c.fill();
        });
      }
      shadow(c, cx, cy + 10, 72, 14, 0.4);
      c.fillStyle = '#0f172a'; c.beginPath(); c.ellipse(cx, cy - 32, 54, 38, -0.1, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(cx + 38, cy - 66, 28, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#facc15'; c.beginPath(); c.moveTo(cx + 60, cy - 72); c.lineTo(cx + 96, cy - 62); c.lineTo(cx + 60, cy - 54); c.closePath(); c.fill();
      eyes(c, cx + 44, cy - 70, 0, 7);
      vig(c);
    },

    // 56. Dog & Bone Shadow
    dog_shadow(c, sc, lt, now, p) {
      sky(c, '#1e2959', '#3b6285', '#fde68a', false, now);
      floor(c, H * 0.68, '#0284c7', '#082f49');
      c.fillStyle = '#5c3116'; c.fillRect(0, H * 0.56, W, 32);
      const dx = sc === 0 ? 220 + p * 260 : W / 2;
      c.save(); c.translate(dx, H * 0.54);
      c.fillStyle = '#b45309'; c.beginPath(); c.ellipse(0, -36, 70, 40, 0, 0, Math.PI * 2); c.fill();
      c.fillRect(-52, -16, 18, 30); c.fillRect(28, -16, 18, 30);
      c.beginPath(); c.arc(58, -62, 32, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#78350f'; c.beginPath(); c.ellipse(42, -58, 12, 24, 0.25, 0, Math.PI * 2); c.fill(); // floppy ear
      eyes(c, 66, -68, 0, 7);
      if (sc <= 2) {
        c.fillStyle = '#f8fafc'; c.fillRect(72, -48, 52, 12);
        c.beginPath(); c.arc(72, -48, 8, 0, Math.PI * 2); c.arc(72, -36, 8, 0, Math.PI * 2); c.arc(124, -48, 8, 0, Math.PI * 2); c.arc(124, -36, 8, 0, Math.PI * 2); c.fill();
      }
      c.restore();
      if (sc >= 3) {
        const by = H * 0.58 + Math.min(1, (sc - 3 + p) * 0.8) * 200;
        c.fillStyle = '#f8fafc'; c.fillRect(dx + 64, by, 52, 12);
      }
      c.fillStyle = 'rgba(180,83,9,0.4)'; c.beginPath(); c.ellipse(dx, H * 0.78, 68, 28, 0, 0, Math.PI * 2); c.fill();
      vig(c);
    },

    // 57. Porcupine Cold
    porcupine_cold(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e3a8a', '#bae6fd', true, now);
      floor(c, H * 0.74, '#e2e8f0', '#64748b');
      const gap = sc === 0 ? 280 : sc === 1 ? 75 : 155;
      [-1, 1].forEach(dir => {
        const px = W / 2 + dir * gap;
        c.save(); c.translate(px, H * 0.72); if (dir === 1) c.scale(-1, 1);
        c.strokeStyle = '#fde68a'; c.lineWidth = 5;
        for (let a = 0.25; a < Math.PI - 0.25; a += 0.28) { c.beginPath(); c.moveTo(-10, -24); c.lineTo(-10 - Math.cos(a) * 92, -24 - Math.sin(a) * 92); c.stroke(); }
        c.fillStyle = '#78350f'; c.beginPath(); c.arc(0, -24, 58, Math.PI, 0); c.closePath(); c.fill();
        c.fillStyle = '#f5d0a9'; c.beginPath(); c.ellipse(54, -22, 24, 18, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#0f172a'; c.beginPath(); c.arc(76, -24, 6, 0, Math.PI * 2); c.fill();
        eyes(c, 48, -32, 0, 6);
        c.restore();
      });
      if (sc >= 2) orb(c, W / 2, H * 0.62, 22, '#fef08a', 'rgba(251,191,36,0.45)', 180);
      vig(c);
    },

    // 58. Fly & Glass Window
    fly_glass(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#090d16', false, now);
      c.strokeStyle = '#38bdf8'; c.lineWidth = 12; c.strokeRect(140, H * 0.34, 340, 420);
      c.fillStyle = 'rgba(186,230,253,0.14)'; c.fillRect(140, H * 0.34, 340, 420);
      c.fillStyle = '#fef08a'; c.fillRect(660, H * 0.34, 240, 420);
      const fx = sc <= 2 ? 310 + Math.sin(now * 16) * 20 : 310 + (sc - 3 + p) * 260;
      const fy = H * 0.54 + Math.cos(now * 10) * 18;
      drawFly(c, fx, fy, 1.15, Math.sin(now * 20) * 14);
      vig(c);
    },

    // 59. Snake & Saw
    snake_saw(c, sc, lt, now, p) {
      sky(c, '#1c120d', '#2d1b14', '#090605', false, now);
      floor(c, H * 0.74, '#3b2416', '#0d0704');
      c.fillStyle = '#94a3b8'; c.fillRect(520, H * 0.62, 320, 48);
      for (let x = 520; x < 840; x += 28) { c.beginPath(); c.moveTo(x, H * 0.62); c.lineTo(x + 14, H * 0.59); c.lineTo(x + 28, H * 0.62); c.fill(); }
      const sx = sc === 0 ? 220 + p * 180 : sc <= 3 ? 470 + Math.sin(now * 14) * 15 : 420 - p * 180;
      c.strokeStyle = '#22c55e'; c.lineWidth = 34; c.lineCap = 'round';
      c.beginPath(); c.moveTo(sx - 220, H * 0.7); c.quadraticCurveTo(sx - 100, H * 0.62, sx, H * 0.65); c.stroke();
      c.fillStyle = '#16a34a'; c.beginPath(); c.ellipse(sx + 10, H * 0.65, 28, 18, 0, 0, Math.PI * 2); c.fill();
      eyes(c, sx + 12, H * 0.64, 0, 6);
      if (sc >= 1 && sc <= 3) { c.fillStyle = '#ef4444'; c.beginPath(); c.arc(sx + 34, H * 0.66, 12, 0, Math.PI * 2); c.fill(); }
      vig(c);
    },

    // 60. Ostrich Head in Sand
    ostrich_sand(c, sc, lt, now, p) {
      sky(c, '#1e293b', '#475569', '#94a3b8', false, now);
      floor(c, H * 0.72, '#d97706', '#78350f');
      const cx = sc === 0 ? 120 : 120 + (sc + p) * 160;
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(cx, H * 0.28, 120, 0, Math.PI * 2); c.arc(cx + 100, H * 0.3, 95, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#fda4af'; c.lineWidth = 14;
      c.beginPath(); c.moveTo(660, H * 0.64); c.lineTo(650, H * 0.73); c.moveTo(705, H * 0.64); c.lineTo(715, H * 0.73); c.stroke();
      c.fillStyle = '#334155'; c.beginPath(); c.ellipse(680, H * 0.61, 78, 54, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#fda4af'; c.lineWidth = 18; c.beginPath();
      if (sc === 0) { c.moveTo(620, H * 0.59); c.lineTo(595, H * 0.43); c.stroke(); c.fillStyle = '#fda4af'; c.beginPath(); c.arc(592, H * 0.42, 20, 0, Math.PI * 2); c.fill(); eyes(c, 586, H * 0.41, 0, 6); }
      else { c.moveTo(620, H * 0.59); c.lineTo(570, H * 0.75); c.stroke(); }
      vig(c);
    },

    // 61. Bamboo 5 Years (person watering & waiting sc 0-2 -> bamboo shoots up sc 3-4!)
    bamboo_years(c, sc, lt, now, p) {
      sky(c, '#064e3b', '#0f766e', '#fef08a', false, now);
      floor(c, H * 0.56, '#451a03', '#1a0b02');
      const rootD = Math.min(1, (sc + p) / 2.5);
      c.strokeStyle = '#d97706'; c.lineWidth = 10;
      for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(W / 2, H * 0.56); c.quadraticCurveTo(W / 2 + i * 60, H * 0.68, W / 2 + i * 110 * rootD, H * 0.56 + 260 * rootD); c.stroke(); }
      // Gardener watering with blue watering can in sc 0-2
      c.fillStyle = '#047857'; c.beginPath(); c.roundRect(220, H * 0.44, 42, 90, 12); c.fill();
      c.fillStyle = '#b87654'; c.beginPath(); c.arc(242, H * 0.41, 24, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#38bdf8'; c.fillRect(272, H * 0.47, 56, 36);
      if (sc <= 2) { c.fillStyle = '#7dd3fc'; for (let d = 0; d < 4; d++) { c.beginPath(); c.arc(360 + d * 24, H * 0.51 + ((now * 140 + d * 30) % 45), 6, 0, Math.PI * 2); c.fill(); } }
      if (sc >= 3) {
        const bh = ((sc - 3 + p) / 2) * 440;
        c.fillStyle = '#22c55e'; c.fillRect(W / 2 - 22, H * 0.56 - bh, 44, bh);
        drawLeaf(c, W / 2 + 22, H * 0.56 - bh * 0.7, 1.1, -0.3);
      }
      vig(c);
    },

    // 62. Caterpillar & Leaf
    caterpillar_leaf(c, sc, lt, now, p) {
      sky(c, '#064e3b', '#15803d', '#fde68a', false, now);
      c.fillStyle = '#4ade80'; c.beginPath(); c.ellipse(W / 2 + 120, H * 0.58, 220 * (1 - (sc + p) * 0.12), 110, 0, 0, Math.PI * 2); c.fill();
      const sz = 28 + (sc + p) * 6;
      for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 === 0 ? '#facc15' : '#eab308'; c.beginPath(); c.arc(320 + i * 44, H * 0.58 + Math.sin(now * 6 + i) * 8, sz, 0, Math.PI * 2); c.fill(); }
      eyes(c, 464, H * 0.56, 0, 7);
      vig(c);
    },

    // 63. Acorn to Oak (real branched oak tree)
    acorn_oak(c, sc, lt, now, p) {
      sky(c, '#1e2959', '#2596be', '#fde68a', false, now);
      orb(c, 820, 300, 88, '#fffbeb', 'rgba(251,191,36,0.45)', 300);
      floor(c, H * 0.74, '#15803d', '#052e16');
      const g = Math.min(1, (sc + p) / 4.5);
      c.fillStyle = '#78350f';
      c.beginPath(); c.moveTo(W / 2 - 42 * g - 6, H * 0.74); c.lineTo(W / 2 - 22 * g - 4, H * 0.74 - 360 * g); c.lineTo(W / 2 + 22 * g + 4, H * 0.74 - 360 * g); c.lineTo(W / 2 + 42 * g + 6, H * 0.74); c.closePath(); c.fill();
      [[0, -390, 150], [-120, -330, 115], [120, -330, 115], [-70, -430, 115], [70, -430, 115]].forEach(([dx, dy, r]) => {
        c.fillStyle = '#16a34a'; c.beginPath(); c.arc(W / 2 + dx * g, H * 0.74 + dy * g, r * g + 16, 0, Math.PI * 2); c.fill();
      });
      vig(c);
    },

    // 64. River & Rock
    river_rock(c, sc, lt, now, p) {
      sky(c, '#0e1b33', '#1e40af', '#7dd3fc', false, now);
      floor(c, H * 0.62, '#0284c7', '#082f49');
      const round = Math.min(1, (sc + p) / 4.5);
      c.fillStyle = '#64748b'; c.beginPath(); c.roundRect(W / 2 - 140, H * 0.52, 280, 180, 16 + round * 74); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 6;
      for (let i = 0; i < 4; i++) { const wx = (now * 320 + i * 280) % W; c.beginPath(); c.moveTo(wx, H * 0.68 + i * 24); c.lineTo(wx + 120, H * 0.68 + i * 24); c.stroke(); }
      vig(c);
    },

    // 65. Eagle Above Storm
    eagle_storm(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#334155', false, now);
      orb(c, W / 2, 260, 96, '#fffbeb', 'rgba(251,191,36,0.55)', 360);
      c.fillStyle = '#334155';
      [200, 480, 760].forEach(x => { c.beginPath(); c.arc(x, H * 0.66, 170, 0, Math.PI * 2); c.fill(); });
      const ey = H * 0.72 - ((sc + p) / 4.8) * 620;
      const fl = Math.sin(now * 7) * 32;
      c.fillStyle = '#78350f'; c.beginPath(); c.ellipse(W / 2, ey, 52, 30, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(W / 2 + 44, ey - 10, 22, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#facc15'; c.beginPath(); c.moveTo(W / 2 + 64, ey - 12); c.lineTo(W / 2 + 88, ey - 4); c.lineTo(W / 2 + 64, ey + 2); c.fill();
      c.fillStyle = '#78350f';
      c.beginPath(); c.moveTo(W / 2 - 20, ey); c.quadraticCurveTo(W / 2 - 110, ey - 70 + fl, W / 2 - 170, ey + fl); c.lineTo(W / 2, ey + 14); c.fill();
      c.beginPath(); c.moveTo(W / 2 + 20, ey); c.quadraticCurveTo(W / 2 + 110, ey - 70 + fl, W / 2 + 170, ey + fl); c.lineTo(W / 2, ey + 14); c.fill();
      vig(c);
    },

    // 66. Gold in Fire
    gold_fire(c, sc, lt, now, p) {
      sky(c, '#1c0f0a', '#451a03', '#090504', false, now);
      floor(c, H * 0.74, '#29150b', '#0a0503');
      if (sc >= 1 && sc <= 3) orb(c, W / 2, H * 0.62, 110, '#fef08a', 'rgba(239,68,68,0.65)', 360);
      c.fillStyle = sc <= 1 ? '#78350f' : '#facc15';
      c.beginPath(); c.roundRect(W / 2 - 110, H * 0.54, 220, 140, 28); c.fill();
      if (sc >= 3) orb(c, W / 2, H * 0.58, 34, '#fffbeb', 'rgba(250,204,21,0.7)', 300);
      vig(c);
    },

    // 67. Wheel in Mud (full car/cart + driver placing plank in sc 3-4)
    wheel_mud(c, sc, lt, now, p) {
      sky(c, '#1e293b', '#334155', '#0f172a', false, now);
      floor(c, H * 0.7, '#451a03', '#1a0b02');
      if (sc >= 3) { c.fillStyle = '#d97706'; c.fillRect(260, H * 0.7, 560, 24); }
      const wx = sc <= 2 ? 420 : 420 + (sc - 3 + p) * 200;
      const wy = sc <= 2 ? H * 0.7 : H * 0.65;
      // Cart/car body above wheel
      c.fillStyle = '#dc2626'; c.beginPath(); c.roundRect(wx - 150, wy - 155, 300, 110, 22); c.fill();
      c.fillStyle = '#7dd3fc'; c.fillRect(wx + 20, wy - 135, 95, 58);
      c.save(); c.translate(wx, wy); c.rotate(now * 6);
      c.strokeStyle = '#94a3b8'; c.lineWidth = 22; c.beginPath(); c.arc(0, 0, 96, 0, Math.PI * 2); c.stroke();
      for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 4); c.lineWidth = 10; c.beginPath(); c.moveTo(-90, 0); c.lineTo(90, 0); c.stroke(); }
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

    // 69. Hammer & Chisel (Sculptor with hammer/chisel shaping statue!)
    hammer_chisel(c, sc, lt, now, p) {
      sky(c, '#141b2d', '#283655', '#0f172a', false, now);
      floor(c, H * 0.74, '#334155', '#0b0f19');
      const r = Math.min(1, (sc + p) / 4.5);
      // Sculptor standing on left with chisel & mallet
      c.fillStyle = '#1d4ed8'; c.beginPath(); c.roundRect(220, H * 0.52, 48, 120, 12); c.fill();
      c.fillStyle = '#b87654'; c.beginPath(); c.arc(244, H * 0.49, 26, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#e2e8f0'; c.lineWidth = 8; c.beginPath(); c.moveTo(268, H * 0.57); c.lineTo(395, H * 0.54); c.stroke();
      c.fillStyle = '#cbd5e1';
      c.beginPath(); c.roundRect(W / 2 - 120 + r * 35, H * 0.44, 240 - r * 70, 290, 8 + r * 72); c.fill();
      if (sc >= 2) { c.beginPath(); c.arc(W / 2, H * 0.37, 56 * r, 0, Math.PI * 2); c.fill(); }
      vig(c);
    },

    // 70. Squirrel & Winter
    squirrel_winter(c, sc, lt, now, p) {
      sky(c, sc >= 2 ? '#1e3a8a' : '#7c2d12', sc >= 2 ? '#60a5fa' : '#d97706', '#fde68a', false, now);
      floor(c, H * 0.74, sc >= 2 ? '#f8fafc' : '#78350f', '#1e293b');
      c.fillStyle = '#451a03'; c.fillRect(620, H * 0.28, 180, H * 0.46);
      c.fillStyle = '#f59e0b'; c.beginPath(); c.arc(710, H * 0.54, 62, 0, Math.PI * 2); c.fill();
      const sx = sc <= 1 ? 240 + p * 320 : 710;
      const sy = sc <= 1 ? H * 0.7 : H * 0.55;
      c.fillStyle = '#ea580c'; c.beginPath(); c.ellipse(sx, sy, 34, 26, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(sx - 34, sy - 24, 20, 38, -0.4, 0, Math.PI * 2); c.fill();
      eyes(c, sx + 18, sy - 8, 0, 5);
      vig(c);
    },

    // 71. Eagle With Chickens
    eagle_chickens(c, sc, lt, now, p) {
      sky(c, '#0b3c68', '#2596be', '#fde68a', false, now);
      floor(c, H * 0.74, '#15803d', '#052e16');
      [220, 380, 760].forEach(x => {
        c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(x, H * 0.71, 32, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ef4444'; c.beginPath(); c.arc(x, H * 0.67, 10, 0, Math.PI * 2); c.fill();
      });
      const ey = sc <= 2 ? H * 0.7 : H * 0.7 - (sc - 3 + p) * 240;
      c.fillStyle = '#78350f'; c.beginPath(); c.ellipse(W / 2, ey, 54, 34, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(W / 2 + 42, ey - 14, 22, 0, Math.PI * 2); c.fill();
      if (sc >= 3) {
        const fl = Math.sin(now * 8) * 28;
        c.fillStyle = '#78350f'; c.beginPath(); c.moveTo(W / 2, ey); c.lineTo(W / 2 - 155, ey - 55 + fl); c.lineTo(W / 2 + 155, ey - 55 + fl); c.fill();
      }
      vig(c);
    },

    // 72. Crushed Rupee Note
    coin_crushed(c, sc, lt, now, p) {
      sky(c, '#0f172a', '#1e293b', '#05080f', false, now);
      floor(c, H * 0.74, '#334155', '#0b0f19');
      const ny = sc <= 2 ? H * 0.62 : H * 0.62 - (sc - 3 + p) * 160;
      c.fillStyle = '#16a34a'; c.strokeStyle = '#bbf7d0'; c.lineWidth = 6;
      c.beginPath(); c.roundRect(W / 2 - 185, ny, 370, 175, 16); c.fill(); c.stroke();
      c.fillStyle = '#fff'; c.font = '900 68px sans-serif'; c.textAlign = 'center'; c.fillText('₹500', W / 2, ny + 108);
      vig(c);
    },

    // 73. Sun Behind Dark Cloud
    sun_cloud(c, sc, lt, now, p) {
      sky(c, sc === 1 || sc === 2 ? '#1e293b' : '#1e3a8a', sc === 1 || sc === 2 ? '#334155' : '#f59e0b', '#fde68a', false, now);
      orb(c, W / 2, H * 0.44, 120, '#fffbeb', 'rgba(251,191,36,0.65)', 380);
      const cx = sc === 0 ? -240 : sc <= 2 ? W / 2 : W / 2 + (sc - 3 + p) * 320;
      c.fillStyle = '#475569'; c.beginPath(); c.arc(cx, H * 0.45, 165, 0, Math.PI * 2); c.arc(cx - 110, H * 0.48, 120, 0, Math.PI * 2); c.arc(cx + 110, H * 0.48, 120, 0, Math.PI * 2); c.fill();
      vig(c);
    },

    // 74. Violin Broken String (Musician playing on stage + bow + audience!)
    violin_broken(c, sc, lt, now, p) {
      sky(c, '#1c120d', '#3b1d0b', '#0f0805', false, now);
      floor(c, H * 0.76, '#451a03', '#140803');
      // Violinist holding violin & moving bow
      c.fillStyle = '#1e293b'; c.beginPath(); c.roundRect(240, H * 0.48, 56, 150, 14); c.fill();
      c.fillStyle = '#b87654'; c.beginPath(); c.arc(268, H * 0.44, 28, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#fde047'; c.lineWidth = 6; c.beginPath(); c.moveTo(296, H * 0.54 + Math.sin(now * 8) * 18); c.lineTo(445, H * 0.48 - Math.sin(now * 8) * 18); c.stroke();
      c.fillStyle = '#b45309'; c.beginPath(); c.ellipse(W / 2 + 60, H * 0.62, 120, 110, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(W / 2 + 60, H * 0.48, 88, 88, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#451a03'; c.fillRect(W / 2 + 40, H * 0.22, 40, 240);
      c.strokeStyle = '#fde047'; c.lineWidth = 4;
      [-12, -4, 4, 12].forEach((dx, i) => {
        if (i === 3 && sc >= 1) return;
        c.beginPath(); c.moveTo(W / 2 + 60 + dx, H * 0.24); c.lineTo(W / 2 + 60 + dx, H * 0.68); c.stroke();
      });
      if (sc >= 2) orb(c, W / 2 + 60, H * 0.46, 36, '#fef08a', 'rgba(250,204,21,0.55)', 280);
      vig(c);
    },

    // 75. Salt vs Sugar Ant
    salt_sugar_ant(c, sc, lt, now, p) {
      sky(c, '#141b2d', '#283655', '#0f172a', false, now);
      floor(c, H * 0.72, '#334155', '#0b0f19');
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
