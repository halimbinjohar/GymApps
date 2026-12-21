#!/usr/bin/env node
/**
 * Tear down the verification Metro/web process started by launch.js.
 * Keeps artifacts/ intact. Never kills by process name.
 * Usage: node .cursor/skills/verify-gymapps/scripts/cleanup.js
 */
const { spawnSync } = require('child_process');
const { readState, clearState } = require('./lib');

function killTree(pid) {
  if (!pid) return { ok: false, reason: 'no pid' };
  if (process.platform === 'win32') {
    const result = spawnSync('taskkill', ['/PID', String(pid), '/T', '/F'], {
      encoding: 'utf8',
      windowsHide: true,
    });
    return {
      ok: result.status === 0 || /not found/i.test(result.stderr || ''),
      status: result.status,
      stdout: result.stdout,
      stderr: result.stderr,
    };
  }
  try {
    process.kill(-pid, 'SIGTERM');
  } catch {
    try {
      process.kill(pid, 'SIGTERM');
    } catch (err) {
      return { ok: false, reason: err.message };
    }
  }
  return { ok: true };
}

function main() {
  const state = readState();
  if (!state) {
    console.log(JSON.stringify({ ok: true, message: 'Nothing to clean up (no instance.json).' }));
    return;
  }

  const kill = killTree(state.pid);
  clearState();
  console.log(
    JSON.stringify(
      {
        ok: true,
        killedPid: state.pid,
        kill,
        preservedArtifactsDir: state.artifactsDir,
        note: 'Proof artifacts were not deleted.',
      },
      null,
      2,
    ),
  );
}

main();
