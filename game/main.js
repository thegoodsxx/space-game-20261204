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

const canvas = document.getElementById('space-canvas');
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed')) || 1;

const state = {
  world: generateSector(seed),
  ship: null,
  selectedSiteId: 'verdant',
  hoveredSiteId: null,
  mapOverview: false,
  elapsed: 0,
  camera: { x: 1180, y: 1410, zoom: 1 }
};

state.ship = createShip(state.world.startX, state.world.startY);

const input = {
  thrust: false,
  retro: false,
  left: false,
  right: false,
  boost: false
};

function resizeCanvas() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function handleKey(down, code) {
  if (code === 'KeyW' || code === 'ArrowUp') input.thrust = down;
  if (code === 'KeyS' || code === 'ArrowDown') input.retro = down;
  if (code === 'KeyA' || code === 'ArrowLeft') input.left = down;
  if (code === 'KeyD' || code === 'ArrowRight') input.right = down;
  if (code === 'ShiftLeft' || code === 'ShiftRight') input.boost = down;
  if (!down) return;

  if (code === 'Space' || code === 'KeyE') {
    triggerScanPulse(state.ship);
  } else if (code === 'KeyF') {
    const candidate = findSurveyCandidate(state.ship, state.world);
    if (candidate && !candidate.surveyed) {
      state.ship.surveyBeam.active = true;
      state.ship.surveyBeam.site = candidate;
      state.ship.surveyBeam.progress = 0;
    }
  } else if (code === 'KeyM') {
    state.mapOverview = !state.mapOverview;
  }
}

window.addEventListener('keydown', (e) => {
  if (e.code === 'Space') e.preventDefault();
  handleKey(true, e.code);
});
window.addEventListener('keyup', (e) => handleKey(false, e.code));

let lastTime = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  state.elapsed += dt;

  updateSolarStorms(state.world, dt, state.elapsed);
  updateShipPhysics(state.ship, input, state.world, dt, {});

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const targetZoom = state.mapOverview
    ? Math.min((vw - 90) / state.world.width, (vh - 90) / state.world.height)
    : 1;
  const targetX = state.mapOverview ? state.world.width * 0.5 : state.ship.x;
  const targetY = state.mapOverview ? state.world.height * 0.5 : state.ship.y;

  state.camera.x += (targetX - state.camera.x) * Math.min(1, dt * 8);
  state.camera.y += (targetY - state.camera.y) * Math.min(1, dt * 8);
  state.camera.zoom += (targetZoom - state.camera.zoom) * Math.min(1, dt * 8);

  drawSpaceBackground(ctx, state.camera, state.world, state.elapsed, { width: vw, height: vh });

  ctx.save();
  ctx.translate(vw * 0.5, vh * 0.5);
  ctx.scale(state.camera.zoom, state.camera.zoom);
  ctx.translate(-state.camera.x, -state.camera.y);

  drawSectorGrid(ctx, state.world, state.mapOverview);
  const selectedSite = state.world.sites.find((s) => s.id === state.selectedSiteId) || null;
  drawRouteGuidance(ctx, state.world, state.ship, selectedSite, state.mapOverview);
  drawStarsAndCorona(ctx, state.world, state.ship, state.elapsed);
  drawSolarStorms(ctx, state.world, state.elapsed, state.ship.stormTelemetry);
  drawPlanets(ctx, state.world, state.ship, state.selectedSiteId, state.hoveredSiteId, state.elapsed, state.mapOverview);
  drawShip(ctx, state.ship, state.elapsed);
  ctx.restore();

  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
