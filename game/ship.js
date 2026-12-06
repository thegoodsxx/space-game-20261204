export function createShip(x, y) {
  return {
    x,
    y,
    vx: 0,
    vy: 0,
    angle: -Math.PI * 0.25,
    angularVel: 0,
    fuel: 100,
    maxFuel: 100,
    hull: 100,
    maxHull: 100,
    scanRangeMult: 1,
    burnRateMult: 1,
    scoopMult: 1,
    stormTelemetry: false,
    thrustLevel: 0,
    retroLevel: 0,
    turnDir: 0,
    boosting: false,
    scooping: false,
    inStorm: false,
    stormFlash: 0,
    trail: [],
    particles: [],
    scanWave: {
      active: false,
      x: x,
      y: y,
      radius: 0,
      maxRadius: 400,
      alpha: 0
    },
    surveyBeam: {
      active: false,
      site: null,
      progress: 0
    },
    strandedTimer: 0
  };
}

export function triggerScanPulse(ship) {
  ship.scanWave.active = true;
  ship.scanWave.x = ship.x;
  ship.scanWave.y = ship.y;
  ship.scanWave.radius = 18;
  ship.scanWave.maxRadius = 400 * ship.scanRangeMult;
  ship.scanWave.alpha = 1;
}

function spawnParticle(ship, x, y, vx, vy, life, size, color) {
  if (ship.particles.length > 260) ship.particles.shift();
  ship.particles.push({ x, y, vx, vy, life, maxLife: life, size, color });
}

export function updateShipPhysics(ship, input, world, dt, callbacks = {}) {
  const turnAccel = 4.6;
  const maxTurn = 3.2;
  const thrustAccel = 275;
  const retroAccel = 185;
  const baseBurnPerSec = 4.6;

  ship.turnDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  ship.angularVel += ship.turnDir * turnAccel * dt;
  ship.angularVel *= Math.pow(0.08, dt);
  ship.angularVel = Math.max(-maxTurn, Math.min(maxTurn, ship.angularVel));
  ship.angle += ship.angularVel * dt;

  const canThrust = ship.fuel > 0.05;
  ship.boosting = Boolean(input.boost && input.thrust && canThrust);
  ship.thrustLevel = input.thrust && canThrust ? (ship.boosting ? 1.45 : 1) : 0;
  ship.retroLevel = input.retro && canThrust ? 1 : 0;

  const cosA = Math.cos(ship.angle);
  const sinA = Math.sin(ship.angle);

  if (ship.thrustLevel > 0) {
    const accel = thrustAccel * ship.thrustLevel;
    ship.vx += cosA * accel * dt;
    ship.vy += sinA * accel * dt;
    const burn = baseBurnPerSec * (ship.boosting ? 1.55 : 1) * ship.burnRateMult * dt;
    ship.fuel = Math.max(0, ship.fuel - burn);

    for (let i = 0; i < 2; i++) {
      const spread = (Math.random() - 0.5) * 0.45;
      const exhaustSpeed = 120 + Math.random() * 90;
      const ex = ship.x - cosA * 24 + (Math.random() - 0.5) * 8;
      const ey = ship.y - sinA * 24 + (Math.random() - 0.5) * 8;
      spawnParticle(
        ship,
        ex,
        ey,
        ship.vx - Math.cos(ship.angle + spread) * exhaustSpeed,
        ship.vy - Math.sin(ship.angle + spread) * exhaustSpeed,
        0.35 + Math.random() * 0.25,
        ship.boosting ? 4.2 : 3.2,
        ship.boosting ? '#4be4ff' : '#ffc857'
      );
    }
  }

  if (ship.retroLevel > 0) {
    ship.vx -= cosA * retroAccel * dt;
    ship.vy -= sinA * retroAccel * dt;
    ship.fuel = Math.max(0, ship.fuel - baseBurnPerSec * 0.65 * ship.burnRateMult * dt);
  }

  // Gentle space micro-drag keeps drift readable and fun
  const drag = Math.pow(0.74, dt);
  ship.vx *= drag;
  ship.vy *= drag;

  const maxSpeed = 380;
  const speed = Math.hypot(ship.vx, ship.vy);
  if (speed > maxSpeed) {
    ship.vx = (ship.vx / speed) * maxSpeed;
    ship.vy = (ship.vy / speed) * maxSpeed;
  }

  ship.x += ship.vx * dt;
  ship.y += ship.vy * dt;

  // Soft boundary pushback
  const margin = 45;
  if (ship.x < margin) { ship.x = margin; ship.vx = Math.abs(ship.vx) * 0.5 + 35; }
  if (ship.x > world.width - margin) { ship.x = world.width - margin; ship.vx = -Math.abs(ship.vx) * 0.5 - 35; }
  if (ship.y < margin) { ship.y = margin; ship.vy = Math.abs(ship.vy) * 0.5 + 35; }
  if (ship.y > world.height - margin) { ship.y = world.height - margin; ship.vy = -Math.abs(ship.vy) * 0.5 - 35; }

  // Drift wake trail
  ship.trail.push({ x: ship.x - cosA * 18, y: ship.y - sinA * 18, speed });
  if (ship.trail.length > 42) ship.trail.shift();

  // Star corona fuel scooping
  ship.scooping = false;
  for (const star of world.stars) {
    const d = Math.hypot(ship.x - star.x, ship.y - star.y);
    if (d <= star.coronaRadius) {
      ship.scooping = true;
      ship.fuel = Math.min(ship.maxFuel, ship.fuel + 14 * ship.scoopMult * dt);
      if (Math.random() < 0.45) {
        spawnParticle(
          ship,
          ship.x + (star.x - ship.x) * 0.25,
          ship.y + (star.y - ship.y) * 0.25,
          (ship.x - star.x) * -0.4,
          (ship.y - star.y) * -0.4,
          0.4,
          2.6,
          '#67e8f9'
        );
      }
      if (d < star.radius * 1.45) {
        ship.hull = Math.max(0, ship.hull - 14 * dt);
        ship.stormFlash = Math.min(1, ship.stormFlash + dt * 3);
        const nx = (ship.x - star.x) / Math.max(1, d);
        const ny = (ship.y - star.y) / Math.max(1, d);
        ship.vx += nx * 160 * dt;
        ship.vy += ny * 160 * dt;
      }
    }
  }

  // Solar storm damage + turbulence
  ship.inStorm = false;
  for (const storm of world.storms) {
    const d = Math.hypot(ship.x - storm.x, ship.y - storm.y);
    if (d <= storm.radius) {
      ship.inStorm = true;
      ship.hull = Math.max(0, ship.hull - 7.5 * dt);
      ship.stormFlash = Math.min(1, ship.stormFlash + dt * 4);
      ship.vx += (Math.random() - 0.5) * 140 * dt;
      ship.vy += (Math.random() - 0.5) * 140 * dt;
      if (Math.random() < 0.6) {
        spawnParticle(
          ship,
          ship.x + (Math.random() - 0.5) * 28,
          ship.y + (Math.random() - 0.5) * 28,
          (Math.random() - 0.5) * 90,
          (Math.random() - 0.5) * 90,
          0.3,
          2.8,
          '#ff6b7d'
        );
      }
    }
  }
  if (!ship.inStorm) {
    ship.stormFlash = Math.max(0, ship.stormFlash - dt * 2.5);
  }

  // Expanding scan pulse + planet answer echo
  if (ship.scanWave.active) {
    ship.scanWave.radius += 540 * dt;
    ship.scanWave.alpha = Math.max(0, 1 - ship.scanWave.radius / ship.scanWave.maxRadius);
    for (const site of world.sites) {
      const dist = Math.hypot(site.x - ship.scanWave.x, site.y - ship.scanWave.y);
      if (Math.abs(dist - ship.scanWave.radius) < 38 && !site.scanned) {
        site.scanned = true;
        site.echoPulse = 1;
        if (callbacks.onSiteScanned) callbacks.onSiteScanned(site);
      }
    }
    if (ship.scanWave.radius >= ship.scanWave.maxRadius) {
      ship.scanWave.active = false;
    }
  }

  for (const site of world.sites) {
    if (site.echoPulse > 0) {
      site.echoPulse = Math.max(0, site.echoPulse - dt * 1.15);
    }
  }

  // Active survey tether beam
  if (ship.surveyBeam.active && ship.surveyBeam.site) {
    const site = ship.surveyBeam.site;
    const d = Math.hypot(site.x - ship.x, site.y - ship.y);
    if (d <= site.radius + 115) {
      ship.surveyBeam.progress += dt / 0.65;
      ship.vx *= Math.pow(0.18, dt);
      ship.vy *= Math.pow(0.18, dt);
      if (ship.surveyBeam.progress >= 1) {
        ship.surveyBeam.active = false;
        ship.surveyBeam.progress = 0;
        if (callbacks.onSiteSurveyed) callbacks.onSiteSurveyed(site);
      }
    } else {
      ship.surveyBeam.active = false;
      ship.surveyBeam.progress = 0;
    }
  }

  // Update particles
  for (let i = ship.particles.length - 1; i >= 0; i--) {
    const p = ship.particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;
    if (p.life <= 0) ship.particles.splice(i, 1);
  }

  // Stranded out-of-fuel check
  if (ship.fuel <= 0.05 && !ship.scooping && speed < 18) {
    ship.strandedTimer += dt;
  } else {
    ship.strandedTimer = 0;
  }
}

export function findSurveyCandidate(ship, world) {
  let best = null;
  let bestDist = Infinity;
  for (const site of world.sites) {
    const d = Math.hypot(site.x - ship.x, site.y - ship.y);
    if (d <= site.radius + 105 && d < bestDist) {
      best = site;
      bestDist = d;
    }
  }
  return best;
}

export function drawShip(ctx, ship, time) {
  ctx.save();

  // Drift wake ribbon
  if (ship.trail.length > 2) {
    for (let i = 1; i < ship.trail.length; i++) {
      const prev = ship.trail[i - 1];
      const curr = ship.trail[i];
      const t = i / ship.trail.length;
      ctx.strokeStyle = ship.boosting
        ? `rgba(75, 228, 255, ${t * 0.55})`
        : `rgba(255, 200, 87, ${t * 0.42})`;
      ctx.lineWidth = t * 5.5;
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(curr.x, curr.y);
      ctx.stroke();
    }
  }

  // Particles
  for (const p of ship.particles) {
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Expanding scan pulse wave
  if (ship.scanWave.active) {
    ctx.save();
    ctx.strokeStyle = `rgba(75, 228, 255, ${ship.scanWave.alpha * 0.95})`;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(ship.scanWave.x, ship.scanWave.y, ship.scanWave.radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = `rgba(255, 200, 87, ${ship.scanWave.alpha * 0.58})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(ship.scanWave.x, ship.scanWave.y, Math.max(8, ship.scanWave.radius - 18), 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = `rgba(75, 228, 255, ${ship.scanWave.alpha * 0.42})`;
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + time * 0.4;
      ctx.beginPath();
      ctx.moveTo(
        ship.scanWave.x + Math.cos(a) * Math.max(12, ship.scanWave.radius - 28),
        ship.scanWave.y + Math.sin(a) * Math.max(12, ship.scanWave.radius - 28)
      );
      ctx.lineTo(
        ship.scanWave.x + Math.cos(a) * ship.scanWave.radius,
        ship.scanWave.y + Math.sin(a) * ship.scanWave.radius
      );
      ctx.stroke();
    }
    ctx.restore();
  }

  // Survey tether beam
  if (ship.surveyBeam.active && ship.surveyBeam.site) {
    const target = ship.surveyBeam.site;
    ctx.save();
    ctx.strokeStyle = '#ffc857';
    ctx.lineWidth = 4;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(ship.x, ship.y);
    ctx.lineTo(target.x, target.y);
    ctx.stroke();
    ctx.restore();
  }

  // Velocity drift vector line
  const speed = Math.hypot(ship.vx, ship.vy);
  if (speed > 20) {
    const scale = Math.min(90, speed * 0.38);
    const vx = (ship.vx / speed) * scale;
    const vy = (ship.vy / speed) * scale;
    ctx.strokeStyle = 'rgba(75, 228, 255, 0.42)';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(ship.x, ship.y);
    ctx.lineTo(ship.x + vx, ship.y + vy);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Ship silhouette (big, crisp, iconic)
  ctx.translate(ship.x, ship.y);
  ctx.rotate(ship.angle);
  ctx.scale(1.22, 1.22);

  // Thruster exhaust cones
  if (ship.thrustLevel > 0) {
    const flameLen = (32 + Math.sin(time * 48) * 7) * ship.thrustLevel;
    for (const offsetY of [-9, 9]) {
      const fg = ctx.createLinearGradient(-18, offsetY, -18 - flameLen, offsetY);
      fg.addColorStop(0, '#ffffff');
      fg.addColorStop(0.32, ship.boosting ? '#4be4ff' : '#ffd166');
      fg.addColorStop(0.75, 'rgba(255, 130, 45, 0.65)');
      fg.addColorStop(1, 'rgba(255, 120, 40, 0)');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(-18, offsetY - 5);
      ctx.lineTo(-18 - flameLen, offsetY);
      ctx.lineTo(-18, offsetY + 5);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Retro nose puffs
  if (ship.retroLevel > 0) {
    ctx.fillStyle = 'rgba(147, 197, 253, 0.85)';
    ctx.beginPath();
    ctx.moveTo(22, -7);
    ctx.lineTo(35, -14);
    ctx.lineTo(25, -3);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(22, 7);
    ctx.lineTo(35, 14);
    ctx.lineTo(25, 3);
    ctx.closePath();
    ctx.fill();
  }

  // Hull wings & fuselage
  ctx.fillStyle = '#e2e8f0';
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(30, 0);
  ctx.lineTo(6, -11);
  ctx.lineTo(-14, -22);
  ctx.lineTo(-21, -18);
  ctx.lineTo(-16, -6);
  ctx.lineTo(-22, 0);
  ctx.lineTo(-16, 6);
  ctx.lineTo(-21, 18);
  ctx.lineTo(-14, 22);
  ctx.lineTo(6, 11);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Gold wing accent stripes
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.moveTo(4, -10);
  ctx.lineTo(-12, -18);
  ctx.lineTo(-14, -12);
  ctx.lineTo(0, -6);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(4, 10);
  ctx.lineTo(-12, 18);
  ctx.lineTo(-14, 12);
  ctx.lineTo(0, 6);
  ctx.closePath();
  ctx.fill();

  // Luminous cockpit canopy
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.ellipse(9, 0, 8, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Rotating dorsal radar dish
  ctx.save();
  ctx.translate(-5, 0);
  ctx.rotate(time * 2.2);
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, 5.5, -0.9, 0.9);
  ctx.stroke();
  ctx.restore();

  // Storm impact shield flare
  if (ship.stormFlash > 0.05) {
    ctx.strokeStyle = `rgba(255, 92, 108, ${ship.stormFlash})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Fuel scoop ring around ship
  if (ship.scooping) {
    ctx.strokeStyle = `rgba(75, 228, 255, ${0.55 + 0.35 * Math.sin(time * 12)})`;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 36, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}
