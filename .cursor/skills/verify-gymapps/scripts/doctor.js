#!/usr/bin/env node
/**
 * Read-only health check for the verification instance.
 * Usage: node .cursor/skills/verify-gymapps/scripts/doctor.js
 */
const fs = require('fs');
const http = require('http');
const { readState, REPO_ROOT } = require('./lib');

function fetchText(url, timeoutMs = 4000) {
  return new Promise((resolve, reject) => {
    const req = http.get(url, { timeout: timeoutMs }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          body: Buffer.concat(chunks).toString('utf8').slice(0, 8000),
        });
      });
    });
    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('timeout'));
    });
  });
}

function pidAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const state = readState();
  const problems = [];

  if (!state) {
    problems.push('No instance.json — launch.js has not started a verification instance.');
  }

  const pkg = JSON.parse(fs.readFileSync(`${REPO_ROOT}/package.json`, 'utf8'));
  const webDeps = ['react-dom', 'react-native-web', '@expo/metro-runtime'];
  for (const dep of webDeps) {
    if (!pkg.dependencies?.[dep] && !pkg.devDependencies?.[dep]) {
      problems.push(`Missing web dependency ${dep}. Run: npx expo install ${webDeps.join(' ')}`);
    }
  }

  let httpStatus = null;
  let bodySnippet = '';
  if (state?.url) {
    if (!pidAlive(state.pid)) {
      problems.push(`Recorded pid ${state.pid} is not alive.`);
    }
    try {
      const res = await fetchText(state.url);
      httpStatus = res.status;
      bodySnippet = res.body.slice(0, 200).replace(/\s+/g, ' ');
      if (res.status < 200 || res.status >= 500) {
        problems.push(`HTTP ${res.status} from ${state.url}`);
      }
    } catch (err) {
      problems.push(`Cannot reach ${state.url}: ${err.message}`);
    }
  }

  const report = {
    ok: problems.length === 0,
    app: 'GymApps',
    surface: 'expo-web',
    packageVersion: pkg.version,
    expo: pkg.dependencies?.expo,
    instance: state
      ? {
          runId: state.runId,
          pid: state.pid,
          port: state.port,
          url: state.url,
          artifactsDir: state.artifactsDir,
          pidAlive: state.pid ? pidAlive(state.pid) : false,
        }
      : null,
    httpStatus,
    bodySnippet,
    problems,
  };

  console.log(JSON.stringify(report, null, 2));
  process.exit(problems.length ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
