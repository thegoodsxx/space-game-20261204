import {
  generateSector,
  updateSolarStorms,
  drawSpaceBackground,
  drawSectorGrid,
  drawStarsAndCorona,
  drawSolarStorms,
  drawPlanets,
  drawRouteGuidance
} from './world.js';
import {
  createShip,
  updateShipPhysics,
  triggerScanPulse,
  findSurveyCandidate,
  drawShip
} from './ship.js';
import {
  createDiscoveryLog,
  recordDiscovery,
  updateDiscoveryToast
} from './log.js';
import {
  createHud,
  updateHud
} from './hud.js';

const canvas = document.getElementById('space-canvas');
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed')) || 1;
const shotPreset = params.get('shot');

const input = {
  thrust: false,
  retro: false,
  left: false,
  right: false,
  boost: false
};

let audioCtx = null;

function playSynthTone(freq, duration, type = 'sine', volume = 0.08, endFreq = freq) {
  if (!state.audioEnabled || shotPreset) return;
  try {
    if (!audioCtx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return;
      audioCtx = new Ctor();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration);
  } catch {
    // Audio optional in restricted environments
  }
}

function buildInitialState() {
  const world = generateSector(seed);
  const ship = createShip(world.startX, world.startY);
  const log = createDiscoveryLog();
  return {
    world,
    ship,
    log,
    selectedSiteId: 'verdant',
    hoveredSiteId: null,
    mousePos: null,
    mapOverview: false,
    audioEnabled: true,
    phase: 'playing',
    lossReason: null,
    elapsed: 0,
    camera: { x: ship.x, y: ship.y, zoom: 1 }
  };
}

let state = buildInitialState();

function selectNextUnchartedSite() {
  const remaining = state.world.sites.filter((s) => !s.surveyed);
  if (remaining.length === 0) {
    state.selectedSiteId = null;
    return;
  }
  const idx = remaining.findIndex((s) => s.id === state.selectedSiteId);
  if (idx >= 0 && remaining.length > 1) {
    state.selectedSiteId = remaining[(idx + 1) % remaining.length].id;
    return;
  }
  remaining.sort(
    (a, b) =>
      Math.hypot(a.x - state.ship.x, a.y - state.ship.y) -
      Math.hypot(b.x - state.ship.x, b.y - state.ship.y)
  );
  state.selectedSiteId = remaining[0].id;
}

function performScan() {
  if (state.phase !== 'playing') return;
  triggerScanPulse(state.ship);
  playSynthTone(420, 0.28, 'sine', 0.08, 860);
}

function performSurvey() {
  if (state.phase !== 'playing') return;
  const candidate = findSurveyCandidate(state.ship, state.world);
  if (!candidate || candidate.surveyed) return;
  if (!candidate.scanned) {
    candidate.scanned = true;
    candidate.echoPulse = 1;
  }
  state.ship.surveyBeam.active = true;
  state.ship.surveyBeam.site = candidate;
  state.ship.surveyBeam.progress = 0;
  playSynthTone(520, 0.22, 'triangle', 0.07, 740);
}

function restartGame() {
  state = buildInitialState();
}

function computeOverviewCamera(world, vw, vh) {
  // Fit all 14 sites inside the open central corridor between side HUD panels
  const leftPad = Math.min(290, vw * 0.24);
  const rightPad = Math.min(376, vw * 0.30);
  const topPad = 48;
  const bottomPad = 148;
  const openW = Math.max(320, vw - leftPad - rightPad);
  const openH = Math.max(240, vh - topPad - bottomPad);
  const zoom = Math.min(openW / (world.width * 0.88), openH / (world.height * 0.88));
  const x = world.width * 0.5 - ((leftPad - rightPad) * 0.5) / zoom;
  const y = world.height * 0.5 - ((topPad - bottomPad) * 0.5) / zoom;
  return { x, y, zoom };
}

function applyShotPreset(preset) {
  if (!preset) return;
  const byId = (id) => state.world.sites.find((s) => s.id === id);

  if (preset === 'cover') {
    for (const id of ['aethelgard', 'verdant', 'kestrel', 'nautilus']) {
      recordDiscovery(state.log, byId(id), state.ship, true);
    }
    const target = byId('beryl');
    state.selectedSiteId = target.id;
    state.ship.x = 1525;
    state.ship.y = 1145;
    state.ship.angle = 0.36;
    state.ship.vx = 145;
    state.ship.vy = 54;
    state.ship.fuel = 74;
    state.ship.hull = 92;
    state.ship.thrustLevel = 1;
    for (let i = 0; i < 28; i++) {
      state.ship.trail.push({
        x: state.ship.x - (28 - i) * 7.2,
        y: state.ship.y - (28 - i) * 2.5 + Math.sin(i * 0.22) * 11,
        speed: 155
      });
    }
    state.camera.x = 1480;
    state.camera.y = 1175;
    state.camera.zoom = 0.92;
  } else if (preset === 'scan') {
    for (const id of ['aethelgard', 'verdant', 'kestrel']) {
      recordDiscovery(state.log, byId(id), state.ship, true);
    }
    const cinder = byId('cinder');
    recordDiscovery(state.log, cinder, state.ship, false);
    state.selectedSiteId = cinder.id;
    state.ship.x = cinder.x - 115;
    state.ship.y = cinder.y + 66;
    state.ship.angle = Math.atan2(cinder.y - state.ship.y, cinder.x - state.ship.x);
    state.ship.fuel = 68;
    state.ship.hull = 88;
    state.ship.surveyBeam.active = true;
    state.ship.surveyBeam.site = cinder;
    state.ship.surveyBeam.progress = 0.6;
    state.ship.scanWave = {
      active: true,
      x: state.ship.x,
      y: state.ship.y,
      radius: 175,
      maxRadius: 420,
      alpha: 0.78
    };
    cinder.echoPulse = 0.78;
    state.camera.x = cinder.x - 110;
    state.camera.y = cinder.y + 15;
  } else if (preset === 'map') {
    for (const id of ['aethelgard', 'verdant', 'kestrel', 'cinder', 'sunken']) {
      recordDiscovery(state.log, byId(id), state.ship, true);
    }
    state.ship.x = 1940;
    state.ship.y = 1220;
    state.ship.angle = -0.35;
    state.ship.fuel = 66;
    state.ship.hull = 84;
    state.selectedSiteId = 'oakhaven';
    state.mapOverview = true;
    const ov = computeOverviewCamera(state.world, window.innerWidth, window.innerHeight);
    state.camera.x = ov.x;
    state.camera.y = ov.y;
    state.camera.zoom = ov.zoom;
  } else if (preset === 'complete') {
    for (const site of state.world.sites) {
      recordDiscovery(state.log, site, state.ship, true);
    }
    const chronos = byId('chronos');
    state.selectedSiteId = null;
    state.ship.x = chronos.x - 140;
    state.ship.y = chronos.y + 65;
    state.ship.angle = -0.25;
    state.ship.fuel = 64;
    state.ship.hull = 89;
    state.phase = 'won';
    state.camera.x = 2740;
    state.camera.y = 1100;
    state.camera.zoom = 0.84;
  }
}

applyShotPreset(shotPreset);

const hudRefs = createHud({
  onScan: performScan,
  onSurvey: performSurvey,
  onToggleMap: () => {
    if (state.phase === 'playing') state.mapOverview = !state.mapOverview;
  },
  onToggleAudio: () => {
    state.audioEnabled = !state.audioEnabled;
  },
  onRestart: restartGame
});

function resizeCanvas() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function screenToWorld(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const sx = clientX - rect.left - rect.width * 0.5;
  const sy = clientY - rect.top - rect.height * 0.5;
  return {
    x: state.camera.x + sx / state.camera.zoom,
    y: state.camera.y + sy / state.camera.zoom
  };
}

function findSiteAtWorld(wx, wy) {
  let hit = null;
  let best = Infinity;
  for (const site of state.world.sites) {
    const d = Math.hypot(site.x - wx, site.y - wy);
    const pad = state.mapOverview ? 48 : 22;
    if (d <= site.radius + pad && d < best) {
      hit = site;
      best = d;
    }
  }
  return hit;
}

canvas.addEventListener('mousemove', (e) => {
  state.mousePos = { x: e.clientX, y: e.clientY };
  const wp = screenToWorld(e.clientX, e.clientY);
  const hit = findSiteAtWorld(wp.x, wp.y);
  state.hoveredSiteId = hit ? hit.id : null;
});

canvas.addEventListener('mouseleave', () => {
  state.hoveredSiteId = null;
  state.mousePos = null;
});

canvas.addEventListener('click', (e) => {
  const wp = screenToWorld(e.clientX, e.clientY);
  const hit = findSiteAtWorld(wp.x, wp.y);
  if (hit) {
    state.selectedSiteId = hit.id;
    playSynthTone(640, 0.08, 'sine', 0.05);
  }
});

function handleKey(down, code) {
  if (code === 'KeyW' || code === 'ArrowUp') input.thrust = down;
  if (code === 'KeyS' || code === 'ArrowDown') input.retro = down;
  if (code === 'KeyA' || code === 'ArrowLeft') input.left = down;
  if (code === 'KeyD' || code === 'ArrowRight') input.right = down;
  if (code === 'ShiftLeft' || code === 'ShiftRight') input.boost = down;
  if (!down) return;

  if (code === 'KeyR') {
    restartGame();
  } else if (code === 'Tab') {
    selectNextUnchartedSite();
  } else if (code === 'Space' || code === 'KeyE') {
    performScan();
  } else if (code === 'KeyF') {
    performSurvey();
  } else if (code === 'KeyM' && state.phase === 'playing') {
    state.mapOverview = !state.mapOverview;
  }
}

window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' || e.code === 'Tab') e.preventDefault();
  handleKey(true, e.code);
});
window.addEventListener('keyup', (e) => handleKey(false, e.code));

function drawOffscreenTargetMarker(targetSite, vw, vh) {
  if (!targetSite || state.mapOverview) return;
  const sx = (targetSite.x - state.camera.x) * state.camera.zoom + vw * 0.5;
  const sy = (targetSite.y - state.camera.y) * state.camera.zoom + vh * 0.5;
  if (sx >= 50 && sx <= vw - 50 && sy >= 50 && sy <= vh - 50) return;

  const angle = Math.atan2(sy - vh * 0.5, sx - vw * 0.5);
  const pad = 64;
  const cx = Math.max(pad, Math.min(vw - pad, vw * 0.5 + Math.cos(angle) * (vw * 0.42)));
  const cy = Math.max(pad + 50, Math.min(vh - pad - 55, vh * 0.5 + Math.sin(angle) * (vh * 0.38)));

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.fillStyle = '#ffc857';
  ctx.beginPath();
  ctx.moveTo(14, 0);
  ctx.lineTo(-8, -8);
  ctx.lineTo(-4, 0);
  ctx.lineTo(-8, 8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

let lastTime = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  state.elapsed += dt;

  updateSolarStorms(state.world, dt, state.elapsed);
  updateDiscoveryToast(state.log, dt);

  if (shotPreset) {
    // Keep visual effects alive without drifting out of framing in deterministic captures
    if (shotPreset === 'cover') {
      state.ship.thrustLevel = 1;
      state.ship.vx = Math.cos(state.ship.angle) * 145;
      state.ship.vy = Math.sin(state.ship.angle) * 145;
    } else if (shotPreset === 'scan') {
      state.ship.scanWave.active = true;
      state.ship.scanWave.radius = 120 + ((state.elapsed * 165) % 240);
      state.ship.scanWave.alpha = 1 - state.ship.scanWave.radius / 380;
      state.world.sites.find((s) => s.id === 'cinder').echoPulse = 0.72;
      state.log.toast.timer = 3.5;
    }
  } else if (state.phase === 'playing') {
    updateShipPhysics(state.ship, input, state.world, dt, {
      onSiteScanned: () => {
        playSynthTone(880, 0.22, 'sine', 0.08, 1180);
      },
      onSiteSurveyed: (site) => {
        recordDiscovery(state.log, site, state.ship, false);
        playSynthTone(523, 0.14, 'triangle', 0.09, 784);
        if (state.log.sitesSurveyed >= state.world.sites.length) {
          state.phase = 'won';
        } else if (site.id === state.selectedSiteId) {
          selectNextUnchartedSite();
        }
      }
    });

    if (state.ship.hull <= 0) {
      state.phase = 'lost';
      state.lossReason = 'hull';
    } else if (state.ship.strandedTimer > 2.4) {
      state.phase = 'lost';
      state.lossReason = 'fuel';
    }
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (!shotPreset) {
    const ov = computeOverviewCamera(state.world, vw, vh);
    const targetZoom = state.mapOverview ? ov.zoom : 1;
    const targetX = state.mapOverview ? ov.x : state.ship.x;
    const targetY = state.mapOverview ? ov.y : state.ship.y;

    state.camera.x += (targetX - state.camera.x) * Math.min(1, dt * 8);
    state.camera.y += (targetY - state.camera.y) * Math.min(1, dt * 8);
    state.camera.zoom += (targetZoom - state.camera.zoom) * Math.min(1, dt * 8);
  }

  drawSpaceBackground(ctx, state.camera, state.world, state.elapsed, { width: vw, height: vh });

  ctx.save();
  ctx.translate(vw * 0.5, vh * 0.5);
  ctx.scale(state.camera.zoom, state.camera.zoom);
  ctx.translate(-state.camera.x, -state.camera.y);

  drawSectorGrid(ctx, state.world, state.mapOverview);
  const selectedSite = state.world.sites.find((s) => s.id === state.selectedSiteId) || null;
  drawRouteGuidance(ctx, state.world, state.ship, selectedSite, state.mapOverview);
  drawStarsAndCorona(ctx, state.world, state.ship, state.elapsed, state.mapOverview);
  drawSolarStorms(ctx, state.world, state.elapsed, state.ship.stormTelemetry, state.mapOverview);
  drawPlanets(ctx, state.world, state.ship, state.selectedSiteId, state.hoveredSiteId, state.elapsed, state.mapOverview);
  drawShip(ctx, state.ship, state.elapsed);
  ctx.restore();

  drawOffscreenTargetMarker(selectedSite, vw, vh);
  updateHud(hudRefs, state);

  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
