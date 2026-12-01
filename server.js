const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);
const HOST = '0.0.0.0';
const SCHEDULES_FILE = path.join(__dirname, 'auto_schedules.json');

let schedulesCache = null;

function loadSchedules() {
  if (schedulesCache) return schedulesCache;
  try {
    if (fs.existsSync(SCHEDULES_FILE)) {
      const raw = fs.readFileSync(SCHEDULES_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        schedulesCache = parsed;
        return schedulesCache;
      }
    }
  } catch (err) {
    console.warn('Failed to read auto_schedules.json:', err.message);
  }
  schedulesCache = {};
  return schedulesCache;
}

function saveSchedules(data) {
  schedulesCache = data;
  try {
    fs.writeFileSync(SCHEDULES_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.warn('Failed to write auto_schedules.json:', err.message);
  }
}

function getScheduleKey(year, month) {
  const y = parseInt(year, 10);
  const m = parseInt(month, 10);
  if (!Number.isInteger(y) || !Number.isInteger(m) || m < 0 || m > 11 || y < 2020 || y > 2100) {
    return null;
  }
  return `${y}_${m}`;
}

function recoverStaleRunning(schedules) {
  const now = Date.now();
  let changed = false;
  Object.keys(schedules).forEach((key) => {
    const item = schedules[key];
    if (item && item.status === 'running' && item.claimedAt && (now - item.claimedAt > 120000)) {
      item.status = 'pending';
      delete item.claimedAt;
      changed = true;
    }
  });
  if (changed) saveSchedules(schedules);
}

app.use(express.json());

app.use((req, res, next) => {
  if (
    req.path === '/server.js' ||
    req.path === '/package.json' ||
    req.path === '/package-lock.json' ||
    req.path === '/auto_schedules.json'
  ) {
    return res.status(404).send('Not found');
  }
  next();
});

app.get('/api/auto-schedules', (req, res) => {
  const schedules = loadSchedules();
  recoverStaleRunning(schedules);
  res.json({ status: 'success', schedules, serverTime: Date.now() });
});

app.post('/api/auto-schedules', (req, res) => {
  const { year, month, scheduledAt, autoConfirm = true, shiftMode = null, customShiftStartDay = 11, customShiftDirection = 'to3' } = req.body || {};
  const key = getScheduleKey(year, month);
  if (!key) {
    return res.status(400).json({ status: 'error', message: 'Invalid year or month' });
  }
  const ts = Number(scheduledAt);
  if (!Number.isFinite(ts) || ts <= 0) {
    return res.status(400).json({ status: 'error', message: 'Invalid scheduledAt timestamp' });
  }

  const schedules = loadSchedules();
  const schedule = {
    key,
    year: parseInt(year, 10),
    month: parseInt(month, 10),
    scheduledAt: ts,
    autoConfirm: Boolean(autoConfirm),
    shiftMode,
    customShiftStartDay: parseInt(customShiftStartDay, 10) || 11,
    customShiftDirection: customShiftDirection === 'to2' ? 'to2' : 'to3',
    enabled: true,
    status: 'pending',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    executedAt: null,
    lastError: null,
    summary: null
  };

  schedules[key] = schedule;
  saveSchedules(schedules);
  res.json({ status: 'success', schedule });
});

app.delete('/api/auto-schedules/:year/:month', (req, res) => {
  const key = getScheduleKey(req.params.year, req.params.month);
  if (!key) {
    return res.status(400).json({ status: 'error', message: 'Invalid year or month' });
  }
  const schedules = loadSchedules();
  if (schedules[key]) {
    delete schedules[key];
    saveSchedules(schedules);
  }
  res.json({ status: 'success' });
});

app.post('/api/auto-schedules/:year/:month/claim', (req, res) => {
  const key = getScheduleKey(req.params.year, req.params.month);
  if (!key) {
    return res.status(400).json({ status: 'error', message: 'Invalid year or month' });
  }
  const schedules = loadSchedules();
  recoverStaleRunning(schedules);
  const item = schedules[key];
  const now = Date.now();
  if (!item || !item.enabled || item.status !== 'pending' || now < item.scheduledAt) {
    return res.json({ status: 'success', claimed: false, schedule: item || null });
  }

  item.status = 'running';
  item.claimedAt = now;
  item.updatedAt = now;
  saveSchedules(schedules);
  res.json({ status: 'success', claimed: true, schedule: item });
});

app.post('/api/auto-schedules/:year/:month/complete', (req, res) => {
  const key = getScheduleKey(req.params.year, req.params.month);
  if (!key) {
    return res.status(400).json({ status: 'error', message: 'Invalid year or month' });
  }
  const { status, lastError = null, summary = null } = req.body || {};
  const schedules = loadSchedules();
  const item = schedules[key];
  if (!item) {
    return res.status(404).json({ status: 'error', message: 'Schedule not found' });
  }

  item.status = status === 'failed' ? 'failed' : 'completed';
  item.executedAt = Date.now();
  item.updatedAt = Date.now();
  item.lastError = lastError;
  item.summary = summary;
  delete item.claimedAt;
  saveSchedules(schedules);
  res.json({ status: 'success', schedule: item });
});

app.use(express.static(path.join(__dirname, 'public'), {
  setHeaders: (res) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  }
}));

app.use(express.static(path.join(__dirname), {
  index: 'index.html',
  setHeaders: (res) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  }
}));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
