const express = require('express');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);
const HOST = '0.0.0.0';
const ROOT_DIR = fs.existsSync(path.join(process.cwd(), 'index.html')) ? process.cwd() : __dirname;
const IS_VERCEL = Boolean(process.env.VERCEL);
const BUNDLED_SCHEDULES_FILE = path.join(ROOT_DIR, 'auto_schedules.json');
const SCHEDULES_FILE = IS_VERCEL ? path.join('/tmp', 'auto_schedules.json') : BUNDLED_SCHEDULES_FILE;

let schedulesCache = null;
const gzipCache = new Map();
const GZIP_MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml'
};

function sendFastTextAsset(req, res, filePath, ext, cacheControl) {
  try {
    const stat = fs.statSync(filePath);
    const etag = `W/"${stat.size}-${Math.trunc(stat.mtimeMs)}"`;
    const isNoStore = /no-store/i.test(cacheControl);
    res.setHeader('Cache-Control', cacheControl);
    res.setHeader('Content-Type', GZIP_MIME_TYPES[ext]);
    res.setHeader('Vary', 'Accept-Encoding');

    if (isNoStore) {
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
    } else {
      res.setHeader('ETag', etag);
      if (req.headers['if-none-match'] === etag) {
        return res.status(304).end();
      }
    }

    const acceptsGzip = !IS_VERCEL && /\bgzip\b/i.test(String(req.headers['accept-encoding'] || ''));
    let cached = gzipCache.get(filePath);
    if (!cached || cached.mtimeMs !== stat.mtimeMs || cached.size !== stat.size) {
      const raw = fs.readFileSync(filePath);
      const gz = (!IS_VERCEL && raw.length >= 1024) ? zlib.gzipSync(raw, { level: 6 }) : null;
      cached = { mtimeMs: stat.mtimeMs, size: stat.size, raw, gz };
      gzipCache.set(filePath, cached);
    }

    if (acceptsGzip && cached.gz) {
      res.setHeader('Content-Encoding', 'gzip');
      res.setHeader('Content-Length', cached.gz.length);
      return res.send(cached.gz);
    }
    res.setHeader('Content-Length', cached.raw.length);
    return res.send(cached.raw);
  } catch (err) {
    return null;
  }
}

function loadSchedules() {
  if (schedulesCache) return schedulesCache;
  try {
    const sourceFile = fs.existsSync(SCHEDULES_FILE)
      ? SCHEDULES_FILE
      : (IS_VERCEL && fs.existsSync(BUNDLED_SCHEDULES_FILE) ? BUNDLED_SCHEDULES_FILE : null);
    if (sourceFile) {
      const raw = fs.readFileSync(sourceFile, 'utf8');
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
    req.path === '/vercel.json' ||
    req.path === '/api/index.js' ||
    req.path === '/package.json' ||
    req.path === '/package-lock.json' ||
    req.path === '/bun.lock' ||
    req.path === '/auto_schedules.json' ||
    req.path === '/db.json' ||
    req.path === '/Code.gs'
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

app.get('/favicon.ico', (req, res) => {
  const favPath = path.join(ROOT_DIR, 'public', 'favicon.svg');
  const sent = sendFastTextAsset(req, res, favPath, '.svg', 'public, max-age=86400');
  if (sent !== null) return sent;
  res.status(204).end();
});

// Fast compressed static serving with ETag + smart caching
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  const relPath = req.path === '/' ? '/index.html' : req.path;
  const ext = path.extname(relPath).toLowerCase();
  if (!GZIP_MIME_TYPES[ext]) return next();

  const normalized = path.posix.normalize(relPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const candidates = [
    path.join(ROOT_DIR, 'public', normalized),
    path.join(ROOT_DIR, normalized)
  ];
  for (const candidate of candidates) {
    if (!candidate.startsWith(ROOT_DIR)) continue;
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      const cacheControl = normalized.endsWith('/exceljs.min.js')
        ? 'public, max-age=604800, immutable'
        : 'no-store, no-cache, must-revalidate, max-age=0';
      const sent = sendFastTextAsset(req, res, candidate, ext, cacheControl);
      if (sent !== null) return sent;
    }
  }
  return next();
});

const staticAssetOptions = {
  etag: true,
  setHeaders: (res, filePath) => {
    if (/\.(?:jpg|jpeg|png|webp|gif|ico|woff2?)$/i.test(filePath)) {
      res.setHeader('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800');
    } else {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
    }
  }
};

app.use(express.static(path.join(ROOT_DIR, 'public'), staticAssetOptions));

app.use(express.static(ROOT_DIR, {
  index: 'index.html',
  ...staticAssetOptions
}));

app.get('*', (req, res) => {
  const indexPath = path.join(ROOT_DIR, 'index.html');
  const sent = sendFastTextAsset(req, res, indexPath, '.html', 'no-store, no-cache, must-revalidate, max-age=0');
  if (sent !== null) return sent;
  res.sendFile(indexPath);
});

if (require.main === module) {
  app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
  });
}

module.exports = app;
