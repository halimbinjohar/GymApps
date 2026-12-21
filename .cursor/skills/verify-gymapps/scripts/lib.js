const fs = require('fs');
const path = require('path');

const SKILL_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(SKILL_ROOT, '../../..');
const RUN_DIR = path.join(SKILL_ROOT, 'run');
const STATE_PATH = path.join(RUN_DIR, 'instance.json');
const ARTIFACTS_ROOT = path.join(SKILL_ROOT, 'artifacts');

const DEFAULT_PORT = 19006;

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function readState() {
  if (!fs.existsSync(STATE_PATH)) return null;
  return JSON.parse(fs.readFileSync(STATE_PATH, 'utf8'));
}

function writeState(state) {
  ensureDir(RUN_DIR);
  fs.writeFileSync(STATE_PATH, `${JSON.stringify(state, null, 2)}\n`);
}

function clearState() {
  if (fs.existsSync(STATE_PATH)) fs.unlinkSync(STATE_PATH);
}

function runId() {
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  return `run-${stamp}`;
}

function artifactDir(id) {
  const dir = path.join(ARTIFACTS_ROOT, id || runId());
  ensureDir(dir);
  return dir;
}

function baseUrl(port) {
  return `http://127.0.0.1:${port || DEFAULT_PORT}`;
}

module.exports = {
  SKILL_ROOT,
  REPO_ROOT,
  RUN_DIR,
  STATE_PATH,
  ARTIFACTS_ROOT,
  DEFAULT_PORT,
  ensureDir,
  readState,
  writeState,
  clearState,
  runId,
  artifactDir,
  baseUrl,
};
