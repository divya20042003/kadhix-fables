/* Viral 50 Original Fables — Upgraded Engine
 * - 4 Subtitle Modes: TA+EN -> TA Only -> EN Only -> No Text (OFF)
 * - Full 9:16 <-> Split-Screen Face-Cam toggle (S)
 * - Relatable Real-Life Human Activity Finales (sc === 5) without canvas speech bubbles
 */
(function () {
  const W = 1080, H = 1920, DUR = 60;

  const HUMAN_MAP = {
    frog_pot: 'walk_away', crab_bucket: 'silent_climb', elephant_rope: 'break_chain',
    monkey_fist: 'open_hand', moth_flame: 'walk_away', camel_tent: 'desk_boundary',
    sponge_mud: 'calm_breath', rust_iron: 'drop_stone', balloon_pin: 'bow_humble',
    scorpion_frog: 'keep_distance', butterfly_cocoon: 'climb_stairs', arrow_pullback: 'climb_stairs',
    pencil_sharpener: 'study_desk', pearl_oyster: 'study_desk', kite_wind: 'sunrise_stand',
    egg_potato_coffee: 'egg_crisis', seed_stone: 'water_plant', cracked_pot: 'help_neighbor',
    clock_battery: 'rest_sofa', ant_sugar: 'save_coin', diamond_dust: 'ignored_shine',
    peacock_crow: 'window_view', empty_vessel: 'quiet_builder', water_bottle_price: 'one_sided_effort',
    lion_mirror: 'wipe_mirror', chameleon_colors: 'remove_mask', caged_bird: 'open_door',
    shoe_size: 'fit_shoes', starfish_beach: 'help_neighbor', shadow_sun: 'quiet_builder',
    donkey_well: 'criticism_steps', spider_web: 'quiet_builder', lobster_shell: 'open_door',
    bridge_gap: 'quiet_builder', two_wolves: 'choose_audio', crow_pot: 'study_desk',
    tortoise_hare: 'climb_stairs', fire_wood_log: 'share_help', compass_storm: 'check_map',
    broken_wing: 'rest_sofa', scale_balance: 'work_life_balance', umbrella_share: 'share_umbrella',
    hourglass_sand: 'phone_off_tea', tea_cup_overflow: 'mentor_listen', lock_key: 'calm_talk',
    two_trees_root: 'share_umbrella', lantern_path: 'walk_light', book_pages: 'new_page',
    coin_jar: 'save_coin', mirror_crack: 'trust_gossip',
    // Batch 2 (51-100)
    sour_grapes: 'criticism_steps', honey_fly: 'walk_away', woodpecker_plastic: 'one_sided_effort',
    cat_milk_eyes: 'check_map', crow_feathers: 'remove_mask', dog_shadow: 'open_hand',
    porcupine_cold: 'desk_boundary', fly_glass: 'open_door', snake_saw: 'drop_stone',
    ostrich_sand: 'check_map', bamboo_years: 'water_plant', caterpillar_leaf: 'study_desk',
    acorn_oak: 'water_plant', river_rock: 'silent_climb', eagle_storm: 'sunrise_stand',
    gold_fire: 'egg_crisis', wheel_mud: 'check_map', bonsai_pot: 'open_door',
    hammer_chisel: 'study_desk', squirrel_winter: 'save_coin', eagle_chickens: 'break_chain',
    coin_crushed: 'ignored_shine', sun_cloud: 'sunrise_stand', violin_broken: 'quiet_builder',
    salt_sugar_ant: 'choose_audio', mirror_mud: 'calm_breath', lighthouse_fog: 'walk_light',
    magnet_dust: 'choose_audio', feather_stone: 'calm_talk', bell_silent: 'break_chain',
    frogs_cream: 'criticism_steps', fish_upstream: 'sunrise_stand', axe_sharp: 'mentor_listen',
    domino_tiny: 'study_desk', boat_hole: 'desk_boundary', match_box: 'calm_talk',
    parrot_open: 'open_door', clock_hands: 'work_life_balance', bridge_burn: 'calm_talk',
    anchor_ship: 'drop_stone', two_buckets: 'window_view', candle_share: 'help_neighbor',
    glass_hold: 'drop_stone', echo_mountain: 'calm_talk', key_bunch: 'new_page',
    roots_leaves: 'share_help', paper_plane: 'criticism_steps', door_knock: 'study_desk',
    sandcastle_wave: 'rest_sofa', compass_heart: 'check_map',
  };

  function sky(c, a, b, d) {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, a); g.addColorStop(0.55, b); g.addColorStop(1, d);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  function vig(c, al = 0.3) {
    const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.22, W / 2, H * 0.5, H * 0.72);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${al})`);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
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
    c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(0, y, W, 4);
  }
  function roomBg(c, wallTop, wallBot, floorCol, winX, winCol) {
    sky(c, wallTop, wallBot, wallBot);
    c.fillStyle = 'rgba(0,0,0,0.16)'; c.fillRect(0, H * 0.62, W, H * 0.14);
    c.strokeStyle = 'rgba(255,255,255,0.06)'; c.lineWidth = 3;
    for (let x = 90; x < W; x += 180) { c.beginPath(); c.moveTo(x, H * 0.62); c.lineTo(x, H * 0.76); c.stroke(); }
    if (winX != null) {
      c.fillStyle = winCol || '#1e3a5f'; c.strokeStyle = '#3b2416'; c.lineWidth = 14;
      c.beginPath(); c.roundRect(winX, H * 0.22, 260, 310, 12); c.fill(); c.stroke();
      c.strokeStyle = '#3b2416'; c.lineWidth = 8;
      c.beginPath(); c.moveTo(winX + 130, H * 0.22); c.lineTo(winX + 130, H * 0.22 + 310); c.moveTo(winX, H * 0.22 + 155); c.lineTo(winX + 260, H * 0.22 + 155); c.stroke();
    }
    floor(c, H * 0.76, floorCol, '#080605');
  }
  function citySkyline(c, baseY, col) {
    c.fillStyle = col;
    [[0, 120, 260], [115, 110, 350], [220, 140, 220], [355, 125, 390], [475, 150, 290], [620, 130, 360], [745, 145, 250], [885, 200, 330]].forEach(([x, w, h]) => {
      c.fillRect(x, baseY - h, w, h);
    });
  }
  function drawActor(c, tx, ty, sc, pose, now, shirt = '#1e3a8a', accent = '#f59e0b', rim = '#fde047', faceLeft = false) {
    const skin = '#b87654', skinDark = '#8c5438', hair = '#111827';
    c.save(); c.translate(tx, ty); c.scale(faceLeft ? -sc : sc, sc);
    c.fillStyle = 'rgba(0,0,0,0.42)'; c.beginPath(); c.ellipse(0, 8, 52, 13, 0, 0, Math.PI * 2); c.fill();
    const walk = pose === 'walk' || pose === 'climb';
    const st = walk ? Math.sin(now * 4.5) : 0;
    const bob = walk ? Math.abs(st) * 7 : Math.sin(now * 2) * 2;
    const hipY = pose === 'sit' ? -84 : -122 - bob;

    c.lineCap = 'round'; c.lineJoin = 'round';
    // Trousers + modern sneakers with white sole
    if (pose === 'sit') {
      c.strokeStyle = '#1e293b'; c.lineWidth = 27;
      c.beginPath(); c.moveTo(-6, hipY); c.lineTo(54, hipY + 14); c.lineTo(66, -6); c.stroke();
      c.fillStyle = '#0f172a'; c.beginPath(); c.roundRect(54, -12, 42, 16, 7); c.fill();
      c.fillStyle = '#f8fafc'; c.fillRect(54, -2, 42, 5);
    } else {
      c.strokeStyle = '#0f172a'; c.lineWidth = 25;
      c.beginPath(); c.moveTo(-6, hipY); c.lineTo(-st * 22, -60); c.lineTo(-st * 32, -2); c.stroke();
      c.strokeStyle = '#1e293b'; c.lineWidth = 26;
      c.beginPath(); c.moveTo(6, hipY); c.lineTo(st * 22, -60); c.lineTo(st * 32, -2); c.stroke();
      [[-st * 32 - 12, -10], [st * 32 - 12, -10]].forEach(([sx, sy]) => {
        c.fillStyle = '#0f172a'; c.beginPath(); c.roundRect(sx, sy, 42, 16, 7); c.fill();
        c.fillStyle = '#f8fafc'; c.fillRect(sx, sy + 11, 42, 5);
      });
    }

    c.save(); c.translate(0, hipY); c.rotate(pose === 'walk' ? 0.06 : pose === 'study' ? 0.16 : pose === 'bow' ? 0.22 : 0);

    // Back arm for natural depth
    c.strokeStyle = skinDark; c.lineWidth = 17;
    if (pose === 'walk') {
      c.beginPath(); c.moveTo(-10, -96); c.lineTo(-22 - st * 18, -54); c.lineTo(-28 - st * 24, -18); c.stroke();
    } else if (pose === 'reach') {
      c.beginPath(); c.moveTo(-8, -94); c.lineTo(36, -80); c.lineTo(74, -84); c.stroke();
    }

    // Shaded shirt torso + collar + subtle accent stripe
    const sg = c.createLinearGradient(-28, -116, 28, 20);
    sg.addColorStop(0, shirt); sg.addColorStop(1, '#0b1120');
    c.fillStyle = sg;
    c.beginPath(); c.moveTo(-25, -108); c.quadraticCurveTo(0, -122, 26, -106); c.bezierCurveTo(34, -66, 30, -24, 27, 16);
    c.quadraticCurveTo(0, 24, -27, 16); c.bezierCurveTo(-30, -26, -30, -68, -25, -108); c.closePath(); c.fill();
    // Collar + rim highlight
    c.fillStyle = '#f8fafc'; c.beginPath(); c.moveTo(-10, -116); c.lineTo(4, -98); c.lineTo(16, -112); c.closePath(); c.fill();
    c.strokeStyle = accent; c.lineWidth = 4; c.beginPath(); c.moveTo(14, -100); c.lineTo(14, 14); c.stroke();
    c.strokeStyle = rim; c.lineWidth = 2.5; c.globalAlpha = 0.55;
    c.beginPath(); c.moveTo(24, -104); c.bezierCurveTo(32, -66, 29, -26, 26, 14); c.stroke(); c.globalAlpha = 1;

    // Neck + Detailed Expressive Head
    c.fillStyle = skinDark; c.beginPath(); c.roundRect(-10, -140, 20, 26, 6); c.fill();
    c.save(); c.translate(3, -165);
    const hg = c.createRadialGradient(8, -6, 4, 0, 0, 34);
    hg.addColorStop(0, '#cf8c68'); hg.addColorStop(1, skin);
    c.fillStyle = hg;
    c.beginPath(); c.arc(0, 0, 31, Math.PI * 0.68, Math.PI * 1.94); c.lineTo(28, -4); c.lineTo(34, 7); c.lineTo(27, 17);
    c.quadraticCurveTo(22, 31, 8, 32); c.quadraticCurveTo(-18, 32, -26, 14); c.closePath(); c.fill();
    // Ear
    c.fillStyle = skinDark; c.beginPath(); c.ellipse(-10, 4, 6, 9, 0, 0, Math.PI * 2); c.fill();
    // Expressive Eye + Brow + Mouth
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(15, -2, 7, 5.5, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#0f172a'; c.beginPath(); c.arc(17, -2, 3.6, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(18.5, -3.5, 1.4, 0, Math.PI * 2); c.fill();
    c.strokeStyle = hair; c.lineWidth = 3;
    c.beginPath(); c.moveTo(8, -11); c.lineTo(23, pose === 'stop' ? -9 : -12); c.stroke();
    c.strokeStyle = '#451a03'; c.lineWidth = 2.8;
    if (pose === 'arms_up' || pose === 'reach') {
      c.beginPath(); c.arc(16, 13, 8, 0.15, Math.PI - 0.15); c.stroke();
    } else if (pose === 'bow' || pose === 'sit') {
      c.beginPath(); c.moveTo(11, 16); c.lineTo(22, 16); c.stroke();
    } else {
      c.beginPath(); c.moveTo(11, 15); c.quadraticCurveTo(17, 18, 22, 14); c.stroke();
    }
    // Modern sculpted hair
    c.fillStyle = hair; c.beginPath(); c.moveTo(-29, 12); c.quadraticCurveTo(-36, -12, -22, -30); c.quadraticCurveTo(-2, -42, 22, -30); c.quadraticCurveTo(32, -20, 28, -8); c.quadraticCurveTo(12, -20, -14, -10); c.closePath(); c.fill();
    c.restore();

    // Front arm + skin hand
    c.strokeStyle = shirt; c.lineWidth = 20;
    if (pose === 'arms_up') {
      c.beginPath(); c.moveTo(-16, -96); c.lineTo(-56, -152); c.lineTo(-72, -210); c.moveTo(16, -96); c.lineTo(56, -152); c.lineTo(72, -210); c.stroke();
      c.fillStyle = skin; c.beginPath(); c.arc(-72, -216, 11, 0, Math.PI * 2); c.arc(72, -216, 11, 0, Math.PI * 2); c.fill();
    } else if (pose === 'reach') {
      c.beginPath(); c.moveTo(12, -94); c.lineTo(56, -88); c.lineTo(96, -96); c.stroke();
      c.fillStyle = skin; c.beginPath(); c.arc(102, -96, 11, 0, Math.PI * 2); c.fill();
    } else if (pose === 'stop') {
      c.beginPath(); c.moveTo(12, -94); c.lineTo(54, -92); c.lineTo(76, -128); c.stroke();
      c.fillStyle = skin; c.beginPath(); c.arc(76, -134, 12, 0, Math.PI * 2); c.fill();
    } else if (pose === 'bow') {
      c.beginPath(); c.moveTo(12, -94); c.lineTo(42, -68); c.lineTo(34, -108); c.stroke();
      c.fillStyle = skin; c.beginPath(); c.arc(34, -114, 11, 0, Math.PI * 2); c.fill();
    } else if (pose === 'study') {
      c.beginPath(); c.moveTo(12, -94); c.lineTo(44, -64); c.lineTo(72, -46); c.stroke();
      c.fillStyle = skin; c.beginPath(); c.arc(74, -44, 10, 0, Math.PI * 2); c.fill();
    } else {
      c.beginPath(); c.moveTo(12, -94); c.lineTo(28 + st * 20, -54); c.lineTo(38 + st * 26, -18); c.stroke();
      c.fillStyle = skin; c.beginPath(); c.arc(40 + st * 26, -14, 9, 0, Math.PI * 2); c.fill();
    }
    c.restore(); c.restore();
  }

  // ===== ALL 31 RELATABLE REAL-LIFE HUMAN FINALE SCENES WITH DIALOGUE CUES =====
  const HUMAN_FINALES = {
    walk_away(c, p, now) {
      sky(c, '#1e2959', '#944a63', '#fde68a');
      orb(c, 830, 380, 104, '#fffbeb', 'rgba(251,191,36,0.52)', 380);
      citySkyline(c, H * 0.72, '#1f172a');
      floor(c, H * 0.72, '#334155', '#0b0f19');
      // Two clearly visible people on the left calling/beckoning
      drawActor(c, 160, H * 0.78, 1.12, 'reach', now, '#7f1d1d', '#fca5a5');
      drawActor(c, 310, H * 0.78, 1.12, 'reach', now, '#475569', '#cbd5e1');
      // Main person walking away toward the sunrise on the right
      const hx = 520 + p * 310;
      drawActor(c, hx, H * 0.78, 1.28, 'walk', now, '#0f766e', '#fbbf24');
      vig(c, 0.25);
    },
    desk_boundary(c, p, now) {
      roomBg(c, '#101b30', '#1e2d48', '#291c14', 410, '#0f2847');
      c.strokeStyle = '#fbbf24'; c.lineWidth = 8; c.setLineDash([18, 14]);
      c.beginPath(); c.moveTo(W / 2, H * 0.34); c.lineTo(W / 2, H * 0.8); c.stroke(); c.setLineDash([]);
      drawActor(c, 330, H * 0.78, 1.25, 'stop', now, '#1d4ed8', '#38bdf8');
      drawActor(c, 745 + p * 70, H * 0.78, 1.18, 'walk', now, '#475569', '#94a3b8', '#cbd5e1', true);
      vig(c, 0.28);
    },
    keep_distance(c, p, now) {
      sky(c, '#0e1b33', '#274469', '#94a3b8');
      floor(c, H * 0.74, '#334155', '#0b0f19');
      c.strokeStyle = '#64748b'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, H * 0.65); c.lineTo(W, H * 0.65); c.stroke();
      drawActor(c, 280, H * 0.78, 1.24, 'stop', now, '#0f766e', '#fde047');
      drawActor(c, 780, H * 0.78, 1.2, 'walk', now, '#7f1d1d', '#ef4444', '#fca5a5', true);
      vig(c, 0.28);
    },
    drop_stone(c, p, now) {
      sky(c, '#1e2959', '#3f6282', '#fde68a');
      orb(c, 810, 340, 88, '#fffbeb', 'rgba(251,191,36,0.48)', 320);
      floor(c, H * 0.74, '#334155', '#0b0f19');
      // Heavy anger bag dropped on the left
      c.fillStyle = '#7f1d1d'; c.beginPath(); c.roundRect(190, H * 0.67 + Math.min(1, p * 1.4) * 55, 130, 96, 24); c.fill();
      c.fillStyle = '#fef2f2'; c.font = '800 24px "Nirmala UI",sans-serif'; c.textAlign = 'center';
      c.fillText('😡 கோபம்', 255, H * 0.72 + Math.min(1, p * 1.4) * 55);
      // Person walking away lighter toward the right
      const hx = 430 + p * 260;
      drawActor(c, hx, H * 0.78, 1.28, 'walk', now, '#1e3a8a', '#fbbf24');
      vig(c, 0.26);
    },
    bow_humble(c, p, now) {
      roomBg(c, '#1c1528', '#332445', '#29150b', 120, '#fbbf24');
      orb(c, W / 2, H * 0.42, 30, '#fef08a', 'rgba(251,191,36,0.42)', 260);
      // Two clearly visible people praising from left and right
      drawActor(c, 220, H * 0.78, 1.15, 'arms_up', now, '#1d4ed8', '#38bdf8');
      drawActor(c, 860, H * 0.78, 1.15, 'arms_up', now, '#7c2d12', '#fbbf24', '#fde047', true);
      // Center person bowing humbly
      drawActor(c, W / 2, H * 0.78, 1.28, 'bow', now, '#0f766e', '#fde047');
      vig(c, 0.28);
    },
    window_view(c, p, now) {
      // Split-room: Left person looking at Right person's lit window; inside Right room, person is actually stressed/sitting tired!
      roomBg(c, '#0f172a', '#1e293b', '#29150b', null);
      c.fillStyle = '#334155'; c.fillRect(W / 2 - 4, H * 0.25, 8, H * 0.55);
      // Right room: bright warm window facade vs tired person slumped at desk inside
      c.fillStyle = '#1e293b'; c.fillRect(580, H * 0.3, 400, H * 0.46);
      c.fillStyle = '#fef08a'; c.fillRect(620, H * 0.34, 80, 60); c.fillRect(740, H * 0.34, 80, 60);
      drawActor(c, 780, H * 0.78, 1.18, 'sit', now, '#7f1d1d', '#fca5a5', '#fde047', true);
      // Left: person looking enviously, then realizing
      drawActor(c, 280, H * 0.78, 1.24, p > 0.55 ? 'stop' : 'reach', now, '#334155', '#38bdf8');
      vig(c, 0.28);
    },
    one_sided_effort(c, p, now) {
      roomBg(c, '#12182b', '#222b45', '#291c14', 110, '#1e3a5f');
      // Person B on right turned away looking at phone / ignoring
      c.fillStyle = '#475569'; c.fillRect(640, H * 0.63, 280, 24);
      drawActor(c, 810, H * 0.78, 1.22, 'sit', now, '#475569', '#94a3b8');
      c.fillStyle = '#38bdf8'; c.fillRect(835, H * 0.54, 24, 38); // phone glow
      // Person A: Beat 1 (p < 0.5) brings effort/heart/gift; Beat 2 (p >= 0.5) steps back hurt & leaves!
      if (p < 0.5) {
        drawActor(c, 320 + p * 220, H * 0.78, 1.24, 'reach', now, '#1d4ed8', '#fbbf24');
        c.fillStyle = '#ef4444'; c.beginPath(); c.arc(440 + p * 220, H * 0.55, 22, 0, Math.PI * 2); c.fill();
      } else {
        drawActor(c, 430 - (p - 0.5) * 320, H * 0.78, 1.24, 'walk', now, '#1d4ed8', '#fbbf24', '#fde047', true);
      }
      vig(c, 0.28);
    },
    quiet_builder(c, p, now) {
      roomBg(c, '#141b2d', '#242e47', '#291c14', 720, '#38bdf8');
      // Loud bragging person on the left making noise
      drawActor(c, 190, H * 0.78, 1.15, 'arms_up', now, '#7f1d1d', '#fca5a5');
      const wr = (now * 120) % 120;
      c.strokeStyle = `rgba(248,113,113,${0.6 - wr / 200})`; c.lineWidth = 6;
      c.beginPath(); c.arc(240, H * 0.48, 30 + wr, -0.6, 0.6); c.stroke();
      // Quiet builder stacking real results on the right desk
      c.fillStyle = '#5c3116'; c.fillRect(500, H * 0.63, 410, 26); c.fillRect(850, H * 0.63, 24, 175);
      const blocks = Math.min(4, Math.floor(p * 4) + 1);
      for (let i = 0; i < blocks; i++) { c.fillStyle = '#f59e0b'; c.fillRect(610, H * 0.6 - i * 32, 130, 28); }
      drawActor(c, 460, H * 0.78, 1.24, 'study', now, '#047857', '#facc15');
      vig(c, 0.28);
    },
    ignored_shine(c, p, now) {
      roomBg(c, '#0f172a', '#1e293b', '#241812', 110, '#334155');
      // Two people on the left looking away / ignoring
      drawActor(c, 190, H * 0.78, 1.12, 'walk', now, '#475569', '#94a3b8', '#cbd5e1', true);
      drawActor(c, 340, H * 0.78, 1.12, 'stop', now, '#475569', '#94a3b8', '#cbd5e1', true);
      // Main person on right with shining golden work
      orb(c, 780, H * 0.56, 38, '#fef08a', 'rgba(251,191,36,0.58)', 280);
      drawActor(c, 670, H * 0.78, 1.26, 'arms_up', now, '#1d4ed8', '#fbbf24');
      vig(c, 0.26);
    },
    remove_mask(c, p, now) {
      roomBg(c, '#1a1228', '#302044', '#1e1624', 720, '#fde68a');
      // Two people expecting fake versions
      drawActor(c, 190, H * 0.78, 1.12, 'reach', now, '#475569', '#94a3b8');
      drawActor(c, 890, H * 0.78, 1.12, 'reach', now, '#475569', '#94a3b8', '#cbd5e1', true);
      // Center person dropping fake mask
      c.fillStyle = '#ec4899'; c.beginPath(); c.ellipse(540, H * 0.61 + p * 115, 36, 46, 0.35, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(528, H * 0.6 + p * 115, 6, 0, Math.PI * 2); c.arc(552, H * 0.6 + p * 115, 6, 0, Math.PI * 2); c.fill();
      drawActor(c, 540, H * 0.78, 1.26, 'arms_up', now, '#0f766e', '#fde047');
      vig(c, 0.28);
    },
    fit_shoes(c, p, now) {
      roomBg(c, '#162032', '#26354d', '#452814', 110, '#7dd3fc');
      // Tight fancy red shoe left behind vs comfy green sneaker
      c.fillStyle = '#dc2626'; c.beginPath(); c.roundRect(170, H * 0.73, 98, 36, 10); c.fill();
      c.fillStyle = '#fca5a5'; c.font = '800 22px "Nirmala UI",sans-serif'; c.textAlign = 'center'; c.fillText('😣 வலி', 218, H * 0.705);
      c.fillStyle = '#22c55e'; c.beginPath(); c.roundRect(650, H * 0.725, 134, 44, 16); c.fill();
      c.fillStyle = '#f8fafc'; c.fillRect(675, H * 0.76, 95, 8);
      c.fillStyle = '#bbf7d0'; c.fillText('😌 நிம்மதி', 716, H * 0.705);
      drawActor(c, 410 + p * 230, H * 0.78, 1.26, 'walk', now, '#1d4ed8', '#f59e0b');
      vig(c, 0.24);
    },
    choose_audio(c, p, now) {
      roomBg(c, '#0e1626', '#1e2c45', '#171d29', 740, '#38bdf8');
      // Left: Red gossip/negativity card
      c.fillStyle = 'rgba(220,38,38,0.24)'; c.strokeStyle = '#ef4444'; c.lineWidth = 5;
      c.beginPath(); c.roundRect(110, H * 0.48, 240, 130, 22); c.fill(); c.stroke();
      c.fillStyle = '#fecaca'; c.font = '800 26px "Nirmala UI",sans-serif'; c.textAlign = 'center';
      c.fillText('😡 வதந்தி / கோபம்', 230, H * 0.545);
      // Right: Warm calm growth card
      c.fillStyle = 'rgba(14,165,233,0.24)'; c.strokeStyle = '#38bdf8'; c.lineWidth = 5;
      c.beginPath(); c.roundRect(730, H * 0.48, 240, 130, 22); c.fill(); c.stroke();
      c.fillStyle = '#bae6fd'; c.fillText('📖 அமைதி / கற்றல்', 850, H * 0.545);
      drawActor(c, 460 + p * 170, H * 0.78, 1.26, 'walk', now, '#0284c7', '#fde047');
      vig(c, 0.28);
    },
    check_map(c, p, now) {
      sky(c, '#0b1830', '#243c60', '#94a3b8');
      floor(c, H * 0.74, '#334155', '#0b0f19');
      c.fillStyle = '#5c3116'; c.fillRect(670, H * 0.44, 18, 320);
      c.fillStyle = '#facc15'; c.beginPath(); c.moveTo(640, H * 0.46); c.lineTo(850, H * 0.46); c.lineTo(885, H * 0.49); c.lineTo(850, H * 0.52); c.lineTo(640, H * 0.52); c.closePath(); c.fill();
      drawActor(c, 430, H * 0.78, 1.28, 'reach', now, '#0f766e', '#fbbf24');
      vig(c, 0.28);
    },
    phone_off_tea(c, p, now) {
      roomBg(c, '#1c1512', '#33241c', '#24140b', 110, '#f59e0b');
      c.fillStyle = '#5c3116'; c.fillRect(280, H * 0.62, 520, 26); c.fillRect(520, H * 0.62, 24, 185);
      c.fillStyle = '#0f172a'; c.fillRect(500, H * 0.605, 80, 14);
      [410, 650].forEach(cx => { c.fillStyle = '#f8fafc'; c.fillRect(cx, H * 0.57, 36, 48); });
      drawActor(c, 260, H * 0.78, 1.18, 'sit', now, '#1d4ed8', '#f59e0b');
      drawActor(c, 810, H * 0.78, 1.18, 'sit', now, '#9d174d', '#fde047', '#fde047', true);
      vig(c, 0.28);
    },
    calm_talk(c, p, now) {
      roomBg(c, '#101d2e', '#1e334a', '#291c14', 410, '#fde68a');
      orb(c, W / 2, H * 0.54, 24, '#fef08a', 'rgba(251,191,36,0.36)', 240);
      c.fillStyle = '#5c3116'; c.fillRect(360, H * 0.63, 360, 22); c.fillRect(530, H * 0.63, 20, 175);
      drawActor(c, 290, H * 0.78, 1.18, 'sit', now, '#0f766e', '#fde047');
      drawActor(c, 790, H * 0.78, 1.18, 'sit', now, '#334155', '#38bdf8', '#fde047', true);
      vig(c, 0.26);
    },
    new_page(c, p, now) {
      roomBg(c, '#162447', '#304770', '#291c14', 680, '#fef08a');
      orb(c, 810, H * 0.36, 56, '#fffbeb', 'rgba(251,191,36,0.48)', 260);
      c.fillStyle = '#5c3116'; c.fillRect(390, H * 0.63, 380, 24);
      c.fillStyle = '#fff'; c.fillRect(480, H * 0.605, 190, 24);
      drawActor(c, 340, H * 0.78, 1.28, 'study', now, '#1d4ed8', '#f59e0b');
      vig(c, 0.26);
    },
    gentle_hands(c, p, now) {
      roomBg(c, '#1a1228', '#2d1e42', '#171120', 410, '#f472b6');
      orb(c, W / 2, H * 0.52, 42, '#fff7ed', 'rgba(244,114,182,0.52)', 260);
      drawActor(c, 360, H * 0.78, 1.22, 'reach', now, '#1e3a8a', '#fbbf24');
      drawActor(c, 720, H * 0.78, 1.22, 'reach', now, '#9d174d', '#fde047', '#fde047', true);
      vig(c, 0.28);
    },
    trust_gossip(c, p, now) {
      roomBg(c, '#12182b', '#222b45', '#291c14', 110, '#1e3a5f');
      if (p < 0.35) {
        drawActor(c, 350, H * 0.78, 1.22, 'reach', now, '#1d4ed8', '#38bdf8');
        drawActor(c, 640, H * 0.78, 1.22, 'study', now, '#b45309', '#fde047', '#fde047', true);
      } else if (p < 0.72) {
        drawActor(c, 220, H * 0.78, 1.18, 'stop', now, '#1d4ed8', '#38bdf8');
        drawActor(c, 560, H * 0.78, 1.2, 'reach', now, '#b45309', '#fde047');
        drawActor(c, 850, H * 0.78, 1.18, 'study', now, '#7e22ce', '#f472b6', '#fde047', true);
        c.strokeStyle = '#fde047'; c.lineWidth = 6; c.lineCap = 'round';
        c.beginPath(); c.moveTo(395, H * 0.38); c.lineTo(368, H * 0.5); c.lineTo(410, H * 0.63); c.lineTo(378, H * 0.78); c.stroke();
      } else {
        drawActor(c, 230, H * 0.78, 1.2, 'stop', now, '#1d4ed8', '#38bdf8');
        drawActor(c, 770, H * 0.78, 1.16, 'sit', now, '#b45309', '#fde047', '#fde047', true);
        c.strokeStyle = '#fde047'; c.lineWidth = 7; c.lineCap = 'round';
        c.beginPath(); c.moveTo(510, H * 0.32); c.lineTo(475, H * 0.48); c.lineTo(525, H * 0.64); c.lineTo(485, H * 0.8); c.stroke();
      }
      vig(c, 0.28);
    },
    silent_climb(c, p, now) {
      sky(c, '#1e2959', '#c2515f', '#fef08a');
      orb(c, 830, 320, 96, '#fffbeb', 'rgba(251,191,36,0.52)', 360);
      // Two people at bottom left watching/doubting
      drawActor(c, 130, H * 0.84, 1.05, 'reach', now, '#7f1d1d', '#fca5a5');
      drawActor(c, 260, H * 0.84, 1.05, 'stop', now, '#475569', '#cbd5e1');
      c.fillStyle = '#1e293b';
      for (let i = 0; i < 6; i++) c.fillRect(320 + i * 125, H * 0.84 - i * 85, 130, H);
      const step = Math.min(5, p * 4.5);
      const hx = 385 + step * 125, hy = H * 0.84 - step * 85;
      drawActor(c, hx, hy, 1.14, p > 0.75 ? 'arms_up' : 'walk', now, '#047857', '#facc15');
      vig(c, 0.24);
    },
    climb_stairs(c, p, now) { this.silent_climb(c, p, now); },
    break_chain(c, p, now) {
      roomBg(c, '#161b33', '#2d234a', '#1e293b', null);
      // Open opportunity doorway with warm light
      const g = c.createRadialGradient(740, H * 0.54, 40, 740, H * 0.54, 380);
      g.addColorStop(0, '#fef08a'); g.addColorStop(0.5, 'rgba(251,191,36,0.45)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = '#fffbeb'; c.fillRect(620, H * 0.34, 240, H * 0.42);
      c.fillStyle = '#7c2d12'; c.font = '800 26px "Nirmala UI",sans-serif'; c.textAlign = 'center';
      c.fillText('புதிய வாய்ப்பு ✨', 740, H * 0.31);
      // Old fear padlock dropped behind on the left
      c.fillStyle = '#64748b'; c.beginPath(); c.roundRect(190, H * 0.71, 66, 54, 12); c.fill();
      c.fillStyle = '#cbd5e1'; c.font = '700 20px "Nirmala UI",sans-serif'; c.fillText('பயம் ❌', 223, H * 0.69);
      const hx = 340 + p * 310;
      drawActor(c, hx, H * 0.78, 1.28, 'walk', now, '#7c2d12', '#fbbf24');
      vig(c, 0.24);
    },
    open_hand(c, p, now) {
      roomBg(c, '#064e3b', '#0f766e', '#14532d', 740, '#fef08a');
      // Left: distraction/toxic attachment left behind on table
      c.fillStyle = '#475569'; c.fillRect(150, H * 0.64, 210, 22);
      c.fillStyle = '#0f172a'; c.beginPath(); c.roundRect(215, H * 0.56, 76, 80, 12); c.fill();
      c.fillStyle = '#ef4444'; c.font = '800 22px "Nirmala UI",sans-serif'; c.textAlign = 'center';
      c.fillText('பிடிவாதம் / ஆசை', 255, H * 0.53);
      // Person stepping toward calm light on right
      const hx = 430 + p * 230;
      drawActor(c, hx, H * 0.78, 1.28, 'walk', now, '#b45309', '#fde047');
      vig(c, 0.24);
    },
    study_desk(c, p, now) {
      roomBg(c, '#091834', '#1a2f4f', '#29150b', 110, '#0f2847');
      orb(c, 740, H * 0.48, 34, '#fef08a', 'rgba(251,191,36,0.48)', 280);
      c.fillStyle = '#5c3116'; c.fillRect(380, H * 0.62, 480, 28); c.fillRect(780, H * 0.62, 24, 240);
      // Stacked completed books/work growing with progress p
      const n = Math.min(4, Math.floor(p * 4) + 1);
      for (let i = 0; i < n; i++) { c.fillStyle = i % 2 === 0 ? '#38bdf8' : '#fbbf24'; c.fillRect(540, H * 0.59 - i * 24, 130, 20); }
      drawActor(c, 340, H * 0.78, 1.25, 'study', now, '#1d4ed8', '#f59e0b');
      if (p > 0.55) drawActor(c, 840, H * 0.78, 1.18, 'arms_up', now, '#047857', '#4ade80', '#fde047', true);
      vig(c, 0.28);
    },
    water_plant(c, p, now) {
      roomBg(c, '#0c4a6e', '#1e5f7c', '#14532d', 110, '#7dd3fc');
      orb(c, 820, 280, 92, '#fffbeb', 'rgba(251,191,36,0.42)', 320);
      c.fillStyle = '#9a3412'; c.fillRect(660, H * 0.64, 104, 104);
      const h = 80 + p * 120;
      c.strokeStyle = '#22c55e'; c.lineWidth = 14; c.beginPath(); c.moveTo(712, H * 0.64); c.lineTo(712, H * 0.64 - h); c.stroke();
      c.fillStyle = '#facc15'; c.beginPath(); c.arc(712, H * 0.64 - h, 26 + p * 14, 0, Math.PI * 2); c.fill();
      drawActor(c, 450, H * 0.78, 1.25, 'reach', now, '#0f766e', '#fde047');
      if (p > 0.5) drawActor(c, 220, H * 0.78, 1.15, 'arms_up', now, '#1d4ed8', '#38bdf8');
      vig(c, 0.22);
    },
    rest_sofa(c, p, now) {
      roomBg(c, '#1e1b4b', '#2e295e', '#29150b', 680, '#1e2959');
      orb(c, 810, 320, 56, '#fffbeb', 'rgba(254,240,138,0.28)', 240);
      // Beat 1: tired at work desk on left; Beat 2: closes laptop & rests calmly on sofa!
      c.fillStyle = '#5c3116'; c.fillRect(120, H * 0.63, 210, 22);
      c.fillStyle = '#0f172a'; c.fillRect(180, H * 0.61, 90, 18);
      c.fillStyle = '#475569'; c.beginPath(); c.roundRect(450, H * 0.62, 440, 128, 28); c.fill();
      if (p < 0.4) drawActor(c, 240, H * 0.78, 1.18, 'study', now, '#9a3412', '#fbbf24');
      else drawActor(c, 660, H * 0.76, 1.18, 'sit', now, '#9a3412', '#fbbf24');
      vig(c, 0.28);
    },
    wipe_mirror(c, p, now) {
      roomBg(c, '#0f172a', '#1e293b', '#241812', 110, '#334155');
      c.fillStyle = '#334155'; c.strokeStyle = '#fbbf24'; c.lineWidth = 16;
      c.beginPath(); c.roundRect(580, H * 0.34, 290, 410, 26); c.fill(); c.stroke();
      // Confident reflection inside mirror when p >= 0.4
      if (p >= 0.4) {
        orb(c, 725, H * 0.52, 34, '#fef08a', 'rgba(251,191,36,0.45)', 220);
        drawActor(c, 725, H * 0.73, 0.92, 'arms_up', now, '#1d4ed8', '#fbbf24', '#fde047', true);
      }
      drawActor(c, 370, H * 0.78, 1.28, p < 0.4 ? 'bow' : 'arms_up', now, '#1d4ed8', '#f59e0b');
      vig(c, 0.28);
    },
    open_door(c, p, now) {
      roomBg(c, '#091834', '#162848', '#1e293b', null);
      // Left: cramped cubicle desk; Right: bright open exit into freedom!
      c.fillStyle = '#475569'; c.fillRect(110, H * 0.63, 240, 22);
      const g = c.createRadialGradient(740, H * 0.54, 40, 740, H * 0.54, 420);
      g.addColorStop(0, '#fef08a'); g.addColorStop(0.5, 'rgba(251,191,36,0.5)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = '#fffbeb'; c.fillRect(620, H * 0.32, 240, H * 0.44);
      if (p < 0.4) drawActor(c, 250, H * 0.78, 1.2, 'sit', now, '#7c2d12', '#fbbf24');
      else drawActor(c, 420 + (p - 0.4) * 520, H * 0.78, 1.26, p > 0.8 ? 'arms_up' : 'walk', now, '#7c2d12', '#fbbf24');
      vig(c, 0.26);
    },
    save_coin(c, p, now) {
      roomBg(c, '#0f172a', '#1e324d', '#241812', 110, '#38bdf8');
      // Left: friend spending carefree; Right: saver filling jar & calm when storm hits!
      drawActor(c, 200, H * 0.78, 1.15, p > 0.55 ? 'stop' : 'arms_up', now, '#7f1d1d', '#fca5a5');
      c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 10; c.beginPath(); c.roundRect(680, H * 0.5, 180, 220, 32); c.stroke();
      c.fillStyle = '#facc15'; c.beginPath(); c.roundRect(694, H * 0.62 - p * 40, 152, 86 + p * 40, 20); c.fill();
      c.beginPath(); c.arc(770, H * 0.36 + (p * 180) % 140, 22, 0, Math.PI * 2); c.fill();
      drawActor(c, 490, H * 0.78, 1.24, 'reach', now, '#047857', '#facc15');
      vig(c, 0.26);
    },
    share_umbrella(c, p, now) {
      sky(c, '#0f172a', '#1e3a5f', '#090d16');
      citySkyline(c, H * 0.72, '#0b1220');
      floor(c, H * 0.72, '#1e293b', '#05080f');
      c.strokeStyle = 'rgba(186,230,253,0.38)'; c.lineWidth = 2.5;
      for (let i = 0; i < 45; i++) { const rx = (i * 29) % W, ry = (now * 780 + i * 70) % H; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 10, ry + 30); c.stroke(); }
      c.fillStyle = '#ef4444'; c.beginPath(); c.arc(W / 2, H * 0.42, 210, Math.PI, 0); c.closePath(); c.fill();
      c.strokeStyle = '#e2e8f0'; c.lineWidth = 8; c.beginPath(); c.moveTo(W / 2, H * 0.42); c.lineTo(W / 2, H * 0.64); c.stroke();
      drawActor(c, W / 2 - 90, H * 0.78, 1.15, 'walk', now, '#1d4ed8', '#f59e0b');
      drawActor(c, W / 2 + 90, H * 0.78, 1.15, 'walk', now, '#9d174d', '#fde047', '#fde047', true);
      vig(c, 0.28);
    },
    share_help(c, p, now) {
      roomBg(c, '#162032', '#26354d', '#241812', 110, '#f59e0b');
      // Heavy box on table / floor lifted together
      c.fillStyle = '#b45309'; c.beginPath(); c.roundRect(450, H * 0.56 - p * 30, 180, 130, 16); c.fill();
      c.fillStyle = '#fef3c7'; c.font = '800 24px "Nirmala UI",sans-serif'; c.textAlign = 'center';
      c.fillText('📦 பெரிய வேலை', 540, H * 0.63 - p * 30);
      drawActor(c, 340, H * 0.78, 1.22, 'reach', now, '#047857', '#facc15');
      drawActor(c, 740, H * 0.78, 1.22, 'reach', now, '#1d4ed8', '#38bdf8', '#fde047', true);
      vig(c, 0.24);
    },
    help_neighbor(c, p, now) {
      sky(c, '#1e2959', '#9d4a6e', '#fef08a');
      citySkyline(c, H * 0.74, '#1e162e');
      floor(c, H * 0.74, '#334155', '#0b0f19');
      // Dropped books/groceries on the ground
      c.fillStyle = '#f59e0b'; c.fillRect(510, H * 0.72, 62, 22);
      c.fillStyle = '#38bdf8'; c.fillRect(540, H * 0.7, 58, 20);
      drawActor(c, 340, H * 0.78, 1.22, 'reach', now, '#047857', '#facc15');
      drawActor(c, 730, H * 0.78, 1.22, 'bow', now, '#b45309', '#fde047', '#fde047', true);
      vig(c, 0.24);
    },
    criticism_steps(c, p, now) {
      sky(c, '#141b2d', '#283655', '#fde68a');
      floor(c, H * 0.78, '#1e293b', '#05080f');
      // Critic on left throwing words
      drawActor(c, 190, H * 0.78, 1.15, 'reach', now, '#7f1d1d', '#ef4444');
      // Steps built on right
      c.fillStyle = '#f59e0b';
      for (let i = 0; i < 4; i++) c.fillRect(450 + i * 115, H * 0.76 - i * 65, 110, 60 + i * 65);
      const step = Math.min(3, p * 3.2);
      drawActor(c, 495 + step * 115, H * 0.76 - step * 65, 1.18, 'walk', now, '#047857', '#fde047');
      vig(c, 0.24);
    },
    work_life_balance(c, p, now) {
      roomBg(c, '#1c1512', '#2e221b', '#24140b', 680, '#fde68a');
      // Left: closed laptop on work desk
      c.fillStyle = '#475569'; c.fillRect(140, H * 0.63, 270, 24);
      c.fillStyle = '#0f172a'; c.fillRect(200, H * 0.61, 140, 20);
      c.fillStyle = '#cbd5e1'; c.font = '700 22px "Nirmala UI",sans-serif'; c.textAlign = 'center';
      c.fillText('💻 வேலை முடிஞ்சுது', 270, H * 0.58);
      // Right: warm tea & friend/family waiting
      c.fillStyle = '#5c3116'; c.fillRect(640, H * 0.63, 280, 24);
      c.fillStyle = '#f8fafc'; c.fillRect(720, H * 0.58, 36, 46);
      drawActor(c, 420 + p * 160, H * 0.78, 1.2, 'walk', now, '#1d4ed8', '#f59e0b');
      drawActor(c, 840, H * 0.78, 1.18, 'sit', now, '#9d174d', '#fde047', '#fde047', true);
      vig(c, 0.26);
    },
    mentor_listen(c, p, now) {
      roomBg(c, '#091834', '#1a2f4f', '#29150b', 110, '#0f2847');
      c.fillStyle = '#5c3116'; c.fillRect(290, H * 0.63, 500, 24); c.fillRect(530, H * 0.63, 22, 180);
      c.fillStyle = '#f8fafc'; c.fillRect(490, H * 0.605, 110, 22);
      drawActor(c, 280, H * 0.78, 1.22, 'reach', now, '#7c2d12', '#fbbf24');
      drawActor(c, 790, H * 0.78, 1.2, 'study', now, '#1d4ed8', '#38bdf8', '#fde047', true);
      vig(c, 0.26);
    },
    walk_light(c, p, now) {
      sky(c, '#050814', '#161b33', '#090d16');
      citySkyline(c, H * 0.72, '#0a0f1d');
      floor(c, H * 0.72, '#0b1020', '#03050a');
      const hx = 260 + p * 440;
      orb(c, hx + 130, H * 0.56, 28, '#fef08a', 'rgba(251,191,36,0.56)', 340);
      drawActor(c, hx, H * 0.78, 1.28, 'walk', now, '#334155', '#f59e0b');
      vig(c, 0.34);
    },
    calm_breath(c, p, now) {
      roomBg(c, '#121a2e', '#22304d', '#241812', 680, '#38bdf8');
      // Deadline desk with red alert stack & clock
      c.fillStyle = '#5c3116'; c.fillRect(480, H * 0.63, 410, 24);
      c.fillStyle = '#ef4444'; c.fillRect(540, H * 0.55, 110, 78);
      c.fillStyle = '#fef2f2'; c.font = '800 22px "Nirmala UI",sans-serif'; c.textAlign = 'center';
      c.fillText('⏰ பிரஷர்', 595, H * 0.595);
      drawActor(c, 370, H * 0.78, 1.26, 'stop', now, '#0f766e', '#fde047');
      vig(c, 0.24);
    },
    egg_crisis(c, p, now) {
      sky(c, '#0f172a', '#1e3a5f', '#334155');
      floor(c, H * 0.74, '#1e293b', '#05080f');
      c.strokeStyle = 'rgba(186,230,253,0.35)'; c.lineWidth = 2.5;
      for (let i = 0; i < 40; i++) { const rx = (i * 31) % W, ry = (now * 720 + i * 65) % H; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 8, ry + 26); c.stroke(); }
      drawActor(c, 280, H * 0.78, 1.2, 'arms_up', now, '#991b1b', '#fca5a5');
      drawActor(c, 760, H * 0.78, 1.22, 'stop', now, '#0f766e', '#fde047', '#fde047', true);
      vig(c, 0.26);
    },
    sunrise_stand(c, p, now) {
      sky(c, '#1e2959', '#7c2d4a', '#fde68a');
      orb(c, 840, 340, 96, '#fffbeb', 'rgba(251,191,36,0.52)', 360);
      floor(c, H * 0.74, '#1e293b', '#05080f');
      // Strong headwind lines & criticism on left
      c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 4;
      for (let i = 0; i < 5; i++) { const wy = H * 0.42 + i * 48; c.beginPath(); c.moveTo(80 + (now * 240) % 120, wy); c.lineTo(290 + (now * 240) % 120, wy); c.stroke(); }
      const hx = 390 + p * 230;
      drawActor(c, hx, H * 0.78, 1.28, 'walk', now, '#0f766e', '#fde047');
      vig(c, 0.24);
    },
  };

  function mountPlayer(cfg) {
    const cv = document.getElementById('c'), c = cv.getContext('2d');
    const stage = document.querySelector('.stage-wrap');
    const playBtn = document.getElementById('playBtn'), scrub = document.getElementById('scrub'),
      ct = document.getElementById('ct'), pf = document.getElementById('pf'),
      mh = document.getElementById('mh'), capTa = document.getElementById('capTa'),
      capEn = document.getElementById('capEn'), so = document.getElementById('so'),
      sl = document.getElementById('sl'), voSt = document.getElementById('voSt'),
      layoutBtn = document.getElementById('layoutBtn'),
      subBtn = document.getElementById('subBtn');

    const SC = [
      { id: 0, s: 0, e: 10, l: '1. Hook & Setup' },
      { id: 1, s: 10, e: 20, l: '2. Action Begins' },
      { id: 2, s: 20, e: 30, l: '3. Action Escalates' },
      { id: 3, s: 30, e: 40, l: '4. Full Shift' },
      { id: 4, s: 40, e: 50, l: '5. Consequence' },
      { id: 5, s: 50, e: 60, l: '6. Real-Life Human Scene' },
    ];
    let playing = false, t = 0, last = null, subMode = 0, sfx = true, bgmOn = false, bgmTimer = null, bgmStep = 0, speedIdx = 0, cur = -1, vo = null, ac = null, fired = new Set(), splitMode = false;
    const SPEEDS = [
      { mult: 10 / 6, label: '⚡ Speed: 6s/line (36s)' },
      { mult: 2.0,    label: '⚡ Speed: 5s/line (30s)' },
      { mult: 1.0,    label: '🐢 Speed: 10s/line (60s)' },
    ];
    SC.forEach(s => { const b = document.createElement('button'); b.className = 'scene-jump'; b.innerHTML = '<span>' + s.l + '</span><span>' + s.s + 's</span>'; b.onclick = () => seek(s.s); sl.appendChild(b); });
    const jbs = [...document.querySelectorAll('.scene-jump')];

    // Built-in copyright-free WebAudio atmospheric BGM (Am - F - C - G cinematic pulse)
    const BGM_CHORDS = [
      [220.0, 261.63, 329.63, 440.0], // Am
      [174.61, 220.0, 261.63, 349.23], // F
      [130.81, 261.63, 329.63, 392.0], // C
      [196.0, 246.94, 293.66, 392.0],  // G
    ];
    function playBgmNote() {
      if (!bgmOn || !playing || !ac) return;
      const nowA = ac.currentTime;
      const chord = BGM_CHORDS[Math.floor(bgmStep / 4) % BGM_CHORDS.length];
      const freq = chord[bgmStep % chord.length];
      // Warm piano-like pluck
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(freq, nowA);
      g.gain.setValueAtTime(0.001, nowA);
      g.gain.linearRampToValueAtTime(0.075, nowA + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0008, nowA + 1.1);
      o.connect(g).connect(ac.destination); o.start(nowA); o.stop(nowA + 1.15);
      // Soft sub-bass on beat 0
      if (bgmStep % 4 === 0) {
        const b = ac.createOscillator(), bg = ac.createGain();
        b.type = 'sine'; b.frequency.setValueAtTime(chord[0] / 2, nowA);
        bg.gain.setValueAtTime(0.001, nowA);
        bg.gain.linearRampToValueAtTime(0.06, nowA + 0.08);
        bg.gain.exponentialRampToValueAtTime(0.0008, nowA + 1.7);
        b.connect(bg).connect(ac.destination); b.start(nowA); b.stop(nowA + 1.75);
      }
      bgmStep++;
    }
    function startBgmLoop() { if (!bgmTimer && bgmOn) { playBgmNote(); bgmTimer = setInterval(playBgmNote, 450); } }
    function stopBgmLoop() { if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; } }

    function initAudio() { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); }
    function chime(fs) {
      if (!sfx || !ac) return;
      const n = ac.currentTime;
      fs.forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.001, n + i * 0.14);
        g.gain.linearRampToValueAtTime(0.05, n + i * 0.14 + 0.15);
        g.gain.exponentialRampToValueAtTime(0.0005, n + 3.6);
        o.connect(g).connect(ac.destination); o.start(n + i * 0.14); o.stop(n + 3.8);
      });
    }
    function upd() {
      pf.style.width = (t / DUR * 100) + '%'; scrub.value = t.toFixed(1); ct.textContent = '00:' + t.toFixed(1).padStart(4, '0');
      const sc = SC.find(z => t >= z.s && t < z.e) || SC[5];
      if (sc.id !== cur) {
        cur = sc.id; jbs.forEach((b, i) => b.classList.toggle('active', i === cur));
        if (playing && !fired.has(cur)) {
          fired.add(cur);
          if (cur === 3) chime([392, 493.88, 587.33]);
          else if (cur === 5) chime([261.63, 329.63, 392, 523.25, 659.25]);
        }
      }
      const hideAll = (subMode === 3);
      if (mh) mh.classList.toggle('show', !hideAll && t >= 46);
      const cpObj = cfg.caps.find(z => t >= z.s && t < z.e) || cfg.caps[cfg.caps.length - 1];
      capTa.innerHTML = cpObj.ta; capEn.textContent = cpObj.en;
      capTa.style.display = (hideAll || subMode === 2) ? 'none' : 'block';
      capEn.style.display = (hideAll || subMode === 1) ? 'none' : 'block';
    }

    const fn = (window.FABLE50_DRAWERS || {})[cfg.key];
    const hKey = HUMAN_MAP[cfg.key] || 'calm_breath';
    const hFn = HUMAN_FINALES[hKey] || HUMAN_FINALES.calm_breath;

    function drawFrame(scId, lt, now, p) {
      if (scId === 5) hFn.call(HUMAN_FINALES, c, p, now);
      else if (fn) fn(c, scId, lt, now, p);
    }

    function loop(ts) {
      if (playing) {
        if (last == null) last = ts;
        t = Math.min(DUR, t + ((ts - last) / 1000) * SPEEDS[speedIdx].mult);
        last = ts; if (t >= DUR) pause();
      } else last = null;
      const sc = SC.find(z => t >= z.s && t < z.e) || SC[5];
      const lt = t - sc.s, p = Math.min(1, Math.max(0, lt / 10));
      c.save();
      if (splitMode) {
        c.fillStyle = '#06080f'; c.fillRect(0, 0, W, H);
        c.save(); c.beginPath(); c.rect(0, 0, W, H * 0.52); c.clip();
        c.translate(W / 2, H * 0.25); c.scale(0.68, 0.68); c.translate(-W / 2, -H * 0.56);
        drawFrame(sc.id, lt, ts / 1000, p);
        c.restore();
        const fade = c.createLinearGradient(0, H * 0.44, 0, H * 0.54);
        fade.addColorStop(0, 'rgba(6,8,15,0)'); fade.addColorStop(1, 'rgba(6,8,15,1)');
        c.fillStyle = fade; c.fillRect(0, H * 0.44, W, H * 0.11);
      } else {
        drawFrame(sc.id, lt, ts / 1000, p);
      }
      c.restore();
      upd();
      requestAnimationFrame(loop);
    }
    function play() { initAudio(); so.classList.add('hidden'); if (t >= DUR) { t = 0; fired.clear(); } playing = true; playBtn.textContent = '⏸ Pause'; startBgmLoop(); if (vo) { vo.currentTime = t; vo.play().catch(() => {}); } }
    function pause() { playing = false; playBtn.textContent = '▶ Play'; stopBgmLoop(); if (vo) vo.pause(); }
    function seek(sec) { t = Math.max(0, Math.min(DUR, sec)); fired.clear(); if (vo) vo.currentTime = t; upd(); }
    function toggleSplit() { splitMode = !splitMode; stage.classList.toggle('split-mode', splitMode); if (layoutBtn) layoutBtn.textContent = splitMode ? '📐 Layout: Split (Face-Cam)' : '📐 Layout: Full 9:16'; }

    so.onclick = play; playBtn.onclick = () => playing ? pause() : play();
    document.getElementById('restartBtn').onclick = () => { seek(0); play(); };
    document.getElementById('cleanBtn').onclick = () => document.body.classList.toggle('clean-mode');
    if (layoutBtn) layoutBtn.onclick = toggleSplit;
    document.getElementById('sfxBtn').onclick = e => { sfx = !sfx; e.target.textContent = sfx ? '🔊 SFX: ON' : '🔇 SFX: OFF'; };
    if (subBtn) subBtn.onclick = e => {
      subMode = (subMode + 1) % 4;
      e.target.textContent = ['Subs: TA + EN', 'Subs: TA Only', 'Subs: EN Only', 'Subs: No Text (OFF)'][subMode];
      upd();
    };
    // Inject BGM Music toggle button right next to subBtn (keeps captions controlled by Subs button)
    let musicBtn = document.getElementById('musicBtn');
    if (!musicBtn && subBtn && subBtn.parentElement) {
      musicBtn = document.createElement('button');
      musicBtn.id = 'musicBtn';
      musicBtn.className = subBtn.className;
      musicBtn.textContent = '🎵 BGM: OFF';
      subBtn.parentElement.insertBefore(musicBtn, subBtn.nextSibling);
    }
    function toggleMusicMode() {
      bgmOn = !bgmOn;
      if (musicBtn) musicBtn.textContent = bgmOn ? '🎵 BGM: ON' : '🎵 BGM: OFF';
      if (bgmOn && playing) { initAudio(); startBgmLoop(); }
      else if (!bgmOn) stopBgmLoop();
    }
    if (musicBtn) musicBtn.onclick = toggleMusicMode;
    // Inject Speed/Pace toggle button (default 6s per sentence = 36s total)
    let speedBtn = document.getElementById('speedBtn');
    if (!speedBtn && subBtn && subBtn.parentElement) {
      speedBtn = document.createElement('button');
      speedBtn.id = 'speedBtn';
      speedBtn.className = subBtn.className;
      speedBtn.textContent = SPEEDS[speedIdx].label;
      subBtn.parentElement.insertBefore(speedBtn, musicBtn ? musicBtn.nextSibling : subBtn.nextSibling);
      speedBtn.onclick = () => {
        speedIdx = (speedIdx + 1) % SPEEDS.length;
        speedBtn.textContent = SPEEDS[speedIdx].label;
      };
    }
    scrub.oninput = e => seek(parseFloat(e.target.value));
    document.getElementById('voIn').onchange = e => { const f = e.target.files[0]; if (f) { if (vo) vo.pause(); vo = new Audio(URL.createObjectURL(f)); voSt.style.display = 'block'; voSt.textContent = '✓ ' + f.name; } };
    window.cp = (id, b) => navigator.clipboard.writeText(document.getElementById(id).textContent.trim()).then(() => { const o = b.textContent; b.textContent = 'Copied!'; setTimeout(() => b.textContent = o, 1100); });
    window.addEventListener('keydown', e => {
      if (e.code === 'Space') { e.preventDefault(); playing ? pause() : play(); }
      if (e.key === 'r' || e.key === 'R') document.body.classList.toggle('clean-mode');
      if (e.key === 's' || e.key === 'S') toggleSplit();
      if (e.key === 'm' || e.key === 'M') toggleMusicMode();
      if (e.key === 'Escape') document.body.classList.remove('clean-mode');
    });
    requestAnimationFrame(loop);
  }
  window.FABLE50_ENGINE = { mountPlayer, HUMAN_FINALES, HUMAN_MAP };
})();
