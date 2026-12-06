export function createDiscoveryLog() {
  return {
    entries: [],
    totalCores: 0,
    sitesSurveyed: 0,
    upgrades: [],
    toast: {
      active: false,
      title: '',
      body: '',
      reward: '',
      timer: 0
    }
  };
}

export function applySiteRewards(ship, site) {
  const rewards = [];
  const coresEarned = site.cores + (ship.stormTelemetry ? 1 : 0);
  rewards.push(`+${coresEarned} CORE${coresEarned === 1 ? '' : 'S'}`);

  if (site.fuelGain > 0) {
    ship.fuel = Math.min(ship.maxFuel, ship.fuel + site.fuelGain);
    rewards.push(`+${site.fuelGain} FUEL`);
  }
  if (site.hullGain > 0) {
    ship.hull = Math.min(ship.maxHull, ship.hull + site.hullGain);
    rewards.push(`+${site.hullGain} HULL`);
  }

  let upgradeLabel = null;
  if (site.upgrade) {
    upgradeLabel = site.upgrade.label;
    rewards.push(upgradeLabel);
    if (site.upgrade.key === 'dish') ship.scanRangeMult = 1.4;
    if (site.upgrade.key === 'nozzle') ship.burnRateMult = 0.78;
    if (site.upgrade.key === 'telemetry') ship.stormTelemetry = true;
    if (site.upgrade.key === 'scoop') ship.scoopMult = 2.0;
  }

  return { coresEarned, upgradeLabel, gainText: rewards.join(' • ') };
}

export function recordDiscovery(log, site, ship, quiet = false) {
  if (site.surveyed) return null;
  site.scanned = true;
  site.surveyed = true;

  const { coresEarned, upgradeLabel, gainText } = applySiteRewards(ship, site);
  log.totalCores += coresEarned;
  log.sitesSurveyed += 1;
  if (upgradeLabel && !log.upgrades.includes(upgradeLabel)) {
    log.upgrades.push(upgradeLabel);
  }

  const entry = {
    id: site.id,
    name: site.name,
    kind: site.kind,
    finding: site.finding,
    gainText,
    coresEarned
  };
  log.entries.unshift(entry);

  if (!quiet) {
    log.toast.active = true;
    log.toast.title = `${site.name} (${site.kind})`;
    log.toast.body = site.finding;
    log.toast.reward = gainText;
    log.toast.timer = 4.6;
  }

  return entry;
}

export function updateDiscoveryToast(log, dt) {
  if (!log.toast.active) return;
  log.toast.timer -= dt;
  if (log.toast.timer <= 0) {
    log.toast.active = false;
    log.toast.timer = 0;
  }
}

export function computeSurveyScore(log, ship, totalSites) {
  const corePoints = log.totalCores * 120;
  const sitePoints = log.sitesSurveyed * 80;
  const survivalBonus = Math.round(ship.hull * 3 + ship.fuel * 2);
  const completionBonus = log.sitesSurveyed >= totalSites ? 600 : 0;
  return corePoints + sitePoints + survivalBonus + completionBonus;
}

export function renderDiscoveryLog(log, listEl, toastRefs) {
  if (log.entries.length === 0) {
    listEl.innerHTML = '<li class="log-item empty">Fly near any planet, press SPACE to scan, then F to survey.</li>';
  } else {
    const visible = log.entries.slice(0, 4);
    listEl.innerHTML = visible
      .map(
        (entry) => `
          <li class="log-item">
            <div class="log-item-head">
              <span class="log-site">${entry.name}</span>
              <span class="log-gain">${entry.gainText}</span>
            </div>
            <div class="log-finding">${entry.finding}</div>
          </li>
        `
      )
      .join('');
  }

  if (log.toast.active) {
    toastRefs.root.classList.remove('hidden');
    toastRefs.title.textContent = log.toast.title;
    toastRefs.body.textContent = log.toast.body;
    toastRefs.reward.textContent = log.toast.reward;
  } else {
    toastRefs.root.classList.add('hidden');
  }
}
