export const WORLD_WIDTH = 3400;
export const WORLD_HEIGHT = 2400;

const SITE_BLUEPRINTS = [
  {
    id: 'aethelgard',
    name: 'Aethelgard Depot',
    kind: 'Fuel Relay',
    visual: 'depot',
    tier: 'inner',
    radius: 34,
    anchor: [960, 1280],
    jitter: 70,
    cores: 1,
    fuelGain: 45,
    hullGain: 25,
    upgrade: null,
    primary: '#38bdf8',
    secondary: '#1e3a5f',
    finding: 'Automated hydrogen tanks still pressurized; reserves transferred.'
  },
  {
    id: 'verdant',
    name: 'Verdant Ring',
    kind: 'Ringed Bio-World',
    visual: 'ringed',
    tier: 'inner',
    radius: 40,
    anchor: [1340, 860],
    jitter: 80,
    cores: 2,
    fuelGain: 12,
    hullGain: 0,
    upgrade: null,
    primary: '#2dd4bf',
    secondary: '#0f766e',
    ringColor: 'rgba(134, 239, 172, 0.72)',
    finding: 'Chlorophyll cloud bands harbor buoyant filter-feeders.'
  },
  {
    id: 'kestrel',
    name: 'Kestrel Spire',
    kind: 'Signal Monolith',
    visual: 'relic',
    tier: 'inner',
    radius: 33,
    anchor: [1480, 1540],
    jitter: 85,
    cores: 2,
    fuelGain: 0,
    hullGain: 0,
    upgrade: { key: 'dish', label: 'DISH +40%' },
    primary: '#fbbf24',
    secondary: '#78350f',
    finding: 'Pulsar calibration array widens ship scan dish by 40%.'
  },
  {
    id: 'cinder',
    name: 'Cinder Atoll',
    kind: 'Volcanic Caldera',
    visual: 'volcanic',
    tier: 'mid',
    radius: 38,
    anchor: [640, 820],
    jitter: 90,
    cores: 2,
    fuelGain: 0,
    hullGain: 0,
    upgrade: { key: 'nozzle', label: 'BURN -22%' },
    primary: '#fb7185',
    secondary: '#4c0519',
    finding: 'Superheated silicate nozzles tuned thrusters for 22% less burn.'
  },
  {
    id: 'sunken',
    name: 'Sunken Observatory',
    kind: 'Derelict Array',
    visual: 'station',
    tier: 'mid',
    radius: 32,
    anchor: [1840, 620],
    jitter: 90,
    cores: 3,
    fuelGain: 0,
    hullGain: 0,
    upgrade: { key: 'telemetry', label: 'STORM HUD' },
    primary: '#a78bfa',
    secondary: '#312e81',
    finding: 'Storm telemetry recovered: hazard vectors & +1 Core per site.'
  },
  {
    id: 'nautilus',
    name: 'Nautilus Drift',
    kind: 'Cryo-Ocean Moon',
    visual: 'ice',
    tier: 'mid',
    radius: 36,
    anchor: [940, 1780],
    jitter: 90,
    cores: 2,
    fuelGain: 0,
    hullGain: 25,
    upgrade: null,
    primary: '#93c5fd',
    secondary: '#1d4ed8',
    finding: 'Sub-glacial thermal vents yielded cryo-gel hull sealants.'
  },
  {
    id: 'beryl',
    name: 'Beryl Archipelago',
    kind: 'Storm Gas Giant',
    visual: 'gas',
    tier: 'mid',
    radius: 46,
    anchor: [1980, 1340],
    jitter: 95,
    cores: 3,
    fuelGain: 15,
    hullGain: 0,
    upgrade: null,
    primary: '#34d399',
    secondary: '#064e3b',
    finding: 'Floating pumice reefs harvested helium-3 trace pockets.'
  },
  {
    id: 'oakhaven',
    name: 'Oakhaven Outpost',
    kind: 'Deep Fuel Depot',
    visual: 'depot',
    tier: 'mid',
    radius: 34,
    anchor: [2240, 1020],
    jitter: 80,
    cores: 1,
    fuelGain: 50,
    hullGain: 30,
    upgrade: null,
    primary: '#60a5fa',
    secondary: '#172554',
    finding: 'Frontier supply cache restored fuel cells and armor plating.'
  },
  {
    id: 'palisade',
    name: 'Palisade Crag',
    kind: 'Magnetar Shard',
    visual: 'crystal',
    tier: 'outer',
    radius: 35,
    anchor: [2320, 440],
    jitter: 85,
    cores: 3,
    fuelGain: 0,
    hullGain: 0,
    upgrade: { key: 'scoop', label: 'SCOOP x2' },
    primary: '#e879f9',
    secondary: '#581c87',
    finding: 'Refractive quartz shielding doubles solar corona scoop rate.'
  },
  {
    id: 'saffron',
    name: 'Saffron Dunes',
    kind: 'Glassed Desert',
    visual: 'desert',
    tier: 'outer',
    radius: 39,
    anchor: [1980, 1920],
    jitter: 95,
    cores: 3,
    fuelGain: 18,
    hullGain: 0,
    upgrade: null,
    primary: '#f59e0b',
    secondary: '#7c2d12',
    finding: 'Vitrified impact basin preserved intact probe fuel canisters.'
  },
  {
    id: 'thalassa',
    name: 'Thalassa Deep',
    kind: 'Abyssal World',
    visual: 'ocean',
    tier: 'outer',
    radius: 42,
    anchor: [2860, 480],
    jitter: 85,
    cores: 4,
    fuelGain: 0,
    hullGain: 25,
    upgrade: null,
    primary: '#0ea5e9',
    secondary: '#0c4a6e',
    finding: 'Deep trench acoustic array transmitted four intact data cores.'
  },
  {
    id: 'ashen',
    name: 'Ashen Vault',
    kind: 'Cryo-Archive',
    visual: 'vault',
    tier: 'outer',
    radius: 36,
    anchor: [2920, 1780],
    jitter: 85,
    cores: 4,
    fuelGain: 25,
    hullGain: 0,
    upgrade: null,
    primary: '#94a3b8',
    secondary: '#1e293b',
    finding: 'Sealed basalt bunker opened pre-exodus charts & reserve fuel.'
  },
  {
    id: 'mirage',
    name: 'Mirage Atoll',
    kind: 'Ion Prism Cloud',
    visual: 'nebula',
    tier: 'outer',
    radius: 38,
    anchor: [480, 1860],
    jitter: 90,
    cores: 4,
    fuelGain: 15,
    hullGain: 15,
    upgrade: null,
    primary: '#f472b6',
    secondary: '#831843',
    finding: 'Refracted nebula dust encodes ancient starlane ephemeris.'
  },
  {
    id: 'chronos',
    name: 'Chronos Cradle',
    kind: 'Singularity Halo',
    visual: 'halo',
    tier: 'rim',
    radius: 44,
    anchor: [3060, 1140],
    jitter: 70,
    cores: 5,
    fuelGain: 0,
    hullGain: 0,
    upgrade: null,
    primary: '#fde047',
    secondary: '#451a03',
    ringColor: 'rgba(250, 204, 21, 0.85)',
    finding: 'Stabilized accretion halo surrendered five prime archive cores.'
  }
];

export function createRng(seed = 1) {
  let s = (Math.floor(seed) || 1) >>> 0;
  return function nextRandom() {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createStarfield(rng) {
  const stars = [];
  const palette = ['#ffffff', '#cfe8ff', '#ffe9b8', '#a5f3fc', '#ffd1dc'];
  for (let i = 0; i < 420; i++) {
    const depth = i < 190 ? 0.25 : i < 340 ? 0.52 : 0.85;
    stars.push({
      x: rng() * WORLD_WIDTH,
      y: rng() * WORLD_HEIGHT,
      size: depth < 0.3 ? 1.1 : depth < 0.6 ? 1.7 : 2.4 + rng() * 1.1,
      depth,
      alpha: 0.35 + rng() * 0.65,
      twinkleSpeed: 1.2 + rng() * 2.5,
      phase: rng() * Math.PI * 2,
      color: palette[Math.floor(rng() * palette.length)]
    });
  }
  return stars;
}

function createNebulae(rng) {
  const tints = [
    [56, 189, 248],
    [139, 92, 246],
    [244, 114, 182],
    [20, 184, 166],
    [251, 146, 60]
  ];
  const clouds = [];
  for (let i = 0; i < 11; i++) {
    const rgb = tints[i % tints.length];
    clouds.push({
      x: 260 + rng() * (WORLD_WIDTH - 520),
      y: 240 + rng() * (WORLD_HEIGHT - 480),
      radius: 340 + rng() * 340,
      rgb,
      alpha: 0.08 + rng() * 0.07
    });
  }
  return clouds;
}

function createSolarStars() {
  return [
    {
      id: 'helios',
      name: 'Helios Prime',
      x: 1180,
      y: 1160,
      radius: 62,
      coronaRadius: 235,
      coreColor: '#fffbeb',
      midColor: '#fbbf24',
      glowColor: 'rgba(251, 191, 36, 0.32)'
    },
    {
      id: 'vespera',
      name: 'Vespera Giant',
      x: 2560,
      y: 920,
      radius: 70,
      coronaRadius: 265,
      coreColor: '#ecfeff',
      midColor: '#38bdf8',
      glowColor: 'rgba(56, 189, 248, 0.34)'
    }
  ];
}

function createSolarStorms(rng) {
  return [
    {
      id: 'storm-alpha',
      name: 'Squall Alpha',
      baseX: 1680,
      baseY: 1020,
      orbitX: 210,
      orbitY: 260,
      speed: 0.24,
      phase: rng() * Math.PI * 2,
      x: 1680,
      y: 1020,
      vx: 0,
      vy: 0,
      radius: 175
    },
    {
      id: 'storm-beta',
      name: 'Ion Front Beta',
      baseX: 2520,
      baseY: 1460,
      orbitX: 240,
      orbitY: 190,
      speed: 0.2,
      phase: 2.1 + rng() * 2,
      x: 2520,
      y: 1460,
      vx: 0,
      vy: 0,
      radius: 195
    },
    {
      id: 'storm-gamma',
      name: 'Corona Shear',
      baseX: 840,
      baseY: 1460,
      orbitX: 170,
      orbitY: 210,
      speed: 0.22,
      phase: 4.2 + rng() * 2,
      x: 840,
      y: 1460,
      vx: 0,
      vy: 0,
      radius: 160
    }
  ];
}

export function generateSector(seed = 1) {
  const rng = createRng(seed);
  const stars = createSolarStars();
  const sites = SITE_BLUEPRINTS.map((bp) => {
    const angle = rng() * Math.PI * 2;
    const dist = rng() * bp.jitter;
    let x = Math.max(170, Math.min(WORLD_WIDTH - 170, bp.anchor[0] + Math.cos(angle) * dist));
    let y = Math.max(170, Math.min(WORLD_HEIGHT - 170, bp.anchor[1] + Math.sin(angle) * dist));

    for (const s of stars) {
      const dx = x - s.x;
      const dy = y - s.y;
      const d = Math.hypot(dx, dy);
      const minGap = s.coronaRadius + bp.radius + 45;
      if (d < minGap && d > 0.01) {
        x = s.x + (dx / d) * minGap;
        y = s.y + (dy / d) * minGap;
      }
    }

    return {
      ...bp,
      x,
      y,
      patternSeed: Math.floor(rng() * 10000),
      ringTilt: (rng() - 0.5) * 0.65,
      scanned: false,
      surveyed: false,
      echoPulse: 0
    };
  });

  const storms = createSolarStorms(rng);
  updateSolarStorms({ storms }, 0, 0);

  return {
    seed,
    width: WORLD_WIDTH,
    height: WORLD_HEIGHT,
    startX: 1180,
    startY: 1410,
    stars,
    sites,
    storms,
    starfield: createStarfield(rng),
    nebulae: createNebulae(rng)
  };
}

export function updateSolarStorms(world, dt, elapsed = 0) {
  for (const storm of world.storms) {
    const t = elapsed * storm.speed + storm.phase;
    const nextX = storm.baseX + Math.cos(t) * storm.orbitX;
    const nextY = storm.baseY + Math.sin(t * 1.3) * storm.orbitY;
    storm.vx = -Math.sin(t) * storm.orbitX * storm.speed;
    storm.vy = Math.cos(t * 1.3) * storm.orbitY * storm.speed * 1.3;
    storm.x = nextX;
    storm.y = nextY;
  }
}

export function estimateFuelCost(distance, ship) {
  const burn = ship ? ship.burnRateMult : 1;
  return Math.max(2, Math.round((distance / 32) * burn));
}

export function drawSpaceBackground(ctx, camera, world, time, viewport) {
  const grad = ctx.createLinearGradient(0, 0, viewport.width, viewport.height);
  grad.addColorStop(0, '#040814');
  grad.addColorStop(0.55, '#071126');
  grad.addColorStop(1, '#090b1d');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, viewport.width, viewport.height);

  for (const cloud of world.nebulae) {
    const sx = (cloud.x - camera.x) * camera.zoom + viewport.width * 0.5;
    const sy = (cloud.y - camera.y) * camera.zoom + viewport.height * 0.5;
    const sr = cloud.radius * camera.zoom;
    if (sx + sr < 0 || sx - sr > viewport.width || sy + sr < 0 || sy - sr > viewport.height) continue;
    const [r, g, b] = cloud.rgb;
    const ng = ctx.createRadialGradient(sx, sy, sr * 0.08, sx, sy, sr);
    ng.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${cloud.alpha * 1.5})`);
    ng.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${cloud.alpha * 0.6})`);
    ng.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = ng;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const star of world.starfield) {
    const px = ((star.x - camera.x * star.depth) * Math.max(0.45, camera.zoom) + viewport.width * 0.5) % viewport.width;
    const py = ((star.y - camera.y * star.depth) * Math.max(0.45, camera.zoom) + viewport.height * 0.5) % viewport.height;
    const sx = px < 0 ? px + viewport.width : px;
    const sy = py < 0 ? py + viewport.height : py;
    const twinkle = 0.7 + 0.3 * Math.sin(time * star.twinkleSpeed + star.phase);
    ctx.globalAlpha = star.alpha * twinkle;
    ctx.fillStyle = star.color;
    ctx.beginPath();
    ctx.arc(sx, sy, star.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function drawSectorGrid(ctx, world, isOverview) {
  ctx.save();
  ctx.strokeStyle = isOverview ? 'rgba(75, 228, 255, 0.12)' : 'rgba(75, 228, 255, 0.055)';
  ctx.lineWidth = isOverview ? 2 : 1;
  const step = 400;
  for (let x = 0; x <= world.width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, world.height);
    ctx.stroke();
  }
  for (let y = 0; y <= world.height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(world.width, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255, 200, 87, 0.36)';
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, world.width - 40, world.height - 40);
  ctx.restore();
}

export function drawStarsAndCorona(ctx, world, ship, time, isOverview = false) {
  for (const star of world.stars) {
    const pulse = 1 + 0.04 * Math.sin(time * 2.4 + star.x);
    const outerR = star.coronaRadius * pulse;

    const halo = ctx.createRadialGradient(star.x, star.y, star.radius * 0.4, star.x, star.y, outerR * 1.18);
    halo.addColorStop(0, star.coreColor);
    halo.addColorStop(0.32, star.midColor);
    halo.addColorStop(0.65, star.glowColor);
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(star.x, star.y, outerR * 1.18, 0, Math.PI * 2);
    ctx.fill();

    // Subtle rotating solar flare rays
    ctx.save();
    ctx.translate(star.x, star.y);
    ctx.rotate(time * 0.12);
    ctx.strokeStyle = star.glowColor;
    ctx.lineWidth = 4;
    for (let r = 0; r < 6; r++) {
      const a = (r * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * star.radius * 0.9, Math.sin(a) * star.radius * 0.9);
      ctx.lineTo(Math.cos(a) * star.radius * 1.6, Math.sin(a) * star.radius * 1.6);
      ctx.stroke();
    }
    ctx.restore();

    // Dashed fuel scoop perimeter
    ctx.save();
    ctx.setLineDash([12, 10]);
    const distToShip = ship ? Math.hypot(ship.x - star.x, ship.y - star.y) : 9999;
    const scoopingThis = distToShip <= star.coronaRadius;
    ctx.strokeStyle = scoopingThis ? 'rgba(75, 228, 255, 0.95)' : 'rgba(255, 215, 110, 0.48)';
    ctx.lineWidth = scoopingThis ? 4 : isOverview ? 4.5 : 2.2;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.coronaRadius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Star body
    ctx.fillStyle = star.coreColor;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();

    const fontScale = isOverview ? 2.1 : 1;
    ctx.fillStyle = 'rgba(255, 244, 196, 0.95)';
    ctx.font = `800 ${Math.round(13 * fontScale)}px ui-monospace, monospace`;
    ctx.textAlign = 'center';
    const starLabel = isOverview ? `★ ${star.name.toUpperCase()}` : `${star.name.toUpperCase()} • SCOOP ZONE`;
    ctx.fillText(starLabel, star.x, star.y + star.radius + (isOverview ? 18 * fontScale : 26));
  }
}

export function drawSolarStorms(ctx, world, time, telemetryUnlocked, isOverview = false) {
  for (const storm of world.storms) {
    ctx.save();
    const g = ctx.createRadialGradient(storm.x, storm.y, storm.radius * 0.12, storm.x, storm.y, storm.radius);
    g.addColorStop(0, 'rgba(255, 76, 98, 0.4)');
    g.addColorStop(0.55, 'rgba(249, 115, 22, 0.25)');
    g.addColorStop(1, 'rgba(249, 115, 22, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(storm.x, storm.y, storm.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 104, 120, 0.78)';
    ctx.lineWidth = isOverview ? 5 : 2.8;
    ctx.setLineDash([14, 9]);
    ctx.beginPath();
    ctx.arc(storm.x, storm.y, storm.radius, time * 0.4, time * 0.4 + Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Swirling lightning arcs inside storm
    for (let k = 0; k < 4; k++) {
      const a0 = time * 1.4 + k * (Math.PI * 0.5) + storm.phase;
      const r0 = storm.radius * (0.38 + 0.14 * Math.sin(time * 3 + k));
      ctx.strokeStyle = 'rgba(255, 204, 122, 0.82)';
      ctx.lineWidth = isOverview ? 4 : 2.2;
      ctx.beginPath();
      ctx.arc(storm.x, storm.y, r0, a0, a0 + 0.9);
      ctx.stroke();
    }

    if (telemetryUnlocked) {
      const speed = Math.hypot(storm.vx, storm.vy) || 1;
      const nx = storm.vx / speed;
      const ny = storm.vy / speed;
      const ax = storm.x + nx * (storm.radius + (isOverview ? 75 : 48));
      const ay = storm.y + ny * (storm.radius + (isOverview ? 75 : 48));
      ctx.strokeStyle = '#ff8593';
      ctx.lineWidth = isOverview ? 6 : 3;
      ctx.beginPath();
      ctx.moveTo(storm.x + nx * storm.radius * 0.55, storm.y + ny * storm.radius * 0.55);
      ctx.lineTo(ax, ay);
      ctx.stroke();

      ctx.save();
      ctx.fillStyle = '#ff8593';
      ctx.translate(ax, ay);
      ctx.rotate(Math.atan2(ny, nx));
      ctx.beginPath();
      ctx.moveTo(12, 0);
      ctx.lineTo(-8, -7);
      ctx.lineTo(-8, 7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    const fontScale = isOverview ? 2.4 : 1;
    ctx.fillStyle = '#ffc2ca';
    ctx.font = `800 ${Math.round(13 * fontScale)}px ui-monospace, monospace`;
    ctx.textAlign = 'center';
    ctx.fillText('⚡ SOLAR STORM', storm.x, storm.y - storm.radius - 12 * fontScale);
    ctx.restore();
  }
}

function drawPlanetSurface(ctx, site, time, drawScale = 1) {
  const { x, y, primary, secondary, visual } = site;
  const radius = site.radius * drawScale;

  // Atmospheric glow
  const atmo = ctx.createRadialGradient(x, y, radius * 0.7, x, y, radius * 1.65);
  atmo.addColorStop(0, `${primary}66`);
  atmo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = atmo;
  ctx.beginPath();
  ctx.arc(x, y, radius * 1.65, 0, Math.PI * 2);
  ctx.fill();

  if (visual === 'ringed' || visual === 'halo') {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(site.ringTilt);
    ctx.strokeStyle = site.ringColor || 'rgba(255, 255, 255, 0.6)';
    ctx.lineWidth = (visual === 'halo' ? 6 : 7) * drawScale;
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * 1.9, radius * 0.52, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  if (visual === 'depot') {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(time * 0.12 + site.patternSeed);
    ctx.fillStyle = '#1e3a8a';
    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 2 * drawScale;
    ctx.fillRect(-radius * 1.65, -8 * drawScale, radius * 3.3, 16 * drawScale);
    ctx.strokeRect(-radius * 1.65, -8 * drawScale, radius * 3.3, 16 * drawScale);
    ctx.restore();
  }

  // Main sphere body
  const sphere = ctx.createRadialGradient(x - radius * 0.35, y - radius * 0.35, radius * 0.15, x, y, radius);
  sphere.addColorStop(0, primary);
  sphere.addColorStop(0.75, secondary);
  sphere.addColorStop(1, '#040914');
  ctx.fillStyle = sphere;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.clip();

  if (visual === 'gas' || visual === 'ringed' || visual === 'ocean') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    for (let b = -2; b <= 2; b++) {
      ctx.fillRect(x - radius, y + b * (radius * 0.34), radius * 2, radius * 0.15);
    }
  } else if (visual === 'volcanic') {
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2.6 * drawScale;
    ctx.beginPath();
    ctx.moveTo(x - radius * 0.62, y - radius * 0.2);
    ctx.lineTo(x - radius * 0.1, y + radius * 0.18);
    ctx.lineTo(x + radius * 0.52, y - radius * 0.28);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 130, 60, 0.35)';
    ctx.beginPath();
    ctx.arc(x + radius * 0.22, y + radius * 0.26, radius * 0.22, 0, Math.PI * 2);
    ctx.fill();
  } else if (visual === 'desert' || visual === 'ice') {
    ctx.fillStyle = visual === 'ice' ? 'rgba(255, 255, 255, 0.24)' : 'rgba(69, 26, 3, 0.35)';
    ctx.beginPath();
    ctx.arc(x - radius * 0.28, y - radius * 0.14, radius * 0.22, 0, Math.PI * 2);
    ctx.arc(x + radius * 0.32, y + radius * 0.24, radius * 0.16, 0, Math.PI * 2);
    ctx.fill();
  } else if (visual === 'crystal' || visual === 'relic') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.beginPath();
    ctx.moveTo(x - 10 * drawScale, y - radius * 0.72);
    ctx.lineTo(x + 6 * drawScale, y - radius * 0.08);
    ctx.lineTo(x - 18 * drawScale, y + radius * 0.32);
    ctx.closePath();
    ctx.fill();
  } else if (visual === 'depot' || visual === 'station' || visual === 'vault') {
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
    ctx.lineWidth = 2 * drawScale;
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.56, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  if (visual === 'ringed' || visual === 'halo') {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(site.ringTilt);
    ctx.strokeStyle = site.ringColor || 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = (visual === 'halo' ? 6 : 7) * drawScale;
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * 1.9, radius * 0.52, 0, 0, Math.PI);
    ctx.stroke();
    ctx.restore();
  }

  // Orbiting mini-moon for gas / ringed worlds
  if (visual === 'ringed' || visual === 'gas') {
    const moonA = time * 0.65 + site.patternSeed;
    const mx = x + Math.cos(moonA) * radius * 1.65;
    const my = y + Math.sin(moonA) * radius * 0.95;
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(mx, my, 4.2 * drawScale, 0, Math.PI * 2);
    ctx.fill();
  }

  // Crisp rim outline for miniature readability
  ctx.strokeStyle = site.surveyed ? '#4ade80' : site.scanned ? '#4be4ff' : 'rgba(255, 255, 255, 0.5)';
  ctx.lineWidth = (site.surveyed || site.scanned ? 3.2 : 2) * drawScale;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();
}

export function drawPlanets(ctx, world, ship, selectedId, hoveredId, time, isOverview) {
  const drawScale = isOverview ? 1.45 : 1;
  const labelScale = isOverview ? 2.65 : 1;

  for (const site of world.sites) {
    const r = site.radius * drawScale;
    drawPlanetSurface(ctx, site, time, drawScale);

    const isSelected = site.id === selectedId;
    const isHovered = site.id === hoveredId;

    if (site.echoPulse > 0) {
      const p = 1 - site.echoPulse;
      ctx.save();
      ctx.strokeStyle = `rgba(75, 228, 255, ${site.echoPulse})`;
      ctx.lineWidth = 4.5 * drawScale;
      ctx.beginPath();
      ctx.arc(site.x, site.y, r + (10 + p * 68) * drawScale, 0, Math.PI * 2);
      ctx.stroke();

      if (!isOverview) {
        const badgeText = site.upgrade ? `SIGNAL LOCKED • ${site.upgrade.label}` : `SIGNAL LOCKED • +${site.cores} CORES`;
        ctx.font = '800 12px ui-monospace, monospace';
        const bw = ctx.measureText(badgeText).width + 18;
        ctx.fillStyle = 'rgba(8, 28, 46, 0.92)';
        ctx.strokeStyle = '#4be4ff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(site.x - bw * 0.5, site.y - r - 40, bw, 24, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#8ef5ff';
        ctx.textAlign = 'center';
        ctx.fillText(badgeText, site.x, site.y - r - 24);
      }
      ctx.restore();
    }

    if (isSelected || isHovered) {
      ctx.save();
      ctx.strokeStyle = isSelected ? '#ffc857' : '#4be4ff';
      ctx.lineWidth = isOverview ? 6 : 2.8;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.arc(site.x, site.y, r + (14 + Math.sin(time * 4) * 3) * drawScale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Labels
    ctx.save();
    ctx.font = `800 ${Math.round(13 * labelScale)}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    const labelY = site.y + r + 22 * labelScale;

    ctx.fillStyle = 'rgba(4, 9, 20, 0.86)';
    const textW = ctx.measureText(site.name).width + 14 * labelScale;
    const pillH = 20 * labelScale;
    ctx.beginPath();
    ctx.roundRect(site.x - textW * 0.5, labelY - 14 * labelScale, textW, pillH, 6 * labelScale);
    ctx.fill();

    ctx.fillStyle = site.surveyed ? '#86efac' : site.scanned ? '#67e8f9' : '#f8fafc';
    ctx.fillText(site.name, site.x, labelY);

    ctx.font = `700 ${Math.round(10 * labelScale)}px ui-monospace, monospace`;
    const tag = site.surveyed
      ? '✓ LOGGED'
      : site.scanned
        ? `LOCKED • +${site.cores} CORES`
        : site.visual === 'depot'
          ? 'DEPOT • REFUEL'
          : `★${site.cores} CORES`;
    ctx.fillStyle = site.surveyed ? '#4ade80' : site.scanned ? '#4be4ff' : '#fbbf24';
    ctx.fillText(tag, site.x, labelY + 15 * labelScale);
    ctx.restore();
  }
}

export function drawRouteGuidance(ctx, world, ship, targetSite, isOverview) {
  if (!ship) return;
  ctx.save();

  if (isOverview) {
    const maxRange = Math.min(760, Math.max(160, (ship.fuel * 9.5) / Math.max(0.5, ship.burnRateMult)));
    ctx.strokeStyle = ship.fuel > 25 ? 'rgba(255, 200, 87, 0.68)' : 'rgba(255, 92, 108, 0.8)';
    ctx.fillStyle = 'rgba(255, 200, 87, 0.055)';
    ctx.lineWidth = 4.5;
    ctx.setLineDash([18, 12]);
    ctx.beginPath();
    ctx.arc(ship.x, ship.y, maxRange, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#ffd166';
    ctx.font = '800 32px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('FUEL SAFE RANGE', ship.x, ship.y - maxRange - 18);
  }

  if (targetSite) {
    ctx.strokeStyle = 'rgba(255, 200, 87, 0.8)';
    ctx.lineWidth = isOverview ? 5 : 2.2;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.moveTo(ship.x, ship.y);
    ctx.lineTo(targetSite.x, targetSite.y);
    ctx.stroke();
    ctx.setLineDash([]);

    if (isOverview) {
      const nextHop = world.sites.find((s) => !s.surveyed && s.id !== targetSite.id && s.tier === 'rim')
        || world.sites.find((s) => !s.surveyed && s.id !== targetSite.id && s.tier === 'outer');
      if (nextHop) {
        ctx.strokeStyle = 'rgba(75, 228, 255, 0.52)';
        ctx.lineWidth = 4;
        ctx.setLineDash([10, 14]);
        ctx.beginPath();
        ctx.moveTo(targetSite.x, targetSite.y);
        ctx.lineTo(nextHop.x, nextHop.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  }

  ctx.restore();
}
