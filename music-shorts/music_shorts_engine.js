/* Viral 12 Music-Only Visual Shorts Engine
 * Inspired by 4.7M+ view zero-voiceover Shorts:
 * - 30s tight viral pacing, dark moody backdrops, glowing articulated figures & split-screen metaphors
 * - Built-in copyright-free WebAudio BGM (Phonk Pulse / Emotional Piano / Cinematic Tension)
 * - Toggleable 2-word labels: EN -> TA -> OFF (pure visual for trending audio upload)
 */
(function () {
  const W = 1080, H = 1920, DUR = 30;

  function bg(c, a, b) {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, a); g.addColorStop(1, b);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  function stars(c, now) {
    c.fillStyle = 'rgba(255,255,255,0.55)';
    for (let i = 0; i < 42; i++) {
      const x = (i * 197 + 41) % W, y = (i * 131 + 29) % (H * 0.65);
      const r = (i % 3 === 0 ? 2.4 : 1.4) * (0.7 + 0.3 * Math.sin(now * 2 + i));
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }
  }
  function glowOrb(c, x, y, r, col, glow, hr) {
    const g = c.createRadialGradient(x, y, r * 0.2, x, y, hr);
    g.addColorStop(0, col); g.addColorStop(0.35, glow); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, hr, 0, Math.PI * 2); c.fill();
    c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  }
  function stick(c, x, y, sc, pose, now, col, glow, flip = false, headband = false) {
    c.save(); c.translate(x, y); c.scale(flip ? -sc : sc, sc);
    if (glow) { c.shadowColor = glow; c.shadowBlur = 22; }
    c.strokeStyle = col; c.fillStyle = col; c.lineCap = 'round'; c.lineJoin = 'round';
    const w = pose === 'walk' || pose === 'run' ? Math.sin(now * (pose === 'run' ? 14 : 8)) * 22 : 0;
    const lean = pose === 'push' ? 0.28 : pose === 'punch' ? 0.2 : pose === 'slump' ? 0.35 : 0;
    c.rotate(lean);
    // Legs
    c.lineWidth = 11;
    c.beginPath(); c.moveTo(0, -56); c.lineTo(-18 - w, 0); c.moveTo(0, -56); c.lineTo(18 + w, 0); c.stroke();
    // Torso
    c.lineWidth = 13;
    c.beginPath(); c.moveTo(0, -56); c.lineTo(0, -118); c.stroke();
    // Head
    c.beginPath(); c.arc(0, -142, 22, 0, Math.PI * 2); c.fill();
    if (headband) {
      c.fillStyle = '#ef4444'; c.fillRect(-22, -152, 44, 8);
      c.beginPath(); c.moveTo(-22, -148); c.lineTo(-44, -142 + Math.sin(now * 8) * 6); c.lineTo(-22, -144); c.fill();
    }
    // Arms
    c.strokeStyle = col; c.lineWidth = 10;
    if (pose === 'punch') {
      c.beginPath(); c.moveTo(0, -110); c.lineTo(68, -112); c.moveTo(0, -110); c.lineTo(-28, -86); c.stroke();
    } else if (pose === 'pull') {
      c.beginPath(); c.moveTo(0, -110); c.lineTo(54, -96); c.moveTo(0, -110); c.lineTo(42, -124); c.stroke();
    } else if (pose === 'arms_up') {
      c.beginPath(); c.moveTo(0, -110); c.lineTo(-34, -156); c.moveTo(0, -110); c.lineTo(34, -156); c.stroke();
    } else if (pose === 'push') {
      c.beginPath(); c.moveTo(0, -110); c.lineTo(58, -114); c.moveTo(0, -110); c.lineTo(48, -94); c.stroke();
    } else if (pose === 'slump') {
      c.beginPath(); c.moveTo(0, -110); c.lineTo(16, -68); c.moveTo(0, -110); c.lineTo(-14, -68); c.stroke();
    } else {
      c.beginPath(); c.moveTo(0, -110); c.lineTo(-24 + w * 0.6, -70); c.moveTo(0, -110); c.lineTo(24 - w * 0.6, -70); c.stroke();
    }
    c.restore();
  }
  function tag(c, x, y, txt, col = '#ffffff', size = 40, bgCol = null) {
    if (!txt) return;
    c.save();
    c.font = `900 ${size}px "Segoe UI","Nirmala UI",sans-serif`;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    if (bgCol) {
      const m = c.measureText(txt).width + 52;
      c.fillStyle = bgCol; c.beginPath(); c.roundRect(x - m / 2, y - size * 0.78, m, size * 1.56, 22); c.fill();
    }
    c.shadowColor = 'rgba(0,0,0,0.8)'; c.shadowBlur = 14;
    c.fillStyle = col; c.fillText(txt, x, y);
    c.restore();
  }
  function lbl(mode, en, ta) { return mode === 2 ? '' : mode === 1 ? ta : en; }
  function endCta(c, p, mode, en1, en2, ta1, ta2, col2 = '#4ade80') {
    if (p < 0.78 || mode === 2) return;
    const al = Math.min(1, (p - 0.78) * 6);
    c.save(); c.globalAlpha = al;
    c.fillStyle = 'rgba(5,7,14,0.82)'; c.fillRect(0, 0, W, H);
    tag(c, W / 2, H * 0.45, mode === 1 ? ta1 : en1, '#ffffff', 52);
    tag(c, W / 2, H * 0.53, mode === 1 ? ta2 : en2, col2, 54);
    c.restore();
  }

  const DRAWERS = {
    // 1. Discipline vs Comfort (Room-by-room battle like 4.7M view Short)
    discipline_comfort(c, p, now, m) {
      bg(c, '#090b14', '#161b2e');
      c.fillStyle = '#1e293b'; c.fillRect(0, H * 0.72, W, H * 0.28);
      // Room prop changes across 30s
      if (p < 0.35) {
        c.fillStyle = '#334155'; c.fillRect(120, H * 0.64, 240, 80); // bed
        tag(c, W / 2, H * 0.22, lbl(m, '6:00 AM', 'காலை 6:00'), '#94a3b8', 36, 'rgba(15,23,42,0.8)');
      } else if (p < 0.7) {
        c.fillStyle = '#475569'; c.fillRect(680, H * 0.58, 220, 140); // couch/junk
        tag(c, W / 2, H * 0.22, lbl(m, 'TEMPTATION', 'சோம்பல்'), '#c084fc', 36, 'rgba(15,23,42,0.8)');
      } else {
        c.strokeStyle = 'rgba(148,163,184,0.3)'; c.lineWidth = 3;
        for (let i = 0; i < 30; i++) { const rx = (i * 37) % W, ry = (now * 900 + i * 70) % H; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 10, ry + 30); c.stroke(); }
        tag(c, W / 2, H * 0.22, lbl(m, 'NO EXCUSES', 'சாக்குபோக்கு இல்ல'), '#facc15', 38, 'rgba(15,23,42,0.85)');
      }
      const dx = p < 0.7 ? 320 + Math.sin(now * 6) * 20 : 420;
      const cx = p < 0.7 ? 700 - Math.sin(now * 6) * 20 : 860 + (p - 0.7) * 400;
      stick(c, dx, H * 0.72, 1.45, p > 0.5 ? 'punch' : 'walk', now, '#f8fafc', '#38bdf8', false, true);
      tag(c, dx, H * 0.45, lbl(m, 'DISCIPLINE', 'கட்டுப்பாடு'), '#ffffff', 34);
      stick(c, cx, H * 0.72, 1.45, p > 0.7 ? 'slump' : 'push', now, '#a855f7', '#c084fc', true);
      tag(c, Math.min(930, cx), H * 0.45, lbl(m, 'COMFORT', 'சோம்பேறித்தனம்'), '#d8b4fe', 32);
      endCta(c, p, m, 'COMFORT FEELS GOOD.', 'DISCIPLINE BUILDS YOU.', 'சோம்பல் சுகமா இருக்கும்.', 'கட்டுப்பாடுதான் உயர்த்தும்.', '#38bdf8');
    },

    // 2. Who's Holding Your Rope? (5 Friends -> 1 Real One)
    holding_rope(c, p, now, m) {
      if (p < 0.75) { bg(c, '#070b18', '#151e38'); stars(c, now); }
      else { bg(c, '#1e2959', '#c2515f'); glowOrb(c, 820, 420, 110, '#fffbeb', 'rgba(251,191,36,0.55)', 360); }
      // Cliff wall
      c.fillStyle = '#1e293b'; c.fillRect(0, H * 0.48, 320, H * 0.52);
      c.fillStyle = '#334155'; c.fillRect(0, H * 0.78, W, H * 0.22);
      const count = p < 0.2 ? 5 : p < 0.35 ? 4 : p < 0.5 ? 2 : 1;
      tag(c, W / 2, H * 0.16, lbl(m, "WHO'S HOLDING YOUR ROPE?", 'யார் உங்க கூட நிக்கிறா?'), '#ffffff', 42);
      tag(c, W / 2, H * 0.23, count > 1 ? `${count} ${lbl(m, 'FRIENDS', 'நண்பர்கள்')}` : lbl(m, '1 REAL ONE', '1 உண்மையான நண்பன்'), count > 1 ? '#e2e8f0' : '#4ade80', 38, 'rgba(15,23,42,0.85)');
      // Rope
      c.strokeStyle = '#fbbf24'; c.lineWidth = 6;
      const climbY = p < 0.68 ? H * 0.68 - p * 260 : H * 0.48;
      c.beginPath(); c.moveTo(290, climbY - 90); c.lineTo(500, H * 0.78 - 95); c.stroke();
      stick(c, p < 0.68 ? 290 : 210, climbY, 1.18, 'pull', now, '#ffffff', '#e2e8f0');
      // 5 friends at bottom: 4 grey leave, 1 green stays!
      for (let i = 0; i < 5; i++) {
        const isGreen = i === 0;
        const left = i >= count;
        const fx = left ? 620 + i * 90 + (p * 300) : 490 + i * 95;
        if (fx < W + 80) stick(c, fx, H * 0.78, 1.08, left ? 'walk' : 'pull', now, isGreen ? '#22c55e' : '#64748b', isGreen ? '#4ade80' : null);
      }
      endCta(c, p, m, 'SEND THIS TO THE ONE', 'WHO NEVER LET GO.', 'கஷ்டத்துல விடாம நின்ன', 'அந்த நண்பனுக்கு அனுப்பு.', '#4ade80');
    },

    // 3. Overprotection vs Independence (Top/Bottom Split-Screen Candles)
    overprotection(c, p, now, m) {
      bg(c, '#060913', '#0f172a'); stars(c, now);
      // Split divider
      c.fillStyle = '#334155'; c.fillRect(0, H * 0.5 - 4, W, 8);
      const age = p < 0.25 ? 5 : p < 0.5 ? 10 : p < 0.72 ? 15 : 18;
      // Wind streaks intensify with age
      c.strokeStyle = `rgba(186,230,253,${0.15 + p * 0.4})`; c.lineWidth = 3;
      for (let i = 0; i < 14; i++) { const wy = ((i * 137) % H), wx = (W - (now * (300 + p * 600) + i * 90) % W); c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx - 70, wy); c.stroke(); }
      const cx = 240 + p * 480;
      // TOP: Overprotection
      tag(c, W / 2, H * 0.09, lbl(m, 'OVERPROTECTION', 'அதிக பாதுகாப்பு'), '#f87171', 40);
      tag(c, W / 2, H * 0.14, `${lbl(m, 'AGE', 'வயது')} ${age}`, '#94a3b8', 32);
      stick(c, cx - 100, H * 0.42, 1.05, 'walk', now, '#cbd5e1', null);
      // Child candle
      c.fillStyle = '#e2e8f0'; c.fillRect(cx + 15, H * 0.34, 42, 95);
      if (p < 0.72) {
        c.strokeStyle = 'rgba(125,211,252,0.7)'; c.lineWidth = 5; c.beginPath(); c.arc(cx + 36, H * 0.37, 72, Math.PI, 0); c.lineTo(cx + 108, H * 0.44); c.lineTo(cx - 36, H * 0.44); c.closePath(); c.stroke();
        glowOrb(c, cx + 36, H * 0.32, 14, '#fde047', 'rgba(250,204,21,0.5)', 55);
      }
      // BOTTOM: Independence
      tag(c, W / 2, H * 0.56, lbl(m, 'INDEPENDENCE', 'சுயமாக வளர விடு'), '#4ade80', 40);
      stick(c, cx - 110, H * 0.9, 1.05, 'walk', now, '#cbd5e1', null);
      c.fillStyle = '#fde68a'; c.fillRect(cx + 15, H * 0.82, 42, 95);
      glowOrb(c, cx + 36, H * 0.8, 16 + p * 18, '#fbbf24', 'rgba(251,191,36,0.65)', 80 + p * 80);
      endCta(c, p, m, "DON'T PROTECT THEIR FLAME.", 'TEACH IT TO BURN.', 'அவங்க தீய மூடி வைக்காதீங்க.', 'காத்துல எரிய கத்துக் கொடுங்க.', '#fbbf24');
    },

    // 4. 1% Every Day (Split-screen compounding)
    one_percent_daily(c, p, now, m) {
      bg(c, '#070a14', '#111827');
      c.fillStyle = '#334155'; c.fillRect(0, H * 0.5 - 4, W, 8);
      const day = Math.floor(1 + p * 364);
      tag(c, W / 2, H * 0.08, `${lbl(m, 'DAY', 'நாள்')} ${day}`, '#facc15', 44, 'rgba(15,23,42,0.85)');
      // Top: Excuses (flat line)
      tag(c, W / 2, H * 0.16, lbl(m, 'EXCUSES', 'சாக்குபோக்கு'), '#f87171', 36);
      c.fillStyle = '#334155'; c.fillRect(120, H * 0.42, 840, 14);
      stick(c, 220 + p * 120, H * 0.42, 1.05, 'slump', now, '#94a3b8', null);
      // Bottom: 1% Daily (steep exponential steps)
      tag(c, W / 2, H * 0.57, lbl(m, '1% EVERY DAY', 'தினமும் 1% முயற்சி'), '#4ade80', 36);
      c.fillStyle = '#22c55e';
      for (let i = 0; i < 6; i++) c.fillRect(140 + i * 135, H * 0.9 - (i * i * 12), 130, H * 0.1 + i * i * 12);
      const step = Math.min(5, p * 5.2);
      const si = Math.floor(step);
      stick(c, 200 + step * 135, H * 0.9 - (si * si * 12), 1.08, 'run', now, '#ffffff', '#4ade80');
      endCta(c, p, m, 'SMALL STEPS DAILY', 'BEAT BIG PROMISES.', 'தினமும் சின்ன முயற்சி', 'பெரிய மாற்றத்தைக் கொடுக்கும்.', '#4ade80');
    },

    // 5. Overthinking vs Action
    overthinking_action(c, p, now, m) {
      bg(c, '#0b0914', '#1b132b');
      c.fillStyle = '#334155'; c.fillRect(0, H * 0.5 - 4, W, 8);
      tag(c, W / 2, H * 0.1, lbl(m, 'OVERTHINKING', 'அதிக யோசனை'), '#f87171', 38);
      for (let i = 0; i < 4; i++) {
        c.fillStyle = '#7f1d1d'; c.fillRect(360 + i * 130, H * 0.25, 24, 180);
        tag(c, 372 + i * 130, H * 0.22, '?', '#fca5a5', 34);
      }
      stick(c, 240, H * 0.43, 1.08, 'slump', now, '#94a3b8', null);
      tag(c, W / 2, H * 0.58, lbl(m, 'JUST START', 'முதல் அடி வை'), '#38bdf8', 38);
      const ax = 200 + p * 680;
      for (let i = 0; i < 4; i++) {
        const wx = 360 + i * 130;
        if (ax < wx) { c.fillStyle = '#0284c7'; c.fillRect(wx, H * 0.72, 24, 180); }
      }
      stick(c, ax, H * 0.9, 1.12, 'run', now, '#ffffff', '#38bdf8');
      endCta(c, p, m, 'CLARITY COMES FROM ACTION,', 'NOT THINKING.', 'யோசிச்சிட்டே இருந்தா பத்தாது.', 'செஞ்சாத்தான் வழி தெரியும்.', '#38bdf8');
    },

    // 6. Fake Smile vs Real Peace
    fake_masks(c, p, now, m) {
      bg(c, '#0e0b18', '#1e1633'); stars(c, now);
      c.fillStyle = '#1e293b'; c.fillRect(0, H * 0.74, W, H * 0.26);
      const drop = p > 0.55;
      stick(c, W / 2, H * 0.74, 1.45, drop ? 'arms_up' : 'slump', now, drop ? '#f8fafc' : '#94a3b8', drop ? '#fde047' : null);
      // Heavy masks floating/dropping
      ['WORK', 'FRIENDS', 'SOCIAL'].forEach((t, i) => {
        const mx = 280 + i * 260, my = drop ? H * 0.68 + Math.min(1, (p - 0.55) * 3) * 140 : H * 0.44 + Math.sin(now * 3 + i) * 14;
        c.fillStyle = '#ec4899'; c.beginPath(); c.arc(mx, my, 38, 0, Math.PI * 2); c.fill();
        tag(c, mx, my - 56, lbl(m, t, ['வேலை', 'நண்பர்கள்', 'ஊர்'][i]), '#fbcfe8', 26);
      });
      endCta(c, p, m, 'STOP PRETENDING.', 'PROTECT YOUR PEACE.', 'எல்லாருக்கும் நடிக்காதீங்க.', 'உங்க நிம்மதிய பாருங்க.', '#fde047');
    },

    // 7. Screen vs Real Life
    screen_vs_life(c, p, now, m) {
      bg(c, '#05070e', '#0f172a');
      // Window with warm sunrise on right
      glowOrb(c, 820, H * 0.42, 95, '#fffbeb', 'rgba(251,191,36,0.55)', 300);
      c.fillStyle = '#1e293b'; c.fillRect(0, H * 0.74, W, H * 0.26);
      // Glowing blue phone trap on left
      c.fillStyle = '#0284c7'; c.beginPath(); c.roundRect(160, H * 0.48, 120, 200, 18); c.fill();
      tag(c, 220, H * 0.43, lbl(m, 'SCROLLING', 'போன் உலகம்'), '#38bdf8', 30);
      const free = p > 0.52;
      if (!free) {
        c.strokeStyle = '#38bdf8'; c.lineWidth = 6; c.beginPath(); c.moveTo(280, H * 0.58); c.lineTo(420, H * 0.62); c.stroke();
      }
      const hx = free ? 420 + (p - 0.52) * 800 : 420;
      stick(c, hx, H * 0.74, 1.38, free ? 'walk' : 'slump', now, free ? '#fef08a' : '#64748b', free ? '#fbbf24' : null);
      endCta(c, p, m, 'PUT THE PHONE DOWN.', 'LIFE IS HAPPENING NOW.', 'போனை கீழ வைங்க.', 'நிஜ வாழ்க்கை வெளிய இருக்கு.', '#fbbf24');
    },

    // 8. Loyalty Test (When You Win vs When You Fall)
    loyalty_test(c, p, now, m) {
      bg(c, '#080c17', '#141d33');
      c.fillStyle = '#1e293b'; c.fillRect(0, H * 0.74, W, H * 0.26);
      const fell = p > 0.45;
      tag(c, W / 2, H * 0.16, fell ? lbl(m, 'WHEN YOU FALL', 'தோத்து நின்னப்போ') : lbl(m, 'WHEN YOU WIN', 'ஜெயிச்சப்போ'), fell ? '#f87171' : '#facc15', 44, 'rgba(15,23,42,0.85)');
      stick(c, W / 2, H * 0.74, 1.4, fell ? 'slump' : 'arms_up', now, '#ffffff', fell ? null : '#facc15');
      for (let i = 0; i < 6; i++) {
        const isTrue = i === 2;
        const bx = 140 + i * 160;
        const x = fell && !isTrue ? bx + (i < 2 ? -1 : 1) * (p - 0.45) * 900 : bx;
        if (x > -60 && x < W + 60) stick(c, x, H * 0.74, 1.05, fell && isTrue ? 'pull' : 'walk', now, isTrue && fell ? '#22c55e' : '#94a3b8', isTrue && fell ? '#4ade80' : null);
      }
      endCta(c, p, m, 'HARD TIMES REVEAL', 'WHO IS REALLY YOURS.', 'கஷ்டம் வந்தாத்தான்', 'யார் உண்மைனு தெரியும்.', '#4ade80');
    },

    // 9. Loud Talker vs Silent Builder
    silence_vs_noise(c, p, now, m) {
      bg(c, '#090d16', '#161e2e');
      c.fillStyle = '#334155'; c.fillRect(0, H * 0.5 - 4, W, 8);
      tag(c, W / 2, H * 0.1, lbl(m, 'LOUD TALKER', 'வெறும் பேச்சு'), '#f87171', 38);
      stick(c, 320, H * 0.42, 1.15, 'arms_up', now, '#ef4444', '#f87171');
      c.strokeStyle = '#ef4444'; c.lineWidth = 5;
      c.beginPath(); c.arc(380, H * 0.28, 30 + (now * 90) % 70, -0.7, 0.7); c.stroke();
      c.fillStyle = '#334155'; c.fillRect(580, H * 0.38, 280, 32);
      c.fillStyle = '#ef4444'; c.fillRect(580, H * 0.38, 35, 32); // empty progress
      tag(c, W / 2, H * 0.58, lbl(m, 'SILENT WORKER', 'அமைதியான உழைப்பு'), '#4ade80', 38);
      stick(c, 320, H * 0.9, 1.15, 'push', now, '#ffffff', '#4ade80');
      const bricks = Math.floor(1 + p * 6);
      for (let i = 0; i < bricks; i++) { c.fillStyle = '#22c55e'; c.fillRect(620, H * 0.87 - i * 38, 200, 32); }
      endCta(c, p, m, 'WORK IN SILENCE.', 'LET RESULTS SPEAK.', 'சத்தமில்லாம உழைங்க.', 'வெற்றி பேசட்டும்.', '#4ade80');
    },

    // 10. Parents' Sacrifice (Umbrella reversal)
    parents_sacrifice(c, p, now, m) {
      bg(c, '#0a1020', '#1c2845');
      c.fillStyle = '#1e293b'; c.fillRect(0, H * 0.74, W, H * 0.26);
      c.strokeStyle = 'rgba(186,230,253,0.4)'; c.lineWidth = 3;
      for (let i = 0; i < 38; i++) { const rx = (i * 29) % W, ry = (now * 780 + i * 65) % H; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 8, ry + 26); c.stroke(); }
      const grown = p > 0.5;
      tag(c, W / 2, H * 0.16, grown ? lbl(m, 'NOW IT IS YOUR TURN', 'இப்போ நம்ம முறை') : lbl(m, 'THEY SHIELDED YOU', 'அவங்க நம்மள காத்தாங்க'), '#fde047', 40);
      // Umbrella centered over child first, then over aging parent
      const ux = grown ? 390 : 650;
      c.fillStyle = '#ef4444'; c.beginPath(); c.arc(ux, H * 0.44, 175, Math.PI, 0); c.closePath(); c.fill();
      stick(c, 390, H * 0.74, grown ? 1.15 : 1.35, grown ? 'slump' : 'push', now, '#cbd5e1', null);
      stick(c, 650, H * 0.74, grown ? 1.35 : 0.9, grown ? 'push' : 'walk', now, '#fbbf24', '#fde047', true);
      endCta(c, p, m, 'NEVER FORGET WHO HELD', 'THE UMBRELLA FOR YOU.', 'நமக்காக நனைஞ்ச', 'அப்பா அம்மாவ மறக்காதீங்க.', '#fde047');
    },

    // 11. Compare vs Focus
    compare_focus(c, p, now, m) {
      bg(c, '#070a14', '#12182b');
      c.fillStyle = '#334155'; c.fillRect(0, H * 0.5 - 4, W, 8);
      tag(c, W / 2, H * 0.1, lbl(m, 'COMPARING OTHERS', 'மத்தவங்களை பாத்து ஓடுறது'), '#f87171', 36);
      stick(c, 220 + Math.min(0.45, p) * 520, H * 0.42, 1.05, p > 0.45 ? 'slump' : 'run', now, '#f87171', null);
      tag(c, W / 2, H * 0.58, lbl(m, 'OWN LANE FOCUS', 'உங்க பாதையில கவனம்'), '#38bdf8', 36);
      stick(c, 200 + p * 700, H * 0.9, 1.1, 'run', now, '#ffffff', '#38bdf8');
      c.fillStyle = '#facc15'; c.fillRect(910, H * 0.66, 14, 240);
      endCta(c, p, m, 'LOOKING SIDEWAYS SLOWS YOU.', 'EYES ON YOUR OWN LANE.', 'மத்தவங்கள பாத்தா தடுமாறுவீங்க.', 'உங்க இலக்க மட்டும் பாருங்க.', '#38bdf8');
    },

    // 12. One More Rep (99% Exhaustion -> Breakthrough)
    one_more_rep(c, p, now, m) {
      bg(c, '#0b0812', '#1f1229');
      c.fillStyle = '#1e293b'; c.fillRect(0, H * 0.74, W, H * 0.26);
      const breakThru = p > 0.6;
      tag(c, W / 2, H * 0.18, breakThru ? lbl(m, 'BREAKTHROUGH', 'வெற்றி') : lbl(m, '99% TIRED', '99% சோர்வு'), breakThru ? '#facc15' : '#f87171', 44, 'rgba(15,23,42,0.85)');
      const bx = breakThru ? 540 + (p - 0.6) * 500 : 540;
      c.fillStyle = breakThru ? '#fbbf24' : '#475569'; c.beginPath(); c.arc(bx + 110, H * 0.66, 78, 0, Math.PI * 2); c.fill();
      stick(c, bx - 60, H * 0.74, 1.38, breakThru ? 'arms_up' : 'push', now, breakThru ? '#fef08a' : '#e2e8f0', breakThru ? '#fbbf24' : null, false, true);
      endCta(c, p, m, 'EVERYONE QUITS AT 99%.', 'DO ONE MORE.', 'எல்லாரும் 99%-ல நின்னுடுவாங்க.', 'இன்னொரு அடி மட்டும் வைங்க.', '#facc15');
    },
  };

  function mountShort(cfg) {
    const cv = document.getElementById('c'), c = cv.getContext('2d');
    const playBtn = document.getElementById('playBtn'), scrub = document.getElementById('scrub'),
      ct = document.getElementById('ct'), pf = document.getElementById('pf'), so = document.getElementById('so'),
      lblBtn = document.getElementById('lblBtn'), bgmBtn = document.getElementById('bgmBtn');
    let playing = false, t = 0, last = null, lblMode = 0, bgmMode = 1, ac = null, timer = null, step = 0;

    function initAudio() { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); }
    const MOODS = {
      1: { ms: 340, type: 'sawtooth', gain: 0.045, notes: [110, 110, 130.81, 146.83, 110, 164.81, 146.83, 130.81] }, // Phonk/Drive
      2: { ms: 500, type: 'triangle', gain: 0.08, notes: [220, 261.63, 329.63, 440, 174.61, 220, 261.63, 349.23] }, // Emotional Piano
      3: { ms: 420, type: 'sine', gain: 0.075, notes: [146.83, 220, 293.66, 349.23, 130.81, 196, 261.63, 329.63] }, // Cinematic
    };
    function tickBgm() {
      if (!playing || bgmMode === 0 || !ac) return;
      const m = MOODS[bgmMode] || MOODS[2], n = ac.currentTime;
      const f = m.notes[step % m.notes.length];
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = m.type; o.frequency.setValueAtTime(f, n);
      g.gain.setValueAtTime(0.001, n); g.gain.linearRampToValueAtTime(m.gain, n + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0008, n + 0.9);
      o.connect(g).connect(ac.destination); o.start(n); o.stop(n + 0.95);
      if (step % 2 === 0) {
        const b = ac.createOscillator(), bgG = ac.createGain();
        b.type = 'sine'; b.frequency.setValueAtTime(f / 2, n);
        bgG.gain.setValueAtTime(0.001, n); bgG.gain.linearRampToValueAtTime(0.07, n + 0.04);
        bgG.gain.exponentialRampToValueAtTime(0.0008, n + 0.6);
        b.connect(bgG).connect(ac.destination); b.start(n); b.stop(n + 0.65);
      }
      step++;
    }
    function startBgm() { stopBgm(); if (bgmMode > 0) { tickBgm(); timer = setInterval(tickBgm, (MOODS[bgmMode] || MOODS[2]).ms); } }
    function stopBgm() { if (timer) { clearInterval(timer); timer = null; } }

    const fn = DRAWERS[cfg.key] || DRAWERS.discipline_comfort;
    function loop(ts) {
      if (playing) { if (last == null) last = ts; t = Math.min(DUR, t + (ts - last) / 1000); last = ts; if (t >= DUR) pause(); }
      else last = null;
      fn(c, Math.min(1, t / DUR), ts / 1000, lblMode);
      pf.style.width = (t / DUR * 100) + '%'; scrub.value = t.toFixed(1);
      ct.textContent = '00:' + t.toFixed(1).padStart(4, '0');
      requestAnimationFrame(loop);
    }
    function play() { initAudio(); so.classList.add('hidden'); if (t >= DUR) t = 0; playing = true; playBtn.textContent = '⏸ Pause'; startBgm(); }
    function pause() { playing = false; playBtn.textContent = '▶ Play'; stopBgm(); }
    so.onclick = play; playBtn.onclick = () => playing ? pause() : play();
    document.getElementById('restartBtn').onclick = () => { t = 0; play(); };
    document.getElementById('cleanBtn').onclick = () => document.body.classList.toggle('clean-mode');
    if (lblBtn) lblBtn.onclick = e => { lblMode = (lblMode + 1) % 3; e.target.textContent = ['Labels: EN', 'Labels: TA', 'Labels: OFF'][lblMode]; };
    if (bgmBtn) bgmBtn.onclick = e => { bgmMode = (bgmMode + 1) % 4; e.target.textContent = ['🎵 BGM: OFF', '🎵 BGM: Phonk', '🎵 BGM: Piano', '🎵 BGM: Cinema'][bgmMode]; if (playing) startBgm(); };
    scrub.oninput = e => { t = Math.max(0, Math.min(DUR, parseFloat(e.target.value))); };
    window.cp = (id, b) => navigator.clipboard.writeText(document.getElementById(id).textContent.trim()).then(() => { const o = b.textContent; b.textContent = 'Copied!'; setTimeout(() => b.textContent = o, 1100); });
    window.addEventListener('keydown', e => {
      if (e.code === 'Space') { e.preventDefault(); playing ? pause() : play(); }
      if (e.key === 'r' || e.key === 'R') document.body.classList.toggle('clean-mode');
      if (e.key === 'Escape') document.body.classList.remove('clean-mode');
    });
    requestAnimationFrame(loop);
  }
  window.MUSIC_SHORTS = { mountShort, DRAWERS };
})();
