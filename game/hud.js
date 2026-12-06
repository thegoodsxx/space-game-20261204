import { estimateFuelCost } from './world.js';
import { findSurveyCandidate } from './ship.js';
import { computeSurveyScore, renderDiscoveryLog } from './log.js';

export function createHud(callbacks) {
  const refs = {
    fuelValue: document.getElementById('fuel-value'),
    fuelBar: document.getElementById('fuel-bar'),
    hullValue: document.getElementById('hull-value'),
    hullBar: document.getElementById('hull-bar'),
    coresValue: document.getElementById('cores-value'),
    sitesValue: document.getElementById('sites-value'),
    upgradesRow: document.getElementById('upgrades-row'),
    statusAlert: document.getElementById('status-alert'),
    scoreBadge: document.getElementById('score-badge'),
    logList: document.getElementById('log-list'),
    toast: {
      root: document.getElementById('discovery-toast'),
      title: document.getElementById('toast-title'),
      body: document.getElementById('toast-body'),
      reward: document.getElementById('toast-reward')
    },
    minimapCanvas: document.getElementById('minimap-canvas'),
    minimapCtx: document.getElementById('minimap-canvas').getContext('2d'),
    speedValue: document.getElementById('speed-value'),
    targetName: document.getElementById('target-name'),
    targetMeta: document.getElementById('target-meta'),
    btnScan: document.getElementById('btn-scan'),
    btnSurvey: document.getElementById('btn-survey'),
    btnMap: document.getElementById('btn-map'),
    btnAudio: document.getElementById('btn-audio'),
    tooltip: document.getElementById('planet-tooltip'),
    endOverlay: document.getElementById('end-overlay'),
    endCard: document.querySelector('.end-card'),
    endKicker: document.getElementById('end-kicker'),
    endTitle: document.getElementById('end-title'),
    endSubtitle: document.getElementById('end-subtitle'),
    endMetrics: document.getElementById('end-metrics'),
    endHighlights: document.getElementById('end-highlights'),
    btnRestart: document.getElementById('btn-restart')
  };

  refs.btnScan.addEventListener('click', () => callbacks.onScan());
  refs.btnSurvey.addEventListener('click', () => callbacks.onSurvey());
  refs.btnMap.addEventListener('click', () => callbacks.onToggleMap());
  refs.btnAudio.addEventListener('click', () => callbacks.onToggleAudio());
  refs.btnRestart.addEventListener('click', () => callbacks.onRestart());

  return refs;
}

function drawMinimap(refs, state) {
  const { minimapCanvas: canvas, minimapCtx: ctx } = refs;
  const { world, ship, selectedSiteId } = state;
  const w = canvas.width;
  const h = canvas.height;
  const sx = w / world.width;
  const sy = h / world.height;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#030814';
  ctx.fillRect(0, 0, w, h);

  // Subtle grid
  ctx.strokeStyle = 'rgba(75, 228, 255, 0.1)';
  ctx.lineWidth = 1;
  ctx.strokeRect(0.5, 0.5, w - 1, h - 1);

  // Solar storms
  for (const storm of world.storms) {
    ctx.fillStyle = 'rgba(255, 92, 108, 0.25)';
    ctx.strokeStyle = 'rgba(255, 92, 108, 0.72)';
    ctx.beginPath();
    ctx.arc(storm.x * sx, storm.y * sy, Math.max(4, storm.radius * sx), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Stars
  for (const star of world.stars) {
    ctx.fillStyle = star.midColor;
    ctx.beginPath();
    ctx.arc(star.x * sx, star.y * sy, 3.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Target guide line
  const target = world.sites.find((s) => s.id === selectedSiteId);
  if (target) {
    ctx.strokeStyle = 'rgba(255, 200, 87, 0.6)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(ship.x * sx, ship.y * sy);
    ctx.lineTo(target.x * sx, target.y * sy);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Sites
  for (const site of world.sites) {
    ctx.fillStyle = site.surveyed ? '#4ade80' : site.scanned ? '#4be4ff' : '#ffc857';
    ctx.beginPath();
    ctx.arc(site.x * sx, site.y * sy, site.id === selectedSiteId ? 3.5 : 2.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Ship blip
  ctx.save();
  ctx.translate(ship.x * sx, ship.y * sy);
  ctx.rotate(ship.angle);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(5.5, 0);
  ctx.lineTo(-3.5, -3);
  ctx.lineTo(-3.5, 3);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function updateHud(refs, state) {
  const { ship, world, log, selectedSiteId, hoveredSiteId, mousePos, mapOverview, audioEnabled, phase, lossReason } = state;

  const fuelPct = Math.round(ship.fuel);
  const hullPct = Math.round(ship.hull);
  refs.fuelValue.textContent = `${fuelPct}%`;
  refs.fuelBar.style.width = `${Math.max(0, Math.min(100, ship.fuel))}%`;
  refs.fuelBar.classList.toggle('low', fuelPct <= 24);

  refs.hullValue.textContent = `${hullPct}%`;
  refs.hullBar.style.width = `${Math.max(0, Math.min(100, ship.hull))}%`;
  refs.hullBar.classList.toggle('low', hullPct <= 30);

  refs.coresValue.textContent = String(log.totalCores);
  refs.sitesValue.textContent = `${log.sitesSurveyed} / ${world.sites.length}`;

  const score = computeSurveyScore(log, ship, world.sites.length);
  refs.scoreBadge.textContent = `SCORE ${score}`;

  refs.upgradesRow.innerHTML = log.upgrades
    .map((label) => `<span class="upgrade-chip">${label}</span>`)
    .join('');

  if (ship.inStorm) {
    refs.statusAlert.className = 'status-alert storm';
    refs.statusAlert.textContent = '⚡ SOLAR STORM — HULL DAMAGE';
  } else if (ship.scooping) {
    refs.statusAlert.className = 'status-alert scoop';
    refs.statusAlert.textContent = '☀ SCOOPING SOLAR HYDROGEN';
  } else if (fuelPct <= 22) {
    refs.statusAlert.className = 'status-alert warn';
    refs.statusAlert.textContent = '⚠ LOW FUEL — SCOOP STAR OR DEPOT';
  } else {
    refs.statusAlert.className = 'status-alert hidden';
  }

  renderDiscoveryLog(log, refs.logList, refs.toast);
  drawMinimap(refs, state);

  const speed = Math.round(Math.hypot(ship.vx, ship.vy));
  refs.speedValue.textContent = `${speed} m/s`;

  const target = world.sites.find((s) => s.id === selectedSiteId) || null;
  if (target) {
    const dist = Math.hypot(target.x - ship.x, target.y - ship.y);
    const au = Math.max(1, Math.round(dist * 0.4));
    const estFuel = estimateFuelCost(dist, ship);
    const status = target.surveyed ? 'LOGGED' : target.scanned ? 'SCANNED' : 'UNCHARTED';
    refs.targetName.textContent = `${target.name} (${target.kind})`;
    refs.targetMeta.textContent = `${au} AU • EST FUEL ${estFuel}% • ${status}`;
  } else {
    refs.targetName.textContent = 'All Sector Targets Cleared';
    refs.targetMeta.textContent = 'Sector exploration complete';
  }

  const candidate = findSurveyCandidate(ship, world);
  refs.btnSurvey.disabled = !(candidate && !candidate.surveyed);
  refs.btnMap.classList.toggle('active', mapOverview);
  refs.btnAudio.textContent = audioEnabled ? 'SFX ON' : 'SFX OFF';

  const hovered = hoveredSiteId ? world.sites.find((s) => s.id === hoveredSiteId) : null;
  if (hovered && mousePos && phase === 'playing') {
    const dist = Math.hypot(hovered.x - ship.x, hovered.y - ship.y);
    const estFuel = estimateFuelCost(dist, ship);
    refs.tooltip.classList.remove('hidden');
    refs.tooltip.style.left = `${Math.min(window.innerWidth - 220, mousePos.x + 16)}px`;
    refs.tooltip.style.top = `${Math.max(12, mousePos.y - 16)}px`;
    refs.tooltip.innerHTML = `
      <strong>${hovered.name}</strong><br>
      ${hovered.kind} &bull; ~${estFuel}% fuel<br>
      Reward: +${hovered.cores} Cores${hovered.upgrade ? ` • ${hovered.upgrade.label}` : ''}
    `;
  } else {
    refs.tooltip.classList.add('hidden');
  }

  if (phase === 'won' || phase === 'lost') {
    refs.endOverlay.classList.remove('hidden');
    refs.endCard.classList.toggle('lost', phase === 'lost');
    if (phase === 'won') {
      refs.endKicker.textContent = 'SECTOR SURVEY COMPLETE';
      refs.endTitle.textContent = 'SURVEY COMPLETE';
      refs.endSubtitle.textContent = 'Every anomaly and frontier world in Sector 01 has been charted and logged.';
    } else {
      refs.endKicker.textContent = 'EMERGENCY RESCUE SIGNAL';
      refs.endTitle.textContent = lossReason === 'hull' ? 'HULL BREACHED' : 'ADRIFT IN THE VOID';
      refs.endSubtitle.textContent =
        lossReason === 'hull'
          ? 'Solar storm shear collapsed the hull before reaching a repair depot.'
          : 'Fuel reserves ran dry outside solar scoop range. Rescue tug dispatched.';
    }

    refs.endMetrics.innerHTML = `
      <div class="metric-box"><span class="metric-label">DATA CORES</span><span class="metric-val">${log.totalCores}</span></div>
      <div class="metric-box"><span class="metric-label">SITES LOGGED</span><span class="metric-val">${log.sitesSurveyed}/${world.sites.length}</span></div>
      <div class="metric-box"><span class="metric-label">FUEL / HULL</span><span class="metric-val">${fuelPct}%/${hullPct}%</span></div>
      <div class="metric-box"><span class="metric-label">FINAL SCORE</span><span class="metric-val">${score}</span></div>
    `;

    const highlights = log.entries.slice(0, 3).map((e) => `• <strong>${e.name}</strong>: ${e.finding}`).join('<br>');
    refs.endHighlights.innerHTML = highlights || 'No sites surveyed before distress call.';
  } else {
    refs.endOverlay.classList.add('hidden');
  }
}
