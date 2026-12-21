#!/usr/bin/env node
/**
 * Start GymApps Expo web for verification on an isolated Metro port.
 * Usage: node .cursor/skills/verify-gymapps/scripts/launch.js [--port 19006]
 */
const { spawn } = require('child_process');
const fs = require('fs');
const http = require('http');
const path = require('path');

const {
  REPO_ROOT,
  DEFAULT_PORT,
  readState,
  writeState,
  ensureDir,
  RUN_DIR,
  baseUrl,
  runId,
  artifactDir,
} = require('./lib');

function parsePort(argv) {
  const idx = argv.indexOf('--port');
  if (idx >= 0 && argv[idx + 1]) return Number(argv[idx + 1]);
  if (process.env.GYMAPPS_VERIFY_PORT) return Number(process.env.GYMAPPS_VERIFY_PORT);
  return DEFAULT_PORT;
}

function httpOk(url, timeoutMs = 2000) {
  return new Promise((resolve) => {
    const req = http.get(url, { timeout: timeoutMs }, (res) => {
      res.resume();
      resolve(res.statusCode >= 200 && res.statusCode < 500);
    });
    req.on('error', () => resolve(false));
    req.on('timeout', () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function waitReady(url, logPath, timeoutMs = 120000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (await httpOk(url)) {
      let log = '';
      try {
        log = fs.readFileSync(logPath, 'utf8');
      } catch {
        /* empty */
      }
      // Prefer a usable bundle, not only Metro answering.
      if (/Web Bundled|Finished|Waiting on|web.*ready|Expo.*http/i.test(log) || (await httpOk(url))) {
        return true;
      }
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
  return false;
}

async function main() {
  const existing = readState();
  if (existing?.pid) {
    try {
      process.kill(existing.pid, 0);
      console.error(
        `Refusing to launch: verification instance already running (pid ${existing.pid}, ${existing.url}). Run cleanup.js first.`,
      );
      process.exit(2);
    } catch {
      // stale state
    }
  }

  const port = parsePort(process.argv.slice(2));
  if (!Number.isFinite(port) || port < 1) {
    console.error('Invalid port');
    process.exit(1);
  }

  ensureDir(RUN_DIR);
  const id = runId();
  const artifacts = artifactDir(id);
  const logPath = path.join(RUN_DIR, `metro-${port}.log`);
  const url = baseUrl(port);

  const out = fs.openSync(logPath, 'w');
  const expoCli = path.join(REPO_ROOT, 'node_modules', 'expo', 'bin', 'cli');
  const child = spawn(process.execPath, [expoCli, 'start', '--web', '--port', String(port)], {
    cwd: REPO_ROOT,
    env: {
      ...process.env,
      CI: '1',
      BROWSER: 'none',
      EXPO_NO_TELEMETRY: '1',
    },
    detached: true,
    stdio: ['ignore', out, out],
    windowsHide: true,
  });
  fs.closeSync(out);

  const state = {
    runId: id,
    pid: child.pid,
    port,
    url,
    logPath,
    artifactsDir: artifacts,
    startedAt: new Date().toISOString(),
    command: `node node_modules/expo/bin/cli start --web --port ${port}`,
  };
  writeState(state);
  child.unref();

  console.log(`Launching GymApps web on ${url} (pid ${child.pid})…`);
  const ready = await waitReady(url, logPath);
  if (!ready) {
    console.error(`Timed out waiting for ${url}. See ${logPath}`);
    try {
      process.kill(child.pid);
    } catch {
      /* empty */
    }
    process.exit(1);
  }

  console.log(
    JSON.stringify(
      {
        ok: true,
        ...state,
        readyMeans: 'Metro/web HTTP responds on the verification port',
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
